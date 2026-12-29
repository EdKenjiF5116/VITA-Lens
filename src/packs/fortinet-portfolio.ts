import type { HardwareModel, Source } from "@/domain/types";
import { defineFamily, feat, firstOf, hw, hwParser, inLine, noDates, rec, tier, to } from "./kit";

/** Fontes oficiais indicadas (páginas de produto e guias da Fortinet). Conferir datas e SKUs no FortiCare antes de cotar. */
const ref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Fortinet", url, official: true, note });

const S = {
  fsw: ref("fortinet-fortiswitch", "FortiSwitch (Secure Access Switches)", "https://www.fortinet.com/products/switches/fortiswitch", "Switches gerenciados pelo FortiGate via FortiLink, com FortiCare por equipamento."),
  fswOg: { ...ref("fortinet-fortiswitch-og", "FortiSwitch Ordering Guide (FSW-OG-R24-20260921)", "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiswitch.pdf", "Ainda lista FS-248D e FS-224D-FPOE. Não lista 108D, 124D, 424D, 448D nem 524D."), accessedAt: "2026-12-13" },
  fap: ref("fortinet-fortiap", "FortiAP", "https://www.fortinet.com/products/wireless-access-points", "APs gerenciados pelo FortiGate (FortiLink) ou pelo FortiLAN Cloud."),
  eol: ref("fortinet-eol", "Fortinet Product Life Cycle", "https://support.fortinet.com/Information/ProductLifeCycle.aspx", "End of Order (EOO) e End of Support (EOS) por modelo."),
  fct: ref("fortinet-forticlient", "FortiClient e EMS", "https://www.fortinet.com/products/endpoint-security/forticlient", "Licenças por endpoint: ZTNA/VPN, EPP/ATP e Unified."),
  edr: { ...ref("fortinet-fortiedr", "FortiEDR", "https://www.fortinet.com/products/endpoint-security/fortiedr", "Por endpoint: Discover & Protect, Discover, Protect & Respond e MDR. Página lida em 29/12/2026 (cópia de 28/12/2026, em parte em resumo): segue como produto atual, sem redirecionar para o FortiEndpoint; cita FortiXDR, MDR e FortiCare Elite e não nomeia os bundles."), accessedAt: "2026-12-29" },
  sase: ref("fortinet-fortisase", "FortiSASE", "https://www.fortinet.com/products/sase", "Por usuário, com SIA, SPA e SD-WAN."),
  fml: { ...ref("fortinet-fortimail", "FortiMail", "https://www.fortinet.com/products/email-security/fortimail", "Página de produto (cópia de 23/12/2026, lida em parte em resumo): appliances FortiMail 200F, 400F, 900G, 2000F e 3000F; VMs VM01 a VM32; FortiMail Cloud Hosted (por caixa de correio) e Cloud SaaS (por usuário). Appliances e VMs perpétuos com assinatura anual; a página não nomeia os bundles."), accessedAt: "2026-12-27" },
  fmlHw: { ...ref("fortinet-fortimail-hardware-docs", "FortiMail Appliance and VM Hardware (Fortinet Document Library)", "https://docs.fortinet.com/product/fortimail/hardware", "Lista de documentos de hardware com o FortiMail 900G (único modelo G) ao lado das séries F, E e anteriores. Sem datas de fim de venda."), accessedAt: "2026-12-27" },
  fwb: ref("fortinet-fortiweb", "FortiWeb", "https://www.fortinet.com/products/web-application-firewall/fortiweb", "WAF em appliance ou VM, bundle Standard ou Advanced."),
  fnac: ref("fortinet-fortinac", "FortiNAC", "https://www.fortinet.com/products/network-access-control", "Licenças por endpoint: Base, Plus e Pro."),
  fac: ref("fortinet-fortiauthenticator", "FortiAuthenticator e FortiToken", "https://www.fortinet.com/products/identity-access-management/fortiauthenticator", "Usuários do FortiAuthenticator e tokens FortiToken Mobile."),
  fmg: ref("fortinet-fortimanager", "FortiManager", "https://www.fortinet.com/products/management/fortimanager", "Licenciado pelo número de dispositivos gerenciados."),
  faz: ref("fortinet-fortianalyzer", "FortiAnalyzer", "https://www.fortinet.com/products/management/fortianalyzer", "Licenciado por volume de logs (GB/dia)."),
};

/* Guias de pedidos oficiais conferidos na rotina de catálogo de 16/12/2026 (código e data de revisão no rodapé de cada PDF). */
const OG_CHK = "2026-12-16";
const og = (id: string, title: string, url: string, note?: string): Source => ({ ...ref(id, title, url, note), accessedAt: OG_CHK });
/* Aviso de fim de pedido conferido na rotina de catálogo de 20/12/2026 (post da equipe de produto da Fortinet na comunidade oficial). */
const FAC_CLOUD_EOO: Source = {
  ...ref("fortinet-fac-cloud-eoo", "FortiAuthenticator Cloud – End of Order Announcements (Fortinet Community, 02/07/2026)", "https://community.fortinet.com/blogs-103/fortiauthenticator-cloud-end-of-order-announcements-228660", "Publicado pela Fortinet Product Management Team. FortiAuthenticator Cloud (antigo FortiTrust): fim de pedidos, último contrato novo e última extensão em 30/09/2026; suporte até 30/09/2027 ou até o fim do contrato vigente, o que vier depois. Sucessor: FortiIdentity Cloud. FC2-10-ACCLD-511-02-DD (100-499 usuários) vai para FC1-10-IDCLD-445-02-DD (25-499); FC3 (500-1.999) para FC2-10-IDCLD-445-02-DD; FC4 (2.000-9.999) para FC3-10-IDCLD-445-02-DD; FC5 (10.000+) para FC4-10-IDCLD-445-02-DD."),
  accessedAt: "2026-12-20",
};
/* Post da equipe da Fortinet na comunidade oficial, lido na rotina de catálogo de 28/12/2026. */
const FAC_CLOUD_MFA: Source = {
  ...ref("fortinet-fac-cloud-licensing-update", "FortiAuthenticator Cloud Licensing Update (Fortinet Community, 03/11/2025)", "https://community.fortinet.com/t5/Blogs/FortiAuthenticator-Cloud-Licensing-Update/ba-p/417665", "Publicado por conta Staff da Fortinet. A partir da lista de preços de meados do 4º trimestre de 2025 (vigência em 01/12/2025), contratos novos do FortiAuthenticator Cloud deixam de incluir o FortiIdentity Cloud (FortiToken, FortiToken Mobile e SMS); o MFA passa a ser comprado à parte. Clientes existentes mantêm o MFA até o fim do contrato e depois compram FortiIdentity Cloud para os usuários com MFA ou contratos de token e SMS. O post não cita SKUs."),
  accessedAt: "2026-12-28",
};

/* Blog oficial da Fortinet lido na rotina de catálogo de 29/12/2026. */
const FEP_BLOG: Source = {
  ...ref("fortinet-fortiendpoint-ai-blog", "FortiEndpoint Expands Security for the AI Era (blog da Fortinet, 14/07/2026)", "https://www.fortinet.com/blog/security-operations/fortiendpoint-expands-security-for-the-ai-era", "FortiEndpoint com \"one agent, one console, and one license\". Todos os recursos do FortiDLP passaram a fazer parte do FortiEndpoint. Para soberania de dados, gerência e detecção podem ficar on-premises com FortiClient EMS e FortiEDR. O post não cita fim de venda do FortiClient nem do FortiEDR."),
  accessedAt: "2026-12-29",
};

const OG = {
  fct: og("fortinet-forticlient-og", "FortiClient Ordering Guide (FC-OG-R27-20260429)", "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-forticlient.pdf", "Licença por dispositivo em pacotes de 25, 500, 2.000 e 10.000, de 1 a 5 anos. Ofertas VPN/ZTNA, EPP/ATP e Managed (só nuvem). Não lista oferta Unified."),
  edr: og("fortinet-fortiedr-og", "FortiEDR Ordering Guide (FED-OG-R37-20260625)", "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiedr.pdf", "Discover & Protect (EPP/EDR-Basic), Discover, Protect & Respond (EDR-Complete) e Discover, Protect & Respond with XDR, com opções gerenciadas em todos os níveis. Um bundle por conta; BPS obrigatório com EDR ou XDR."),
  fep: og("fortinet-fortiendpoint-og", "FortiEndpoint Ordering Guide (FEP-OG-R11-20260925)", "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiendpoint.pdf", "Agente unificado FortiClient + FortiEDR + FortiDLP, só em nuvem. Níveis Zero Trust, Connect, Protect Core, Protect Plus, Protect XDR, Protect Data e Complete, em pacotes DIY (EMS05) ou gerenciados."),
  fac: og("fortinet-fortiauthenticator-og", "FortiAuthenticator Ordering Guide (FAC-OG-R26-20261103)", "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiauthenticator.pdf", "Hardware FAC-300G, FAC-800G, FAC-3000F e FAC-3000G (disponível no 1º trimestre de 2027), VM por assinatura (por usuário) e VM perpétua. A partir da versão 8.0.4, a licença conta usuários únicos autenticados em 30 dias corridos."),
  ftk: og("fortinet-fortitoken-og", "FortiToken Ordering Guide (FTK-OG-R19-20260929)", "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortitoken.pdf", "FortiIdentity Cloud (antigo FortiToken Cloud) por usuário, ou tokens gerenciados no FortiGate/FortiAuthenticator (FTM-ELIC e FTK-210/310/41x)."),
  fml: og("fortinet-fortimail-og", "FortiMail Ordering Guide (FML-OG-R21-20260202)", "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortimail.pdf", "Hardware FML-200F, 400F, 900F, 2000F, 3000F e 3000FH, com Basic Hardware Bundle (640) ou Advanced Hardware Bundle (1290). VM perpétua (VM01 a VM32) ou por assinatura (Base ou Enterprise ATP)."),
};

const V = { vendor: "fortinet" as const, vendorName: "Fortinet" };
const LAN = "fortinet-secure-lan";
const DRAFT_NOTE = "Pacote em rascunho: níveis e modelos conferidos nas páginas do fabricante; datas de EOO/EOS e SKUs de licença a carregar.";

/* ======================= Secure LAN Edge: FortiSwitch e FortiAP ======================= */

const D_SERIES = noDates([S.eol.id], "Série D com fim de venda (EOO). Datas não carregadas: conferir o Product Life Cycle.");
const D_IN_OG = noDates([S.eol.id, S.fswOg.id], "Variantes deste modelo ainda aparecem no FortiSwitch Ordering Guide de 21/09/2026 (FS-248D e FS-224D-FPOE). Fim de venda não confirmado: conferir o Product Life Cycle.");
const FS_NOW = inLine([S.fsw.id]);
const fs = (model: string, desc: string, life = FS_NOW, successor?: string): HardwareModel => ({
  model,
  skus: /^FS-(10|30)\d{2}/.test(model) ? [model] : [model, `${model}-POE`, `${model}-FPOE`],
  description: desc,
  lifecycle: life,
  successors: successor ? [to(successor)] : undefined,
});

export const fortinetFortiswitch = defineFamily({
  ...V,
  id: "fortinet-fortiswitch",
  name: "Fortinet FortiSwitch",
  technology: "Switches de acesso e core gerenciados pelo FortiGate (FortiLink)",
  category: "networking",
  line: LAN,
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "switch", plural: "switches" },
  coverageLabel: "FortiCare por switch",
  tiers: [tier("fcp", "FortiCare Premium", 1), tier("fce", "FortiCare Elite", 2)],
  features: [
    feat("fortilink", "Gerência pelo FortiGate via FortiLink (VLAN, PoE, NAC básico)", ["fcp", "fce"], [S.fsw.id]),
    feat("rma", "Troca de hardware e suporte 24x7", ["fcp", "fce"], [S.fsw.id]),
    feat("elite", "Atendimento Elite (SLA de 15 minutos para críticos)", ["fce"], [S.fsw.id]),
  ],
  hardware: [
    fs("FS-108F", "FortiSwitch 108F (8 portas)"),
    fs("FS-124F", "FortiSwitch 124F (24 portas)"),
    fs("FS-148F", "FortiSwitch 148F (48 portas)"),
    fs("FS-224E", "FortiSwitch 224E (24 portas)"),
    fs("FS-248E", "FortiSwitch 248E (48 portas)"),
    fs("FS-424E", "FortiSwitch 424E (24 portas, agregação)"),
    fs("FS-448E", "FortiSwitch 448E (48 portas, agregação)"),
    fs("FS-524D", "FortiSwitch 524D (24x 10G)", D_SERIES, "FS-1024E"),
    fs("FS-1024E", "FortiSwitch 1024E (core 10G)"),
    fs("FS-1048E", "FortiSwitch 1048E (core 10G)"),
    fs("FS-3032E", "FortiSwitch 3032E (core 100G)"),
    fs("FS-108D", "FortiSwitch 108D", D_SERIES, "FS-108F"),
    fs("FS-124D", "FortiSwitch 124D", D_SERIES, "FS-124F"),
    fs("FS-224D", "FortiSwitch 224D", D_IN_OG, "FS-224E"),
    fs("FS-248D", "FortiSwitch 248D", D_IN_OG, "FS-248E"),
    fs("FS-424D", "FortiSwitch 424D", D_SERIES, "FS-424E"),
    fs("FS-448D", "FortiSwitch 448D", D_SERIES, "FS-448E"),
  ],
  parseSku: hwParser("fortinet", "fortinet-fortiswitch", /^FS-(\d{3,4})([DEFG])\b/, (m) => `FS-${m[1]}${m[2]}`, "FortiSwitch", [S.fsw.id]),
  rules: [
    { id: "FSW-01", name: "FortiCare por switch", description: "Cada FortiSwitch tem o próprio contrato FortiCare. A gerência pelo FortiGate não exige licença adicional.", sourceIds: [S.fsw.id] },
    { id: "FSW-02", name: "Série D em fim de vida", description: "A maior parte da série D já saiu do guia de pedidos (FS-248D e FS-224D-FPOE ainda aparecem em set/2026). A troca vai para as séries E, F e G, com FortiLink no mesmo FortiGate.", sourceIds: [S.eol.id, S.fswOg.id] },
  ],
  hints: { refresh: "Na troca de série D, conferir a versão do FortiOS do FortiGate que gerencia os switches." },
  sources: [S.fsw, S.eol, S.fswOg],
  status: "draft",
  notes: [DRAFT_NOTE, "Contratos FortiCare (FC-10-...) de switches entram pelo pacote FortiGate quando o código do modelo não é de firewall."],
});

const fap = (model: string, desc: string, life = inLine([S.fap.id]), successor?: string): HardwareModel => ({ model, skus: [model, `${model}-E`, `${model}-A`], description: desc, lifecycle: life, successors: successor ? [to(successor)] : undefined });
const FAP_OLD = noDates([S.eol.id], "Geração Wi-Fi 5 com fim de venda (EOO). Datas não carregadas: conferir o Product Life Cycle.");

export const fortinetFortiap = defineFamily({
  ...V,
  id: "fortinet-fortiap",
  name: "Fortinet FortiAP",
  technology: "Access points gerenciados pelo FortiGate ou pela nuvem",
  category: "networking",
  line: LAN,
  metric: "PER_AP",
  unit: { singular: "access point", plural: "access points" },
  tiers: [tier("fortilink", "Gerenciado pelo FortiGate (FortiCare)", 1), tier("cloud", "FortiLAN Cloud (gerência em nuvem)", 2)],
  features: [
    feat("wlan", "SSIDs, segurança WPA3, WIDS e roaming", ["fortilink", "cloud"], [S.fap.id]),
    feat("cloud-mgmt", "Gerência em nuvem sem FortiGate local", ["cloud"], [S.fap.id]),
  ],
  hardware: [
    fap("FAP-221E", "FortiAP 221E (Wi-Fi 5)", FAP_OLD, "FAP-231G"),
    fap("FAP-223E", "FortiAP 223E (Wi-Fi 5)", FAP_OLD, "FAP-231G"),
    fap("FAP-321E", "FortiAP 321E (Wi-Fi 5)", FAP_OLD, "FAP-431G"),
    fap("FAP-231F", "FortiAP 231F (Wi-Fi 6)"),
    fap("FAP-431F", "FortiAP 431F (Wi-Fi 6)"),
    fap("FAP-433F", "FortiAP 433F (Wi-Fi 6, antenas externas)"),
    fap("FAP-231G", "FortiAP 231G (Wi-Fi 6E)"),
    fap("FAP-431G", "FortiAP 431G (Wi-Fi 6E)"),
    fap("FAP-441K", "FortiAP 441K (Wi-Fi 7)"),
  ],
  parseSku: hwParser("fortinet", "fortinet-fortiap", /^FAP-(\d{3}[A-Z]|[0-9]{2}[A-Z]{1,2})\b/, (m) => `FAP-${m[1]}`, "FortiAP", [S.fap.id]),
  rules: [{ id: "FAP-01", name: "Gerência sem custo no FortiGate", description: "APs gerenciados pelo FortiGate via FortiLink não pagam licença de gerência, só FortiCare. A gerência em nuvem é assinatura por AP.", sourceIds: [S.fap.id] }],
  hints: { downgrade: "Se há FortiGate em todos os sites, a gerência em nuvem pode não ser necessária." },
  sources: [S.fap, S.eol],
  status: "draft",
  notes: [DRAFT_NOTE],
});

/* ======================= Endpoint, SASE e identidade ======================= */

export const fortinetForticlient = defineFamily({
  ...V,
  id: "fortinet-forticlient",
  name: "Fortinet FortiClient e EMS",
  technology: "Agente de endpoint: ZTNA, VPN e EPP",
  category: "security",
  metric: "PER_ENDPOINT",
  unit: { singular: "endpoint", plural: "endpoints" },
  tiers: [tier("ztna", "ZTNA/VPN", 1), tier("epp", "EPP/ATP", 2), tier("unified", "Unified (ZTNA + EPP)", 3)],
  features: [
    feat("vpn-ztna", "VPN, ZTNA e postura no Security Fabric", ["ztna", "unified"], [S.fct.id]),
    feat("epp", "Antivírus, anti-exploit e filtro web no endpoint", ["epp", "unified"], [S.fct.id]),
    feat("vuln", "Gestão de vulnerabilidades e patches", ["epp", "unified"], [S.fct.id]),
  ],
  rules: [
    { id: "FCT-01", name: "Por endpoint gerenciado no EMS", description: "Cada endpoint registrado no EMS consome uma licença do nível contratado. A licença é por dispositivo, em pacotes de 25, 500, 2.000 e 10.000.", sourceIds: [S.fct.id, OG.fct.id] },
    { id: "FCT-02", name: "SKUs antigos sem upgrade direto", description: "Os SKUs EMS01 e EMS03 não têm upgrade direto para os atuais (EMS04 on-premises e EMS05 nuvem): na renovação, cotar os SKUs novos. Também não há upgrade entre EMS on-premises e nuvem.", sourceIds: [OG.fct.id] },
    { id: "FCT-03", name: "FortiToken à parte", description: "A licença do FortiClient não inclui FortiToken, que é comprado separadamente.", sourceIds: [OG.fct.id] },
    { id: "FCT-04", name: "Migração para o FortiEndpoint", description: "O FortiEndpoint é só em nuvem. Clientes do FortiClient Cloud podem migrar por co-term; o FortiEndpoint ainda não aceita upgrade a partir do FortiEDR ou do FortiDLP (só clientes novos) e não mistura SKUs diferentes no mesmo EMS. Quem precisa de gerência on-premises segue com FortiClient EMS e FortiEDR.", sourceIds: [OG.fep.id, FEP_BLOG.id] },
  ],
  sources: [S.fct, OG.fct, OG.fep, FEP_BLOG],
  status: "draft",
  notes: [DRAFT_NOTE, "O guia de pedidos FC-OG-R27-20260429 vende VPN/ZTNA, EPP/ATP e Managed (serviço gerenciado pela Fortinet, só na nuvem). Não há oferta chamada Unified: o nível Unified deste pacote precisa ser remapeado quando a composição das ofertas for confirmada.", "Para o agente unificado (FortiClient + FortiEDR), ver o FortiEndpoint."],
});

export const fortinetFortiedr = defineFamily({
  ...V,
  id: "fortinet-fortiedr",
  name: "Fortinet FortiEDR",
  technology: "EDR com resposta automatizada",
  category: "security",
  metric: "PER_ENDPOINT",
  unit: { singular: "endpoint", plural: "endpoints" },
  tiers: [tier("dp", "Discover & Protect (EPP/EDR-Basic)", 1), tier("dpr", "Discover, Protect & Respond (EDR-Complete)", 2), tier("mdr", "Com MDR (serviço gerenciado)", 3)],
  features: [
    feat("prevent", "Prevenção pré e pós-execução e inventário de aplicações", ["dp", "dpr", "mdr"], [S.edr.id]),
    feat("respond", "Resposta e remediação automatizadas, threat hunting", ["dpr", "mdr"], [S.edr.id]),
    feat("mdr", "Monitoramento 24x7 pelo time da Fortinet", ["mdr"], [S.edr.id]),
  ],
  rules: [
    { id: "FEDR-01", name: "Por endpoint protegido", description: "Licença por endpoint com o coletor instalado, em pacotes de 25, 500, 2.000 e 10.000, de 1 a 5 anos.", sourceIds: [S.edr.id, OG.edr.id] },
    { id: "FEDR-02", name: "Um bundle por conta", description: "O FortiEDR aceita um único bundle por conta de cliente: não misturar níveis na mesma conta.", sourceIds: [OG.edr.id] },
    { id: "FEDR-03", name: "BPS obrigatório com EDR ou XDR", description: "Toda implantação nova com EDR ou XDR exige o FortiCare Best Practice Service (BPS), cotado por faixa de endpoints.", sourceIds: [OG.edr.id] },
    { id: "FEDR-04", name: "SKUs dos bundles e quantidade mínima", description: "No guia FED-OG-R37-20260625, os bundles autogerenciados são FC1 a FC4-10-FEDR1-350-01-DD (EPP/EDR-Basic), FEDR1-348 (EDR-Complete) e FEDR1-394 (XDR); os gerenciados são FC1-10-FEDR1-391-01-DD (Managed EPP/EDR-Basic), FEDR1-349 (Managed EDR-Complete) e FEDR1-597 (Managed XDR). O BPS vai de FC0-10-EDBPS-310-02-DD (até 500 endpoints) a FC5-10-EDBPS-310-02-DD (10.001 a 30.000). A quantidade mínima é de 500 licenças, com exceção de 100 para as famílias 350, 391, 392 e 349.", sourceIds: [OG.edr.id] },
  ],
  sources: [S.edr, OG.edr, OG.fep, FEP_BLOG],
  status: "draft",
  notes: [DRAFT_NOTE, "O guia FED-OG-R37-20260625 tem ainda o nível Discover, Protect & Respond with XDR (bundle XDR) e opções gerenciadas em todos os níveis (Managed EPP/EDR-Basic, Managed EDR-Complete e Managed XDR). Este pacote ainda não modela o nível XDR.", "O FortiEDR continua vendido sozinho ou dentro do FortiEndpoint. O guia diz que o FortiEndpoint ainda não aceita upgrade a partir do FortiEDR.", "O guia FED-OG-R37-20260625 (relido em 29/12/2026, mesma revisão) chama o nível de entrada de EPP/EDR-Basic na tabela de bundles e de EPP/EDR-Light no texto e na tabela de recursos; é o mesmo bundle (SKU 350)."],
});

export const fortinetFortisase = defineFamily({
  ...V,
  id: "fortinet-fortisase",
  name: "Fortinet FortiSASE",
  technology: "SASE: SWG, ZTNA, CASB e firewall em nuvem",
  category: "security",
  metric: "PER_USER",
  unit: { singular: "usuário", plural: "usuários" },
  tiers: [tier("std", "FortiSASE Standard", 1), tier("adv", "FortiSASE Advanced", 2), tier("comp", "FortiSASE Comprehensive", 3)],
  features: [
    feat("sia", "Acesso seguro à internet (SWG, filtro web, antivírus)", ["std", "adv", "comp"], [S.sase.id]),
    feat("spa", "Acesso a aplicações privadas (ZTNA) e integração com SD-WAN", ["adv", "comp"], [S.sase.id], { needsService: true }),
    feat("casb-dlp", "CASB em linha, DLP e DEM", ["comp"], [S.sase.id]),
  ],
  rules: [{ id: "FSASE-01", name: "Por usuário", description: "Licenciado por usuário. Sites com thin edge ou FortiExtender contam à parte.", sourceIds: [S.sase.id] }],
  sources: [S.sase],
  status: "draft",
  notes: [DRAFT_NOTE, "Nomes dos níveis a confirmar no guia de pedidos vigente."],
});

/* Guia de pedidos do FortiNAC conferido na rotina de catálogo de 25/12/2026. */
const FNAC_OG = { ...ref("fortinet-fortinac-og", "FortiNAC Ordering Guide (FNAC-OG-R19-20260720)", "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortinac.pdf", "Hardware FortiNAC-F: FNC-CA-500F (até 15.000 endpoints), FNC-CA-600F (30.000), FNC-CA-700F (50.000) e FNC-M-550F (Manager, até 100 CAs); VMs FNC-CAX-VM e FNC-MX-VM. Licenças por endpoint concorrente em PLUS e PRO, perpétuas (LIC-FNAC-PLUS/PRO-100, 1K, 10K e 50K, com FortiCare na mesma quantidade) ou por assinatura (mínimo de 100 endpoints, com FortiCare Premium). Tabela de migração da série C e das VMs CentOS para o FortiNAC-F."), accessedAt: "2026-12-25" };
const FNAC_NOW = inLine([FNAC_OG.id], "No guia de pedidos FNAC-OG-R19-20260720, sem anúncio de fim de venda.");
const FNAC_OLD = noDates([FNAC_OG.id], "Modelo da geração CentOS, substituído na tabela de migração do guia FNAC-OG-R19-20260720. Datas de fim de venda e de suporte não carregadas: conferir o Product Life Cycle.");
const fnacTo = (model: string) => to(model, model, "Migração indicada na tabela do guia de pedidos FNAC-OG-R19-20260720.", "validated");
const fnacLic = (tierId: "plus" | "pro", qty: string) =>
  rec("fortinet", "fortinet-fortinac", `LIC-FNAC-${tierId.toUpperCase()}-${qty}`, { category: "LICENSE", kind: "base", tierId, description: `FortiNAC ${tierId === "plus" ? "Plus" : "Pro"}, licença perpétua de ${qty} endpoints concorrentes (exige FortiCare na mesma quantidade)`, status: "validated", sourceIds: [FNAC_OG.id] });
export const fortinetFortinac = defineFamily({
  ...V,
  id: "fortinet-fortinac",
  name: "Fortinet FortiNAC",
  technology: "Controle de acesso à rede",
  category: "security",
  metric: "PER_ENDPOINT",
  unit: { singular: "endpoint", plural: "endpoints" },
  tiers: [tier("base", "FortiNAC Base", 1), tier("plus", "FortiNAC Plus", 2), tier("pro", "FortiNAC Pro", 3)],
  features: [
    feat("visibility", "Visibilidade e inventário de dispositivos", ["base", "plus", "pro"], [S.fnac.id]),
    feat("control", "Controle de acesso e onboarding (802.1X, MAB, guest)", ["plus", "pro"], [S.fnac.id]),
    feat("response", "Resposta automatizada a eventos e integração com SIEM", ["pro"], [S.fnac.id]),
  ],
  hardware: [
    ...(["CA-500F", "CA-600F", "CA-700F", "M-550F"] as const).map((m) => hw(`FNC-${m}`, `FortiNAC-${m}${m.startsWith("M") ? " (Manager)" : ""}`, FNAC_NOW)),
    hw("FNC-CAX-VM", "FortiNAC-F CAX VM (Control and Application)", FNAC_NOW),
    hw("FNC-MX-VM", "FortiNAC-F MX VM (Manager)", FNAC_NOW),
    hw("FNC-CA-500C", "FortiNAC-CA-500C (geração anterior)", FNAC_OLD, { successors: [fnacTo("FNC-CA-500F")] }),
    hw("FNC-CA-600C", "FortiNAC-CA-600C (geração anterior)", FNAC_OLD, { successors: [fnacTo("FNC-CA-600F")] }),
    hw("FNC-CA-700C", "FortiNAC-CA-700C (geração anterior)", FNAC_OLD, { successors: [fnacTo("FNC-CA-700F")] }),
    hw("FNC-M-550C", "FortiNAC-M-550C (geração anterior)", FNAC_OLD, { successors: [{ ...fnacTo("FNC-M-550F"), note: "Migração indicada na tabela do guia FNAC-OG-R19-20260720. Outra tabela do mesmo guia escreve FortiNAC-M-500F." }] }),
    hw("FNC-C-1000C", "FortiNAC Control Server 1000C (geração anterior)", FNAC_OLD, { successors: [fnacTo("FNC-CA-500F")] }),
    hw("FNC-A-1000C", "FortiNAC Application Server 1000C (geração anterior)", FNAC_OLD, { successors: [fnacTo("FNC-CA-500F")] }),
    hw("FNC-C-2000C", "FortiNAC Control Server 2000C (geração anterior)", FNAC_OLD, { successors: [fnacTo("FNC-CA-700F")] }),
    hw("FNC-A-2000C", "FortiNAC Application Server 2000C (geração anterior)", FNAC_OLD, { successors: [fnacTo("FNC-CA-700F")] }),
    hw("FNC-CA-VM", "FortiNAC CA VM (CentOS)", FNAC_OLD, { successors: [fnacTo("FNC-CAX-VM")] }),
    hw("FNC-M-VM", "FortiNAC Manager VM (CentOS)", FNAC_OLD, { successors: [fnacTo("FNC-MX-VM")] }),
    hw("FNC-C-VM", "FortiNAC Control Server VM (CentOS)", FNAC_OLD, { successors: [fnacTo("FNC-CAX-VM")] }),
    hw("FNC-A-VM", "FortiNAC Application Server VM (CentOS)", FNAC_OLD, { successors: [fnacTo("FNC-CAX-VM")] }),
  ],
  skus: (["100", "1K", "10K", "50K"] as const).flatMap((q) => [fnacLic("plus", q), fnacLic("pro", q)]),
  rules: [
    { id: "FNAC-01", name: "Por endpoint simultâneo", description: "Licenças por endpoint, no nível escolhido para a organização.", sourceIds: [S.fnac.id] },
    { id: "FNAC-02", name: "Licenças do guia atual", description: "O guia de pedidos de 20/07/2026 vende licenças por endpoint concorrente em PLUS e PRO, em blocos de 100, 1.000, 10.000 e 50.000. Perpétuas (LIC-FNAC-PLUS-* e LIC-FNAC-PRO-*) exigem FortiCare na mesma quantidade de endpoints; por assinatura, o pedido mínimo é de 100 endpoints, com FortiCare Premium incluído.", sourceIds: [FNAC_OG.id] },
    { id: "FNAC-03", name: "Migração para o FortiNAC-F", description: "Os appliances da série C (500C, 600C, 700C, M-550C, 1000C e 2000C) e as VMs CentOS (CA, M, C e A) migram para a série F e as VMs CAX e MX, conforme a tabela do guia. A ferramenta de migração não cobre licenças por assinatura.", sourceIds: [FNAC_OG.id] },
  ],
  sources: [S.fnac, FNAC_OG],
  status: "draft",
  notes: [DRAFT_NOTE, "O nível Base deste pacote só aparece no guia atual como upgrade de licença perpétua (FNC-LIC-BASE-UPG-100); a venda nova é em PLUS e PRO.", "SKUs de assinatura (FC5 a FC8-10-FNAC1-209/213-01-DD) não cadastrados: o guia não rotula as colunas PLUS e PRO de forma literal."],
});

export const fortinetFortiauth = defineFamily({
  ...V,
  id: "fortinet-fortiauthenticator",
  name: "Fortinet FortiAuthenticator e FortiToken",
  technology: "Autenticação, SSO e MFA",
  category: "security",
  metric: "PER_USER",
  unit: { singular: "usuário", plural: "usuários" },
  tiers: [tier("auth", "FortiAuthenticator (usuários)", 1), tier("auth-mfa", "FortiAuthenticator + FortiToken Mobile", 2)],
  features: [
    feat("radius-sso", "RADIUS, LDAP, SAML e SSO no Security Fabric", ["auth", "auth-mfa"], [S.fac.id]),
    feat("mfa", "MFA com FortiToken Mobile ou físico", ["auth-mfa"], [S.fac.id]),
  ],
  rules: [
    { id: "FAC-01", name: "Usuários e tokens contados à parte", description: "O FortiAuthenticator é licenciado por usuários; cada token FortiToken é uma licença separada.", sourceIds: [S.fac.id, OG.fac.id, OG.ftk.id] },
    { id: "FAC-02", name: "Usuários ativos em 30 dias (8.0.4 ou superior)", description: "A partir do FortiAuthenticator 8.0.4, a licença conta usuários únicos que se autenticaram nos últimos 30 dias corridos, com 10% de tolerância e 30 dias de carência. Acima de 110% da licença, as autenticações passam a falhar.", sourceIds: [OG.fac.id] },
    { id: "FAC-03", name: "FortiToken Cloud virou FortiIdentity Cloud", description: "Tokens gerenciados na nuvem são licenciados por usuário no FortiIdentity Cloud (antigo FortiToken Cloud), com mínimo de 25. Tokens gerenciados no FortiGate ou no FortiAuthenticator usam FTM-ELIC (software) ou FTK-210, FTK-310 e FTK-41x (hardware).", sourceIds: [OG.ftk.id] },
    { id: "FAC-04", name: "FortiAuthenticator Cloud fora de pedido", description: "O FortiAuthenticator Cloud (antigo FortiTrust) saiu de pedido em 30/09/2026, que também foi o último dia para contratar ou estender manutenção. O suporte vai até 30/09/2027 ou até o fim do contrato vigente, o que vier depois. Na renovação, migrar para o FortiIdentity Cloud: FC2-10-ACCLD-511-02-DD vai para FC1-10-IDCLD-445-02-DD, FC3 para FC2, FC4 para FC3 e FC5 para FC4-10-IDCLD-445-02-DD (as faixas de usuários mudam: a menor passa a começar em 25).", sourceIds: [FAC_CLOUD_EOO.id] },
    { id: "FAC-05", name: "MFA à parte no FortiAuthenticator Cloud", description: "Desde 01/12/2025, contratos novos do FortiAuthenticator Cloud não incluem mais o FortiIdentity Cloud (FortiToken, FortiToken Mobile e SMS): o MFA é comprado à parte. Contratos anteriores mantêm o MFA só até o vencimento; na renovação, somar FortiIdentity Cloud para os usuários com MFA ou contratos de token e SMS.", sourceIds: [FAC_CLOUD_MFA.id, FAC_CLOUD_EOO.id] },
    { id: "FAC-06", name: "Licença de FortiToken sem transferência", description: "O guia FTK-OG-R19-20260929 não permite transferir licenças de FortiToken enviadas a partir de 04/08/2025. Conferir a data de envio antes de prometer reaproveitar licenças na troca de equipamento.", sourceIds: [OG.ftk.id] },
  ],
  sources: [S.fac, OG.fac, OG.ftk, FAC_CLOUD_EOO, FAC_CLOUD_MFA],
  status: "draft",
  notes: [DRAFT_NOTE, "Formas de compra no guia FAC-OG-R26-20261103: appliance FAC-300G, FAC-800G ou FAC-3000F (o FAC-3000G fica disponível no 1º trimestre de 2027), VM por assinatura por usuário ou VM perpétua (FAC-VM-Base com upgrades)."],
});

/* ======================= E-mail, WAF e gerência ======================= */

const FML_NOW = inLine([S.fml.id]);
export const fortinetFortimail = defineFamily({
  ...V,
  id: "fortinet-fortimail",
  name: "Fortinet FortiMail",
  technology: "Gateway de e-mail seguro",
  category: "security",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "appliance", plural: "appliances" },
  coverageLabel: "Bundle FortiMail",
  tiers: [tier("base", "Base Bundle", 1), tier("atp", "ATP Bundle", 2), tier("eatp", "Enterprise ATP Bundle", 3)],
  features: [
    feat("antispam", "Antispam, antivírus e políticas", ["base", "atp", "eatp"], [S.fml.id]),
    feat("sandbox", "Sandbox em nuvem e desarme de conteúdo (CDR)", ["atp", "eatp"], [S.fml.id]),
    feat("dlp-impersonation", "DLP, criptografia e proteção contra fraude de identidade", ["eatp"], [S.fml.id]),
  ],
  hardware: [
    hw("FML-200F", "FortiMail 200F", FML_NOW),
    hw("FML-400F", "FortiMail 400F", FML_NOW),
    hw("FML-900F", "FortiMail 900F", FML_NOW),
    hw("FML-900G", "FortiMail 900G", inLine([S.fml.id, S.fmlHw.id], "Na página do produto e na documentação de hardware da Fortinet (consulta em 27/12/2026). O guia de pedidos FML-OG-R21-20260202 ainda vende o FML-900F; SKUs de bundle do 900G não carregados.")),
    hw("FML-2000F", "FortiMail 2000F", FML_NOW),
    hw("FML-3000F", "FortiMail 3000F", inLine([OG.fml.id], "No guia de pedidos FML-OG-R21-20260202, sem anúncio de fim de venda.")),
    hw("FML-3000FH", "FortiMail 3000FH", inLine([OG.fml.id], "No guia de pedidos FML-OG-R21-20260202, sem anúncio de fim de venda.")),
    hw("FML-VM", "FortiMail VM", FML_NOW),
  ],
  parseSku: hwParser("fortinet", "fortinet-fortimail", /^FML-(\d{3,4}[A-Z])\b/, (m) => `FML-${m[1]}`, "FortiMail", [S.fml.id]),
  rules: [
    { id: "FML-01", name: "Bundle por appliance", description: "O bundle é contratado por appliance ou VM, com capacidade conforme o modelo.", sourceIds: [S.fml.id, OG.fml.id] },
    { id: "FML-02", name: "Dois bundles de hardware no guia atual", description: "O guia de pedidos FML-OG-R21-20260202 lista só o Basic Hardware Bundle (SKU 640, renovação 640) e o Advanced Hardware Bundle (SKU 1290, renovação 641). Não há ATP Bundle intermediário: quem renova ATP precisa escolher entre Basic e Advanced.", sourceIds: [OG.fml.id] },
  ],
  sources: [S.fml, OG.fml, S.fmlHw],
  status: "draft",
  notes: [DRAFT_NOTE, "FortiMail Cloud (por caixa de correio) não está neste pacote.", "O data sheet de 14/01/2026 e a página do produto (dez/2026) listam o FML-900G, mas o guia de pedidos de 02/02/2026 ainda vende o FML-900F, que segue no catálogo sem aviso de fim de venda. Conferir o modelo de 900 no pedido.", "A equivalência entre o Advanced Hardware Bundle do guia e o Enterprise ATP Bundle do data sheet é provável, mas não está escrita no guia."],
});

const FWB_NOW = inLine([S.fwb.id]);
export const fortinetFortiweb = defineFamily({
  ...V,
  id: "fortinet-fortiweb",
  name: "Fortinet FortiWeb",
  technology: "Web application firewall",
  category: "security",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "appliance", plural: "appliances" },
  coverageLabel: "Bundle FortiWeb",
  tiers: [tier("std", "Standard Bundle", 1), tier("adv", "Advanced Bundle", 2)],
  features: [
    feat("waf", "WAF com assinaturas, proteção OWASP e reputação de IP", ["std", "adv"], [S.fwb.id]),
    feat("ml-bot", "Detecção por machine learning, bot mitigation e proteção de API", ["adv"], [S.fwb.id]),
  ],
  hardware: [hw("FWB-100F", "FortiWeb 100F", FWB_NOW), hw("FWB-400F", "FortiWeb 400F", FWB_NOW), hw("FWB-1000F", "FortiWeb 1000F", FWB_NOW), hw("FWB-400E", "FortiWeb 400E", noDates([S.eol.id]), { successors: [to("FWB-400F")] }), hw("FWB-VM", "FortiWeb VM", FWB_NOW)],
  parseSku: hwParser("fortinet", "fortinet-fortiweb", /^FWB-(\d{3,4}[A-Z])\b/, (m) => `FWB-${m[1]}`, "FortiWeb", [S.fwb.id]),
  rules: [{ id: "FWB-01", name: "Bundle por appliance", description: "Standard ou Advanced por appliance ou VM.", sourceIds: [S.fwb.id] }],
  sources: [S.fwb, S.eol],
  status: "draft",
  notes: [DRAFT_NOTE],
});

const MGMT_NOW = inLine([S.fmg.id, S.faz.id]);
export const fortinetManagement = defineFamily({
  ...V,
  id: "fortinet-management",
  name: "Fortinet FortiManager e FortiAnalyzer",
  technology: "Gerência centralizada e logs do Security Fabric (appliance ou VM)",
  category: "security",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "appliance", plural: "appliances" },
  coverageLabel: "FortiCare ou assinatura do appliance",
  tiers: [tier("base", "Appliance ou VM com suporte", 1), tier("soc", "Com SOC Subscription (FortiAnalyzer)", 2)],
  features: [
    feat("central", "FortiManager: políticas, objetos, firmware e provisionamento centralizados", ["base", "soc"], [S.fmg.id]),
    feat("logs", "FortiAnalyzer: logs, relatórios e retenção", ["base", "soc"], [S.faz.id]),
    feat("soc", "FortiAnalyzer: IOC, playbooks e automação de SOC", ["soc"], [S.faz.id]),
  ],
  hardware: [
    hw("FMG-200G", "FortiManager 200G", MGMT_NOW),
    hw("FMG-400G", "FortiManager 400G", MGMT_NOW),
    hw("FMG-1000G", "FortiManager 1000G", MGMT_NOW),
    hw("FMG-200F", "FortiManager 200F", noDates([S.eol.id]), { successors: [to("FMG-200G")] }),
    hw("FMG-VM", "FortiManager VM", MGMT_NOW),
    hw("FAZ-150G", "FortiAnalyzer 150G", MGMT_NOW),
    hw("FAZ-300G", "FortiAnalyzer 300G", MGMT_NOW),
    hw("FAZ-800G", "FortiAnalyzer 800G", MGMT_NOW),
    hw("FAZ-300F", "FortiAnalyzer 300F", noDates([S.eol.id]), { successors: [to("FAZ-300G")] }),
    hw("FAZ-VM", "FortiAnalyzer VM", MGMT_NOW),
  ],
  parseSku: firstOf(
    hwParser("fortinet", "fortinet-management", /^FMG-(\d{3,4}[A-Z])\b/, (m) => `FMG-${m[1]}`, "FortiManager", [S.fmg.id]),
    hwParser("fortinet", "fortinet-management", /^FAZ-(\d{3,4}[A-Z])\b/, (m) => `FAZ-${m[1]}`, "FortiAnalyzer", [S.faz.id]),
  ),
  rules: [
    { id: "FMG-01", name: "FortiManager: capacidade por dispositivos", description: "Cada appliance ou VM suporta um número de dispositivos gerenciados. Crescimento pede licença adicional.", sourceIds: [S.fmg.id] },
    { id: "FAZ-01", name: "FortiAnalyzer: volume de logs", description: "O dimensionamento é por GB/dia de logs e dias de retenção. Comparar com o consumo no painel do FortiAnalyzer.", sourceIds: [S.faz.id] },
  ],
  sources: [S.fmg, S.faz, S.eol],
  status: "draft",
  notes: [DRAFT_NOTE],
});
