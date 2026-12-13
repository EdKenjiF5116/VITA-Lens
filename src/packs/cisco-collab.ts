import type { HardwareModel, Source } from "@/domain/types";
import { CISCO_SERVICE_LEVELS, PORTFOLIO_DATE as D, defineFamily, feat, inLine, life, noDates, parseCiscoService, rec, tier, to } from "./kit";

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

const PHONE = noDates([S.phones.id], "Sem aviso de fim de venda encontrado em cisco.com (conferido em 13/12/2026). A página da série 8800 lista o modelo como disponível.");

/* Avisos de fim de venda conferidos em cisco.com na rotina de catálogo de 13/12/2026. */
const EOLD = "2026-12-13";
const eolSrc = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, accessedAt: EOLD, official: true, note });
const E = {
  roomKit: eolSrc("eol-room-kit", "End-of-Sale and End-of-Life Announcement for the Cisco Room Kit", "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/spark-room-kit-series/room-kit-eol.html", "Último pedido em 27/01/2025, fim de suporte em 31/01/2030. Substituto CS-BARPRO-K9 (Room Bar Pro)."),
  roomKitMini: eolSrc("eol-room-kit-mini", "End-of-Sale and End-of-Life Announcement for Cisco Room Kit Mini", "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/spark-room-kit-series/room-kit-mini-eol.html", "Último pedido em 18/06/2024, fim de suporte em 31/10/2029. Substituto CS-BAR-T-K9 (Room Bar com Navigator)."),
  roomKitPlus: eolSrc("eol-room-kit-plus", "End-of-Sale and End-of-Life Announcement for the Cisco Room Kit Plus (EOL15218, emendado)", "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/spark-room-kit-series/room-kit-plus-eol.html", "Último pedido em 20/07/2025, fim de suporte em 30/04/2030. Substituto CS-KIT-EQ-K9 (Room Kit EQ)."),
  room55: eolSrc("eol-room-55", "End-of-Sale and End-of-Life Announcement for the Cisco Webex Room 55", "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/spark-room-kit-series/webex-room-55-eol.html", "Último pedido em 11/11/2023, fim de suporte em 30/11/2028. Substituto CS-BRDP55-K9 (Board Pro 55 G2)."),
  board55: eolSrc("eol-webex-board-55", "End-of-Sale and End-of-Life Announcement for the Cisco Webex Board 55S", "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/webex-board/webex-board-55s-eol.html", "Último pedido em 10/05/2022, fim de suporte em 31/05/2027. Substituto CS-BRD55P-K9 (Board Pro 55)."),
  dx80: eolSrc("eol-dx80", "End-of-Sale and End-of-Life Announcement for the Cisco Webex DX80", "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/eos-eol-notice-c51-744413.html", "Último pedido em 30/01/2021, fim de suporte em 31/01/2026. Substitutos CS-DESK-K9, CS-DESK-C-K9 e CS-DESKPRO-K9."),
  codecPro: eolSrc("eol-room-kit-pro", "End-of-Sale and End-of-Life Announcement for the Cisco Codec Pro and Room Kit Pro", "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/spark-room-kit-series/codec-pro-room-kit-pro-eol.html", "Anúncio em 16/02/2026, último pedido em 19/05/2026, fim de suporte em 31/05/2031. Substituto CS-KPRO-Q-L-K9 (Room Kit G2)."),
  boardPro: eolSrc("eol-board-pro-g1", "End-of-Sale and End-of-Life Announcement for the Cisco Board Pro 55 and 75", "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/webex-board/board-pro-55-and-75-eol.html", "Último pedido em 26/11/2024, fim de suporte em 30/11/2029. Substitutos CS-BRDP55-K9 e CS-BRDP75-K9 (Board Pro G2)."),
  deskPro: eolSrc("eol-desk-pro", "End-of-Sale and End-of-Life Announcement for the Cisco Desk Pro", "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/webex-desk-series/desk-pro-eol.html", "Anúncio em 16/02/2026, último pedido em 16/03/2026, fim de suporte em 31/03/2031. Substituto CS-DESKP-C-K9 (Desk Pro G2)."),
  desk: eolSrc("eol-desk", "End-of-Sale and End-of-Life Announcement for the Cisco Desk (EOL15929)", "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/desktop-collaboration-experience-dx600-series/desk-eol.html", "Anúncio em 02/11/2026, último pedido em 03/05/2027, última renovação em 29/07/2031, fim de suporte em 31/05/2032. Substituto CS-DESKP-C-K9 (Desk Pro G2)."),
  deskMini: eolSrc("eol-desk-mini", "End-of-Sale and End-of-Life Announcement for the Cisco Desk Mini", "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/desktop-collaboration-experience-dx600-series/desk-mini-eol.html", "Anúncio em 14/04/2026, último pedido em 13/07/2026, fim de suporte em 31/07/2031. Substituto CS-DESKP-C-K9 (Desk Pro G2)."),
  cp7821: eolSrc("eol-cp-7821", "End-of-Sale and End-of-Life Announcement for the Cisco IP Phone 7821", "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/unified-ip-phone-7800-series/ip-phone-7821-eol.html", "Anúncio em 13/05/2026, último pedido em 28/10/2026, fim de suporte em 31/10/2031. Substituído pelo Desk Phone 9841."),
  cp7841: eolSrc("eol-cp-7841-7861", "End-of-Sale and End-of-Life Announcement for the Cisco IP Phone 7841 and 7861", "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/unified-ip-phone-7800-series/ip-phone-7841-7861-eol.html", "Anúncio em 23/10/2026, último pedido em 23/01/2027, última renovação em 19/04/2031, fim de suporte em 31/01/2032. Substituídos pelos Desk Phone 9841 e 9851."),
  cp8845: eolSrc("eol-cp-8845", "End-of-Sale and End-of-Life Announcement for the Cisco Video Phone 8845", "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/unified-ip-phone-8800-series/video-phone-8845-eol.html", "Último pedido em 27/07/2024, fim de suporte em 31/07/2029. Substituto CP-8865-K9."),
  cp8865: eolSrc("eol-cp-8865", "End-of-Sale and End-of-Life Announcement for the Cisco Video Phone 8865 (emendado)", "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/unified-ip-phone-8800-series/video-phone-8865-eol.html", "Último pedido em 26/04/2025 no corpo do aviso (a descrição da página cita 26/07/2025), fim de suporte em 31/07/2030. Substituto CP-8875-K9 (Video Phone 8875)."),
};
const V = "validated" as const;
const ok = (model: string, sku: string, note = "Migração indicada no aviso de fim de venda da Cisco.") => to(model, sku, note, V);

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
    { model: "ROOM-KIT", skus: ["CS-KIT-K9"], description: "Room Kit", lifecycle: life([E.roomKit.id], { ann: "2024-07-29", eos: "2025-01-27", eost: "2030-01-31", note: "Fim da manutenção de software em 27/01/2027." }), successors: [ok("ROOM-BAR-PRO", "CS-BARPRO-K9")] },
    { model: "ROOM-KIT-MINI", skus: ["CS-KITMINI-K9", "CS-KIT-MINI-K9"], description: "Room Kit Mini", lifecycle: life([E.roomKitMini.id], { ann: "2024-04-30", eos: "2024-06-18", eost: "2029-10-31", note: "Fim da manutenção de software em 29/10/2026." }), successors: [ok("ROOM-BAR", "CS-BAR-T-K9", "Migração indicada no aviso: Room Bar com Navigator de mesa.")] },
    { model: "ROOM-KIT-PLUS", skus: ["CS-KITPLUS-K9"], description: "Room Kit Plus", lifecycle: life([E.roomKitPlus.id], { ann: "2024-10-21", eos: "2025-07-20", eost: "2030-04-30", note: "Aviso EOL15218 emendado. Fim da manutenção de software em 21/04/2027." }), successors: [ok("ROOM-KIT-EQ", "CS-KIT-EQ-K9")] },
    { model: "ROOM-55", skus: ["CS-ROOM55-K9"], description: "Room 55", lifecycle: life([E.room55.id], { ann: "2022-02-10", eos: "2023-11-11", eost: "2028-11-30", note: "Fim da manutenção de software em 10/11/2025." }), successors: [ok("BOARD-PRO-55-G2", "CS-BRDP55-K9")] },
    { model: "WEBEX-BOARD-55", skus: ["CS-BOARD55-K9"], description: "Webex Board 55 (1ª geração)", lifecycle: life([E.board55.id], { ann: "2021-11-09", eos: "2022-05-10", eost: "2027-05-31", note: "Os avisos de agosto de 2021 foram retirados pela Cisco; vale o aviso do Board 55S." }), successors: [ok("BOARD-PRO-55", "CS-BRD55P-K9", "Migração indicada no aviso. O Board Pro 55 também saiu de venda; o caminho atual é o Board Pro 55 G2.")] },
    { model: "DX80", skus: ["CP-DX80-K9"], description: "DX80", lifecycle: life([E.dx80.id], { ann: "2020-10-30", eos: "2021-01-30", eost: "2026-01-31", note: "Suporte encerrado." }), successors: [ok("DESK", "CS-DESK-K9", "Migração indicada no aviso (Desk, Desk Carbon Black ou Desk Pro). O Desk também tem aviso de fim de venda.")] },
    ...([
      ["ROOM-BAR", "CS-BAR-K9", "Room Bar"],
      ["ROOM-BAR-PRO", "CS-BARPRO-K9", "Room Bar Pro"],
      ["ROOM-KIT-EQ", "CS-KIT-EQ-K9", "Room Kit EQ"],
      ["BOARD-PRO-55-G2", "CS-BRDP55-K9", "Board Pro 55 G2"],
      ["BOARD-PRO-75-G2", "CS-BRDP75-K9", "Board Pro 75 G2"],
    ] as const).map<HardwareModel>(([m, sku, d]) => ({ model: m, skus: [sku], description: d, lifecycle: inLine([S.devices.id], "Sem aviso de fim de venda em cisco.com (conferido em 13/12/2026).") })),
    { model: "ROOM-KIT-PRO", skus: ["CS-KITPRO-K9"], description: "Room Kit Pro", lifecycle: life([E.codecPro.id], { ann: "2026-02-16", eos: "2026-05-19", eost: "2031-05-31", note: "Fim da manutenção de software em 18/05/2028. Codec Pro avulso (CS-CODEC-PRO-K9) migra para CS-CPRO-K9." }), successors: [ok("ROOM-KIT-PRO-G2", "CS-KPRO-Q-L-K9")] },
    { model: "BOARD-PRO-55", skus: ["CS-BOARDPRO55-K9", "CS-BRD55P-K9"], description: "Board Pro 55", lifecycle: life([E.boardPro.id], { ann: "2024-05-28", eos: "2024-11-26", eost: "2029-11-30", note: "Fim da manutenção de software em 26/11/2026." }), successors: [ok("BOARD-PRO-55-G2", "CS-BRDP55-K9")] },
    { model: "BOARD-PRO-75", skus: ["CS-BOARDPRO75-K9", "CS-BRD75P-K9"], description: "Board Pro 75", lifecycle: life([E.boardPro.id], { ann: "2024-05-28", eos: "2024-11-26", eost: "2029-11-30", note: "Fim da manutenção de software em 26/11/2026." }), successors: [ok("BOARD-PRO-75-G2", "CS-BRDP75-K9")] },
    { model: "ROOM-KIT-PRO-G2", skus: ["CS-KITPRO-G2-K9", "CS-KPRO-Q-L-K9"], description: "Room Kit Pro G2", lifecycle: inLine([S.devices.id], "Sucessor do Room Kit Pro no aviso de fim de venda (CS-KPRO-Q-L-K9).") },
    { model: "NAVIGATOR", skus: ["CS-T10-TT-K9"], description: "Room Navigator", lifecycle: inLine([S.devices.id], "Os avisos de 2023 trocaram só o part number para a versão First Light (CS-T10-WM-L-K9 e CS-T10-TS-L-K9). O produto continua à venda.") },
    { model: "DESK-PRO", skus: ["CS-DESKPRO-K9"], description: "Desk Pro", lifecycle: life([E.deskPro.id], { ann: "2026-02-16", eos: "2026-03-16", eost: "2031-03-31", note: "Fim da manutenção de software em 16/03/2028." }), successors: [ok("DESK-PRO-G2", "CS-DESKP-C-K9")] },
    { model: "DESK", skus: ["CS-DESK-K9"], description: "Desk", lifecycle: life([E.desk.id], { ann: "2026-11-02", eos: "2027-05-03", lr: "2031-07-29", eost: "2032-05-31", note: "Aviso EOL15929. Fim da manutenção de software em 02/05/2029." }), successors: [ok("DESK-PRO-G2", "CS-DESKP-C-K9")] },
    { model: "DESK-MINI", skus: ["CS-DESKMINI-K9"], description: "Desk Mini", lifecycle: life([E.deskMini.id], { ann: "2026-04-14", eos: "2026-07-13", eost: "2031-07-31", note: "Fim da manutenção de software em 13/07/2028." }), successors: [ok("DESK-PRO-G2", "CS-DESKP-C-K9")] },
    { model: "DESK-PRO-G2", skus: ["CS-DESKP-C-K9"], description: "Desk Pro G2 (Carbon Black)", lifecycle: inLine([E.deskPro.id], "Sucessor indicado nos avisos de Desk, Desk Mini e Desk Pro.") },
    { model: "CP-7821", skus: ["CP-7821-K9"], description: "Telefone IP 7821", lifecycle: life([E.cp7821.id], { ann: "2026-05-13", eos: "2026-10-28", eost: "2031-10-31", note: "Fim da manutenção de software em 28/10/2027." }), successors: [ok("CP-9841", "CP-9841", "O aviso indica o Desk Phone 9841, sem part number.")] },
    { model: "CP-7841", skus: ["CP-7841-K9"], description: "Telefone IP 7841", lifecycle: life([E.cp7841.id], { ann: "2026-10-23", eos: "2027-01-23", lr: "2031-04-19", eost: "2032-01-31", note: "Fim da manutenção de software em 22/01/2028." }), successors: [ok("CP-9841", "CP-9841", "O aviso indica o Desk Phone 9841, sem part number.")] },
    { model: "CP-7861", skus: ["CP-7861-K9"], description: "Telefone IP 7861", lifecycle: life([E.cp7841.id], { ann: "2026-10-23", eos: "2027-01-23", lr: "2031-04-19", eost: "2032-01-31", note: "Fim da manutenção de software em 22/01/2028." }), successors: [ok("CP-9851", "CP-9851", "O aviso indica o Desk Phone 9851, sem part number.")] },
    ...([
      ["CP-8811", "CP-8811-K9", "Telefone IP 8811", "CP-9851"],
      ["CP-8841", "CP-8841-K9", "Telefone IP 8841", "CP-9851"],
      ["CP-8851", "CP-8851-K9", "Telefone IP 8851", "CP-9861"],
    ] as const).map<HardwareModel>(([m, sku, d, s]) => ({ model: m, skus: [sku], description: d, lifecycle: PHONE, successors: [to(s, `${s}`)] })),
    { model: "CP-8845", skus: ["CP-8845-K9"], description: "Telefone IP 8845 (vídeo)", lifecycle: life([E.cp8845.id], { ann: "2024-01-27", eos: "2024-07-27", eost: "2029-07-31", note: "Fim da manutenção de software em 27/07/2025." }), successors: [ok("CP-8865", "CP-8865-K9", "Migração indicada no aviso. O 8865 também saiu de venda; o caminho atual é o Video Phone 8875.")] },
    { model: "CP-8865", skus: ["CP-8865-K9"], description: "Telefone IP 8865 (vídeo)", lifecycle: life([E.cp8865.id], { ann: "2025-02-26", eos: "2025-04-26", eost: "2030-07-31", note: "Aviso emendado: o corpo traz último pedido em 26/04/2025 e a descrição da página, 26/07/2025. Fim da manutenção de software em 26/07/2025." }), successors: [ok("CP-8875", "CP-8875-K9")] },
    { model: "CP-8875", skus: ["CP-8875-K9"], description: "Video Phone 8875", lifecycle: inLine([E.cp8865.id], "Sucessor do 8865 indicado no aviso de fim de venda.") },
    ...(["CP-9841", "CP-9851", "CP-9861", "CP-9871"] as const).map<HardwareModel>((m) => ({ model: m, skus: [m], description: `Telefone IP ${m.slice(3)} (série 9800)`, lifecycle: inLine([S.phones.id]) })),
  ],
  rules: [{ id: "DEV-01", name: "Dispositivo x licença de uso", description: "Dispositivos de sala registrados no Webex precisam de licença de dispositivo ou de sala. Telefones usam a licença do usuário (Calling).", sourceIds: [S.devices.id, S.flex.id] }],
  hints: { refresh: "Room Kit, Room Kit Mini e DX80 migram para Room Bar Pro, Room Bar e Desk Pro G2, conforme os avisos da Cisco. Telefones 7800 migram para a série 9800 e o 8865 para o 8875." },
  sources: [S.devices, S.phones, S.flex, ...Object.values(E)],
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
