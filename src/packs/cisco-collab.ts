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
  splunk: { ...ref("splunk-pricing", "Splunk pricing", "https://www.splunk.com/en_us/products/pricing.html", "Splunk Cloud Platform por atividade, ingestão ou carga de trabalho; Splunk Enterprise por ingestão ou carga de trabalho; usuários ilimitados nos dois. Enterprise Security em Essentials Edition e Premier Edition. Lida pelo endereço do FAQ (products/pricing/faqs/enterprise-and-cloud.html), que serve esta página."), accessedAt: "2026-12-25" },
  splunkModels: { ...ref("splunk-pricing-models", "Splunk Pricing Models", "https://www.splunk.com/en_us/products/pricing/pricing-models.html", "Workload Pricing (SVC no Splunk Cloud Platform, vCPU no Splunk Enterprise), Ingest Pricing (GB/dia) e Activity-based pricing (só Splunk Cloud Platform). Entity Pricing vale para Observability Cloud e AppDynamics. Cloud em assinatura anual; on-premises em licença de prazo (term license)."), accessedAt: "2026-12-25" },
  sntc: src("cisco-sntc", "Cisco Smart Net Total Care", "https://www.cisco.com/c/en/us/services/portfolio/product-technical-support/smart-net-total-care.html", "Contratos CON-<nível>-<produto>: TAC, troca de hardware e atualizações de software."),
  solution: ref("cisco-solution-support", "Cisco Solution Support", "https://www.cisco.com/go/solutionsupport", "Suporte por solução, com ponto único de contato no TAC."),
};

/* Documentos oficiais conferidos na rotina de catálogo de 16/12/2026. */
const HOJE = "2026-12-16";
const chk = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, accessedAt: HOJE, official: true, note });
const R = {
  flex3: chk("cisco-flex3-ds", "Cisco Collaboration Flex Plan 3.0 and Webex Suite Data Sheet (atualizado em 18/06/2026)", "https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/collaboration-flex-plan3-data-sheet.html", "Webex Suite em dois níveis (Suite e Suite Essentials, só nuvem). Compra por Enterprise Agreement (mínimo de 250 knowledge workers, 15% de margem de crescimento), Named User (mínimo de 5 para a Suite) ou Active User (só Meetings, mínimo de 40)."),
  wxNuEol: chk("eol-webex-named-user", "End-of-Sale and End-of-Life Announcement for the Cisco Webex-Named User (A-WX-NAMED-USER) Offer", "https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/webex-named-user-offer-eol.html", "Anúncio em 25/05/2022, último pedido e última alteração ou renovação em 23/11/2022, fim de suporte em 30/11/2025. Migração indicada: Collaboration Flex Plan 3.0 (A-FLEX-3)."),
  ccDs: chk("cisco-flex3-cc-ds", "Cisco Collaboration Flex 3.0 Contact Center Data Sheet (atualizado em 11/06/2026)", "https://www.cisco.com/c/en/us/products/collateral/customer-collaboration/collab-flex-3-contact-center-ds.html", "Standard Agent e Premium Agent. Contagem Concurrent Agent (todas as plataformas) ou Named Agent (só Webex Contact Center). Supervisores e administradores sempre Premium. IA vendida em unidades."),
  teOg: chk("cisco-thousandeyes-og", "Cisco ThousandEyes Ordering Guide (atualizado em 27/08/2026)", "https://www.cisco.com/c/en/us/products/collateral/security/cisco-thousandeyes-og.html", "Endpoint Experience e Cloud Insights em dois níveis, Essentials e Advantage. TE-UNITS com mínimo de 2.000 unidades (500 quando combinado com usuários ou Internet Insights). Internet Insights em pacotes à parte (TE-INSIGHTS)."),
};

/* Avisos de fim de venda do Flex Plan conferidos em cisco.com na rotina de catálogo de 19/12/2026. */
const R19 = "2026-12-19";
const chk19 = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, accessedAt: R19, official: true, note });
const F = {
  flex2: chk19("eol-flex-v2-a-flex", "End-of-Sale and End-of-Life Announcement for the Cisco Collaboration Flex Plan v2.0 Offer (Legacy / A-FLEX) (EOL15825, emendado)", "https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/flex-plan-v2-legacy-a-flex-eol.html", "Anúncio em 31/01/2026, último pedido em 01/08/2026, última renovação ou alteração em 31/07/2027, fim de suporte em 31/07/2028. Afeta o guarda-chuva A-FLEX e centenas de PIDs A-FLEX-*. A seção de migração não pôde ser lida por inteiro nesta conferência."),
  flex2cc: chk19("eol-flex-v2-a-flex-cc", "End-of-Sale and End-of-Life Announcement for the Cisco Collaboration Flex Plan for Contact Center v2.0 Offer (Legacy / A-FLEX-CC) (EOL15826, emendado)", "https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/flex-plan-v2-legacy-a-flex-cc-eol.html", "Anúncio em 31/01/2026, último pedido em 01/08/2026, última renovação ou alteração em 31/07/2027, fim de suporte em 31/07/2028. Migração indicada: Collaboration Flex 3.0 Contact Center (A-FLEX-3-CC)."),
  wfo: chk19("eol-webex-wfo", "End-of-Sale and End-of-Life Announcement for the Cisco Webex WFO (EOL15916)", "https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/webex-wfo-eol.html", "Anúncio em 01/07/2026, último pedido em 25/07/2026, última renovação ou alteração em 30/07/2027, fim de suporte em 31/07/2031. Afeta os PIDs A-FLEX-WFO-* (gravação, qualidade, WFM e analytics). Sem PID substituto: a Cisco indica SKUs compatíveis no SolutionsPlus ou os recursos nativos do Webex Contact Center (gravação, AI Assistant, AI QM e AI WEM)."),
  list: chk19("cisco-flex-eos-list", "Cisco Collaboration Flex Plan: End-of-Life and End-of-Sale Notices", "https://www.cisco.com/c/en/us/products/unified-communications/collaboration-flex-plan/eos-eol-notice-listing.html", "Avisos de 2026: Flex v2.0 (A-FLEX, 06/02/2026), Flex Contact Center v2.0 (A-FLEX-CC, 09/02/2026), HaaS 2.0 (01/05/2026), Webex WFO (30/06/2026) e UCM Cloud for Government (14/10/2026)."),
};

/* Avisos e documentos oficiais conferidos na rotina de catálogo de 28/12/2026. */
const R28 = "2026-12-28";
const chk28 = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, accessedAt: R28, official: true, note });
const C28 = {
  sp: chk28("eol-webex-calling-sp-offer", "End-of-Sale and End-of-Life Announcement for the Cisco Webex Calling SP Offer (EOL14860, emendado em 22/10/2026)", "https://www.cisco.com/c/en/us/products/collateral/unified-communications/webex-calling/webex-calling-sp-offer-eol.html", "Anúncio em 14/10/2022; último pedido e última alteração ou renovação em 14/04/2023; fim de suporte em 30/04/2025. Webex Calling SP e SP for Partners foram consolidados na oferta Webex Calling: A-FLEX-C-PRO-SP para A-FLEX-C-PRO, A-FLEX-CA-DEV-SP para A-FLEX-CA-DEV, A-FLEX-CL-CA-SP para A-FLEX-CL-CA, A-WORK-SP-COM-ENT para A-WORK-COM-ENT, A-WORK-SPCAL-U-ENT para A-WORK-CALL-U-ENT, A-WORK-SPCALL-ENT para A-WORK-CALL-ENT, A-WORK-SPCALL-O para A-WORK-CALL-O e A-WORK-SPCALL-U para A-WORK-CALL-U."),
  callingList: chk28("cisco-webex-calling-eos-list", "Cisco Webex Calling: End-of-Life and End-of-Sale Notices", "https://www.cisco.com/c/en/us/products/unified-communications/webex-calling/eos-eol-notice-listing.html", "Um único aviso: Webex Calling SP Offer (atualizado em 22/10/2026)."),
  training: chk28("eol-webex-training-center", "End-of-Sale and End-of-Life Announcement for Webex Training Center (EOL15602)", "https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/webex-training-center-eol.html", "Atualizado em 11/12/2025. Anúncio e fim de venda em 15/09/2025; alteração ou renovação e suporte até 31/03/2026, quando o produto ficou inacessível. PIDs A-FLEX-NUCM-TC, A-FLEX-NUM-TC, A-FLEX-TC-ENT, A-FLEX-F-NUM-TC e A-FLEX-F-TC-ENT. Migração: Webex Meetings ou Webinars."),
  support: chk28("eol-webex-support-center", "End-of-Sale and End-of-Life Announcement for Webex Support Center (EOL15653)", "https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/webex-support-center-eol.html", "Atualizado em 11/12/2025. Anúncio e fim de venda em 15/09/2025; alteração ou renovação e suporte até 31/03/2026. PIDs A-FLEX-NUM-SC, A-FLEX-NUCM-SC, A-FLEX-F-NUM-SC, A-FLEX-SC-ENT e A-FLEX-F-SC-ENT. Migração: Webex Meetings (controle remoto); filas e chat pelo SolutionsPlus (Imagicle UCX Engage) ou Webex Contact Center."),
  edu: chk28("eol-flex3-education-offer", "End-of-Sale and End-of-Life Announcement for the Cisco Flex 3.0 for Education Offer (EOL14869)", "https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/flex-education-offer-eol.html", "Anúncio em 15/12/2022; último pedido em 15/06/2023; última alteração ou renovação em 14/06/2025; fim de suporte em 30/06/2026. Afeta A-FLEX-3-EDU e 18 PIDs A-FLEX-*-EDU, -STU e -FAC. Migração: opção Education Customer nos add-ons do A-FLEX-3."),
  wcce: chk28("eol-wcce-addons-select-skus", "End-of-Sale and End-of-Life Announcement for the Cisco Webex Contact Center Enterprise Add-ons - Select Skus (EOL15081)", "https://www.cisco.com/c/en/us/products/collateral/contact-center/webex-contact-center-enterprise/webex-contact-center-enterprise-skus-eol.html", "Anúncio em 01/08/2023; último pedido em 31/01/2024; alteração ou renovação e suporte até 31/01/2026. 14 PIDs A-FLEX-WCCE-* (NR3, NV, OBL, CER, DID, TF e variantes -O e -ENT). Sem SKU substituto: considerar a oferta equivalente do SolutionsPlus."),
  flexList: chk28("cisco-flex-eos-list-2812", "Cisco Collaboration Flex Plan: End-of-Life and End-of-Sale Notices (releitura)", "https://www.cisco.com/c/en/us/products/unified-communications/collaboration-flex-plan/eos-eol-notice-listing.html", "Releitura em 28/12/2026 (cópia de 24/10/2026): o aviso mais recente é o UCM Cloud for Government (14/10/2026); nenhum aviso novo para Webex Suite, Meetings, Calling ou Contact Center."),
  teAgents: { id: "thousandeyes-enterprise-agent-lifecycle", title: "ThousandEyes: Enterprise Agent Support Lifecycle", publisher: "Cisco ThousandEyes", url: "https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/enterprise-agent-support-lifecycle", accessedAt: R28, official: true, note: "Aviso de 90 dias para mudanças. Fases: Full Support, End of Installation Support (90 dias antes do EoS), End of Support e End of Life (60 dias depois do EoS, quando o agente para de se comunicar). Ubuntu 22.04: EoS em 30/04/2027 e EoL em 30/06/2027; Ubuntu 24.04: EoS em 30/04/2029. RHEL/Oracle Linux 9.6: EoS em 30/05/2027; 8.10: EoS em 31/05/2029. Alpine 3.21: EoS em 01/11/2026 e EoL em 04/01/2027." } as Source,
  teIicv: chk28("eol-as-f-thousandeyes-iicv", "End-of-Sale and End-of-Life for AS-F ThousandEyes Insights for Internet and Cloud Visibility (IICV)", "https://www.cisco.com/c/dam/en_us/about/doing_business/legal/service_descriptions/docs/external_as-f-thousandeyes-iicv-eos-annoucement-cisco-july2025.pdf", "Anúncio público em 23/10/2025 (a lista de serviços diz 25/10/2025); último dia para cotar em 20/02/2026; fim de venda em 20/04/2026; suporte até o fim do contrato ativo. SKUs ASF-EN1-G-CIIS-AAS, ASF-EN1-G-CIIS-EMP e ASF-EN1-G-CIIS-WAN. Sem substituto indicado."),
  legacySvc: chk28("eol-cisco-legacy-service-offers", "End-of-Sale and End-of-Life Announcement for Solution Support, Expert Care, Extended End of Vulnerability Support, Spares Onsite, Business 4HR RMA, Smart Assist, UCS Onsite Troubleshooting, and Services Full Coverage", "https://www.cisco.com/c/dam/en_us/about/doing_business/legal/service_descriptions/docs/eos-eol-announcement-legacy-offers.pdf", "Anúncio público em 10/09/2025, atualizado em 26/01/2026 (o Extended End of Vulnerability Support saiu do aviso e continua à venda). Último dia de pedido e de renovação: 25/07/2026. Fim de suporte dos contratos ativos: 25/07/2031. Alternativas: Solution Support para Cisco Support - Standard; Expert Care para Cisco Support - Signature; Smart Assist para Cisco Support; UCS Onsite Troubleshooting para 24x7x4 Onsite RMA; Services Full Coverage para Services EA; Spares Onsite para sparing próprio ou RMA. Business 4HR RMA sem alternativa na tabela. Smart Net Total Care, SWSS e Partner Support Service não são citados."),
  svcList: chk28("cisco-services-eos-list", "Cisco: End of Sales Services Announcements", "https://www.cisco.com/c/en/us/about/legal/service-descriptions/end-of-sale-service-eos.html", "Anúncios de 2026: Virtual Visitation Service (11/05/2026) e Advanced Services-Fixed (21/04/2026). Nenhum anúncio próprio de Smart Net Total Care; o de Solution Support e serviços legados é de 10/09/2025, atualizado em 2026."),
};

/* ======================= Webex ======================= */

const FLEX = [S.flex.id];
const FLEX3 = [S.flex.id, R.flex3.id];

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
  skus: [
    rec("cisco", "cisco-webex", "A-FLEX-3", { category: "SUBSCRIPTION", kind: "wrapper", description: "Collaboration Flex Plan 3.0 (guarda-chuva do pedido)", sourceIds: FLEX }),
    rec("cisco", "cisco-webex", "A-WX-NAMED-USER", {
      category: "SUBSCRIPTION",
      kind: "wrapper",
      description: "Webex Named User (oferta antiga, fim de suporte em 30/11/2025)",
      legacy: { replacedBy: "A-FLEX-3", note: "Aviso de fim de venda da Cisco: último pedido e última renovação em 23/11/2022, suporte até 30/11/2025. Migração indicada para o Collaboration Flex Plan 3.0." },
      status: "validated",
      sourceIds: [R.wxNuEol.id],
    }),
    rec("cisco", "cisco-webex", "A-FLEX-3-EDU", {
      category: "SUBSCRIPTION",
      kind: "wrapper",
      description: "Flex 3.0 for Education (oferta antiga, fim de suporte em 30/06/2026)",
      legacy: { replacedBy: "A-FLEX-3", note: "Aviso EOL14869: último pedido em 15/06/2023, última renovação em 14/06/2025, suporte até 30/06/2026. Migração para o A-FLEX-3 com a opção Education Customer nos add-ons." },
      status: "validated",
      sourceIds: [C28.edu.id],
    }),
    ...([
      ["A-FLEX-C-PRO-SP", "A-FLEX-C-PRO"],
      ["A-FLEX-CA-DEV-SP", "A-FLEX-CA-DEV"],
      ["A-FLEX-CL-CA-SP", "A-FLEX-CL-CA"],
      ["A-WORK-SP-COM-ENT", "A-WORK-COM-ENT"],
      ["A-WORK-SPCAL-U-ENT", "A-WORK-CALL-U-ENT"],
      ["A-WORK-SPCALL-ENT", "A-WORK-CALL-ENT"],
      ["A-WORK-SPCALL-O", "A-WORK-CALL-O"],
      ["A-WORK-SPCALL-U", "A-WORK-CALL-U"],
    ] as const).map(([sku, replacedBy]) =>
      rec("cisco", "cisco-webex", sku, {
        category: "SUBSCRIPTION",
        kind: "base",
        tierId: "call",
        description: "Webex Calling SP (PID antigo, suporte encerrado em 30/04/2025)",
        legacy: { replacedBy, note: "Aviso EOL14860: último pedido e última renovação em 14/04/2023, suporte até 30/04/2025. Webex Calling SP foi consolidado na oferta Webex Calling." },
        status: "validated",
        sourceIds: [C28.sp.id],
      }),
    ),
  ],
  rules: [
    { id: "WX-01", name: "Enterprise, Named User ou Active User", description: "No Flex 3.0 o cliente compra por Enterprise Agreement (todos os knowledge workers, mínimo de 250, com 15% de margem de crescimento), por Named User (sem mínimo, exceto 5 usuários para a Webex Suite) ou por Active User (só Webex Meetings, mínimo de 40 usuários ativos).", sourceIds: FLEX3 },
    { id: "WX-02", name: "Suite em vez de dois produtos", description: "Quem usa Meetings e Calling para os mesmos usuários costuma pagar menos na Webex Suite.", sourceIds: FLEX },
    { id: "WX-03", name: "Dois níveis de Webex Suite", description: "A Webex Suite é vendida em dois níveis no Flex 3.0: Webex Suite (nuvem e on-premises) e Webex Suite Essentials (só nuvem). Conferir qual o cliente tem antes de comparar recursos.", sourceIds: [R.flex3.id] },
    { id: "WX-04", name: "Named User antigo fora de suporte", description: "A oferta A-WX-NAMED-USER saiu de venda em 23/11/2022 e o suporte terminou em 30/11/2025. Quem ainda tem essa assinatura precisa migrar para o Flex 3.0 (A-FLEX-3).", sourceIds: [R.wxNuEol.id] },
    { id: "WX-05", name: "Flex Plan 2.0 (A-FLEX) fora de venda", description: "A oferta legada Collaboration Flex Plan v2.0 (A-FLEX) saiu de venda em 01/08/2026 (aviso EOL15825). Renovações e alterações são aceitas até 31/07/2027 e o suporte termina em 31/07/2028. Quem ainda tem A-FLEX precisa planejar a troca antes de 31/07/2027.", sourceIds: [F.flex2.id] },
    { id: "WX-06", name: "Training Center e Support Center encerrados", description: "O Webex Training Center (aviso EOL15602) e o Webex Support Center (aviso EOL15653) saíram de venda em 15/09/2025 e ficaram sem suporte em 31/03/2026. PIDs A-FLEX-*-TC e A-FLEX-*-SC não renovam: Training Center migra para Webex Meetings ou Webinars; Support Center para Webex Meetings, com filas e chat pelo SolutionsPlus ou pelo Webex Contact Center.", sourceIds: [C28.training.id, C28.support.id] },
    { id: "WX-07", name: "Webex Calling SP e Flex 3.0 Education encerrados", description: "Os PIDs Webex Calling SP (A-FLEX-*-SP e A-WORK-SP*) estão sem suporte desde 30/04/2025 (aviso EOL14860) e migram para os PIDs equivalentes da oferta Webex Calling. A oferta Flex 3.0 for Education (A-FLEX-3-EDU) ficou sem suporte em 30/06/2026 (aviso EOL14869) e migra para o A-FLEX-3 com a opção Education Customer.", sourceIds: [C28.sp.id, C28.edu.id] },
  ],
  hints: { downgrade: "Usuários que só usam mensagens e reuniões pequenas podem não precisar de licença paga de Meetings.", lifecycle: "Contrato com A-FLEX-3-EDU, PIDs Webex Calling SP ou add-ons Training Center e Support Center já está sem suporte: renovar pelos PIDs atuais do A-FLEX-3." },
  sources: [S.flex, R.flex3, R.wxNuEol, F.flex2, F.list, C28.sp, C28.callingList, C28.training, C28.support, C28.edu, C28.flexList],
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
    feat("voice", "Voz, roteamento e relatórios", ["std", "prem"], [S.wxcc.id, R.ccDs.id]),
    feat("digital", "Canais digitais com agente (SMS, WhatsApp, Facebook Messenger), relatórios multicanal e privilégios de supervisor", ["prem"], [S.wxcc.id, R.ccDs.id]),
  ],
  rules: [
    { id: "WXCC-01", name: "Agentes simultâneos ou nomeados", description: "Concurrent Agent conta o máximo de usuários do contact center logados ao mesmo tempo (vale para todas as plataformas). Named Agent conta cada usuário único que entra no mês (só Webex Contact Center). Conferir no pedido.", sourceIds: [S.wxcc.id, R.ccDs.id] },
    { id: "WXCC-02", name: "Supervisor e administrador são Premium", description: "Supervisores e administradores sempre precisam de licença Premium Agent, em qualquer plataforma.", sourceIds: [R.ccDs.id] },
    { id: "WXCC-03", name: "IA vendida em unidades", description: "Webex AI Agent (Scripted ou Autonomous), Cisco AI Assistant e Webex AI QM são vendidos em unidades à parte, fora dos níveis Standard e Premium.", sourceIds: [R.ccDs.id] },
    { id: "WXCC-04", name: "Flex Contact Center 2.0 (A-FLEX-CC) fora de venda", description: "A oferta legada A-FLEX-CC saiu de venda em 01/08/2026 (aviso EOL15826). Renovações e alterações são aceitas até 31/07/2027 e o suporte termina em 31/07/2028. A Cisco indica o Flex 3.0 Contact Center (A-FLEX-3-CC).", sourceIds: [F.flex2cc.id] },
    { id: "WXCC-05", name: "Webex WFO fora de venda", description: "Os add-ons Webex WFO (PIDs A-FLEX-WFO-*: gravação, qualidade, WFM e analytics) saíram de venda em 25/07/2026 (aviso EOL15916), com renovação até 30/07/2027 e suporte até 31/07/2031. Não há PID substituto: a Cisco indica SKUs do SolutionsPlus ou os recursos nativos do Webex Contact Center (gravação, AI Assistant, AI QM e AI WEM).", sourceIds: [F.wfo.id] },
    { id: "WXCC-06", name: "Add-ons do Webex Contact Center Enterprise encerrados", description: "Os add-ons A-FLEX-WCCE-* (NR3, NV, OBL, CER, DID e TF, com as variantes -O e -ENT) saíram de venda em 31/01/2024 (aviso EOL15081) e ficaram sem suporte em 31/01/2026. Não há SKU substituto: a Cisco indica a oferta equivalente do SolutionsPlus.", sourceIds: [C28.wcce.id] },
  ],
  skus: [
    rec("cisco", "cisco-webex-cc", "A-FLEX-CC", {
      category: "SUBSCRIPTION",
      kind: "wrapper",
      description: "Collaboration Flex Plan for Contact Center v2.0 (oferta antiga, fim de venda em 01/08/2026)",
      legacy: { replacedBy: "A-FLEX-3-CC", note: "Aviso EOL15826: último pedido em 01/08/2026, última renovação ou alteração em 31/07/2027, suporte até 31/07/2028. Migração indicada para o Flex 3.0 Contact Center." },
      status: "validated",
      sourceIds: [F.flex2cc.id],
    }),
  ],
  hints: { refresh: "Contratos A-FLEX-CC e add-ons Webex WFO saíram de venda em 2026; renovação só até julho de 2027." },
  sources: [S.wxcc, R.ccDs, F.flex2cc, F.wfo, F.list, C28.wcce],
  status: "draft",
  activeHelp: "Pico de agentes logados ao mesmo tempo no último trimestre.",
});

const PH8800: Source = { id: "cisco-ip-phone-8800-series", title: "Cisco IP Phone 8800 Series: status da série e avisos de fim de venda", publisher: "Cisco", url: "https://www.cisco.com/c/en/us/support/collaboration-endpoints/unified-ip-phone-8800-series/series.html", accessedAt: "2026-12-23", official: true, note: "Série com status Available (lançada em 18/03/2013). Avisos listados: Video Phone 8845 (06/03/2024), Video Phone 8865 (14/05/2025), Wireless IP Phone 8821 e acessórios (14/12/2025), IP Conference Phone 8832 branco (08/05/2026), CP-8821-EX (28/08/2023) e acessórios. Nenhum aviso para 8811, 8841, 8851 ou 8861." };
const PHONE = noDates([S.phones.id, PH8800.id], "Sem aviso de fim de venda na página da série 8800 em cisco.com (conferida em 23/12/2026); a série segue com status Available.");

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
  sources: [S.devices, S.phones, S.flex, ...Object.values(E), PH8800],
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
  tiers: [tier("ess", "Essentials", 1), tier("adv", "Advantage", 2)],
  addons: [tier("insights", "Internet Insights", 1)],
  features: [
    feat("cloud-agents", "Testes a partir de cloud agents e enterprise agents, debitados em ThousandEyes Units", ["ess", "adv"], [S.te.id, R.teOg.id]),
    feat("endpoint", "Endpoint Experience por usuário (Essentials: até 4 testes por licença e 14 dias de retenção)", ["ess", "adv"], [R.teOg.id]),
    feat("endpoint-adv", "Endpoint Experience Advantage: até 10 testes por licença e 30 dias de retenção", ["adv"], [R.teOg.id]),
  ],
  skus: [
    rec("cisco", "cisco-thousandeyes", "TE-SUB", { category: "SUBSCRIPTION", kind: "wrapper", description: "ThousandEyes (guarda-chuva da assinatura)", sourceIds: [R.teOg.id] }),
    rec("cisco", "cisco-thousandeyes", "TE-USERS-ES", { category: "SUBSCRIPTION", kind: "base", tierId: "ess", description: "Endpoint Experience Essentials, por usuário", sourceIds: [R.teOg.id] }),
    rec("cisco", "cisco-thousandeyes", "TE-USERS", { category: "SUBSCRIPTION", kind: "base", tierId: "adv", description: "Endpoint Experience Advantage, por usuário", sourceIds: [R.teOg.id] }),
    rec("cisco", "cisco-thousandeyes", "TE-INSIGHTS", { category: "SUBSCRIPTION", kind: "addon", entitlements: ["insights"], description: "Internet Insights (pacotes por tipo de provedor e região)", sourceIds: [R.teOg.id] }),
  ],
  rules: [
    { id: "TE-01", name: "Consumo de unidades", description: "Testes consomem unidades conforme frequência e tipo. Sobra ou falta aparece no consumo mensal do portal.", sourceIds: [S.te.id, R.teOg.id] },
    { id: "TE-02", name: "Mínimo de unidades", description: "TE-UNITS exige no mínimo 2.000 unidades, ou 500 quando o pedido também tem licenças de usuário ou Internet Insights.", sourceIds: [R.teOg.id] },
    { id: "TE-03", name: "Sem nível Premier", description: "O guia de pedidos de 27/08/2026 tem só Essentials e Advantage (Endpoint Experience e Cloud Insights, TE-CLOUD-ES ou TE-CLOUD-ADV). Internet Insights é um pacote à parte (TE-INSIGHTS). Contratos antigos com o nome Premier devem ser conferidos no pedido.", sourceIds: [R.teOg.id] },
    { id: "TE-04", name: "Sistema operacional dos Enterprise Agents", description: "Enterprise Agents só têm suporte em sistemas operacionais dentro do ciclo publicado pela ThousandEyes: 90 dias antes do fim de suporte acaba a instalação e, 60 dias depois do fim de suporte, o agente para de se comunicar. Exemplos: Ubuntu 22.04 com fim de suporte em 30/04/2027 e fim de vida em 30/06/2027; RHEL/Oracle Linux 9.6 com fim de suporte em 30/05/2027. Agente parado não consome unidades, mas também não testa: conferir o SO antes de dimensionar a renovação.", sourceIds: [C28.teAgents.id] },
    { id: "TE-05", name: "Serviço AS-F ThousandEyes IICV fora de venda", description: "O serviço Advanced Services-Fixed ThousandEyes Insights for Internet and Cloud Visibility (SKUs ASF-EN1-G-CIIS-AAS, -EMP e -WAN) saiu de venda em 20/04/2026, sem substituto indicado; contratos ativos seguem até o vencimento.", sourceIds: [C28.teIicv.id] },
  ],
  sources: [S.te, R.teOg, C28.teAgents, C28.teIicv],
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
  rules: [
    { id: "SPL-01", name: "Ingestão ou carga de trabalho", description: "O contrato é por volume de ingestão (GB/dia) ou por capacidade de carga (SVC no Splunk Cloud Platform, vCPU no Splunk Enterprise). Conferir qual modelo o cliente tem antes de comparar consumo.", sourceIds: [S.splunk.id, S.splunkModels.id] },
    { id: "SPL-02", name: "Preço por atividade só na nuvem", description: "O Splunk Cloud Platform também é vendido por atividade (ingestão e buscas). O Splunk Enterprise on-premises fica em ingestão ou carga de trabalho, com licença de prazo. Enterprise Security e ITSI seguem o mesmo modelo de ingestão ou carga de trabalho da plataforma.", sourceIds: [S.splunkModels.id, S.splunk.id] },
  ],
  sources: [S.splunk, S.splunkModels],
  notes: ["A página de preços traz Enterprise Security em Essentials Edition e Premier Edition; o add-on deste pacote ainda não separa as edições."],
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
    { id: "SVC-04", name: "Solution Support e serviços legados fora de venda", description: "Solution Support, Expert Care, Spares Onsite, Business 4HR RMA, Smart Assist, UCS Onsite Troubleshooting e Services Full Coverage saíram de venda e de renovação em 25/07/2026 (anúncio de 10/09/2025, atualizado em 26/01/2026). Contratos ativos têm suporte até o fim do contrato ou até 25/07/2031. Alternativas indicadas: Solution Support para Cisco Support - Standard, Expert Care para Cisco Support - Signature, Smart Assist para Cisco Support, UCS Onsite Troubleshooting para 24x7x4 Onsite RMA, Services Full Coverage para Services EA e Spares Onsite para sparing próprio ou RMA. O Extended End of Vulnerability Support saiu do aviso e continua à venda. O aviso não cita Smart Net Total Care, SWSS nem Partner Support Service.", sourceIds: [C28.legacySvc.id] },
  ],
  hints: { downgrade: "Equipamentos de acesso com 24x7x4 podem descer para 8x5xNBD se houver estoque de contingência.", lifecycle: "Contratos de Solution Support (níveis SSSNT, SSSNP, SSC2P e SSCS reconhecidos pelo pacote) não renovam desde 25/07/2026: na renovação, cotar o Cisco Support - Standard indicado pela Cisco ou Smart Net por equipamento." },
  sources: [S.sntc, S.solution, C28.legacySvc, C28.svcList],
  status: "draft",
  activeHelp: "Equipamentos em produção que devem continuar cobertos.",
  notes: [`Níveis reconhecidos: ${Object.keys(CISCO_SERVICE_LEVELS).join(", ")}.`, "O nível Solution Support continua no pacote para ler contratos ativos, que têm suporte até 25/07/2031. O Cisco Support (Standard e Signature), indicado como alternativa, ainda não tem nível próprio: os códigos de serviço não estão no aviso."],
});
