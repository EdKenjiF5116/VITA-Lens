import type { Category, Feature, FamilyPack, HardwareModel, LicenseMetric, Lifecycle, RecordStatus, SkuRecord, Source, Successor, Tier, VendorId } from "@/domain/types";
import { attachedQuestions, unitQuestions, userQuestions } from "./common";

/**
 * Ferramentas para montar pacotes com a mesma estrutura. Usada pelas famílias
 * de portfólio (Catalyst, Nexus, ISE, FortiSwitch, Prisma Access...).
 */

export const PORTFOLIO_DATE = "2026-12-08";

/* ---------- Ciclo de vida ---------- */

export function life(sourceIds: string[], d: { ann?: string; eos?: string; lr?: string; eost?: string; note?: string; status?: RecordStatus }): Lifecycle {
  return { announcedAt: d.ann, endOfSaleAt: d.eos, lastRenewalAt: d.lr, endOfSupportAt: d.eost, sourceIds, status: d.status ?? "validated", note: d.note };
}

/** Modelo em linha, sem anúncio de fim de venda na fonte consultada. */
export const inLine = (sourceIds: string[], note = "Em linha, sem anúncio de fim de venda conhecido (dez/2026).") => life(sourceIds, { note, status: "draft" });

/** Sem data carregada: o motor trata como "ciclo de vida não confirmado". */
export const noDates = (sourceIds: string[], note = "Datas de fim de venda e de suporte não carregadas. Consultar o aviso do fabricante.") => life(sourceIds, { note, status: "draft" });

export const to = (model: string, sku = model, note?: string, status: RecordStatus = "draft"): Successor => ({
  model,
  sku,
  note: note ?? (status === "validated" ? "Migração indicada pelo fabricante." : "Sugestão do pacote. Validar portas, desempenho e recursos com o especialista."),
  status,
});

/* ---------- Recursos e níveis ---------- */

export const tier = (id: string, name: string, rank: number, description?: string): Tier => ({ id, name, rank, description });
export const feat = (id: string, name: string, tiers: string[], sourceIds: string[], extra: Partial<Feature> = {}): Feature => ({ id, name, tiers, sourceIds, ...extra });

export const years = (m: number) => `${m / 12} ${m === 12 ? "ano" : "anos"}`;

/* ---------- Fábrica ---------- */

export interface FamilySpec {
  id: string;
  vendor: VendorId;
  vendorName: string;
  name: string;
  technology: string;
  category: Category;
  line?: string;
  metric: LicenseMetric;
  unit: { singular: string; plural: string };
  coterm?: boolean;
  tiers: Tier[];
  addons?: Tier[];
  coverageLabel?: string;
  haSharesLicense?: boolean;
  features: Feature[];
  hardware?: HardwareModel[];
  /** Gera SKUs de hardware a partir de `hardware` (padrão: sim). */
  hardwareSkus?: boolean;
  skus?: SkuRecord[];
  parseSku?: FamilyPack["parseSku"];
  renewalSku?: FamilyPack["renewalSku"];
  supportedTerms?: number[];
  rules: FamilyPack["rules"];
  hints?: FamilyPack["hints"];
  extraRules?: FamilyPack["extraRules"];
  sources: Source[];
  status: RecordStatus;
  validatedBy?: string;
  notes?: string[];
  /** Textos das perguntas padrão. */
  haHelp?: string;
  activeHelp?: string;
  sparesHelp?: string;
  registeredHelp?: string;
  questions?: FamilyPack["questions"];
}

export function defineFamily(s: FamilySpec): FamilyPack {
  const hardware = s.hardware ?? [];
  const hwSkus: SkuRecord[] =
    s.hardwareSkus === false
      ? []
      : hardware.flatMap((h) =>
          h.skus.map<SkuRecord>((sku) => ({
            vendor: s.vendor,
            familyId: s.id,
            sku,
            aliases: sku !== h.model && !hardware.some((o) => o.skus.includes(h.model)) && h.skus[0] === sku ? [h.model] : undefined,
            category: "HARDWARE",
            kind: "hardware",
            model: h.model,
            description: `${h.model}: ${h.description}`,
            status: h.lifecycle?.status ?? s.status,
            sourceIds: h.lifecycle?.sourceIds ?? [s.sources[0].id],
          })),
        );
  const questions =
    s.questions ??
    (s.metric === "PER_USER"
      ? userQuestions(s.features, s.registeredHelp ?? "Usuários cadastrados no console do produto.")
      : s.metric === "HARDWARE_ATTACHED"
        ? attachedQuestions({ features: s.features, haHelp: s.haHelp ?? "Informe quantas unidades são secundárias de um par em alta disponibilidade.", activeHelp: s.activeHelp })
        : unitQuestions({ unitSingular: s.unit.singular, unitPlural: s.unit.plural, features: s.features, sparesHelp: s.sparesHelp }));
  return {
    id: s.id,
    vendor: s.vendor,
    vendorName: s.vendorName,
    name: s.name,
    technology: s.technology,
    category: s.category,
    line: s.line,
    metric: s.metric,
    unit: s.unit,
    coterm: s.coterm,
    tiers: s.tiers,
    addons: s.addons,
    coverageLabel: s.coverageLabel,
    haSharesLicense: s.haSharesLicense,
    features: s.features,
    hardware,
    skus: [...hwSkus, ...(s.skus ?? [])],
    parseSku: s.parseSku,
    renewalSku: s.renewalSku ?? (() => null),
    supportedTerms: s.supportedTerms ?? [12, 36, 60],
    questions,
    rules: s.rules,
    hints: s.hints,
    extraRules: s.extraRules,
    sources: s.sources,
    status: s.status,
    validatedAt: PORTFOLIO_DATE,
    validatedBy: s.validatedBy ?? (s.status === "validated" ? "Pacote VITA Lens (fontes oficiais)" : "Pacote VITA Lens (rascunho: conferir no guia de pedidos do fabricante)"),
    notes: s.notes,
  };
}

/** Registro de SKU de licença ou serviço com os campos comuns já preenchidos. */
export function rec(vendor: VendorId, familyId: string, sku: string, r: Omit<SkuRecord, "vendor" | "familyId" | "sku" | "status" | "sourceIds"> & { status?: RecordStatus; sourceIds: string[] }): SkuRecord {
  return { vendor, familyId, sku, status: r.status ?? "draft", ...r };
}

/* ---------- Suporte Cisco (Smart Net, Solution Support) ---------- */

export const CISCO_SERVICE_LEVELS: Record<string, { tierId: string; name: string }> = {
  SNT: { tierId: "snt", name: "Smart Net Total Care 8x5xNBD" },
  SNTE: { tierId: "snt", name: "Smart Net Total Care 8x5x4" },
  SNTP: { tierId: "sntp", name: "Smart Net Total Care 24x7x4" },
  S2P: { tierId: "s2p", name: "Smart Net Total Care 24x7x2" },
  OSP: { tierId: "osp", name: "Smart Net Total Care Onsite 24x7x4" },
  OS: { tierId: "osp", name: "Smart Net Total Care Onsite 8x5xNBD" },
  C2P: { tierId: "osp", name: "Smart Net Total Care Onsite 24x7x2" },
  SSSNT: { tierId: "sss", name: "Solution Support 8x5xNBD" },
  SSSNP: { tierId: "sss", name: "Solution Support 24x7x4" },
  SSC2P: { tierId: "sss", name: "Solution Support Onsite 24x7x2" },
  SSCS: { tierId: "sss", name: "Solution Support para software" },
  ECMU: { tierId: "swss", name: "Software Support Service (SWSS)" },
  ECMUS: { tierId: "swss", name: "Software Support Service (SWSS)" },
  SAU: { tierId: "swss", name: "Software Application Support + Upgrades" },
  SAS: { tierId: "swss", name: "Software Application Support" },
  PSRT: { tierId: "partner", name: "Partner Support Service 8x5xNBD" },
  PSUT: { tierId: "partner", name: "Partner Support Service 24x7x4" },
};

/** Lê contratos de serviço Cisco: CON-<nível>-<código do produto>. */
export function parseCiscoService(sku: string): { level: string; name: string; tierId: string; product: string } | null {
  const m = /^CON-([A-Z0-9]{2,6})-([A-Z0-9][A-Z0-9-]{2,})$/.exec(sku);
  if (!m) return null;
  const lv = CISCO_SERVICE_LEVELS[m[1]];
  if (!lv) return null;
  return { level: m[1], name: lv.name, tierId: lv.tierId, product: m[2] };
}

/* ---------- Atalhos para hardware identificado pelo nome do modelo ---------- */

/** Modelo cujo part number é o próprio nome (ex.: FS-108F, EX4400-48P). */
export const hw = (model: string, description: string, lifecycle: Lifecycle, extra: Partial<HardwareModel> = {}): HardwareModel => ({ model, skus: [model], description, lifecycle, ...extra });

type Parsed = ReturnType<NonNullable<FamilyPack["parseSku"]>>;

/** Reconhece hardware por padrão de part number e devolve o modelo de referência. */
export function hwParser(vendor: VendorId, familyId: string, re: RegExp, model: (m: RegExpExecArray) => string, label: string, sourceIds: string[]) {
  return (sku: string): Parsed => {
    const m = re.exec(sku);
    if (!m) return null;
    const mo = model(m);
    return { vendor, familyId, sku, category: "HARDWARE", kind: "hardware", model: mo, description: `${label} ${mo}`, status: "draft", sourceIds };
  };
}

/** Primeiro reconhecedor que aceitar o SKU. */
export const firstOf =
  (...parsers: ((sku: string) => Parsed)[]) =>
  (sku: string): Parsed => {
    for (const p of parsers) {
      const r = p(sku);
      if (r) return r;
    }
    return null;
  };

/* ---------- Forma compacta para famílias de portfólio ---------- */

type Pair = [id: string, name: string];

export interface QuickSpec {
  id: string;
  name: string;
  technology: string;
  category: Category;
  line?: string;
  metric: LicenseMetric;
  unit: [singular: string, plural: string];
  tiers: Pair[];
  addons?: Pair[];
  /** id, nome e níveis que incluem o recurso ("*" = todos). */
  features: [id: string, name: string, tiers: string[] | "*"][];
  hardware?: HardwareModel[];
  skus?: SkuRecord[];
  parseSku?: FamilySpec["parseSku"];
  renewalSku?: FamilySpec["renewalSku"];
  supportedTerms?: number[];
  sources: Source[];
  /** Regras do pacote: [nome, descrição]. */
  rules: [name: string, description: string][];
  status?: RecordStatus;
  notes?: string[];
  hints?: FamilySpec["hints"];
  coverageLabel?: string;
  activeHelp?: string;
  registeredHelp?: string;
  haHelp?: string;
}

/** Família descrita em poucas linhas: níveis em ordem, recursos por nível, regras e fontes. */
export function quick(base: { vendor: VendorId; vendorName: string }, q: QuickSpec): FamilyPack {
  const srcIds = q.sources.map((s) => s.id);
  const tierIds = q.tiers.map(([id]) => id);
  const prefix = q.id.split("-").slice(1).map((w) => w[0]).join("").toUpperCase().slice(0, 4) || "R";
  return defineFamily({
    ...base,
    id: q.id,
    name: q.name,
    technology: q.technology,
    category: q.category,
    line: q.line,
    metric: q.metric,
    unit: { singular: q.unit[0], plural: q.unit[1] },
    tiers: q.tiers.map(([id, name], i) => tier(id, name, i + 1)),
    addons: q.addons?.map(([id, name], i) => tier(id, name, i + 1)),
    features: q.features.map(([id, name, t]) => feat(id, name, t === "*" ? tierIds : t, [srcIds[0]])),
    hardware: q.hardware,
    skus: q.skus,
    parseSku: q.parseSku,
    renewalSku: q.renewalSku,
    supportedTerms: q.supportedTerms,
    coverageLabel: q.coverageLabel,
    rules: q.rules.map(([name, description], i) => ({ id: `${prefix}-${String(i + 1).padStart(2, "0")}`, name, description, sourceIds: srcIds })),
    hints: q.hints,
    sources: q.sources,
    status: q.status ?? "draft",
    notes: q.notes,
    activeHelp: q.activeHelp,
    registeredHelp: q.registeredHelp,
    haHelp: q.haHelp,
  });
}

/** Hardware em tupla: modelo, descrição, ciclo de vida, sucessor e SKUs (padrão: o próprio modelo). */
export const hwl = (rows: [model: string, description: string, lifecycle: Lifecycle, successor?: string | Successor, skus?: string[]][]): HardwareModel[] =>
  rows.map(([model, description, lifecycle, s, skus]) => ({ model, skus: skus ?? [model], description, lifecycle, successors: s ? [typeof s === "string" ? to(s) : s] : undefined }));

/** Fonte oficial indicada pelo fabricante; sem data de consulta até ser conferida item a item. */
export const official = (publisher: string) => (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher, url, official: true, note });
