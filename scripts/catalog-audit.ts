/**
 * Relatório do catálogo para a rotina diária de atualização.
 *
 *   npm run catalog:audit                 # resumo + lote do dia (rotação por data)
 *   npm run catalog:audit -- --all        # todas as famílias
 *   npm run catalog:audit -- --family cisco-fmc
 *   npm run catalog:audit -- --date 2026-12-13 --size 14
 *
 * O lote do dia prioriza famílias em rascunho e modelos sem data de ciclo de vida,
 * e gira pelo catálogo inteiro a cada poucos dias. A saída é Markdown.
 */
import { PACKS, CATEGORY_NAME } from "@/packs";
import type { FamilyPack } from "@/domain/types";

const args = process.argv.slice(2);
const opt = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const today = opt("date") ?? new Date().toISOString().slice(0, 10);
const size = Number(opt("size") ?? 14);

const gaps = (p: FamilyPack) => {
  const noDate = p.hardware.filter((h) => !h.lifecycle?.endOfSaleAt && !h.lifecycle?.endOfSupportAt && !/em linha/i.test(h.lifecycle?.note ?? "")).length;
  const unverified = p.sources.filter((s) => !s.accessedAt).length;
  const oldest = p.sources.map((s) => s.accessedAt).filter(Boolean).sort()[0];
  return { noDate, unverified, oldest };
};

/** Prioridade: rascunho, modelos sem data, fontes não conferidas e conferência mais antiga. */
function priority(p: FamilyPack) {
  const g = gaps(p);
  return (p.status === "draft" ? 100 : 0) + g.noDate * 3 + g.unverified * 5 + (g.oldest ? 0 : 20);
}

function batch(): FamilyPack[] {
  const ranked = [...PACKS].sort((a, b) => priority(b) - priority(a) || a.id.localeCompare(b.id));
  const day = Math.floor(Date.parse(`${today}T00:00:00Z`) / 86_400_000);
  const rounds = Math.ceil(ranked.length / size);
  const start = (day % rounds) * size;
  return ranked.slice(start, start + size);
}

function familyBlock(p: FamilyPack) {
  const g = gaps(p);
  const out = [
    `### ${p.name} (\`${p.id}\`)`,
    `${p.vendorName}, ${CATEGORY_NAME[p.category]}${p.line ? `, linha ${p.line}` : ""}. Situação: **${p.status === "validated" ? "validado" : "rascunho"}**. Arquivo: procure \`id: "${p.id}"\` em \`src/packs\`.`,
    "",
    `Fontes (${p.sources.length}, ${g.unverified} sem data de consulta):`,
    ...p.sources.map((s) => `- ${s.title}: ${s.url}${s.accessedAt ? ` (consultada em ${s.accessedAt})` : " (não conferida)"}`),
    "",
  ];
  if (p.hardware.length) {
    out.push(`Modelos (${p.hardware.length}, ${g.noDate} sem data):`, "", "| Modelo | Fim de venda | Fim de suporte | Sucessor | Nota |", "| --- | --- | --- | --- | --- |");
    for (const h of p.hardware) {
      const l = h.lifecycle;
      out.push(`| ${h.model} | ${l?.endOfSaleAt ?? "-"} | ${l?.endOfSupportAt ?? "-"} | ${h.successors?.map((s) => s.sku).join(", ") ?? "-"} | ${(l?.note ?? "").replace(/\|/g, "/")} |`);
    }
    out.push("");
  }
  out.push(`Níveis: ${p.tiers.map((t) => t.name).join(", ")}. SKUs cadastrados: ${p.skus.length}.`, "");
  return out.join("\n");
}

const family = opt("family");
const list = family ? PACKS.filter((p) => p.id === family) : args.includes("--all") ? PACKS : batch();

const totals = {
  families: PACKS.length,
  validated: PACKS.filter((p) => p.status === "validated").length,
  models: PACKS.reduce((s, p) => s + p.hardware.length, 0),
  noDate: PACKS.reduce((s, p) => s + gaps(p).noDate, 0),
  unverified: PACKS.reduce((s, p) => s + gaps(p).unverified, 0),
};

console.log(`# Auditoria do catálogo (${today})

${totals.families} famílias (${totals.validated} validadas), ${totals.models} modelos (${totals.noDate} sem data de fim de venda ou suporte), ${totals.unverified} fontes ainda não conferidas.

## ${family ? "Família pedida" : args.includes("--all") ? "Todas as famílias" : `Lote do dia (${list.length} famílias)`}

${list.map(familyBlock).join("\n")}`);
