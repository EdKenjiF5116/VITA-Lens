import type { HardwareModel, Source } from "@/domain/types";
import { CISCO_SERVICE_LEVELS, PORTFOLIO_DATE as D, defineFamily, feat, inLine, noDates, parseCiscoService, rec, tier, to } from "./kit";

const ref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, official: true, note });
const src = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, accessedAt: D, official: true, note });

const S = {
  flex: ref("cisco-collab-flex", "Cisco Collaboration Flex Plan 3.0", "https://www.cisco.com/go/collaborationflexplan", "Webex Suite, Meetings e Calling por usuário (named user) ou por knowledge worker (enterprise agreement)."),
  wxcc: ref("cisco-webex-cc", "Webex Contact Center", "https://www.cisco.com/go/webex-contact-center", "Licença por agente (Standard ou Premium)."),
  devices: ref("cisco-webex-devices", "Cisco Collaboration Devices", "https://www.cisco.com/go/collaboration-devices"),
  phones: ref("cisco-ip-phones", "Cisco IP Phones", "https://www.cisco.com/go/ipphones"),
  te: ref("cisco-thousandeyes", "Cisco ThousandEyes", "https://www.thousandeyes.com/pricing", "Contratos por unidades de teste (cloud e enterprise agents) e pacotes por nível."),
  splunk: ref("splunk-pricing", "Splunk pricing", "https://www.splunk.com/en_us/products/pricing.html", "Ingestão (GB/dia) ou carga de trabalho (SVC)."),
  sntc: src("cisco-sntc", "Cisco Smart Net Total Care", "https://www.cisco.com/c/en/us/services/portfolio/product-technical-support/smart-net-total-care.html", "Contratos CON-<nível>-<produto>: TAC, troca de hardware e atualizações de software."),
  solution: ref("cisco-solution-support", "Cisco Solution Support", "https://www.cisco.com/go/solutionsupport", "Suporte por solução, com ponto único de contato no TAC."),
};

/* ======================= Webex ======================= */

const FLEX = [S.flex.id];

export const ciscoWebex = defineFamily({
  vendor: "cisco",
  vendorName: "Cisco",
  id: "cisco-webex",
  name: "Cisco Webex (Flex 3.0)",
  technology: "Reuniões, telefonia em nuvem e mensagens",
  category: "collaboration",
  line: "cisco-webex",
  metric: "PER_USER",
  unit: { singular: "usuário", plural: "usuários" },
  tiers: [tier("call", "Webex Calling", 1), tier("meet", "Webex Meetings", 2), tier("suite", "Webex Suite (Meetings + Calling)", 3)],
  addons: [tier("webinars", "Webex Webinars", 1)],
  features: [
    feat("messaging", "Mensagens e espaços de equipe", ["call", "meet", "suite"], FLEX),
    feat("calling", "Telefonia em nuvem (PSTN, ramais, filas)", ["call", "suite"], FLEX, { needsService: true }),
    feat("meetings", "Reuniões com gravação, transcrição e AI Assistant", ["meet", "suite"], FLEX),
    feat("large-meetings", "Reuniões grandes e eventos", ["meet", "suite"], FLEX),
  ],
  skus: [rec("cisco", "cisco-webex", "A-FLEX-3", { category: "SUBSCRIPTION", kind: "wrapper", description: "Collaboration Flex Plan 3.0 (guarda-chuva do pedido)", sourceIds: FLEX })],
  rules: [
    { id: "WX-01", name: "Named user ou Enterprise", description: "No Flex 3.0 o cliente compra por usuário nomeado ou para todos os knowledge workers (Enterprise Agreement).", sourceIds: FLEX },
    { id: "WX-02", name: "Suite em vez de dois produtos", description: "Quem usa Meetings e Calling para os mesmos usuários costuma pagar menos na Webex Suite.", sourceIds: FLEX },
  ],
  hints: { downgrade: "Usuários que só usam mensagens e reuniões pequenas podem não precisar de licença paga de Meetings." },
  sources: [S.flex],
  status: "draft",
  registeredHelp: "Usuários licenciados no Control Hub.",
});

export const ciscoWebexCc = defineFamily({
  vendor: "cisco",
  vendorName: "Cisco",
  id: "cisco-webex-cc",
  name: "Cisco Webex Contact Center",
  technology: "Contact center em nuvem, por agente",
  category: "collaboration",
  line: "cisco-webex",
  metric: "PER_CONCURRENT_USER",
  unit: { singular: "agente", plural: "agentes" },
  tiers: [tier("std", "Agente Standard", 1), tier("prem", "Agente Premium", 2)],
  features: [
    feat("voice", "Voz, roteamento e relatórios", ["std", "prem"], [S.wxcc.id]),
    feat("digital", "Canais digitais (chat, e-mail, WhatsApp) e IA para agentes", ["prem"], [S.wxcc.id]),
  ],
  rules: [{ id: "WXCC-01", name: "Agentes nomeados ou simultâneos", description: "O contrato define se a contagem é por agente nomeado ou simultâneo. Conferir no pedido.", sourceIds: [S.wxcc.id] }],
  sources: [S.wxcc],
  status: "draft",
  activeHelp: "Pico de agentes logados ao mesmo tempo no último trimestre.",
});

const PHONE = noDates([S.phones.id], "Datas não carregadas. Conferir o aviso de fim de vida do modelo.");
export const ciscoCollabDevices = defineFamily({
  vendor: "cisco",
  vendorName: "Cisco",
  id: "cisco-collab-devices",
  name: "Cisco dispositivos de colaboração",
  technology: "Salas Webex (Room, Board, Desk) e telefones IP",
  category: "collaboration",
  line: "cisco-webex",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "dispositivo", plural: "dispositivos" },
  coverageLabel: "Contrato de suporte ou licença de dispositivo",
  tiers: [tier("hw", "Dispositivo com suporte", 1)],
  features: [feat("device", "Dispositivo registrado no Webex ou no CUCM", ["hw"], [S.devices.id])],
  hardware: [
    ...([
      ["ROOM-KIT", "CS-KIT-K9", "Room Kit", "ROOM-BAR", "CS-BAR-K9"],
      ["ROOM-KIT-MINI", "CS-KITMINI-K9", "Room Kit Mini", "ROOM-BAR", "CS-BAR-K9"],
      ["ROOM-KIT-PLUS", "CS-KITPLUS-K9", "Room Kit Plus", "ROOM-KIT-EQ", "CS-KIT-EQ-K9"],
      ["ROOM-55", "CS-ROOM55-K9", "Room 55", "BOARD-PRO-55", "CS-BOARDPRO55-K9"],
      ["WEBEX-BOARD-55", "CS-BOARD55-K9", "Webex Board 55 (1ª geração)", "BOARD-PRO-55", "CS-BOARDPRO55-K9"],
      ["DX80", "CP-DX80-K9", "DX80", "DESK", "CS-DESK-K9"],
    ] as const).map<HardwareModel>(([m, sku, d, sm, ss]) => ({ model: m, skus: [sku], description: d, lifecycle: noDates([S.devices.id], "Geração anterior. Datas não carregadas: conferir o aviso de fim de vida."), successors: [to(sm, ss)] })),
    ...([
      ["ROOM-BAR", "CS-BAR-K9", "Room Bar"],
      ["ROOM-BAR-PRO", "CS-BARPRO-K9", "Room Bar Pro"],
      ["ROOM-KIT-EQ", "CS-KIT-EQ-K9", "Room Kit EQ"],
      ["ROOM-KIT-PRO", "CS-KITPRO-K9", "Room Kit Pro"],
      ["BOARD-PRO-55", "CS-BOARDPRO55-K9", "Board Pro 55"],
      ["BOARD-PRO-75", "CS-BOARDPRO75-K9", "Board Pro 75"],
      ["BOARD-PRO-55-G2", "CS-BRDP55-K9", "Board Pro 55 G2"],
      ["BOARD-PRO-75-G2", "CS-BRDP75-K9", "Board Pro 75 G2"],
      ["ROOM-KIT-PRO-G2", "CS-KITPRO-G2-K9", "Room Kit Pro G2"],
      ["NAVIGATOR", "CS-T10-TT-K9", "Room Navigator"],
      ["DESK-PRO", "CS-DESKPRO-K9", "Desk Pro"],
      ["DESK", "CS-DESK-K9", "Desk"],
      ["DESK-MINI", "CS-DESKMINI-K9", "Desk Mini"],
    ] as const).map<HardwareModel>(([m, sku, d]) => ({ model: m, skus: [sku], description: d, lifecycle: inLine([S.devices.id]) })),
    ...([
      ["CP-7821", "CP-7821-K9", "Telefone IP 7821", "CP-9841"],
      ["CP-7841", "CP-7841-K9", "Telefone IP 7841", "CP-9841"],
      ["CP-7861", "CP-7861-K9", "Telefone IP 7861", "CP-9851"],
      ["CP-8811", "CP-8811-K9", "Telefone IP 8811", "CP-9851"],
      ["CP-8841", "CP-8841-K9", "Telefone IP 8841", "CP-9851"],
      ["CP-8845", "CP-8845-K9", "Telefone IP 8845 (vídeo)", "CP-9861"],
      ["CP-8851", "CP-8851-K9", "Telefone IP 8851", "CP-9861"],
      ["CP-8865", "CP-8865-K9", "Telefone IP 8865 (vídeo)", "CP-9871"],
    ] as const).map<HardwareModel>(([m, sku, d, s]) => ({ model: m, skus: [sku], description: d, lifecycle: PHONE, successors: [to(s, `${s}`)] })),
    ...(["CP-9841", "CP-9851", "CP-9861", "CP-9871"] as const).map<HardwareModel>((m) => ({ model: m, skus: [m], description: `Telefone IP ${m.slice(3)} (série 9800)`, lifecycle: inLine([S.phones.id]) })),
  ],
  rules: [{ id: "DEV-01", name: "Dispositivo x licença de uso", description: "Dispositivos de sala registrados no Webex precisam de licença de dispositivo ou de sala. Telefones usam a licença do usuário (Calling).", sourceIds: [S.devices.id, S.flex.id] }],
  hints: { refresh: "Room Kit e DX80 de primeira geração costumam migrar para Room Bar e Desk. Telefones 7800/8800 migram para a série 9800, compatível com Webex Calling e CUCM." },
  sources: [S.devices, S.phones, S.flex],
  status: "draft",
});

/* ======================= Observabilidade ======================= */

export const ciscoThousandEyes = defineFamily({
  vendor: "cisco",
  vendorName: "Cisco",
  id: "cisco-thousandeyes",
  name: "Cisco ThousandEyes",
  technology: "Monitoramento de experiência digital e de rede",
  category: "observability",
  metric: "CONSUMPTION_BASED",
  unit: { singular: "unidade de teste", plural: "unidades de teste" },
  tiers: [tier("ess", "Essentials", 1), tier("adv", "Advantage", 2), tier("prem", "Premier", 3)],
  features: [
    feat("cloud-agents", "Testes a partir de cloud agents e enterprise agents", ["ess", "adv", "prem"], [S.te.id]),
    feat("endpoint", "Endpoint agents (experiência do usuário final)", ["adv", "prem"], [S.te.id]),
    feat("internet-insights", "Internet Insights e visibilidade de interrupções de provedores", ["prem"], [S.te.id]),
  ],
  rules: [{ id: "TE-01", name: "Consumo de unidades", description: "Testes consomem unidades conforme frequência e tipo. Sobra ou falta aparece no consumo mensal do portal.", sourceIds: [S.te.id] }],
  sources: [S.te],
  status: "draft",
  activeHelp: "Média de unidades consumidas por mês (relatório de uso do ThousandEyes).",
});

export const splunkPlatform = defineFamily({
  vendor: "cisco",
  vendorName: "Cisco",
  id: "cisco-splunk",
  name: "Splunk (Cisco)",
  technology: "SIEM e observabilidade: Splunk Enterprise e Splunk Cloud",
  category: "observability",
  metric: "PER_CAPACITY",
  unit: { singular: "GB/dia", plural: "GB/dia" },
  tiers: [tier("platform", "Splunk Platform (Enterprise ou Cloud)", 1)],
  addons: [tier("es", "Enterprise Security", 1), tier("itsi", "IT Service Intelligence", 2), tier("soar", "SOAR", 3)],
  features: [
    feat("search", "Coleta, indexação, busca e dashboards", ["platform"], [S.splunk.id]),
  ],
  rules: [{ id: "SPL-01", name: "Ingestão ou carga de trabalho", description: "O contrato é por volume de ingestão (GB/dia) ou por capacidade de carga (SVC). Conferir qual modelo o cliente tem antes de comparar consumo.", sourceIds: [S.splunk.id] }],
  sources: [S.splunk],
  status: "draft",
  activeHelp: "Média de ingestão diária dos últimos 30 dias (Monitoring Console).",
});

/* ======================= Serviços de suporte ======================= */

const SVC = [S.sntc.id];
export const ciscoServices = defineFamily({
  vendor: "cisco",
  vendorName: "Cisco",
  id: "cisco-services",
  name: "Cisco Smart Net e Solution Support",
  technology: "Contratos de suporte (TAC, troca de hardware, software)",
  category: "services",
  metric: "PER_DEVICE",
  unit: { singular: "equipamento coberto", plural: "equipamentos cobertos" },
  tiers: [
    tier("swss", "Software Support (SWSS / SAU)", 1),
    tier("partner", "Partner Support Service", 2),
    tier("snt", "Smart Net 8x5xNBD", 3),
    tier("sntp", "Smart Net 24x7x4", 4),
    tier("s2p", "Smart Net 24x7x2", 5),
    tier("osp", "Smart Net Onsite", 6),
    tier("sss", "Solution Support", 7),
  ],
  features: [
    feat("tac", "Acesso ao TAC e atualizações de software", ["swss", "partner", "snt", "sntp", "s2p", "osp", "sss"], SVC),
    feat("rma-nbd", "Troca de hardware no próximo dia útil", ["partner", "snt", "sntp", "s2p", "osp", "sss"], SVC),
    feat("rma-4h", "Troca de hardware em 4 horas, 24x7", ["sntp", "s2p", "osp"], SVC),
    feat("rma-2h", "Troca de hardware em 2 horas", ["s2p"], SVC),
    feat("onsite", "Técnico no local para a troca", ["osp"], SVC),
    feat("solution", "Ponto único de contato para a solução multiproduto", ["sss"], [S.solution.id]),
  ],
  parseSku: (sku) => {
    const s = parseCiscoService(sku);
    if (!s) return null;
    return { vendor: "cisco", familyId: "cisco-services", sku, category: "SUPPORT", kind: "base", tierId: s.tierId, description: `${s.name} para ${s.product}`, status: "draft", sourceIds: s.tierId === "sss" ? [S.solution.id] : SVC };
  },
  rules: [
    { id: "SVC-01", name: "Um contrato por equipamento", description: "Cada linha CON- cobre o equipamento (ou software) indicado no código do produto. Equipamento sem contrato perde troca de hardware e TAC.", sourceIds: SVC },
    { id: "SVC-02", name: "Nível conforme criticidade", description: "24x7x4 ou onsite só se justifica em equipamentos críticos. Acesso e borda costumam ficar em 8x5xNBD.", sourceIds: SVC },
    { id: "SVC-03", name: "Sem contrato após o fim de suporte", description: "Depois do último dia de suporte (LDoS) a Cisco não renova o contrato do equipamento.", sourceIds: SVC },
  ],
  hints: { downgrade: "Equipamentos de acesso com 24x7x4 podem descer para 8x5xNBD se houver estoque de contingência." },
  sources: [S.sntc, S.solution],
  status: "draft",
  activeHelp: "Equipamentos em produção que devem continuar cobertos.",
  notes: [`Níveis reconhecidos: ${Object.keys(CISCO_SERVICE_LEVELS).join(", ")}.`],
});
