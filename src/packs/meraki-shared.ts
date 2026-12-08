import type { FamilyContext, FamilyPack, Finding, HardwareModel, Lifecycle, PendingQuestion, SkuRecord, Source, Successor, Category } from "@/domain/types";

/**
 * Base comum dos pacotes Meraki que licenciam por modelo de equipamento
 * (MX, Z, MS, MG). Fontes, datas de EOL e a fábrica de pacotes ficam aqui
 * para que MX, MS e MG sigam as mesmas regras de co-term.
 */

export const MERAKI_VALIDATED = "2026-12-07";

/** Linha Cisco Meraki: selecionada como um item só. */
export const MERAKI_LINE = "cisco-meraki";

export const MERAKI_SOURCES: Record<string, Source> = {
  eol: {
    id: "meraki-eol-2026",
    title: "Meraki End-of-Life (EOL) Products and Dates",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/Platform_Management/Product_Information/End-of-Life_Notices/Meraki_End-of-Life_(EOL)_Products_and_Dates",
    accessedAt: MERAKI_VALIDATED,
    official: true,
  },
  coterm: {
    id: "meraki-coterm-2026",
    title: "Co-Termination Licensing",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/Platform_Management/Product_Information/Meraki_Licensing/Co-Termination_Licensing",
    accessedAt: MERAKI_VALIDATED,
    official: true,
  },
  faq: {
    id: "meraki-licensing-faq",
    title: "General Licensing FAQs",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/Platform_Management/Product_Information/Meraki_Licensing/General_Licensing_Information/General_Licensing_FAQs",
    accessedAt: MERAKI_VALIDATED,
    official: true,
  },
  subscriptionSkus: {
    id: "meraki-subscription-skus",
    title: "Subscription - Licensing SKUs",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/Platform_Management/Product_Information/Meraki_Licensing/Subscription_Licensing/Subscription_-_Licensing_SKUs",
    accessedAt: MERAKI_VALIDATED,
    official: true,
  },
  merakiSubEol: {
    id: "meraki-sub-ato-eol",
    title: "End-of-Sale and End-of-Life Announcement for the Meraki Subscription ATO",
    publisher: "Cisco",
    url: "https://www.cisco.com/c/en/us/products/collateral/wireless/meraki-cloud-managed-sensors/meraki-subscription-ato-eol.html",
    accessedAt: MERAKI_VALIDATED,
    official: true,
    note: "MERAKI-SUB: fim de venda em 19/11/2026 e fim de suporte em 30/11/2029. Novas assinaturas vão para a Cisco Networking Subscription.",
  },
};

export const EOL = MERAKI_SOURCES.eol.id;

/** Ciclo de vida da página oficial de EOL (datas AAAA-MM-DD). */
export function eol(announcedAt: string | undefined, endOfSaleAt: string | undefined, endOfSupportAt: string, note?: string): Lifecycle {
  return { announcedAt, endOfSaleAt, endOfSupportAt, sourceIds: [EOL], status: "validated", note };
}

export const MERAKI_ACTIVE: Lifecycle = {
  sourceIds: [EOL],
  status: "validated",
  note: "Sem anúncio de fim de venda na página oficial de EOL consultada em dez/2026.",
};

/** Sugestão de sucessor do pacote. Sempre rascunho: precisa de validação técnica. */
export function succ(model: string, sku: string, note?: string): Successor {
  return { model, sku, note: note ?? "Sugestão do pacote. Validar portas, PoE e desempenho com o especialista.", status: "draft" };
}

export const termLabel = (m: number) => (m < 12 ? `${m} meses` : `${m / 12} ${m === 12 ? "ano" : "anos"}`);

/** Lê o prazo de SKUs Meraki: 1Y, 1YR, 3Y, 3YR, 10YR... */
export function termFrom(code: string): number | undefined {
  const m = /^(\d{1,2})(?:Y|YR)$/.exec(code);
  return m ? Number(m[1]) * 12 : undefined;
}

export interface MerakiHardware extends HardwareModel {
  /** Termos disponíveis para a licença co-term deste modelo, em meses. */
  terms?: number[];
}

export interface ParsedLicense {
  model: string;
  tierId: string;
  termMonths?: number;
  description: string;
  status?: "validated" | "draft";
  sourceIds?: string[];
}

interface AttachedSpec {
  id: string;
  name: string;
  technology: string;
  category: Category;
  unit: { singular: string; plural: string };
  coverageLabel: string;
  tiers: FamilyPack["tiers"];
  features: FamilyPack["features"];
  hardware: MerakiHardware[];
  /** Descrição do hardware no catálogo, a partir do modelo. */
  hardwareLabel: (h: MerakiHardware) => string;
  /** SKU canônico de licença co-term para renovação. */
  licenseSku: (model: string, tierId: string, termMonths: number) => string | null;
  /** Reconhece SKUs de licença por padrão. */
  parseLicense: (sku: string) => ParsedLicense | null;
  /** SKUs que não se prendem a um modelo (assinatura por classe, add-ons). */
  extraSkus?: SkuRecord[];
  licenseSourceIds: string[];
  supportedTerms: number[];
  questions: FamilyPack["questions"];
  rules: FamilyPack["rules"];
  hints?: FamilyPack["hints"];
  sources: Source[];
  notes?: string[];
  /** Modelos que podem ter edição diferente do resto da organização (ex.: Z no MX). */
  editionExempt?: (model: string) => boolean;
  extraRules?: FamilyPack["extraRules"];
}

/** Variações de part number que aparecem em listas de clientes: com e sem -HW, -NA/-WW. */
function hardwareAliases(sku: string): string[] {
  const out = new Set<string>();
  const base = sku.replace(/-HW(-NA|-WW)?$/, "").replace(/-(NA|WW)$/, "");
  out.add(base);
  out.add(`${base}-HW`);
  out.delete(sku);
  return [...out];
}

/**
 * Fábrica de pacotes Meraki por modelo. Gera os SKUs de hardware, reconhece
 * licenças por padrão e aplica a regra de edição única por organização co-term.
 */
export function merakiAttachedPack(spec: AttachedSpec): FamilyPack {
  const base = { vendor: "cisco" as const, familyId: spec.id };
  const modelSet = new Set(spec.hardware.map((h) => h.model));

  const hardwareSkus: SkuRecord[] = spec.hardware.flatMap((h) =>
    h.skus.map<SkuRecord>((sku, idx) => ({
      ...base,
      sku,
      aliases: idx === 0 ? hardwareAliases(sku).filter((a) => !spec.hardware.some((o) => o.skus.includes(a))) : hardwareAliases(sku).filter((a) => a !== h.model && !spec.hardware.some((o) => o.skus.includes(a))),
      category: "HARDWARE",
      kind: "hardware",
      model: h.model,
      description: spec.hardwareLabel(h),
      status: h.lifecycle?.status ?? "validated",
      sourceIds: h.lifecycle?.sourceIds ?? [EOL],
    })),
  );
  // Um alias não pode apontar para dois equipamentos diferentes.
  const seen = new Map<string, number>();
  for (const r of hardwareSkus) for (const a of [r.sku, ...(r.aliases ?? [])]) seen.set(a, (seen.get(a) ?? 0) + 1);
  for (const r of hardwareSkus) r.aliases = (r.aliases ?? []).filter((a) => seen.get(a) === 1);

  const editionRule = spec.rules.find((r) => /-02$/.test(r.id));

  const extraRules = (ctx: FamilyContext): { findings: Finding[]; pending: PendingQuestion[] } => {
    const findings: Finding[] = [];
    const pending: PendingQuestion[] = [];
    const lic = ctx.licenseItems.filter((i) => i.record?.kind === "base" && i.record.tierId && i.model && !spec.editionExempt?.(i.model));
    const tiers = new Set(lic.map((i) => i.record!.tierId!));
    if (tiers.size > 1 && editionRule) {
      const names = [...tiers].map((t) => spec.tiers.find((x) => x.id === t)?.name ?? t);
      findings.push({
        key: `${spec.id}:${editionRule.id}`,
        familyId: spec.id,
        dimension: "coverage",
        verdict: "INCONSISTENT",
        severity: "attention",
        title: `Edições diferentes de ${spec.name} na mesma lista`,
        explanation: `${editionRule.description} A lista traz ${names.join(" e ")}, o que indica mais de uma organização ou um pedido que não se aplica como está.`,
        recommendation: { type: "MANUAL_REVIEW", text: "Confirmar quantas organizações existem e qual edição cada uma usa." },
        affected: lic.map((i) => i.effectiveSku),
        rule: { id: editionRule.id, name: editionRule.name },
        evidence: [{ label: "Edições encontradas", value: names.join(", "), origin: "documented" }],
        sourceIds: editionRule.sourceIds,
        confidence: "high",
      });
    }
    const more = spec.extraRules?.(ctx);
    if (more) {
      findings.push(...more.findings);
      pending.push(...more.pending);
    }
    return { findings, pending };
  };

  return {
    id: spec.id,
    vendor: "cisco",
    vendorName: "Cisco",
    name: spec.name,
    technology: spec.technology,
    category: spec.category,
    line: MERAKI_LINE,
    metric: "HARDWARE_ATTACHED",
    unit: spec.unit,
    coterm: true,
    coverageLabel: spec.coverageLabel,
    tiers: spec.tiers,
    features: spec.features,
    hardware: spec.hardware,
    skus: [...hardwareSkus, ...(spec.extraSkus ?? [])],
    parseSku: (sku) => {
      const p = spec.parseLicense(sku);
      if (!p) return null;
      return {
        ...base,
        sku,
        category: "LICENSE",
        kind: "base",
        tierId: p.tierId,
        termMonths: p.termMonths,
        model: modelSet.has(p.model) ? p.model : p.model,
        serviceKey: "protection",
        description: p.description,
        status: p.status ?? (modelSet.has(p.model) ? "validated" : "draft"),
        sourceIds: p.sourceIds ?? spec.licenseSourceIds,
      };
    },
    renewalSku: ({ tierId, termMonths, model }) => (model ? spec.licenseSku(model, tierId, termMonths) : null),
    supportedTerms: spec.supportedTerms,
    questions: spec.questions,
    rules: spec.rules,
    hints: spec.hints,
    extraRules,
    sources: spec.sources,
    status: "validated",
    validatedAt: MERAKI_VALIDATED,
    validatedBy: "Pacote VITA Lens (fontes oficiais Meraki)",
    notes: spec.notes,
  };
}
