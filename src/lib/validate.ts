import type { EvidenceOrigin, ReviewDecision } from "@/domain/types";
import { STATUS } from "./labels";
import { isIsoDate } from "./dates";

/**
 * Validação de entradas das server actions. As actions são endpoints HTTP
 * públicos: qualquer valor pode chegar, não só o que as telas enviam.
 */

export const ORIGINS: readonly EvidenceOrigin[] = ["declared", "documented", "collected", "validated"];
export const DECISIONS: readonly (ReviewDecision | "clear")[] = ["accepted", "rejected", "adjusted", "clear"];

export const isOrigin = (v: unknown): v is EvidenceOrigin => typeof v === "string" && (ORIGINS as readonly string[]).includes(v);
export const isDecision = (v: unknown): v is ReviewDecision | "clear" => typeof v === "string" && (DECISIONS as readonly string[]).includes(v);
export const isStatus = (v: unknown): v is string => typeof v === "string" && Object.hasOwn(STATUS, v);

/** Prazo da renovação em meses: inteiro entre 1 e 120. Vazio vira 36. */
export function parseTermMonths(v: string | null): number {
  if (v == null || v.trim() === "") return 36;
  const n = Number(v);
  if (!Number.isInteger(n) || n < 1 || n > 120) throw new Error("Prazo inválido: informe de 1 a 120 meses.");
  return n;
}

/** Texto opcional com tamanho máximo. Valores que não são texto viram null. */
export function optText(v: unknown, max = 2000): string | null {
  if (v == null) return null;
  if (typeof v !== "string" && typeof v !== "number") return null;
  const s = String(v).trim();
  return s === "" ? null : s.slice(0, max);
}

/** Chaves que não podem virar propriedade de objeto comum. */
export const isSafeKey = (k: string) => k !== "__proto__" && k !== "constructor" && k !== "prototype";

export const MAX_IMPORT_ROWS = 5000;
export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;

const optDate = (v: unknown) => (isIsoDate(v) ? (v as string) : null);
const optNumber = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : null);

export interface SafeItem {
  rawSku: string;
  rawDescription: string | null;
  quantity: number;
  serial: string | null;
  contractNumber: string | null;
  startDate: string | null;
  endDate: string | null;
  unitPrice: number | null;
  source: string;
  sourceRef: string | null;
}

/** Normaliza linhas vindas do navegador antes de gravar. Linhas sem SKU são descartadas. */
export function sanitizeItems(rows: unknown): SafeItem[] {
  if (!Array.isArray(rows)) throw new Error("Formato de importação inválido.");
  if (rows.length > MAX_IMPORT_ROWS) throw new Error(`Importe no máximo ${MAX_IMPORT_ROWS} linhas por vez.`);
  const out: SafeItem[] = [];
  for (const r of rows) {
    if (r == null || typeof r !== "object") continue;
    const o = r as Record<string, unknown>;
    const rawSku = optText(o.rawSku, 200);
    if (!rawSku) continue;
    const q = o.quantity;
    out.push({
      rawSku,
      rawDescription: optText(o.rawDescription, 500),
      // NaN (quantidade ilegível) é preservado como 0 e vira item inconsistente na tela de itens.
      quantity: typeof q === "number" && Number.isFinite(q) ? Math.max(0, Math.min(q, 1_000_000)) : 0,
      serial: optText(o.serial, 100),
      contractNumber: optText(o.contractNumber, 100),
      startDate: optDate(o.startDate),
      endDate: optDate(o.endDate),
      unitPrice: optNumber(o.unitPrice),
      source: optText(o.source, 50) ?? "import",
      sourceRef: optText(o.sourceRef, 200),
    });
  }
  return out;
}

/**
 * Célula de CSV segura para abrir no Excel: aspas quando preciso e
 * neutralização de fórmulas (=, +, -, @, tab, CR) em textos vindos do cliente.
 */
export function csvCell(v: unknown): string {
  let s = v == null ? "" : String(v);
  if (typeof v === "string" && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[";\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
