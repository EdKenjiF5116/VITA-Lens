import type { Feature, Source } from "@/domain/types";
import { attachedQuestions } from "./common";
import { MERAKI_ACTIVE, MERAKI_SOURCES, MERAKI_VALIDATED, eol, merakiAttachedPack, succ, termFrom, termLabel, type MerakiHardware } from "./meraki-shared";

const sources: Source[] = [
  {
    id: "meraki-mx-licensing",
    title: "Meraki MX/Z Security and SD-WAN Licensing",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/Platform_Management/Product_Information/Meraki_Licensing/Co-Termination_Licensing/Meraki_MX%2F%2FZ_Security_and_SD-WAN_Licensing",
    accessedAt: MERAKI_VALIDATED,
    official: true,
  },
  {
    id: "meraki-mx-datasheet",
    title: "Cisco Meraki MX Family Data Sheet (Ordering information and SKU)",
    publisher: "Cisco",
    url: "https://www.cisco.com/c/en/us/products/collateral/security/meraki-cloud-managed-security-appliances/mx-family-ds.pdf",
    accessedAt: MERAKI_VALIDATED,
    official: true,
    note: "Formato LIC-<modelo>-<ENT|SEC|SDW>-<prazo>. Pedidos antigos usam 1YR/3YR; o datasheet atual usa 1Y/3Y.",
  },
  {
    id: "meraki-c8000-ordering",
    title: "Cisco 8000 Series Secure Router with Meraki OS Ordering Guide",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/SASE_and_SD-WAN/MX/Install_and_Get_Started/Installation_Guides/Cisco_8000_Series_Secure_Router_with_Meraki_OS_Ordering_Guide",
    accessedAt: MERAKI_VALIDATED,
    official: true,
  },
  MERAKI_SOURCES.eol,
  MERAKI_SOURCES.coterm,
  MERAKI_SOURCES.faq,
  MERAKI_SOURCES.subscriptionSkus,
  MERAKI_SOURCES.merakiSubEol,
];

const LIC = ["meraki-mx-licensing"];

const features: Feature[] = [
  { id: "sdwan", name: "SD-WAN, Auto VPN e VPN com terceiros", tiers: ["ent", "sec", "sdw"], sourceIds: LIC },
  { id: "firewall-l7", name: "Firewall com regras L3/L7, traffic shaping e roteamento por política", tiers: ["ent", "sec", "sdw"], sourceIds: LIC },
  { id: "client-vpn", name: "VPN de cliente", tiers: ["ent", "sec", "sdw"], sourceIds: LIC },
  { id: "ha-failover", name: "Warm spare (HA) e failover de WAN e celular", tiers: ["ent", "sec", "sdw"], sourceIds: LIC },
  { id: "ids-ips", name: "IDS/IPS (Cisco Talos)", tiers: ["sec", "sdw"], sourceIds: LIC },
  { id: "content-filtering", name: "Filtro de conteúdo Talos, filtro de busca e restrição do YouTube", tiers: ["sec", "sdw"], sourceIds: LIC },
  { id: "amp", name: "Advanced Malware Protection (AMP)", tiers: ["sec", "sdw"], sourceIds: LIC },
  { id: "geo-ip", name: "Regras de firewall por país (Geo-IP)", tiers: ["sec", "sdw"], sourceIds: LIC },
  { id: "umbrella", name: "Integração Umbrella DNS", tiers: ["sec", "sdw"], description: "Exige licença Umbrella à parte.", needsService: true, sourceIds: LIC },
  { id: "malware-analytics", name: "Secure Malware Analytics (Threat Grid)", tiers: ["sec", "sdw"], description: "Exige licença à parte.", sourceIds: LIC },
  { id: "xdr-thousandeyes", name: "Integração Cisco XDR e agente ThousandEyes", tiers: ["sec", "sdw"], sourceIds: LIC },
  { id: "adaptive-policy", name: "Adaptive Policy (atribuição de SGT)", tiers: ["sdw"], needsService: true, sourceIds: LIC },
  { id: "sd-internet", name: "SD-Internet, smart breakout e políticas de internet", tiers: ["sdw"], needsService: true, sourceIds: LIC },
  { id: "health", name: "Web App Health, WAN Health, VoIP Health e detecção de queda de internet", tiers: ["sdw"], sourceIds: LIC },
];

const T135 = [12, 36, 60];
const T1357 = [12, 36, 60, 84];

const hardware: MerakiHardware[] = [
  // Em linha
  { model: "MX67", skus: ["MX67-HW"], description: "Branch pequeno, até 50 usuários", lifecycle: MERAKI_ACTIVE, terms: T1357 },
  { model: "MX67W", skus: ["MX67W-HW"], description: "Branch pequeno com Wi-Fi, até 50 usuários", lifecycle: MERAKI_ACTIVE, terms: T1357 },
  { model: "MX68", skus: ["MX68-HW"], description: "Branch pequeno com PoE, até 50 usuários", lifecycle: MERAKI_ACTIVE, terms: T1357 },
  { model: "MX68W", skus: ["MX68W-HW"], description: "Branch pequeno com Wi-Fi e PoE, até 50 usuários", lifecycle: MERAKI_ACTIVE, terms: T1357 },
  { model: "MX75", skus: ["MX75-HW"], description: "Branch médio, até 200 usuários", lifecycle: MERAKI_ACTIVE, terms: T135 },
  { model: "MX85", skus: ["MX85-HW"], description: "Branch médio, até 250 usuários", lifecycle: MERAKI_ACTIVE, terms: T135 },
  { model: "MX95", skus: ["MX95-HW"], description: "Branch grande, até 500 usuários", lifecycle: MERAKI_ACTIVE, terms: T135 },
  { model: "MX105", skus: ["MX105-HW"], description: "Branch grande ou campus, até 750 usuários", lifecycle: MERAKI_ACTIVE, terms: T135 },
  { model: "MX250", skus: ["MX250-HW"], description: "Campus ou concentrador de VPN, até 2.000 usuários", lifecycle: MERAKI_ACTIVE, terms: T1357 },
  { model: "MX450", skus: ["MX450-HW"], description: "Campus ou concentrador de VPN, até 10.000 usuários", lifecycle: MERAKI_ACTIVE, terms: T1357 },
  // Fim de venda anunciado
  { model: "MX67C", skus: ["MX67C-HW-NA", "MX67C-HW-WW"], description: "Branch pequeno com LTE", lifecycle: eol("2026-08-27", "2026-11-27", "2031-11-30"), successors: [succ("C8121-CW-G2", "C8121-CW-G2-MX", "Sugestão do pacote: roteador Cisco 8000 com Meraki OS e celular. Validar a banda celular da região.")], terms: T1357 },
  { model: "MX68CW", skus: ["MX68CW-HW-NA", "MX68CW-HW-WW"], description: "Branch pequeno com LTE, Wi-Fi e PoE", lifecycle: eol("2026-08-27", "2026-11-27", "2031-11-30"), successors: [succ("C8121-CW-G2", "C8121-CW-G2-MX", "Sugestão do pacote: roteador Cisco 8000 com Meraki OS, celular e Wi-Fi. Validar PoE.")], terms: T1357 },
  { model: "MX64", skus: ["MX64-HW"], description: "Branch pequeno (linha anterior)", lifecycle: eol("2022-01-26", "2022-07-26", "2027-07-26"), successors: [succ("MX67", "MX67-HW")], terms: T1357 },
  { model: "MX64W", skus: ["MX64W-HW"], description: "Branch pequeno com Wi-Fi (linha anterior)", lifecycle: eol("2022-01-26", "2022-07-26", "2027-07-26"), successors: [succ("MX67W", "MX67W-HW")], terms: T1357 },
  { model: "MX100", skus: ["MX100-HW"], description: "Branch grande (linha anterior)", lifecycle: eol("2021-08-10", "2022-02-01", "2027-02-01"), successors: [succ("MX105", "MX105-HW")], terms: T1357 },
  // Fora de suporte
  { model: "MX84", skus: ["MX84-HW"], description: "Branch médio (linha anterior)", lifecycle: eol("2021-08-10", "2021-10-31", "2026-10-31"), successors: [succ("MX85", "MX85-HW")], terms: T1357 },
  { model: "MX65", skus: ["MX65-HW"], description: "Branch pequeno com PoE (linha anterior)", lifecycle: eol("2018-11-20", "2019-05-28", "2026-05-28"), successors: [succ("MX68", "MX68-HW")], terms: T1357 },
  { model: "MX65W", skus: ["MX65W-HW"], description: "Branch pequeno com Wi-Fi e PoE (linha anterior)", lifecycle: eol("2018-11-20", "2019-05-28", "2026-05-28"), successors: [succ("MX68W", "MX68W-HW")], terms: T1357 },
  { model: "MX400", skus: ["MX400-HW"], description: "Campus (linha anterior)", lifecycle: eol("2018-02-28", "2018-05-20", "2025-05-20"), successors: [succ("MX250", "MX250-HW")], terms: T1357 },
  { model: "MX600", skus: ["MX600-HW"], description: "Campus (linha anterior)", lifecycle: eol("2018-02-28", "2018-05-20", "2025-05-20"), successors: [succ("MX450", "MX450-HW")], terms: T1357 },
  { model: "MX80", skus: ["MX80-HW"], description: "Branch (linha antiga)", lifecycle: eol("2016-01-26", "2016-08-30", "2023-08-30"), successors: [succ("MX85", "MX85-HW")], terms: T1357 },
  { model: "MX60", skus: ["MX60-HW"], description: "Branch pequeno (linha antiga)", lifecycle: eol("2015-07-10", "2015-10-24", "2022-10-24"), successors: [succ("MX67", "MX67-HW")], terms: T1357 },
  { model: "MX60W", skus: ["MX60W-HW"], description: "Branch pequeno com Wi-Fi (linha antiga)", lifecycle: eol("2015-07-10", "2015-10-24", "2022-10-24"), successors: [succ("MX67W", "MX67W-HW")], terms: T1357 },
  { model: "MX90", skus: ["MX90-HW"], description: "Branch (linha antiga)", lifecycle: eol(undefined, undefined, "2021-04-26"), successors: [succ("MX95", "MX95-HW")], terms: T1357 },
  // Teleworker (Z)
  // Z4 e Z4C usam a mesma licença (LIC-Z4-...). O mesmo vale para Z3 e Z3C.
  { model: "Z4", skus: ["Z4-HW", "Z4C-HW-NA", "Z4C-HW-WW"], description: "Gateway de teleworker (Z4 e Z4C com celular)", lifecycle: MERAKI_ACTIVE, terms: T135 },
  { model: "Z3", skus: ["Z3-HW", "Z3C-HW-NA", "Z3C-HW-WW"], description: "Gateway de teleworker, linha anterior (Z3 e Z3C)", lifecycle: eol("2024-03-04", "2024-09-04", "2029-09-04", "Z3C-HW-WW tem datas próprias: fim de venda em 11/02/2024 e fim de suporte em 11/02/2029."), successors: [succ("Z4", "Z4-HW")], terms: T135 },
  { model: "Z1", skus: ["Z1-HW"], description: "Gateway de teleworker (linha antiga)", lifecycle: eol("2018-04-27", "2018-07-27", "2025-07-27"), successors: [succ("Z4", "Z4-HW")], terms: T135 },
  // vMX (virtual)
  { model: "VMX-S", skus: [], description: "vMX Small (250 Mbps)", lifecycle: MERAKI_ACTIVE, terms: T135 },
  { model: "VMX-M", skus: [], description: "vMX Medium (500 Mbps)", lifecycle: MERAKI_ACTIVE, terms: T135 },
  { model: "VMX-L", skus: [], description: "vMX Large (1 Gbps)", lifecycle: MERAKI_ACTIVE, terms: T135 },
  // Cisco 8000 Series Secure Routers com Meraki OS
  ...["C8111-G2", "C8111-C-G2", "C8121-G2", "C8121-W-G2", "C8121-CW-G2", "C8235-G2", "C8355-G2", "C8455-G2"].map<MerakiHardware>((m) => ({
    model: m,
    skus: [`${m}-MX`],
    description: `Cisco 8000 Secure Router ${m} com Meraki OS`,
    lifecycle: { ...MERAKI_ACTIVE, sourceIds: ["meraki-c8000-ordering"] },
    terms: T1357,
  })),
];

const TIER_CODE: Record<string, string> = { ent: "ENT", sec: "SEC", sdw: "SDW" };
const CODE_TIER: Record<string, string> = { ENT: "ent", SEC: "sec", SDW: "sdw" };
const TIER_NAME: Record<string, string> = { ent: "Enterprise", sec: "Advanced Security", sdw: "Secure SD-WAN Plus" };
const isZ = (m: string) => /^Z\d/.test(m);
const isVmx = (m: string) => m.startsWith("VMX-");

export const ciscoMerakiMx = merakiAttachedPack({
  id: "cisco-meraki-mx",
  name: "Cisco Meraki MX e Z",
  technology: "Segurança e SD-WAN (firewall, teleworker e vMX)",
  category: "security",
  unit: { singular: "appliance", plural: "appliances" },
  coverageLabel: "Licença MX por appliance",
  tiers: [
    { id: "ent", name: "Enterprise", rank: 1, description: "SD-WAN, firewall, VPN e HA." },
    { id: "sec", name: "Advanced Security", rank: 2, description: "Enterprise + IPS, filtro de conteúdo, AMP e Geo-IP. No Z4 equivale ao Secure Teleworker." },
    { id: "sdw", name: "Secure SD-WAN Plus", rank: 3, description: "Advanced Security + SD-Internet, Adaptive Policy e análises de saúde." },
  ],
  features,
  hardware,
  hardwareLabel: (h) => `Meraki ${h.model}: ${h.description}`,
  licenseSku: (model, tierId, termMonths) => {
    const h = hardware.find((x) => x.model === model);
    const code = TIER_CODE[tierId];
    if (!h || !code || !(h.terms ?? T135).includes(termMonths)) return null;
    if (isVmx(model) && tierId === "sdw") return null;
    if (isZ(model) && (model !== "Z4" ? tierId !== "ent" : tierId === "sdw")) return null;
    return `LIC-${model}-${code}-${termMonths / 12}Y`;
  },
  parseLicense: (sku) => {
    const s = sku.toUpperCase();
    // Per-device SD-WAN+ (classe por tamanho): add-on sobre Advanced Security.
    const pd = /^LIC-MX-SDW-(XS|S|M|L|XL)-(\d{1,2}YR?)$/.exec(s);
    if (pd) return null;
    const vmx = /^LIC-VMX-(S|M|L)-(ENT|SEC)-(\d{1,2}YR?)$/.exec(s);
    if (vmx) {
      const tierId = CODE_TIER[vmx[2]];
      return { model: `VMX-${vmx[1]}`, tierId, termMonths: termFrom(vmx[3]), description: `vMX ${vmx[1]} ${TIER_NAME[tierId]}, ${termLabel(termFrom(vmx[3]) ?? 0)}` };
    }
    const m = /^LIC-(MX\d{2,3}[A-Z]{0,2}|Z\dC?|C8\d{3}(?:-[A-Z]{1,2})?-G2)-(ENT|SEC|SDW)-(\d{1,2}YR?)$/.exec(s);
    if (!m) return null;
    const tierId = CODE_TIER[m[2]];
    const termMonths = termFrom(m[3]);
    // Z4C e Z3C usam a licença do modelo base.
    const model = /^Z\dC$/.test(m[1]) ? m[1].slice(0, -1) : m[1];
    const known = hardware.some((h) => h.model === model);
    return {
      model,
      tierId,
      termMonths,
      description: `Licença ${model} ${isZ(model) && tierId === "sec" ? "Secure Teleworker" : TIER_NAME[tierId]}, ${termLabel(termMonths ?? 0)}`,
      status: known && !model.startsWith("C8") ? "validated" : "draft",
      sourceIds: model.startsWith("C8") ? ["meraki-c8000-ordering"] : ["meraki-mx-datasheet", "meraki-mx-licensing"],
    };
  },
  extraSkus: [
    ...(["XS", "S", "M", "L", "XL"] as const).flatMap((size) =>
      [1, 3, 5].map((y) => ({
        vendor: "cisco" as const,
        familyId: "cisco-meraki-mx",
        sku: `LIC-MX-SDW-${size}-${y}Y`,
        category: "LICENSE" as const,
        kind: "addon" as const,
        termMonths: y * 12,
        serviceKey: "sdw-per-device",
        description: `Secure SD-WAN Plus por dispositivo, classe ${size} (${{ XS: "MX64/65", S: "MX67/68", M: "MX75/84/85", L: "MX95/100/105", XL: "MX250/450" }[size]}), ${termLabel(y * 12)}. Exige organização Advanced Security.`,
        status: "validated" as const,
        sourceIds: LIC,
      })),
    ),
    ...(["S", "M", "L", "XL"] as const).flatMap((size) =>
      (["E", "A"] as const).map((t) => ({
        vendor: "cisco" as const,
        familyId: "cisco-meraki-mx",
        sku: `LIC-MX-${size}-${t}`,
        category: "SUBSCRIPTION" as const,
        kind: "base" as const,
        tierId: t === "E" ? "ent" : "sec",
        serviceKey: "protection",
        description: `Assinatura MX ${size} ${t === "E" ? "Essentials" : "Advantage"} (Cisco Networking Subscription, por classe de appliance)`,
        status: "validated" as const,
        sourceIds: [MERAKI_SOURCES.subscriptionSkus.id],
      })),
    ),
    ...(["E", "A"] as const).map((t) => ({
      vendor: "cisco" as const,
      familyId: "cisco-meraki-mx",
      sku: `LIC-Z-${t}`,
      category: "SUBSCRIPTION" as const,
      kind: "base" as const,
      tierId: t === "E" ? "ent" : "sec",
      serviceKey: "protection",
      description: `Assinatura Z ${t === "E" ? "Essentials" : "Advantage"} (teleworker)`,
      status: "validated" as const,
      sourceIds: [MERAKI_SOURCES.subscriptionSkus.id],
    })),
  ],
  licenseSourceIds: ["meraki-mx-datasheet", "meraki-mx-licensing"],
  supportedTerms: [12, 36, 60],
  questions: attachedQuestions({
    features,
    activeHelp: "Conte uma vez cada par em warm spare: a secundária vai no campo de HA.",
    haHelp: "No MX o par em warm spare usa uma única licença. Informe aqui as secundárias para o motor tirá-las da conta.",
  }),
  rules: [
    { id: "MX-01", name: "Licença por modelo", description: "Cada modelo de MX tem licença própria e ela não vale para outro modelo (uma licença MX64 não cobre um MX84).", sourceIds: LIC },
    { id: "MX-02", name: "Uma edição por organização", description: "Em co-term a organização inteira usa a mesma edição de MX. A exceção é o SD-WAN Plus por dispositivo sobre uma organização Advanced Security. Z4 Enterprise e Secure Teleworker também não se misturam.", sourceIds: LIC },
    { id: "MX-03", name: "Warm spare usa uma licença", description: "Um par MX em warm spare precisa de uma única licença. O custo extra é só o hardware redundante.", sourceIds: [MERAKI_SOURCES.faq.id] },
    { id: "MX-04", name: "Upgrade de edição consome crédito", description: "Subir de Enterprise para Advanced Security corta pela metade o tempo restante; de Enterprise para SD-WAN Plus, de 60% a 75%; de Advanced Security para SD-WAN Plus, de 25% a 50%. Downgrade não devolve crédito.", sourceIds: LIC },
    { id: "MX-05", name: "vMX sem SD-WAN Plus", description: "vMX aceita só Enterprise e Advanced Security. Um vMX Enterprise não entra em organização Advanced Security ou SD-WAN Plus.", sourceIds: LIC },
    { id: "MX-06", name: "Z1 e Z3 só Enterprise", description: "Enterprise e Secure Teleworker existem só para Z4/Z4C. Z1 e Z3 não aceitam o nível de segurança.", sourceIds: LIC },
  ],
  editionExempt: (model) => isZ(model),
  hints: {
    ha: "No Meraki MX o par em warm spare usa uma única licença.",
    upgrade: "Subir de edição no meio do contrato reduz o tempo restante das licenças (metade, de Enterprise para Advanced Security). Melhor alinhar com a data de co-term.",
    downgrade: "A redução de edição é feita na renovação, aplicando uma chave Enterprise para a organização inteira. Não há devolução de crédito.",
    refresh: "Os sucessores sugeridos usam licença própria do novo modelo. Os Cisco 8000 com Meraki OS também aceitam assinatura por classe (LIC-CSR).",
    lifecycle: "Datas da página oficial de EOL da Meraki. O fim de suporte encerra RMA, firmware e suporte.",
  },
  sources,
  notes: [
    "Formato de licença co-term: LIC-<modelo>-<ENT|SEC|SDW>-<prazo>. O pacote aceita 1Y e 1YR.",
    "MX75, MX85, MX95 e MX105 têm licenças de 1, 3 e 5 anos. Os demais modelos também têm 7 anos.",
    "Licenças dos Cisco 8000 com Meraki OS reconhecidas por padrão e marcadas como rascunho até conferir o SKU no CCW.",
    "Assinaturas por classe (LIC-MX-S/M/L/XL-E/A) cobrem vários modelos e não são contadas por modelo.",
  ],
});
