import type { FamilyPack, HardwareModel, Lifecycle, SkuRecord, Source, Successor } from "@/domain/types";
import { attachedQuestions } from "./common";

const ACCESSED = "2026-12-07";

const sources: Source[] = [
  {
    id: "csf-compat-eol",
    title: "Cisco Secure Firewall Threat Defense Compatibility Guide (End-of-life announcements)",
    publisher: "Cisco",
    url: "https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/compatibility/threat-defense-compatibility.html",
    accessedAt: ACCESSED,
    official: true,
    note: "Fim de venda e de suporte por plataforma e modelos suportados na versão mais nova.",
  },
  {
    id: "csf-2100-eol",
    title: "End-of-Sale and End-of-Life Announcement for the Cisco Firepower 2100 Series (EOL15548)",
    publisher: "Cisco",
    url: "https://www.cisco.com/c/en/us/products/collateral/security/firepower-ngfw/firepower-2100-series-sec-app-5-yr-sub-eol.html",
    accessedAt: ACCESSED,
    official: true,
  },
  {
    id: "csf-license-pids",
    title: "License PIDs (Secure Firewall Threat Defense)",
    publisher: "Cisco Security Cloud Control",
    url: "https://docs.manage.security.cisco.com/cdfmc/r_license-pids.html",
    accessedAt: ACCESSED,
    official: true,
    note: "Formato L-<plataforma>T-<T|TM|TC|TMC>-<1Y|3Y|5Y>. Essentials vem incluído.",
  },
  {
    id: "csf-ordering-guide",
    title: "Cisco Network Security Ordering Guide",
    publisher: "Cisco",
    url: "https://www.cisco.com/c/en/us/products/collateral/security/secure-firewall/guide-c07-737902.html",
    accessedAt: ACCESSED,
    official: true,
  },
  {
    id: "csf-4100-eol",
    title: "End-of-Sale and End-of-Life Announcement for the Cisco Firepower 4100 Series Security Appliances (EOL15698, emendado)",
    publisher: "Cisco",
    url: "https://www.cisco.com/c/en/us/products/collateral/security/firepower-ngfw/firepower-4100-series-security-appliances-eol.html",
    accessedAt: "2026-12-21",
    official: true,
    note: "Anúncio em 08/07/2025. FPR4112, 4115, 4125 e 4145 (hardware e licenças): fim de venda em 06/01/2026, última entrega em 06/04/2026, fim das versões de manutenção de software em 06/01/2027, última renovação de contrato de serviço em 03/04/2030, fim das correções de vulnerabilidade e fim de suporte em 31/01/2031. As linhas de PID remetem à seção Product Migration Options, sem PID substituto na tabela.",
  },
  {
    id: "csf-4100-5y-eol",
    title: "End-of-Sale and End-of-Life Announcement for the Cisco Firepower 4100 Series Security Appliances 5 YR Subscriptions (EOL15699)",
    publisher: "Cisco",
    url: "https://www.cisco.com/c/en/us/products/collateral/security/firepower-ngfw/4100-series-appliances-5-yr-subscriptions-eol.html",
    accessedAt: "2026-12-21",
    official: true,
    note: "Anúncio em 08/07/2025. Assinaturas de 5 anos do FPR4112, 4115, 4125 e 4145 (ex.: L-FPR4115T-TMC-5Y, L-FPR4115-P-5Y): fim de venda e de alteração em 06/01/2026, suporte até 31/01/2031.",
  },
  {
    id: "csf-9300-eol",
    title: "End-of-Sale and End-of-Life Announcement for the Cisco Firepower 9300 Series Security Appliances (EOL15770)",
    publisher: "Cisco",
    url: "https://www.cisco.com/c/en/us/products/collateral/security/firepower-ngfw/firepower-9300-series-security-appliances-eol.html",
    accessedAt: "2026-12-21",
    official: true,
    note: "Anúncio em 30/09/2025. Chassi FPR-C9300 e edições FPR-9300-E/N/X-K9: fim de venda em 31/03/2026, última entrega em 29/06/2026, fim das versões de manutenção em 31/03/2027, última renovação de contrato de serviço em 26/06/2030, fim de suporte em 31/03/2031. Sem PID substituto na tabela.",
  },
];

const ADDONS = { IPS: "IPS (Threat)", MAL: "Malware Defense", URL: "URL Filtering" } as const;

const features = [
  { id: "firewall", name: "Firewall, VPN site a site e controle de aplicações (Essentials)", tiers: ["IPS", "MAL", "URL"], description: "Essentials vem incluído no equipamento.", sourceIds: ["csf-ordering-guide"] },
  { id: "ips", name: "IPS Snort com inteligência Talos", tiers: ["IPS"], sourceIds: ["csf-ordering-guide"] },
  { id: "malware", name: "Malware Defense (Secure Endpoint/AMP para rede)", tiers: ["MAL"], sourceIds: ["csf-ordering-guide"] },
  { id: "url", name: "Filtro de URL por categoria e reputação", tiers: ["URL"], sourceIds: ["csf-ordering-guide"] },
];

const COMBO: Record<string, { entitlements: (keyof typeof ADDONS)[]; label: string }> = {
  T: { entitlements: ["IPS"], label: "IPS" },
  TM: { entitlements: ["IPS", "MAL"], label: "IPS e Malware Defense" },
  TC: { entitlements: ["IPS", "URL"], label: "IPS e URL" },
  TMC: { entitlements: ["IPS", "MAL", "URL"], label: "IPS, Malware Defense e URL" },
  URL: { entitlements: ["URL"], label: "URL" },
  AMP: { entitlements: ["MAL"], label: "Malware Defense" },
  // ASA com FirePOWER Services (A = controle de aplicações, já incluído)
  TA: { entitlements: ["IPS"], label: "IPS e AVC (ASA FirePOWER)" },
  TAM: { entitlements: ["IPS", "MAL"], label: "IPS, AVC e AMP (ASA FirePOWER)" },
  TAC: { entitlements: ["IPS", "URL"], label: "IPS, AVC e URL (ASA FirePOWER)" },
  TAMC: { entitlements: ["IPS", "MAL", "URL"], label: "IPS, AVC, AMP e URL (ASA FirePOWER)" },
};

const ACTIVE: Lifecycle = { sourceIds: ["csf-compat-eol"], status: "validated", note: "Plataforma suportada na versão mais nova do Threat Defense e sem fim de venda publicado (dez/2026)." };
const eol = (endOfSaleAt: string | undefined, endOfSupportAt: string, extra: Partial<Lifecycle> = {}): Lifecycle => ({ endOfSaleAt, endOfSupportAt, sourceIds: ["csf-compat-eol"], status: "validated", ...extra });
const to = (model: string, note?: string): Successor => ({ model, sku: `${model}-NGFW-K9`, note: note ?? "Sugestão do pacote pela faixa de desempenho. Validar throughput com IPS e portas.", status: "draft" });

const FPR2100 = eol("2025-05-27", "2030-05-31", { announcedAt: "2024-11-26", sourceIds: ["csf-compat-eol", "csf-2100-eol"] });
const FPR4100_2026 = eol("2026-01-06", "2031-01-31", {
  announcedAt: "2025-07-08",
  lastRenewalAt: "2030-04-03",
  sourceIds: ["csf-4100-eol", "csf-4100-5y-eol"],
  note: "Aviso EOL15698. Última entrega em 06/04/2026; fim das versões de manutenção em 06/01/2027. Assinaturas de 5 anos fora de venda em 06/01/2026 (EOL15699). O aviso não indica PID substituto: ver a seção Product Migration Options com a Cisco.",
});
const FPR4100_OLD = eol("2020-08-31", "2025-08-31", { lastRenewalAt: "2024-08-31", note: "Último pedido de assinatura de 1 ano em 31/08/2024." });

const HW: [string, string, Lifecycle, Successor[]?, string[]?][] = [
  ["CSF220", "Secure Firewall 220 (desktop)", ACTIVE],
  ["CSF1210CE", "Secure Firewall 1210CE (desktop)", ACTIVE],
  ["CSF1210CP", "Secure Firewall 1210CP (desktop, PoE)", ACTIVE],
  ["CSF1220CX", "Secure Firewall 1220CX (desktop)", ACTIVE],
  ["CSF1230", "Secure Firewall 1230 (1U)", ACTIVE],
  ["CSF1240", "Secure Firewall 1240 (1U)", ACTIVE],
  ["CSF1250", "Secure Firewall 1250 (1U)", ACTIVE],
  ["FPR1010", "Firepower 1010 (desktop)", ACTIVE],
  ["FPR1010E", "Firepower 1010E (desktop, sem PoE)", ACTIVE],
  ["FPR1120", "Firepower 1120 (1U)", ACTIVE],
  ["FPR1140", "Firepower 1140 (1U)", ACTIVE],
  ["FPR1150", "Firepower 1150 (1U)", ACTIVE],
  ["FPR3105", "Secure Firewall 3105", ACTIVE],
  ["FPR3110", "Secure Firewall 3110", ACTIVE],
  ["FPR3120", "Secure Firewall 3120", ACTIVE],
  ["FPR3130", "Secure Firewall 3130", ACTIVE],
  ["FPR3140", "Secure Firewall 3140", ACTIVE],
  ["FPR4112", "Firepower 4112", FPR4100_2026],
  ["FPR4115", "Firepower 4115", FPR4100_2026],
  ["FPR4125", "Firepower 4125", FPR4100_2026],
  ["FPR4145", "Firepower 4145", FPR4100_2026],
  ["FPR4215", "Secure Firewall 4215", ACTIVE],
  ["FPR4225", "Secure Firewall 4225", ACTIVE],
  ["FPR4245", "Secure Firewall 4245", ACTIVE],
  ["FPR6160", "Secure Firewall 6160", ACTIVE],
  ["FPR6170", "Secure Firewall 6170", ACTIVE],
  ["FPR2110", "Firepower 2110", FPR2100, [to("FPR3105")]],
  ["FPR2120", "Firepower 2120", FPR2100, [to("FPR3110")]],
  ["FPR2130", "Firepower 2130", FPR2100, [to("FPR3120")]],
  ["FPR2140", "Firepower 2140", FPR2100, [to("FPR3130")]],
  [
    "FPR9300",
    "Firepower 9300 (chassi com módulos de segurança)",
    eol("2026-03-31", "2031-03-31", { announcedAt: "2025-09-30", lastRenewalAt: "2030-06-26", sourceIds: ["csf-9300-eol"], note: "Aviso EOL15770 (chassi FPR-C9300 e edições FPR-9300-E/N/X-K9). Última entrega em 29/06/2026; fim das versões de manutenção em 31/03/2027. O aviso não indica PID substituto." }),
    undefined,
    ["FPR-C9300-AC", "FPR-C9300-DC", "FPR-C9300-HVDC", "FPR-9300-E-K9", "FPR-9300-N-K9", "FPR-9300-X-K9"],
  ],
  ["FPR4110", "Firepower 4110", eol("2022-01-31", "2027-01-31", { lastRenewalAt: "2024-07-31", note: "Último pedido de assinatura de 3 anos em 31/07/2024." }), [to("FPR4215")]],
  ["FPR4120", "Firepower 4120", FPR4100_OLD, [to("FPR4225")]],
  ["FPR4140", "Firepower 4140", FPR4100_OLD, [to("FPR4225")]],
  ["FPR4150", "Firepower 4150", FPR4100_OLD, [to("FPR4245")]],
  ["ASA5506", "ASA 5506-X com FirePOWER (inclui 5506W-X e 5506H-X)", eol("2021-08-02", "2026-08-31"), [to("FPR1010")]],
  ["ASA5508", "ASA 5508-X com FirePOWER", eol("2021-08-02", "2026-08-31"), [to("FPR1120")]],
  ["ASA5516", "ASA 5516-X com FirePOWER", eol("2021-08-02", "2026-08-31"), [to("FPR1140")]],
  ["ASA5525", "ASA 5525-X com FirePOWER", eol("2020-09-04", "2025-09-30"), [to("FPR1150")]],
  ["ASA5545", "ASA 5545-X com FirePOWER", eol("2020-09-04", "2025-09-30"), [to("FPR3110")]],
  ["ASA5555", "ASA 5555-X com FirePOWER", eol("2020-09-04", "2025-09-30"), [to("FPR3120")]],
  ["ASA5512", "ASA 5512-X com FirePOWER", eol("2017-08-25", "2022-08-31"), [to("FPR1120")]],
  ["ASA5515", "ASA 5515-X com FirePOWER", eol("2017-08-25", "2022-08-31"), [to("FPR1140")]],
];

const hardware: HardwareModel[] = HW.map(([model, description, lifecycle, successors, skus]) => ({ model, skus: skus ?? [`${model}-NGFW-K9`], description, lifecycle, successors }));
/** Modelos cujos PIDs vêm do aviso de fim de venda, sem o padrão <modelo>-NGFW-K9. */
const OWN_SKUS = new Set(HW.filter((h) => h[4]).map((h) => h[0]));

const base = { vendor: "cisco" as const, familyId: "cisco-secure-firewall" };

/** Normaliza o modelo dentro do PID de licença: L-FPR1120T-..., L-CSF1210CP-..., L-ASA5508T-... */
function modelFromLicense(code: string): string {
  const m = code.replace(/T$/, "");
  if (/^ASA55\d{2}/.test(m)) return m.slice(0, 7);
  return m;
}

export const ciscoSecureFirewall: FamilyPack = {
  id: "cisco-secure-firewall",
  vendor: "cisco",
  vendorName: "Cisco",
  name: "Cisco Secure Firewall (Firepower e ASA-X)",
  technology: "Firewall (NGFW) on-premise",
  category: "security",
  line: "cisco-secure-firewall",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "firewall", plural: "firewalls" },
  tiers: [],
  addons: Object.entries(ADDONS).map(([id, name], i) => ({ id, name, rank: i + 1 })),
  features,
  hardware,
  skus: hardware.map<SkuRecord>((h) => ({
    ...base,
    sku: h.skus[0],
    aliases: OWN_SKUS.has(h.model) ? [h.model, ...h.skus.slice(1)] : [h.model, `${h.model}-ASA-K9`, `${h.model}-FTD-K9`, `${h.model}-TD-K9`],
    category: "HARDWARE",
    kind: "hardware",
    model: h.model,
    description: h.description,
    status: "validated",
    sourceIds: h.lifecycle?.sourceIds ?? ["csf-compat-eol"],
  })),
  parseSku: (sku) => {
    const lic = /^L-((?:FPR\d{4}E?|CSF\d{3,4}(?:CE|CP|CX)?|ASA55\d{2})T?)-(TAMC|TAM|TAC|TA|TMC|TM|TC|T|URL|AMP)(?:-(\d)Y)?=?$/.exec(sku);
    if (lic) {
      const model = modelFromLicense(lic[1]);
      const combo = COMBO[lic[2]];
      const termMonths = lic[3] ? Number(lic[3]) * 12 : undefined;
      return {
        ...base,
        sku,
        category: "SECURITY_SERVICE",
        kind: combo.entitlements.length > 1 ? "bundle" : "addon",
        model,
        termMonths,
        entitlements: combo.entitlements,
        description: `Assinatura ${combo.label}, ${model}${termMonths ? `, ${termMonths / 12} ${termMonths === 12 ? "ano" : "anos"}` : " (PID principal, prazo no item filho)"}`,
        status: "validated",
        sourceIds: ["csf-license-pids"],
      };
    }
    const hw = /^((?:FPR\d{4}E?|CSF\d{3,4}(?:CE|CP|CX)?))-(?:NGFW|ASA|FTD|TD)-K9=?$/.exec(sku) ?? /^(ASA55\d{2})[WH]?-(?:FPWR|SSD|K9|FTD)[A-Z0-9-]*$/.exec(sku);
    if (hw) {
      const model = hw[1];
      return { ...base, sku, category: "HARDWARE", kind: "hardware", model, description: `Appliance ${model}`, status: "draft", sourceIds: ["csf-ordering-guide"] };
    }
    return null;
  },
  renewalSku: ({ tierId, termMonths, model }) => {
    if (!model || model.startsWith("ASA") || ![12, 36, 60].includes(termMonths)) return null;
    const code = tierId === "IPS" ? "T" : tierId === "URL" ? "URL" : tierId === "MAL" ? "AMP" : null;
    if (!code) return null;
    const t = model.startsWith("CSF") ? "" : "T";
    return `L-${model}${t}-${code}-${termMonths / 12}Y`;
  },
  supportedTerms: [12, 36, 60],
  questions: attachedQuestions({
    features,
    haHelp: "No Secure Firewall cada unidade do par HA precisa das próprias assinaturas. Informe quantas são secundárias.",
  }),
  rules: [
    { id: "CSF-01", name: "Assinaturas por equipamento", description: "IPS, Malware Defense e URL são contratados por appliance, inclusive a segunda unidade de um HA. Essentials vem incluído.", sourceIds: ["csf-license-pids", "csf-ordering-guide"] },
    { id: "CSF-02", name: "Fim de venda e de suporte", description: "Datas da tabela de fim de vida do guia de compatibilidade do Threat Defense. Firepower 2100 sai de suporte em 31/05/2030; ASA 5506/5508/5516-X em 31/08/2026.", sourceIds: ["csf-compat-eol"] },
    { id: "CSF-04", name: "Firepower 4100 e 9300 fora de venda", description: "Firepower 4112, 4115, 4125 e 4145 saíram de venda em 06/01/2026 (EOL15698): renovação de contrato de serviço até 03/04/2030 e suporte até 31/01/2031; as assinaturas de 5 anos saíram de venda na mesma data (EOL15699). O Firepower 9300 saiu de venda em 31/03/2026 (EOL15770), com renovação até 26/06/2030 e suporte até 31/03/2031. Os avisos não trazem PID substituto: dimensionar a troca com a Cisco.", sourceIds: ["csf-4100-eol", "csf-4100-5y-eol", "csf-9300-eol"] },
    { id: "CSF-03", name: "Última versão de software", description: "Plataformas em fim de vida ficam presas a uma versão máxima do Threat Defense (7.4 no 2100, 7.2 no 4110 a 4150, 7.0 no ASA 5508/5516-X).", sourceIds: ["csf-compat-eol"] },
  ],
  hints: {
    ha: "Cada unidade do par HA leva as próprias assinaturas no Secure Firewall.",
    refresh: "A linha atual é Secure Firewall 1200, 3100, 4200 e 6100; Firepower 4100 (4112 a 4145) e 9300 já saíram de venda. Sucessores do pacote seguem a faixa de desempenho e precisam de dimensionamento.",
    lifecycle: "Datas do guia de compatibilidade do Threat Defense (Cisco).",
  },
  sources,
  status: "validated",
  validatedAt: ACCESSED,
  validatedBy: "Pacote VITA Lens (fontes oficiais Cisco)",
  notes: [
    "Licenças reconhecidas por padrão: L-FPR1120T-TMC-3Y, L-CSF1210CP-TMC-3Y. O PID com '=' é o item principal; o prazo vem no item filho.",
    "Suporte de hardware (Smart Net, CON-...) ainda não entra na análise deste pacote.",
  ],
};
