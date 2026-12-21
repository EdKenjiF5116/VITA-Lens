import type { FamilyPack, HardwareModel, Lifecycle, SkuRecord, Source } from "@/domain/types";
import { attachedQuestions } from "./common";
import { addMonths } from "@/lib/dates";

const ACCESSED = "2026-12-07";

const sources: Source[] = [
  {
    id: "wg-eol",
    title: "End of Life Policy",
    publisher: "WatchGuard",
    url: "https://www.watchguard.com/wgrd-trust-center/end-of-life-policy",
    accessedAt: "2026-12-21",
    official: true,
  },
  {
    id: "wg-services",
    title: "Security Services (comparativo Basic Security e Total Security)",
    publisher: "WatchGuard",
    url: "https://www.watchguard.com/wgrd-products/security-services",
    accessedAt: ACCESSED,
    official: true,
  },
  {
    id: "wg-skus-resellers",
    title: "Listagens de revendas (WGT45351, WGT45353, WGT49341)",
    publisher: "Revendas (firewalls.com, bosspacific.com.au)",
    url: "https://www.firewalls.com/licensing/watchguard-firewalls/watchguard-firebox-t45.html",
    accessedAt: ACCESSED,
    official: false,
  },
];

const features = [
  { id: "ips", name: "Intrusion Prevention (IPS)", tiers: ["bss", "tss"], sourceIds: ["wg-services"] },
  { id: "app-control", name: "Application Control", tiers: ["bss", "tss"], sourceIds: ["wg-services"] },
  { id: "webblocker", name: "WebBlocker (filtro web)", tiers: ["bss", "tss"], sourceIds: ["wg-services"] },
  { id: "spamblocker", name: "spamBlocker", tiers: ["bss", "tss"], sourceIds: ["wg-services"] },
  { id: "gateway-av", name: "Gateway AntiVirus", tiers: ["bss", "tss"], sourceIds: ["wg-services"] },
  { id: "network-discovery", name: "Network Discovery", tiers: ["bss", "tss"], sourceIds: ["wg-services"] },
  { id: "apt-blocker", name: "APT Blocker (sandbox)", tiers: ["tss"], sourceIds: ["wg-services"] },
  { id: "dnswatch", name: "DNSWatch", tiers: ["tss"], sourceIds: ["wg-services"] },
  { id: "intelligentav", name: "IntelligentAV", tiers: ["tss"], description: "Não disponível em T20, T25, T35-R e T115-W.", sourceIds: ["wg-services"] },
  { id: "threatsync", name: "ThreatSync (XDR)", tiers: ["tss"], needsService: true, sourceIds: ["wg-services"] },
  { id: "edr-core", name: "EDR Core", tiers: ["tss"], needsService: true, sourceIds: ["wg-services"] },
  { id: "log-365", name: "Retenção de logs de 365 dias na WatchGuard Cloud", tiers: ["tss"], sourceIds: ["wg-services"] },
  { id: "gold-support", name: "Suporte Gold 24x7", tiers: ["tss"], sourceIds: ["wg-services"] },
];

/** Assinaturas renováveis são vendidas, em geral, até um ano antes do fim de vida. */
function eol(endOfSaleAt: string, endOfSupportAt: string): Lifecycle {
  return {
    endOfSaleAt,
    endOfSupportAt,
    lastRenewalAt: addMonths(endOfSupportAt, -12),
    sourceIds: ["wg-eol"],
    status: "validated",
    note: "Última renovação calculada pela política: assinaturas renováveis até um ano antes do fim de vida.",
  };
}
const ACTIVE: Lifecycle = { sourceIds: ["wg-eol"], status: "validated", note: "Modelo fora da lista de fim de vida consultada." };
const s = (model: string, note?: string) => ({ model, sku: `FIREBOX-${model}`, note: note ?? "Caminho de migração indicado pela WatchGuard.", status: "validated" as const });
const s2 = (a: string, b: string) => [s(a), s(b, `Alternativa indicada pela WatchGuard (${a} ou ${b}).`)];

const hw = (model: string, description: string, lifecycle: Lifecycle, successors?: HardwareModel["successors"]): HardwareModel => ({ model, skus: [`FIREBOX-${model}`], description, lifecycle, successors });

const hardware: HardwareModel[] = [
  // Linha atual (lançada a partir de out/2025)
  ...["T125", "T125-W", "T145", "T145-W", "T175", "T185"].map((m) => hw(m, `Firebox ${m.replace("-W", " com Wi-Fi")}`, ACTIVE)),
  hw("T115-W", "Firebox T115 com Wi-Fi", ACTIVE),
  ...["M295", "M395", "M495", "M595", "M695", "M4850", "M5850"].map((m) => hw(m, `Firebox ${m} (rack)`, ACTIVE)),
  hw("M4800", "Firebox M4800 (rack)", ACTIVE),
  hw("M5800", "Firebox M5800 (rack)", ACTIVE),
  // Fim de venda anunciado (fim de vida em 2031)
  hw("T25", "Firebox T25", eol("2025-12-01", "2031-07-01"), [s("T125")]),
  hw("T25-W", "Firebox T25 com Wi-Fi", eol("2026-04-01", "2031-07-01"), [s("T125-W")]),
  hw("T45", "Firebox T45", eol("2025-04-01", "2031-07-01"), [s("T145")]),
  hw("T45-POE", "Firebox T45 com PoE", eol("2026-04-01", "2031-07-01"), [s("T145")]),
  hw("T45-W-POE", "Firebox T45 com Wi-Fi e PoE", eol("2026-02-01", "2031-07-01"), [s("T145-W")]),
  hw("T85-POE", "Firebox T85 com PoE", eol("2025-10-01", "2031-07-01"), [s("T185")]),
  hw("M290", "Firebox M290", eol("2026-08-01", "2031-07-01"), [s("M295")]),
  hw("M590", "Firebox M590", eol("2026-06-01", "2031-07-01"), [s("M495")]),
  hw("M690", "Firebox M690", eol("2026-06-01", "2031-07-01"), s2("M595", "M695")),
  // Fim de vida entre 2027 e 2028
  hw("T15", "Firebox T15", eol("2022-03-01", "2027-03-01"), [s("T115-W")]),
  hw("T15-W", "Firebox T15 com Wi-Fi", eol("2022-03-01", "2027-03-01"), [s("T115-W")]),
  hw("T35-R", "Firebox T35-R (robusto)", eol("2023-07-01", "2027-03-01"), s2("T125", "T145")),
  hw("T35-DW", "Firebox T35-DW", eol("2023-07-01", "2027-03-01"), s2("T125-W", "T145-W")),
  hw("T20", "Firebox T20", eol("2023-07-01", "2028-07-01"), s2("T115-W", "T125")),
  hw("T20-W", "Firebox T20 com Wi-Fi", eol("2023-07-01", "2028-07-01"), s2("T115-W", "T125-W")),
  hw("T40", "Firebox T40", eol("2023-07-01", "2028-07-01"), s2("T125", "T145")),
  hw("T40-W", "Firebox T40 com Wi-Fi", eol("2023-07-01", "2028-07-01"), s2("T125-W", "T145-W")),
  hw("T80", "Firebox T80", eol("2023-07-01", "2028-07-01"), s2("T175", "T185")),
  hw("M270", "Firebox M270", eol("2023-07-01", "2028-07-01"), [s("M295")]),
  hw("M370", "Firebox M370", eol("2023-07-01", "2028-07-01"), s2("M295", "M395")),
  hw("M470", "Firebox M470", eol("2023-07-01", "2028-07-01"), s2("M395", "M495")),
  hw("M570", "Firebox M570", eol("2023-07-01", "2028-07-01"), s2("M495", "M595")),
  hw("M670", "Firebox M670", eol("2023-07-01", "2028-07-01"), s2("M595", "M695")),
  hw("M4600", "Firebox M4600", eol("2023-05-01", "2028-05-01"), s2("M695", "M4850")),
  hw("M5600", "Firebox M5600", eol("2025-06-01", "2028-05-01"), s2("M4850", "M5850")),
  // Fora de suporte
  hw("T35", "Firebox T35", eol("2021-07-17", "2025-12-31"), s2("T125", "T145")),
  hw("T35-W", "Firebox T35 com Wi-Fi", eol("2020-12-31", "2025-12-31"), s2("T125-W", "T145-W")),
  hw("T55", "Firebox T55", eol("2020-12-31", "2025-12-31"), s2("T125", "T145")),
  hw("T55-W", "Firebox T55 com Wi-Fi", eol("2021-09-30", "2025-12-31"), s2("T125-W", "T145-W")),
  hw("T70", "Firebox T70", eol("2021-09-30", "2025-12-31"), s2("T145", "T185")),
  ...["T10", "T10-W", "T30", "T30-W", "T50", "T50-W", "M200", "M300", "M400", "M500"].map((m) => hw(m, `Firebox ${m} (linha antiga)`, eol("2020-04-01", "2023-06-30"))),
  hw("T10-D", "Firebox T10-D (linha antiga)", eol("2019-11-01", "2024-11-01")),
  hw("M440", "Firebox M440 (linha antiga)", eol("2019-11-01", "2024-11-01")),
];

const base = { vendor: "watchguard" as const, familyId: "watchguard-firebox" };

const skus: SkuRecord[] = [
  ...hardware.map<SkuRecord>((h) => ({
    ...base,
    sku: h.skus[0],
    aliases: [`FIREBOX ${h.model}`],
    category: "HARDWARE",
    kind: "hardware",
    model: h.model,
    description: h.description,
    status: "validated",
    sourceIds: ["wg-eol"],
  })),
  { ...base, sku: "WGT45351", category: "SECURITY_SERVICE", kind: "bundle", tierId: "tss", serviceKey: "protection", model: "T45", termMonths: 12, renewal: true, description: "Total Security Suite, renovação 1 ano, Firebox T45", status: "draft", sourceIds: ["wg-skus-resellers"] },
  { ...base, sku: "WGT45353", category: "SECURITY_SERVICE", kind: "bundle", tierId: "tss", serviceKey: "protection", model: "T45", termMonths: 36, renewal: true, description: "Total Security Suite, renovação 3 anos, Firebox T45", status: "draft", sourceIds: ["wg-skus-resellers"] },
  { ...base, sku: "WGT49341", category: "SECURITY_SERVICE", kind: "bundle", tierId: "bss", serviceKey: "protection", model: "T45-CW", termMonths: 12, renewal: true, description: "Basic Security Suite, renovação 1 ano, Firebox T45-CW", status: "draft", sourceIds: ["wg-skus-resellers"] },
];

const RENEWAL: Record<string, Record<string, Record<number, string>>> = {
  T45: { tss: { 12: "WGT45351", 36: "WGT45353" } },
  "T45-CW": { bss: { 12: "WGT49341" } },
};

/**
 * Padrão inferido dos part numbers de renovação da linha T: WGT + modelo (2 dígitos)
 * + suíte (34 = Basic, 35 = Total) + prazo (1 = 1 ano, 3 = 3 anos).
 * Confirmado só para T45 e T45-CW; demais modelos ficam como rascunho.
 */
const MODEL_DIGITS: Record<string, string> = { "49": "T45-CW" };
function parseWg(sku: string) {
  const m = /^WGT(\d{2})(34|35)([13])$/.exec(sku);
  if (!m) return null;
  const model = MODEL_DIGITS[m[1]] ?? `T${m[1]}`;
  const tierId = m[2] === "34" ? "bss" : "tss";
  const termMonths = m[3] === "1" ? 12 : 36;
  return { model, tierId, termMonths };
}

export const watchguardFirebox: FamilyPack = {
  id: "watchguard-firebox",
  vendor: "watchguard",
  vendorName: "WatchGuard",
  name: "WatchGuard Firebox",
  technology: "Firewall (UTM/NGFW)",
  category: "security",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "firewall", plural: "firewalls" },
  tiers: [
    { id: "support", name: "Standard Support", rank: 1 },
    { id: "bss", name: "Basic Security Suite", rank: 2 },
    { id: "tss", name: "Total Security Suite", rank: 3 },
  ],
  features,
  hardware,
  skus,
  parseSku: (sku) => {
    const p = parseWg(sku);
    if (!p) return null;
    return {
      ...base,
      sku,
      category: "SECURITY_SERVICE",
      kind: "bundle",
      tierId: p.tierId,
      serviceKey: "protection",
      model: p.model,
      termMonths: p.termMonths,
      renewal: true,
      description: `${p.tierId === "tss" ? "Total Security Suite" : "Basic Security Suite"}, renovação ${p.termMonths / 12} ${p.termMonths === 12 ? "ano" : "anos"}, Firebox ${p.model} (padrão inferido)`,
      status: "draft",
      sourceIds: ["wg-skus-resellers"],
    };
  },
  renewalSku: ({ tierId, termMonths, model }) => {
    if (!model) return null;
    const known = RENEWAL[model]?.[tierId]?.[termMonths];
    if (known) return known;
    const digits = /^T(\d{2})$/.exec(model)?.[1];
    if (!digits || !["bss", "tss"].includes(tierId) || ![12, 36].includes(termMonths)) return null;
    return `WGT${digits}${tierId === "bss" ? "34" : "35"}${termMonths === 12 ? "1" : "3"}`;
  },
  supportedTerms: [12, 36],
  questions: attachedQuestions({ features, haHelp: "Informe quantas unidades atuam como secundárias em cluster." }),
  rules: [
    { id: "WG-01", name: "Renovação até um ano antes do fim de vida", description: "Assinaturas renováveis são vendidas, em geral, até um ano antes do EOL. Suporte e serviços não passam do EOL e não há co-term no último ano.", sourceIds: ["wg-eol"] },
    { id: "WG-02", name: "Fim de vida até cinco anos após fim de venda", description: "O EOL acontece em geral até cinco anos depois do fim de venda, com anúncio pelo menos 60 dias antes.", sourceIds: ["wg-eol"] },
  ],
  hints: {
    lifecycle: "Pela política da WatchGuard, assinaturas renováveis são vendidas em geral até um ano antes do fim de vida.",
  },
  sources,
  status: "validated",
  validatedAt: ACCESSED,
  validatedBy: "Pacote inicial VITA Lens",
  notes: [
    "Ciclo de vida e conteúdo das suítes validados em páginas oficiais. Em 2025-2026 a WatchGuard anunciou fim de venda de T25, T45, T85, M290, M590 e M690, com a nova linha T125/T145/T175/T185 e M295 a M695.",
    "M4800 e M5800 seguem sem data na página de fim de vida consultada.",
    "Part numbers de renovação confirmados só para T45 e T45-CW. Os demais seguem um padrão inferido e ficam como rascunho.",
  ],
};
