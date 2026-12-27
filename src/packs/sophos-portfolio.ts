import type { Source } from "@/domain/types";
import { defineFamily, feat, hw, hwParser, firstOf, inLine, life, noDates, tier, to } from "./kit";

const ref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Sophos", url, official: true, note });

const S = {
  endpoint: ref("sophos-endpoint", "Sophos Endpoint (Intercept X) e MDR", "https://www.sophos.com/en-us/products/endpoint-antivirus", "Intercept X Essentials, Advanced, Advanced with XDR e MDR, por usuário."),
  endpointBuy: { ...ref("sophos-endpoint-how-to-buy", "Buy Sophos Endpoint", "https://www.sophos.com/en-us/products/endpoint-security/how-to-buy", "Página de cotação com os níveis Sophos Endpoint, Sophos EDR, Sophos XDR e Sophos MDR (MDR inclui XDR), mais o complemento Sophos Endpoint for Legacy Platforms. O título da página ainda cita Advanced, Advanced with XDR e Advanced with MDR Complete."), accessedAt: "2026-12-24" },
  portfolio2025: { ...ref("sophos-partner-news-2025-10-portfolio", "The Next Chapter in the evolution of our Portfolio: Advancing Endpoint and Security Operations (Sophos Partner News, out/2025)", "https://partnernews.sophos.com/en-us/2025/10/products/the-next-chapter-in-the-evolution-of-our-portfolio-advancing-endpoint-and-security-operations/", "\"Intercept X\" sai dos nomes de produto, que passam a \"Sophos Endpoint\". Nível novo Sophos EDR (licenças por prazo em 1º de novembro; MSP Flex no fim de janeiro de 2026), opção Sophos Endpoint 100 e Sophos Endpoint for Legacy Platforms. Fim de venda do Intercept X Essentials em 1º de novembro (licenças por prazo) e no fim de janeiro de 2026 (MSP Flex)."), accessedAt: "2026-12-24" },
  endpointRefresh: { ...ref("sophos-partner-news-endpoint-refresh", "Powerful refresh of the Sophos endpoint security portfolio (Sophos Partner News, out/2025)", "https://www.sophos.com/en-us/partner-news/powerful-refresh-of-the-sophos-endpoint-security-portfolio", "Sophos EDR à venda desde 01/11/2025 (por prazo) e no fim de janeiro de 2026 (MSP Flex). Intercept X Essentials por prazo: último pedido de licença nova (CIXE e SVRCIXE) em 01/11/2025 e de renovação em 07/01/2026; depois, upgrade para Sophos Endpoint (CIXA e SVRCIXA) na renovação. MSP Flex: CIXE-MSP e SVRCIXE-MSP passam a CIXA-MSP e SVRCLOUDADV-MSP no fim de janeiro de 2026. Central Intercept X Advanced passa a se chamar Sophos Endpoint – User, e Central Intercept X Advanced for Server, Sophos Endpoint – Server."), accessedAt: "2026-12-27" },
  mdr: ref("sophos-mdr", "Sophos MDR", "https://www.sophos.com/en-us/products/managed-detection-and-response", "MDR Essentials e MDR Complete."),
  email: ref("sophos-email", "Sophos Email", "https://www.sophos.com/en-us/products/sophos-email", "Proteção de e-mail em nuvem, por usuário."),
  emailPhish: { ...ref("sophos-email-includes-phish-threat-email", "Sophos Email now includes Sophos Phish Threat (Sophos Partner News)", "https://www.sophos.com/en-us/partner-news/sophos-email-now-includes-sophos-phish-threat", "Desde 10/12/2025, Sophos Phish Threat (CPHISH/CPHISH-MSP) vem incluso nas licenças Sophos Email (CEMA/CEMA-MSP), em licença por prazo e MSP Flex, sem aumento de preço. Na renovação por prazo basta renovar o Sophos Email (CEMA)."), accessedAt: "2026-12-26" },
  switch: ref("sophos-switch", "Sophos Switch", "https://www.sophos.com/en-us/products/sophos-switch", "Switches gerenciados pelo Sophos Central."),
  wifi: ref("sophos-wireless", "Sophos Wireless", "https://www.sophos.com/en-us/products/sophos-wireless", "APs AP6 gerenciados pelo Sophos Central. Linha APX em fim de vida."),
  eol: ref("sophos-lifecycle", "Sophos Product Lifecycle", "https://www.sophos.com/en-us/support/product-lifecycle"),
  apMigration: { ...ref("sophos-ap-migration", "Access point migration: Migration center", "https://docs.sophos.com/support/migration/en-us/accesspoints/accesspoints/", "A linha APX chega ao fim de vida em 31/12/2027. APX 120 e 320 migram para AP6 420; APX 530 para AP6 420E ou AP6 840; APX 740 para AP6 840 ou AP6 840E; APX 320X para AP6 420X."), accessedAt: "2026-12-13" },
  wifiSpecs: { ...ref("sophos-wifi-tech-specs", "Sophos Wireless: especificações técnicas", "https://www.sophos.com/en-gb/products/secure-wifi/tech-specs", "Chama a linha APX de \"end-of-sale APX Series\", sem data de fim de venda."), accessedAt: "2026-12-13" },
  retirement: { ...ref("sophos-nsg-retirement-calendar", "Network products retirement calendar: EOS and EOL dates", "https://docs.sophos.com/nsg/product-retirement-calendar/index.html", "Sophos Switch: só o CS210-24FP tem fim de venda (22/09/2026), última renovação em 22/12/2030 e fim de vida em 22/12/2031; os demais switches estão disponíveis. APX 120, 320, 530 e 740: fim de venda em 31/03/2024 (ou enquanto durar o estoque) e fim de vida em 31/12/2027; migração APX 120 e 320 para AP6 420, APX 530 para AP6 420E, APX 740 para AP6 840/840E."), accessedAt: "2026-12-18" },
};

const V = { vendor: "sophos" as const, vendorName: "Sophos" };
const DRAFT_NOTE = "Pacote em rascunho: níveis conferidos nas páginas do fabricante; SKUs de licença a carregar.";

export const sophosEndpoint = defineFamily({
  ...V,
  id: "sophos-endpoint",
  name: "Sophos Endpoint (Intercept X) e MDR",
  technology: "EPP, EDR/XDR e detecção e resposta gerenciadas",
  category: "security",
  metric: "PER_USER",
  unit: { singular: "usuário", plural: "usuários" },
  tiers: [tier("ess", "Intercept X Essentials", 1), tier("adv", "Intercept X Advanced", 2), tier("xdr", "Intercept X Advanced with XDR", 3), tier("mdr-ess", "MDR Essentials", 4), tier("mdr-comp", "MDR Complete", 5)],
  features: [
    feat("epp", "Antimalware, anti-ransomware (CryptoGuard) e anti-exploit", ["ess", "adv", "xdr", "mdr-ess", "mdr-comp"], [S.endpoint.id]),
    feat("control", "Controle de aplicações, periféricos, web e DLP", ["adv", "xdr", "mdr-ess", "mdr-comp"], [S.endpoint.id]),
    feat("xdr", "XDR com Data Lake, consultas e investigação", ["xdr", "mdr-ess", "mdr-comp"], [S.endpoint.id]),
    feat("mdr", "Monitoramento 24x7 pelo time da Sophos", ["mdr-ess", "mdr-comp"], [S.mdr.id]),
    feat("ir", "Resposta completa a incidentes inclusa", ["mdr-comp"], [S.mdr.id]),
  ],
  rules: [
    { id: "SEP-01", name: "Por usuário", description: "Endpoint é licenciado por usuário (até um conjunto de dispositivos por usuário). Servidores têm licença própria.", sourceIds: [S.endpoint.id] },
    { id: "SEP-02", name: "Nomes atuais dos níveis", description: "A Sophos tirou \"Intercept X\" dos nomes (out/2025). A página de compra vende Sophos Endpoint, Sophos EDR, Sophos XDR e Sophos MDR (que inclui XDR), mais o complemento Sophos Endpoint for Legacy Platforms. O Intercept X Essentials saiu de venda: conferir com a Sophos o nível de renovação.", sourceIds: [S.endpointBuy.id, S.portfolio2025.id] },
    { id: "SEP-03", name: "Intercept X Essentials sem renovação", description: "O Intercept X Essentials por prazo teve o último pedido de licença nova (CIXE e SVRCIXE) em 01/11/2025 e o último pedido de renovação em 07/01/2026. Depois disso, a renovação é feita como Sophos Endpoint (CIXA e SVRCIXA). No MSP Flex, CIXE-MSP e SVRCIXE-MSP passaram a CIXA-MSP e SVRCLOUDADV-MSP no fim de janeiro de 2026.", sourceIds: [S.endpointRefresh.id] },
    { id: "SEP-04", name: "Nomes novos das licenças", description: "Central Intercept X Advanced passou a se chamar Sophos Endpoint – User, e Central Intercept X Advanced for Server, Sophos Endpoint – Server. A troca de nome vale para as licenças Sophos Endpoint e Sophos XDR, de usuário e de servidor.", sourceIds: [S.endpointRefresh.id] },
  ],
  hints: { downgrade: "Sem uso de XDR e sem MDR, Advanced with XDR pode descer para Intercept X Advanced.", lifecycle: "Intercept X Essentials não é mais renovado desde 07/01/2026 (licença por prazo): na renovação, cotar Sophos Endpoint (CIXA, ou SVRCIXA para servidor)." },
  sources: [S.endpoint, S.mdr, S.endpointBuy, S.portfolio2025, S.endpointRefresh],
  status: "draft",
  registeredHelp: "Usuários no Sophos Central.",
  notes: [DRAFT_NOTE, "Licenças de servidor (Intercept X for Server) ficam fora desta contagem.", "Os níveis deste pacote usam os nomes antigos (Intercept X). A Sophos vende hoje Sophos Endpoint, EDR, XDR e MDR, e criou o Sophos Endpoint 100; o Intercept X Essentials saiu de venda em 1º de novembro (licenças por prazo; o artigo de out/2025 não repete o ano) e no fim de janeiro de 2026 (MSP Flex). Remapear os níveis quando os recursos de cada nível novo forem conferidos."],
});

export const sophosEmail = defineFamily({
  ...V,
  id: "sophos-email",
  name: "Sophos Email",
  technology: "Segurança de e-mail em nuvem",
  category: "security",
  metric: "PER_USER",
  unit: { singular: "caixa de correio", plural: "caixas de correio" },
  tiers: [tier("std", "Email Standard", 1), tier("adv", "Email Advanced", 2)],
  features: [
    feat("filter", "Antispam, antivírus e políticas", ["std", "adv"], [S.email.id]),
    feat("sandbox-dlp", "Sandbox, proteção de links, DLP e criptografia", ["adv"], [S.email.id]),
  ],
  rules: [
    { id: "SEM-01", name: "Por caixa de correio", description: "Licença por caixa de correio protegida.", sourceIds: [S.email.id] },
    { id: "SEM-02", name: "Phish Threat incluso", description: "Desde 10/12/2025, as licenças Sophos Email (CEMA) incluem o Sophos Phish Threat, em licença por prazo e MSP Flex. Na renovação, basta renovar o Sophos Email; um Phish Threat avulso do mesmo cliente pode sair da cotação.", sourceIds: [S.emailPhish.id] },
  ],
  sources: [S.email, S.emailPhish],
  status: "draft",
  notes: [DRAFT_NOTE, "O aviso de 10/12/2025 fala em licenças Sophos Email (CEMA) sem separar Standard e Advanced. A guia de licenciamento do Sophos Email no Sophos Central não pôde ser lida em 26/12/2026; os níveis do pacote seguem sem conferência."],
});

const NOW_SW = inLine([S.switch.id]);
const NOW_AP = inLine([S.wifi.id]);
const APX = life([S.retirement.id, S.apMigration.id, S.wifiSpecs.id], { eos: "2024-03-31", eost: "2027-12-31", note: "Fim de venda em 31/03/2024 (ou enquanto durar o estoque) e fim de vida em 31/12/2027, pelo calendário de retirada da Sophos." });
const CS210_24 = life([S.retirement.id], { eos: "2026-09-22", lr: "2030-12-22", eost: "2031-12-22", note: "Fim de venda do CS210-24FP anunciado em 22/09/2026; última renovação em 22/12/2030 e fim de vida em 22/12/2031. Sucessor não indicado no calendário." });
const apx = (model: string, note?: string) => to(model, model, note ?? "Migração indicada pela Sophos no Migration Center.", "validated");
export const sophosSwitchWifi = defineFamily({
  ...V,
  id: "sophos-switch-wifi",
  name: "Sophos Switch e Wireless",
  technology: "Switches e access points gerenciados pelo Sophos Central",
  category: "networking",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "equipamento", plural: "equipamentos" },
  coverageLabel: "Suporte por equipamento",
  tiers: [tier("hw", "Equipamento com suporte", 1)],
  features: [feat("central", "Gerência pelo Sophos Central e integração com o firewall", ["hw"], [S.switch.id, S.wifi.id])],
  hardware: [
    hw("CS101-8", "Sophos Switch CS101 8 portas", NOW_SW),
    hw("CS110-24", "Sophos Switch CS110 24 portas", NOW_SW),
    hw("CS110-48", "Sophos Switch CS110 48 portas", NOW_SW),
    hw("CS210-24", "Sophos Switch CS210 24 portas (CS210-24FP)", CS210_24),
    hw("CS210-48", "Sophos Switch CS210 48 portas", NOW_SW),
    hw("AP6-420", "Sophos AP6 420 (Wi-Fi 6)", NOW_AP),
    hw("AP6-840", "Sophos AP6 840 (Wi-Fi 6)", NOW_AP),
    hw("AP6-420E", "Sophos AP6 420E (Wi-Fi 6E)", NOW_AP),
    hw("APX120", "Sophos APX 120", APX, { successors: [apx("AP6-420")] }),
    hw("APX320", "Sophos APX 320", APX, { successors: [apx("AP6-420")] }),
    hw("APX530", "Sophos APX 530", APX, { successors: [apx("AP6-420E", "Migração indicada no calendário de retirada da Sophos."), apx("AP6-840", "Alternativa indicada no Migration Center.")] }),
    hw("APX740", "Sophos APX 740", APX, { successors: [apx("AP6-840", "Migração indicada pela Sophos: AP6 840 ou AP6 840E.")] }),
  ],
  parseSku: firstOf(
    hwParser("sophos", "sophos-switch-wifi", /^CS(1\d{2}|2\d{2})-(\d{1,2})/, (m) => `CS${m[1]}-${m[2]}`, "Sophos Switch", [S.switch.id]),
    hwParser("sophos", "sophos-switch-wifi", /^APX ?(\d{3})/, (m) => `APX${m[1]}`, "Sophos", [S.wifi.id]),
  ),
  rules: [{ id: "SSW-01", name: "Gerência sem licença extra", description: "Switches e APs Sophos são gerenciados pelo Sophos Central; o contrato cobre suporte e troca de hardware.", sourceIds: [S.switch.id, S.wifi.id] }],
  hints: { refresh: "APX migra para AP6. Conferir a cobertura e o PoE disponível nos switches." },
  sources: [S.switch, S.wifi, S.eol, S.apMigration, S.wifiSpecs, S.retirement],
  status: "draft",
  notes: [DRAFT_NOTE, "No calendário de retirada da Sophos (dez/2026), só o CS210-24FP tem fim de venda; CS101, CS110 e os demais CS210 estão disponíveis."],
});
