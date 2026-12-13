import type { HardwareModel, Source } from "@/domain/types";
import { defineFamily, feat, firstOf, hw, hwParser, inLine, noDates, tier, to } from "./kit";

/** Fontes oficiais indicadas (páginas de produto e guias da Fortinet). Conferir datas e SKUs no FortiCare antes de cotar. */
const ref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Fortinet", url, official: true, note });

const S = {
  fsw: ref("fortinet-fortiswitch", "FortiSwitch (Secure Access Switches)", "https://www.fortinet.com/products/switches/fortiswitch", "Switches gerenciados pelo FortiGate via FortiLink, com FortiCare por equipamento."),
  fswOg: { ...ref("fortinet-fortiswitch-og", "FortiSwitch Ordering Guide (FSW-OG-R24-20260921)", "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiswitch.pdf", "Ainda lista FS-248D e FS-224D-FPOE. Não lista 108D, 124D, 424D, 448D nem 524D."), accessedAt: "2026-12-13" },
  fap: ref("fortinet-fortiap", "FortiAP", "https://www.fortinet.com/products/wireless-access-points", "APs gerenciados pelo FortiGate (FortiLink) ou pelo FortiLAN Cloud."),
  eol: ref("fortinet-eol", "Fortinet Product Life Cycle", "https://support.fortinet.com/Information/ProductLifeCycle.aspx", "End of Order (EOO) e End of Support (EOS) por modelo."),
  fct: ref("fortinet-forticlient", "FortiClient e EMS", "https://www.fortinet.com/products/endpoint-security/forticlient", "Licenças por endpoint: ZTNA/VPN, EPP/ATP e Unified."),
  edr: ref("fortinet-fortiedr", "FortiEDR", "https://www.fortinet.com/products/endpoint-security/fortiedr", "Por endpoint: Discover & Protect, Discover, Protect & Respond e MDR."),
  sase: ref("fortinet-fortisase", "FortiSASE", "https://www.fortinet.com/products/sase", "Por usuário, com SIA, SPA e SD-WAN."),
  fml: ref("fortinet-fortimail", "FortiMail", "https://www.fortinet.com/products/email-security/fortimail", "Appliance ou VM, com bundles Base, ATP e Enterprise ATP."),
  fwb: ref("fortinet-fortiweb", "FortiWeb", "https://www.fortinet.com/products/web-application-firewall/fortiweb", "WAF em appliance ou VM, bundle Standard ou Advanced."),
  fnac: ref("fortinet-fortinac", "FortiNAC", "https://www.fortinet.com/products/network-access-control", "Licenças por endpoint: Base, Plus e Pro."),
  fac: ref("fortinet-fortiauthenticator", "FortiAuthenticator e FortiToken", "https://www.fortinet.com/products/identity-access-management/fortiauthenticator", "Usuários do FortiAuthenticator e tokens FortiToken Mobile."),
  fmg: ref("fortinet-fortimanager", "FortiManager", "https://www.fortinet.com/products/management/fortimanager", "Licenciado pelo número de dispositivos gerenciados."),
  faz: ref("fortinet-fortianalyzer", "FortiAnalyzer", "https://www.fortinet.com/products/management/fortianalyzer", "Licenciado por volume de logs (GB/dia)."),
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
  rules: [{ id: "FCT-01", name: "Por endpoint gerenciado no EMS", description: "Cada endpoint registrado no EMS consome uma licença do nível contratado.", sourceIds: [S.fct.id] }],
  sources: [S.fct],
  status: "draft",
  notes: [DRAFT_NOTE],
});

export const fortinetFortiedr = defineFamily({
  ...V,
  id: "fortinet-fortiedr",
  name: "Fortinet FortiEDR",
  technology: "EDR com resposta automatizada",
  category: "security",
  metric: "PER_ENDPOINT",
  unit: { singular: "endpoint", plural: "endpoints" },
  tiers: [tier("dp", "Discover & Protect", 1), tier("dpr", "Discover, Protect & Respond", 2), tier("mdr", "Com MDR (serviço gerenciado)", 3)],
  features: [
    feat("prevent", "Prevenção pré e pós-execução e inventário de aplicações", ["dp", "dpr", "mdr"], [S.edr.id]),
    feat("respond", "Resposta e remediação automatizadas, threat hunting", ["dpr", "mdr"], [S.edr.id]),
    feat("mdr", "Monitoramento 24x7 pelo time da Fortinet", ["mdr"], [S.edr.id]),
  ],
  rules: [{ id: "FEDR-01", name: "Por endpoint protegido", description: "Licença por endpoint com o coletor instalado.", sourceIds: [S.edr.id] }],
  sources: [S.edr],
  status: "draft",
  notes: [DRAFT_NOTE],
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
  rules: [{ id: "FNAC-01", name: "Por endpoint simultâneo", description: "Licenças por endpoint, no nível escolhido para a organização.", sourceIds: [S.fnac.id] }],
  sources: [S.fnac],
  status: "draft",
  notes: [DRAFT_NOTE],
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
  rules: [{ id: "FAC-01", name: "Usuários e tokens contados à parte", description: "O FortiAuthenticator é licenciado por usuários; cada token FortiToken é uma licença separada.", sourceIds: [S.fac.id] }],
  sources: [S.fac],
  status: "draft",
  notes: [DRAFT_NOTE],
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
  hardware: [hw("FML-200F", "FortiMail 200F", FML_NOW), hw("FML-400F", "FortiMail 400F", FML_NOW), hw("FML-900F", "FortiMail 900F", FML_NOW), hw("FML-2000F", "FortiMail 2000F", FML_NOW), hw("FML-VM", "FortiMail VM", FML_NOW)],
  parseSku: hwParser("fortinet", "fortinet-fortimail", /^FML-(\d{3,4}[A-Z])\b/, (m) => `FML-${m[1]}`, "FortiMail", [S.fml.id]),
  rules: [{ id: "FML-01", name: "Bundle por appliance", description: "O bundle é contratado por appliance ou VM, com capacidade conforme o modelo.", sourceIds: [S.fml.id] }],
  sources: [S.fml],
  status: "draft",
  notes: [DRAFT_NOTE, "FortiMail Cloud (por caixa de correio) não está neste pacote."],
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
