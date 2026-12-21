import type { FamilyPack, HardwareModel, SkuRecord, Source } from "@/domain/types";
import { attachedQuestions } from "./common";

const ACCESSED = "2026-12-07";

const sources: Source[] = [
  {
    id: "pan-eol",
    title: "Hardware End-of-Life Dates",
    publisher: "Palo Alto Networks",
    url: "https://www.paloaltonetworks.com/services/support/end-of-life-announcements/hardware-end-of-life-dates",
    accessedAt: "2026-12-21",
    official: true,
  },
  {
    id: "pan-eos-announcements-hw",
    title: "End-of-Sale Announcements (hardware NGFW)",
    publisher: "Palo Alto Networks",
    url: "https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-sale",
    accessedAt: "2026-12-21",
    official: true,
    note: "PA-400 (exceto versões robustas e celulares): anúncio em 22/09/2026, fim de venda em 22/03/2027, substituta a série PA-500. PA-5450: anúncio em 22/05/2026, fim de venda em 22/11/2026, substituta a série PA-5500.",
  },
  {
    id: "pan-skus-resellers",
    title: "Listagens de revendas com part numbers PAN-PA-440 (ATP, ADVURL, HA2, BND-CORESEC)",
    publisher: "Revendas (connection.com)",
    url: "https://www.connection.com/product/palo-alto-palo-alto-networks-pa-440-advanced-threat-prevention-subscription-1-year-12-months-term-rene/pan-pa-440-atp-r/41653055",
    accessedAt: ACCESSED,
    official: false,
    note: "Padrão do part number inferido de listagens. Validar com a lista de preços.",
  },
];

const ADDONS = {
  ATP: "Advanced Threat Prevention",
  ADVURL: "Advanced URL Filtering",
  AWF: "Advanced WildFire",
  DNS: "DNS Security",
  GP: "GlobalProtect",
  SDWAN: "SD-WAN",
  PREM: "Premium Support",
} as const;

const features = [
  { id: "threat-prevention", name: "Prevenção de ameaças (IPS, antivírus, anti-spyware)", tiers: ["ATP"], sourceIds: ["pan-skus-resellers"] },
  { id: "url-filtering", name: "Filtro de URL", tiers: ["ADVURL"], sourceIds: ["pan-skus-resellers"] },
  { id: "sandbox", name: "Análise de arquivos em sandbox (WildFire)", tiers: ["AWF"], sourceIds: ["pan-skus-resellers"] },
  { id: "dns-security", name: "Segurança DNS", tiers: ["DNS"], sourceIds: ["pan-skus-resellers"] },
  { id: "gp-advanced", name: "GlobalProtect com verificação de postura (HIP)", tiers: ["GP"], description: "A VPN básica não exige assinatura. HIP e recursos avançados exigem.", sourceIds: ["pan-skus-resellers"] },
  { id: "sdwan", name: "SD-WAN", tiers: ["SDWAN"], sourceIds: ["pan-skus-resellers"] },
];

function eol(endOfSaleAt: string, endOfSupportAt: string, announcedAt?: string) {
  return { ...(announcedAt ? { announcedAt } : {}), endOfSaleAt, endOfSupportAt, sourceIds: announcedAt ? ["pan-eol", "pan-eos-announcements-hw"] : ["pan-eol"], status: "validated" as const };
}
const ACTIVE = { sourceIds: ["pan-eol"], status: "validated" as const, note: "Modelo sem linha na página de fim de vida consultada." };
const succ = (model: string, note: string) => ({ model, sku: `PAN-${model}`, note, status: "draft" as const });

const SERIES_400 = eol("2027-03-22", "2032-03-21", "2026-09-22");
const SERIES_800 = eol("2024-08-31", "2029-08-31");
const SERIES_3200 = eol("2023-08-31", "2028-08-31");
const SERIES_5200 = eol("2023-08-31", "2028-08-31");
const SERIES_7000 = eol("2025-12-31", "2030-12-31");
const OLD = (eos: string, eolAt: string) => eol(eos, eolAt);

const hw = (model: string, description: string, lifecycle: HardwareModel["lifecycle"], successors?: HardwareModel["successors"]): HardwareModel => ({ model, skus: [`PAN-${model}`], description, lifecycle, successors });

const hardware: HardwareModel[] = [
  // Em linha
  ...["PA-501", "PA-505", "PA-510", "PA-520", "PA-520-5G", "PA-540", "PA-545-POE", "PA-550", "PA-555-POE", "PA-560"].map((m) => hw(m, "NGFW de filial (série PA-500)", ACTIVE)),
  hw("PA-450R", "NGFW robusto (série PA-400R)", ACTIVE),
  hw("PA-1410", "NGFW de filial grande (série PA-1400)", ACTIVE),
  hw("PA-1420", "NGFW de filial grande (série PA-1400)", ACTIVE),
  ...["PA-3410", "PA-3420", "PA-3430", "PA-3440"].map((m) => hw(m, "NGFW de campus (série PA-3400)", ACTIVE)),
  ...["PA-5410", "PA-5420", "PA-5430", "PA-5440"].map((m) => hw(m, "NGFW de data center (série PA-5400)", ACTIVE)),
  hw("PA-7500", "NGFW modular de data center", ACTIVE),
  // Fim de venda anunciado
  hw("PA-410", "NGFW de entrada (série PA-400)", SERIES_400, [succ("PA-510", "Fabricante indica a série PA-500. Modelo exato a dimensionar.")]),
  hw("PA-415", "NGFW de entrada (série PA-400)", SERIES_400, [succ("PA-510", "Fabricante indica a série PA-500. Modelo exato a dimensionar.")]),
  hw("PA-440", "NGFW de entrada (série PA-400)", SERIES_400, [succ("PA-520", "Fabricante indica a série PA-500. Modelo exato a dimensionar.")]),
  hw("PA-445", "NGFW de entrada com PoE (série PA-400)", SERIES_400, [succ("PA-545-POE", "Fabricante indica a série PA-500. Modelo exato a dimensionar.")]),
  hw("PA-450", "NGFW de entrada (série PA-400)", SERIES_400, [succ("PA-540", "Fabricante indica a série PA-500. Modelo exato a dimensionar.")]),
  hw("PA-455", "NGFW de entrada (série PA-400)", SERIES_400, [succ("PA-550", "Fabricante indica a série PA-500. Modelo exato a dimensionar.")]),
  hw("PA-460", "NGFW de entrada (série PA-400)", SERIES_400, [succ("PA-560", "Fabricante indica a série PA-500. Modelo exato a dimensionar.")]),
  hw("PA-5450", "NGFW modular de data center (série PA-5400)", eol("2026-11-22", "2031-11-21", "2026-05-22"), [succ("PA-7500", "Fabricante indica a série PA-5500. Modelo exato a dimensionar.")]),
  hw("PA-7050", "NGFW modular de data center (série PA-7000)", SERIES_7000, [succ("PA-7500", "Fabricante indica PA-7500 ou série PA-5500.")]),
  hw("PA-7080", "NGFW modular de data center (série PA-7000)", SERIES_7000, [succ("PA-7500", "Fabricante indica PA-7500 ou série PA-5500.")]),
  hw("PA-220R", "NGFW robusto (industrial)", eol("2025-01-31", "2030-01-31"), [succ("PA-450R", "Fabricante indica a série PA-400R.")]),
  hw("PA-820", "NGFW de filial (série PA-800)", SERIES_800, [succ("PA-1410", "Fabricante indica a série PA-1400.")]),
  hw("PA-850", "NGFW de filial (série PA-800)", SERIES_800, [succ("PA-1420", "Fabricante indica a série PA-1400.")]),
  hw("PA-3220", "NGFW de campus (série PA-3200)", SERIES_3200, [succ("PA-3410", "Fabricante indica a série PA-3400.")]),
  hw("PA-3250", "NGFW de campus (série PA-3200)", SERIES_3200, [succ("PA-3420", "Fabricante indica a série PA-3400.")]),
  hw("PA-3260", "NGFW de campus (série PA-3200)", SERIES_3200, [succ("PA-3430", "Fabricante indica a série PA-3400.")]),
  hw("PA-5220", "NGFW de data center (série PA-5200)", SERIES_5200, [succ("PA-5410", "Fabricante indica as séries PA-5400 ou PA-5500.")]),
  hw("PA-5250", "NGFW de data center (série PA-5200)", SERIES_5200, [succ("PA-5420", "Fabricante indica as séries PA-5400 ou PA-5500.")]),
  hw("PA-5260", "NGFW de data center (série PA-5200)", SERIES_5200, [succ("PA-5430", "Fabricante indica as séries PA-5400 ou PA-5500.")]),
  hw("PA-5280", "NGFW de data center (série PA-5200)", SERIES_5200, [succ("PA-5440", "Fabricante indica as séries PA-5400 ou PA-5500.")]),
  hw("PA-220", "NGFW de entrada", eol("2023-01-31", "2028-01-31"), [succ("PA-510", "Fabricante indica PA-400 ou PA-500. Modelo exato a dimensionar.")]),
  // Fora de suporte
  hw("PA-3020", "NGFW de campus (série PA-3000)", OLD("2019-10-31", "2024-10-31"), [succ("PA-3410", "Fabricante indica a série PA-3400.")]),
  hw("PA-3050", "NGFW de campus (série PA-3000)", OLD("2019-10-31", "2024-10-31"), [succ("PA-3420", "Fabricante indica a série PA-3400.")]),
  hw("PA-3060", "NGFW de campus (série PA-3000)", OLD("2019-10-31", "2024-10-31"), [succ("PA-3430", "Fabricante indica a série PA-3400.")]),
  hw("PA-5020", "NGFW de data center (série PA-5000)", OLD("2019-01-31", "2024-01-31"), [succ("PA-5410", "Fabricante indica as séries PA-5400 ou PA-5500.")]),
  hw("PA-5050", "NGFW de data center (série PA-5000)", OLD("2019-01-31", "2024-01-31"), [succ("PA-5420", "Fabricante indica as séries PA-5400 ou PA-5500.")]),
  hw("PA-5060", "NGFW de data center (série PA-5000)", OLD("2019-01-31", "2024-01-31"), [succ("PA-5430", "Fabricante indica as séries PA-5400 ou PA-5500.")]),
  hw("PA-200", "NGFW de entrada (linha antiga)", OLD("2018-10-31", "2023-10-31"), [succ("PA-510", "Fabricante indica PA-400 ou PA-500.")]),
  hw("PA-500", "NGFW de entrada (linha antiga, não confundir com a série PA-500 atual)", OLD("2018-10-31", "2023-10-31"), [succ("PA-520", "Fabricante indica PA-400 ou PA-500.")]),
];

const base = { vendor: "paloalto" as const, familyId: "paloalto-ngfw", status: "draft" as const };

const SUB_CODES: Record<string, { entitlements: string[]; legacyOf?: string; label: string }> = {
  ATP: { entitlements: ["ATP"], label: ADDONS.ATP },
  TP: { entitlements: ["ATP"], legacyOf: "ATP", label: "Threat Prevention (geração anterior)" },
  ADVURL: { entitlements: ["ADVURL"], label: ADDONS.ADVURL },
  URL4: { entitlements: ["ADVURL"], legacyOf: "ADVURL", label: "PAN-DB URL Filtering (geração anterior)" },
  AWF: { entitlements: ["AWF"], label: ADDONS.AWF },
  WF: { entitlements: ["AWF"], legacyOf: "AWF", label: "WildFire (geração anterior)" },
  DNS: { entitlements: ["DNS"], label: ADDONS.DNS },
  GP: { entitlements: ["GP"], label: ADDONS.GP },
  SDWAN: { entitlements: ["SDWAN"], label: ADDONS.SDWAN },
  "BND-CORESEC": { entitlements: ["ATP", "ADVURL", "AWF", "DNS"], label: "Core Security Subscription (ATP, URL, WildFire e DNS)" },
};

function termFrom(years?: string) {
  return years ? Number(years) * 12 : 12;
}

export const paloaltoNgfw: FamilyPack = {
  id: "paloalto-ngfw",
  vendor: "paloalto",
  vendorName: "Palo Alto Networks",
  name: "Palo Alto Networks NGFW",
  technology: "Firewall (NGFW)",
  category: "security",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "firewall", plural: "firewalls" },
  tiers: [],
  addons: Object.entries(ADDONS).map(([id, name], i) => ({ id, name, rank: i + 1 })),
  features,
  hardware,
  skus: hardware.flatMap((h) =>
    h.skus.map<SkuRecord>((sku) => ({ ...base, sku, status: "validated", category: "HARDWARE", kind: "hardware", model: h.model, description: `Palo Alto ${h.model}: ${h.description}`, sourceIds: ["pan-eol"] })),
  ),
  parseSku: (sku) => {
    const support = /^PAN-SVC-PREM-(\d{3,4}(?:R|-POE|-5G)?)(?:-(\d)YR)?(-R)?$/.exec(sku);
    if (support) {
      const model = `PA-${support[1]}`;
      const termMonths = termFrom(support[2]);
      return { ...base, sku, category: "SUPPORT", kind: "support", model, termMonths, renewal: !!support[3], entitlements: ["PREM"], description: `Premium Support ${model}, ${termMonths / 12} ano(s)`, sourceIds: ["pan-skus-resellers"] };
    }
    const sub = /^PAN-(PA-\d{3,4}(?:R|-POE|-5G)?)-(BND-CORESEC|ATP|TP|ADVURL|URL4|AWF|WF|DNS|GP|SDWAN)(-HA2)?(?:-(\d)YR)?(-HA2)?(-R)?$/.exec(sku);
    if (sub) {
      const [, model, code, ha1, years, ha2, renewal] = sub;
      const info = SUB_CODES[code];
      const termMonths = termFrom(years);
      const haSecondary = !!(ha1 || ha2);
      return {
        ...base,
        sku,
        category: "SECURITY_SERVICE",
        kind: code === "BND-CORESEC" ? "bundle" : "addon",
        model,
        termMonths,
        haSecondary,
        renewal: !!renewal,
        entitlements: info.entitlements,
        legacy: info.legacyOf ? { replacedBy: sku.replace(`-${code}`, `-${info.legacyOf}`), note: `${info.label} foi substituída por ${ADDONS[info.legacyOf as keyof typeof ADDONS]}.` } : undefined,
        description: `${info.label}, ${model}${haSecondary ? ", segunda unidade de HA" : ""}, ${termMonths / 12} ano(s)`,
        sourceIds: ["pan-skus-resellers"],
      };
    }
    return null;
  },
  renewalSku: ({ tierId, termMonths, model, haSecondary }) => {
    if (!model || ![12, 36, 60].includes(termMonths)) return null;
    const years = termMonths > 12 ? `-${termMonths / 12}YR` : "";
    if (tierId === "PREM") return `PAN-SVC-PREM-${model.replace("PA-", "")}${years}-R`;
    if (!(tierId in ADDONS)) return null;
    return `PAN-${model}-${tierId}${haSecondary ? "-HA2" : ""}${years}-R`;
  },
  supportedTerms: [12, 36, 60],
  questions: attachedQuestions({
    features,
    haHelp: "A Palo Alto tem SKUs com sufixo HA2 para a segunda unidade de um par HA. Informe quantas unidades são secundárias.",
  }),
  rules: [
    { id: "PAN-01", name: "Assinaturas por equipamento", description: "Cada assinatura é contratada por firewall. A segunda unidade de um par HA pode usar SKU HA2.", sourceIds: ["pan-skus-resellers"] },
    { id: "PAN-02", name: "Fim de venda e fim de vida", description: "Datas e séries substitutas publicadas na página oficial de fim de vida de hardware. O fim de vida vem 5 anos depois do fim de venda.", sourceIds: ["pan-eol"] },
    { id: "PAN-03", name: "Série PA-400 em fim de venda", description: "PA-410, 415, 440, 445, 450, 455 e 460 saem de venda em 22/03/2027 (anúncio de 22/09/2026) e perdem suporte em 21/03/2032. Substituta: série PA-500. O aviso não vale para as versões robustas e celulares.", sourceIds: ["pan-eol", "pan-eos-announcements-hw"] },
    { id: "PAN-04", name: "PA-5450 fora de venda", description: "O PA-5450 saiu de venda em 22/11/2026 (anúncio de 22/05/2026) e tem fim de vida em 21/11/2031. A Palo Alto indica a série PA-5500 como substituta; o sucessor do pacote (PA-7500) é só uma referência de faixa.", sourceIds: ["pan-eol", "pan-eos-announcements-hw"] },
  ],
  hints: {
    ha: "Para a segunda unidade de HA existem SKUs HA2. Confirme o part number na lista de preços.",
    downgrade: "Assinatura sem uso pode sair da renovação, mas confirme dependências de política (perfis de segurança que a referenciam).",
  },
  sources,
  status: "draft",
  validatedAt: ACCESSED,
  validatedBy: "Pacote inicial VITA Lens (rascunho)",
  notes: [
    "Ciclo de vida validado na página oficial. Part numbers de assinatura seguem padrão observado em revendas e precisam de conferência.",
  ],
};
