import type { HardwareModel, Lifecycle, Source } from "@/domain/types";
import { defineFamily, feat, firstOf, hwParser, inLine, life, noDates, rec, tier, to, years } from "./kit";

const jref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Juniper Networks (HPE)", url, official: true, note });
const xref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Extreme Networks", url, official: true, note });

const S = {
  srx: jref("juniper-srx", "Juniper SRX Series Firewalls", "https://www.juniper.net/us/en/products/security/srx-series.html", "Firewalls SRX com assinaturas Flex (Standard, Advanced, Premium)."),
  ex: jref("juniper-ex", "Juniper EX Series Switches", "https://www.juniper.net/us/en/products/switches/ex-series.html", "Switches EX com licenças Flex e Wired Assurance (Mist)."),
  mist: jref("juniper-mist", "Juniper Mist Wi-Fi Assurance", "https://www.juniper.net/us/en/products/cloud-services/wifi-assurance.html", "APs Mist com assinatura por AP: Wi-Fi Management and Assurance (SUB-MAN), Marvis (SUB-VNA), engagement e asset."),
  jeol: jref("juniper-eol", "Juniper End of Life Products", "https://support.juniper.net/support/eol/"),
  xiq: xref("extreme-xiq", "ExtremeCloud IQ licensing", "https://www.extremenetworks.com/products/extremecloud-iq", "Uma licença por dispositivo gerenciado: Navigator ou Pilot."),
  xsw: xref("extreme-switching", "Extreme Networks Universal Switches", "https://www.extremenetworks.com/products/switches"),
  xap: xref("extreme-wireless", "Extreme Networks Wireless Access Points", "https://www.extremenetworks.com/products/wireless"),
  xeol: xref("extreme-eol", "Extreme Networks End of Sale and End of Service Life", "https://www.extremenetworks.com/support/policies/end-of-life"),
  xeosList: { ...xref("extreme-eos-bulletins", "Extreme Networks: End of Sale and End of Service Life (índice de boletins)", "https://www.extremenetworks.com/support/end-of-sale-and-end-of-support-products", "Índice com a data de publicação de cada boletim. As datas de fim de venda e de suporte ficam nos PDFs dos boletins. Suporte de hardware tipicamente 5 anos depois do fim de venda. Relido em 23/12/2026: nenhum boletim novo para os modelos do pacote desde a última conferência. Boletins de 2026 vistos: AP4000-WW (17/04/2026, atualizado em 04/08/2026), AP460C/AP460S6C/AP460S12C (09/06/2026), 16535A, X440-G2-48p-10GE4 (08/01/2026, atualizado em 14/07/2026) e, só pelo resumo da página, AP305C e AP410C/AP410i/AP410e (15/10/2026). Nenhum boletim para 5320, 5520, AP3000 ou AP5010 na parte lida."), accessedAt: "2026-12-23" },
  xiqGuide: { ...xref("extreme-xiq-licensing-guide", "Extreme Platform ONE Networking and ExtremeCloud IQ v25.13.0 Subscription and Licensing Guide (ago/2026)", "https://documentation.extremenetworks.com/Extreme_Platform_ONE_Networking_and_ExtremeCloud_IQ_25_13_0_Subscription_Licensing_Guide.pdf", "Níveis vigentes: Pilot, Navigator, CoPilot (só para clientes atuais), NAC e Extreme Platform ONE Standard Networking. Chaves legadas não são mais vendidas."), accessedAt: "2026-12-13" },
  jHpe: { ...jref("hpe-ex-portfolio", "HPE Networking EX Switches (portfólio atual)", "https://www.hpe.com/us/en/juniper-ex-series-switches.html", "Lista EX5200, EX4400, EX4100, EX4000, EX4650, EX3400, EX2300 e outros. O EX4300 não aparece."), accessedAt: "2026-12-13" },
  jPolicy: { ...jref("juniper-eol-policy", "Juniper Networks Product End-of-Life Policy", "https://www.juniper.net/support/pdf/eol/990833.pdf", "Último pedido cerca de 180 dias depois do aviso de fim de vida; fim de suporte 5 anos depois do último pedido."), accessedAt: "2026-12-13" },
};

const DRAFT_NOTE = "Pacote em rascunho: modelos reconhecidos pelo nome; datas de fim de vida e SKUs de assinatura a carregar.";
const m = (model: string, skus: string[], description: string, lifecycle: Lifecycle, successor?: string): HardwareModel => ({ model, skus, description, lifecycle, successors: successor ? [to(successor)] : undefined });

/* ======================= Juniper ======================= */

const J = { vendor: "juniper" as const, vendorName: "Juniper Networks" };
const SRX_NOW = inLine([S.srx.id]);
const SRX_OLD = noDates([S.jeol.id], "Modelo com aviso de fim de vida. Conferir datas no portal da Juniper.");

export const juniperSrx = defineFamily({
  ...J,
  id: "juniper-srx",
  name: "Juniper SRX",
  technology: "Firewall (NGFW) e SD-WAN",
  category: "security",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "firewall", plural: "firewalls" },
  coverageLabel: "Assinatura Flex por firewall",
  tiers: [tier("std", "Flex Standard", 1), tier("adv", "Flex Advanced", 2), tier("prem", "Flex Premium", 3)],
  features: [
    feat("fw", "Firewall, roteamento, VPN e SD-WAN básico", ["std", "adv", "prem"], [S.srx.id]),
    feat("appsecure", "AppSecure, IPS e filtro de URL", ["adv", "prem"], [S.srx.id]),
    feat("atp", "Antimalware, ATP Cloud (sandbox) e SecIntel completos", ["prem"], [S.srx.id]),
  ],
  hardware: [
    m("SRX300", ["SRX300-SYS-JB"], "SRX300 (filial)", SRX_NOW),
    m("SRX320", ["SRX320-SYS-JB", "SRX320-SYS-JB-P"], "SRX320 (filial)", SRX_NOW),
    m("SRX340", ["SRX340-SYS-JB"], "SRX340 (filial)", SRX_NOW),
    m("SRX345", ["SRX345-SYS-JB", "SRX345-SYS-JB-DC"], "SRX345 (filial)", SRX_NOW),
    m("SRX380", ["SRX380-P-SYS-JB-AC"], "SRX380 (filial grande)", SRX_NOW),
    m("SRX550", ["SRX550-645AP-M"], "SRX550 (geração anterior)", SRX_OLD, "SRX1600"),
    m("SRX1500", ["SRX1500-SYS-JB-AC"], "SRX1500", SRX_OLD, "SRX1600"),
    m("SRX1600", ["SRX1600-AC"], "SRX1600", SRX_NOW),
    m("SRX2300", ["SRX2300-AC"], "SRX2300", SRX_NOW),
    m("SRX4100", ["SRX4100-SYS-JB-AC"], "SRX4100 (data center)", noDates([S.srx.id]), "SRX2300"),
    m("SRX4200", ["SRX4200-SYS-JB-AC"], "SRX4200 (data center)", noDates([S.srx.id])),
  ],
  parseSku: hwParser("juniper", "juniper-srx", /^SRX(\d{3,4})\b/, (x) => `SRX${x[1]}`, "Juniper", [S.srx.id]),
  rules: [{ id: "SRX-01", name: "Assinatura Flex por firewall", description: "Cada SRX tem assinatura Flex (Standard, Advanced ou Premium) com prazo próprio, além do suporte do hardware.", sourceIds: [S.srx.id] }],
  hints: { refresh: "SRX1500 e SRX550 migram para SRX1600. Conferir throughput com serviços ativos." },
  sources: [S.srx, S.jeol],
  status: "draft",
  notes: [DRAFT_NOTE],
});

const EX_NOW = inLine([S.ex.id]);
const EX_OLD = noDates([S.jeol.id, S.jHpe.id], "Ainda listado no portfólio EX da HPE (dez/2026). A Juniper posiciona a EX4100 como evolução. Aviso de fim de vida não encontrado: a página de EOL da Juniper não pôde ser lida.");
const EX4300 = noDates([S.jeol.id, S.jHpe.id], "Não aparece mais no portfólio EX da HPE (dez/2026), indício de fim de venda. Datas não confirmadas: a página de EOL da Juniper não pôde ser lida.");
export const juniperEx = defineFamily({
  ...J,
  id: "juniper-ex",
  name: "Juniper EX",
  technology: "Switches de campus",
  category: "networking",
  line: "juniper-mist",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "switch", plural: "switches" },
  coverageLabel: "Licença Flex ou Wired Assurance por switch",
  tiers: [tier("std", "Flex Standard", 1), tier("adv", "Flex Advanced", 2), tier("prem", "Flex Premium", 3)],
  features: [
    feat("l2-l3", "Switching L2, roteamento estático e RIP, PoE", ["std", "adv", "prem"], [S.ex.id]),
    feat("l3-adv", "OSPF, BGP, VRF e EVPN-VXLAN", ["adv", "prem"], [S.ex.id], { needsService: true }),
    feat("mist", "Wired Assurance e Marvis no Mist (assinatura própria)", ["adv", "prem"], [S.ex.id, S.mist.id]),
  ],
  hardware: [
    m("EX2300-24", ["EX2300-24P", "EX2300-24T"], "EX2300 24 portas", EX_OLD, "EX4100-24"),
    m("EX2300-48", ["EX2300-48P", "EX2300-48T"], "EX2300 48 portas", EX_OLD, "EX4100-48"),
    m("EX3400-24", ["EX3400-24P", "EX3400-24T"], "EX3400 24 portas", EX_OLD, "EX4100-24"),
    m("EX3400-48", ["EX3400-48P", "EX3400-48T"], "EX3400 48 portas", EX_OLD, "EX4100-48"),
    m("EX4300-48", ["EX4300-48P", "EX4300-48T"], "EX4300 48 portas", EX4300, "EX4400-48"),
    m("EX4100-24", ["EX4100-24P", "EX4100-24T", "EX4100-F-24P"], "EX4100 24 portas", EX_NOW),
    m("EX4100-48", ["EX4100-48P", "EX4100-48T", "EX4100-F-48P"], "EX4100 48 portas", EX_NOW),
    m("EX4400-24", ["EX4400-24P", "EX4400-24T", "EX4400-24MP"], "EX4400 24 portas", EX_NOW),
    m("EX4400-48", ["EX4400-48P", "EX4400-48T", "EX4400-48MP"], "EX4400 48 portas", EX_NOW),
    m("EX4650", ["EX4650-48Y-AFO"], "EX4650 (agregação/core 25G)", EX_NOW),
  ],
  parseSku: hwParser("juniper", "juniper-ex", /^EX(\d{4})(?:-F)?-(\d{2})/, (x) => (x[1] === "4650" ? "EX4650" : `EX${x[1]}-${Number(x[2]) <= 24 ? 24 : 48}`), "Juniper", [S.ex.id]),
  rules: [{ id: "EX-01", name: "Licença por switch", description: "Recursos de roteamento avançado e EVPN pedem licença Flex Advanced ou Premium por switch.", sourceIds: [S.ex.id] }],
  sources: [S.ex, S.mist, S.jeol, S.jHpe, S.jPolicy],
  status: "draft",
  notes: [DRAFT_NOTE, "Modelo novo: EX5200, disponível desde out/2026 como topo da linha EX (HPE). Ainda sem modelo no pacote: faltam part numbers oficiais."],
});

const MIST_NOW = inLine([S.mist.id]);
const MIST_OLD = noDates([S.jeol.id], "Geração anterior. Conferir datas no portal da Juniper.");
const ap = (n: string, d: string, life: Lifecycle = MIST_NOW, s?: string) => m(`AP${n}`, [`AP${n}-WW`, `AP${n}-US`], d, life, s);
const MIST_SUB: Record<string, string> = { man: "MAN", vna: "VNA" };

export const juniperMist = defineFamily({
  ...J,
  id: "juniper-mist-ap",
  name: "Juniper Mist (APs)",
  technology: "Wireless gerenciado em nuvem com Marvis AI",
  category: "networking",
  line: "juniper-mist",
  metric: "PER_AP",
  unit: { singular: "access point", plural: "access points" },
  tiers: [tier("man", "Wi-Fi Management and Assurance", 1), tier("vna", "Wi-Fi Assurance + Marvis VNA", 2)],
  addons: [tier("eng", "Premium Analytics / Engagement", 1), tier("ast", "Asset Visibility", 2)],
  features: [
    feat("wifi", "Gerência em nuvem, SLEs e RRM com IA", ["man", "vna"], [S.mist.id]),
    feat("marvis", "Marvis Virtual Network Assistant (troubleshooting conversacional)", ["vna"], [S.mist.id]),
  ],
  hardware: [
    ap("12", "AP12 (Wi-Fi 6, parede)"),
    ap("32", "AP32 (Wi-Fi 6)"),
    ap("33", "AP33 (Wi-Fi 6)"),
    ap("34", "AP34 (Wi-Fi 6E)"),
    ap("43", "AP43 (Wi-Fi 6)"),
    ap("45", "AP45 (Wi-Fi 6E)"),
    ap("47", "AP47 (Wi-Fi 7)"),
    ap("63", "AP63 (Wi-Fi 6, externo)"),
    ap("64", "AP64 (Wi-Fi 6E, externo)"),
    ap("21", "AP21 (Wi-Fi 5)", MIST_OLD, "AP32"),
    ap("41", "AP41 (Wi-Fi 5)", MIST_OLD, "AP43"),
    ap("61", "AP61 (Wi-Fi 5, externo)", MIST_OLD, "AP63"),
  ],
  skus: [1, 3, 5].flatMap((y) => [
    rec("juniper", "juniper-mist-ap", `SUB-MAN-${y}Y`, { category: "SUBSCRIPTION", kind: "base", tierId: "man", termMonths: y * 12, description: `Mist Wi-Fi Management and Assurance por AP, ${years(y * 12)}`, sourceIds: [S.mist.id] }),
    rec("juniper", "juniper-mist-ap", `SUB-VNA-${y}Y`, { category: "SUBSCRIPTION", kind: "addon", entitlements: ["vna"], termMonths: y * 12, description: `Marvis Virtual Network Assistant por AP, ${years(y * 12)}`, sourceIds: [S.mist.id] }),
  ]),
  parseSku: firstOf(hwParser("juniper", "juniper-mist-ap", /^AP(\d{2})E?-(WW|US|EU|JP)/, (x) => `AP${x[1]}`, "Mist", [S.mist.id])),
  renewalSku: ({ tierId, termMonths }) => (tierId === "man" && [12, 36, 60].includes(termMonths) ? `SUB-${MIST_SUB[tierId]}-${termMonths / 12}Y` : null),
  rules: [{ id: "MIST-01", name: "Assinatura por AP", description: "Cada AP precisa de SUB-MAN. Marvis (SUB-VNA) é adicional, também por AP.", sourceIds: [S.mist.id] }],
  hints: { downgrade: "Sem uso do Marvis no dia a dia, SUB-VNA pode ficar fora da renovação." },
  sources: [S.mist, S.jeol],
  status: "draft",
  notes: [DRAFT_NOTE],
});

/* ======================= Extreme ======================= */

const X = { vendor: "extreme" as const, vendorName: "Extreme Networks" };
const XSW = inLine([S.xsw.id]);
const XAP = inLine([S.xap.id]);
const XSW_OLD = noDates([S.xeosList.id], "Há boletins de fim de venda (2022 a 2026) e atualização das datas de fim da manutenção de software publicada em 19/11/2025. Datas e substituto nos PDFs dos boletins, ainda não lidos.");
const xap = (n: string, d: string, life: Lifecycle = XAP, s?: string) => m(`AP${n}`, [`AP${n}-1-WW`, `AP${n}-WW`], d, life, s);

export const extremeXiq = defineFamily({
  ...X,
  id: "extreme-xiq",
  name: "Extreme Networks com ExtremeCloud IQ",
  technology: "Switches e APs com licença ExtremeCloud IQ por dispositivo",
  category: "networking",
  metric: "PER_DEVICE",
  unit: { singular: "dispositivo", plural: "dispositivos" },
  tiers: [tier("nav", "ExtremeCloud IQ Navigator", 1), tier("pil", "ExtremeCloud IQ Pilot", 2)],
  features: [
    feat("monitor", "Inventário, monitoramento e alarmes", ["nav", "pil"], [S.xiq.id]),
    feat("config", "Configuração, firmware, políticas e analytics completos", ["pil"], [S.xiq.id]),
  ],
  hardware: [
    m("5320-24", ["5320-24P-8XE", "5320-24T-8XE"], "Switch 5320 24 portas", XSW),
    m("5320-48", ["5320-48P-8XE", "5320-48T-8XE"], "Switch 5320 48 portas", XSW),
    m("5420-24", ["5420F-24P-4XE", "5420M-24W-4YE"], "Switch 5420 24 portas", XSW),
    m("5420-48", ["5420F-48P-4XE", "5420M-48W-4YE"], "Switch 5420 48 portas", XSW),
    m("5520-24", ["5520-24W", "5520-24T"], "Switch 5520 24 portas", XSW),
    m("5520-48", ["5520-48W", "5520-48T"], "Switch 5520 48 portas", XSW),
    m("X440-G2-24", ["X440-G2-24P-10GE4", "X440-G2-24T-10GE4"], "X440-G2 24 portas", XSW_OLD, "5320-24"),
    m("X440-G2-48", ["X440-G2-48P-10GE4", "X440-G2-48T-10GE4"], "X440-G2 48 portas", noDates([S.xeosList.id], "Há boletins de fim de venda; o 16535A (X440-G2-48p-10GE4) teve atualizações publicadas em 08/01/2026 e 14/07/2026. Datas nos PDFs, ainda não lidos."), "5320-48"),
    m("X460-G2-48", ["X460-G2-48P-10GE4", "X460-G2-48T-10GE4"], "X460-G2 48 portas", XSW_OLD, "5520-48"),
    xap("305C", "AP305C (Wi-Fi 6)", noDates([S.xeosList.id], "Atualização do aviso de fim de venda publicada em 2026. Datas e substituto no boletim, ainda não lido."), "AP3000"),
    xap("410C", "AP410C (Wi-Fi 6)", noDates([S.xeosList.id], "Atualização do aviso de fim de venda (AP410C, AP410i e AP410e) publicada em 2026. Datas e substituto no boletim, ainda não lido."), "AP4000"),
    xap("460C", "AP460C (Wi-Fi 6, externo)", life([S.xeosList.id], { ann: "2026-06-09", status: "draft", note: "Aviso de fim de venda do AP460C, AP460S6C e AP460S12C publicado em 09/06/2026. Datas e substituto no boletim, ainda não lido." })),
    xap("3000", "AP3000 (Wi-Fi 6E)"),
    xap("4000", "AP4000 (Wi-Fi 6E)", life([S.xeosList.id], { ann: "2026-04-17", status: "draft", note: "Aviso de fim de venda do AP4000-WW publicado em 17/04/2026, atualizado em 04/08/2026. Datas e substituto no boletim, ainda não lido." })),
    xap("5010", "AP5010 (Wi-Fi 7)"),
  ],
  skus: [1, 3, 5].flatMap((y) =>
    (["PIL", "NAV"] as const).map((t) => rec("extreme", "extreme-xiq", `XIQ-${t}-S-C-${y}Y`, { category: "SUBSCRIPTION", kind: "base", tierId: t === "PIL" ? "pil" : "nav", termMonths: y * 12, description: `ExtremeCloud IQ ${t === "PIL" ? "Pilot" : "Navigator"} por dispositivo, ${years(y * 12)}`, sourceIds: [S.xiq.id] })),
  ),
  parseSku: firstOf(
    hwParser("extreme", "extreme-xiq", /^(5320|5420|5520)[FM]?-(\d{2})/, (x) => `${x[1]}-${x[2]}`, "Extreme", [S.xsw.id]),
    hwParser("extreme", "extreme-xiq", /^AP(\d{3}C|\d{4})-/, (x) => `AP${x[1]}`, "Extreme", [S.xap.id]),
  ),
  renewalSku: ({ tierId, termMonths }) => ([12, 36, 60].includes(termMonths) ? `XIQ-${tierId === "pil" ? "PIL" : "NAV"}-S-C-${termMonths / 12}Y` : null),
  rules: [{ id: "XIQ-01", name: "Uma licença por dispositivo", description: "Cada switch ou AP no ExtremeCloud IQ consome uma licença Navigator ou Pilot.", sourceIds: [S.xiq.id] }],
  hints: { downgrade: "Navigator atende só monitoramento. Se a equipe configura pela nuvem, mantenha Pilot." },
  sources: [S.xiq, S.xsw, S.xap, S.xeol, S.xeosList, S.xiqGuide],
  status: "draft",
  notes: [DRAFT_NOTE, "Licenciamento: a plataforma passou a se chamar Extreme Platform ONE Networking. Além de Navigator e Pilot, o guia v25.13.0 lista CoPilot (só clientes atuais), NAC e Extreme Platform ONE Standard Networking, ainda não carregados no pacote."],
});
