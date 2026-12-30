import type { FamilyPack, Source } from "@/domain/types";
import { hwl, hwParser, inLine, life, noDates, official, quick, to } from "./kit";

/* Portfólio complementar dos demais fabricantes. Tudo em rascunho: níveis e modelos das
   páginas oficiais; datas de fim de vida e SKUs de licença a carregar pela rotina de atualização. */

const DRAFT = "Pacote em rascunho: níveis e modelos das páginas oficiais; datas de fim de vida e SKUs de licença a carregar.";

/* ======================= Fortinet ======================= */
const ft = official("Fortinet");
const F = { vendor: "fortinet" as const, vendorName: "Fortinet" };
const FT = {
  fex: ft("fortinet-fortiextender", "FortiExtender", "https://www.fortinet.com/products/fortiextender", "WAN 4G/5G gerenciada pelo FortiGate."),
  fsa: ft("fortinet-fortisandbox", "FortiSandbox", "https://www.fortinet.com/products/sandbox/fortisandbox"),
  siem: ft("fortinet-fortisiem", "FortiSIEM", "https://www.fortinet.com/products/siem/fortisiem", "Licenciado por dispositivos e EPS."),
  soar: ft("fortinet-fortisoar", "FortiSOAR", "https://www.fortinet.com/products/fortisoar"),
  adc: ft("fortinet-fortiadc", "FortiADC", "https://www.fortinet.com/products/application-delivery-controller/fortiadc"),
  proxy: ft("fortinet-fortiproxy", "FortiProxy", "https://www.fortinet.com/products/secure-web-gateway"),
  ndr: ft("fortinet-fortindr", "FortiNDR", "https://www.fortinet.com/products/network-detection-and-response"),
  ddos: ft("fortinet-fortiddos", "FortiDDoS", "https://www.fortinet.com/products/ddos/fortiddos"),
  pam: ft("fortinet-fortipam", "FortiPAM", "https://www.fortinet.com/products/privileged-access-management"),
  voice: ft("fortinet-fortivoice", "FortiVoice e FortiFone", "https://www.fortinet.com/products/unified-communications"),
  cam: ft("fortinet-forticamera", "FortiCamera e FortiRecorder", "https://www.fortinet.com/products/network-based-video-security"),
  flex: { ...ft("fortinet-fortiflex", "FortiFlex", "https://www.fortinet.com/products/fortiflex", "Programa de pontos para VMs e serviços em nuvem. Página lida em 29/12/2026 (em parte em resumo): um único programa FortiFlex, com calculadora e saldo de pontos; a página não nomeia níveis nem SKUs."), accessedAt: "2026-12-29" },
  services: { ...ft("fortinet-lifecycle-services", "Fortinet Product Lifecycle (Services), feed RSS", "https://support.fortinet.com/rss/Services.xml", "Ciclo de vida de serviços. Datas de hardware ficam na aba Hardware da página Product Life Cycle (support.fortinet.com/welcome/#/lifecycle), que só carrega com JavaScript."), accessedAt: "2026-12-15" },
};

/* Guias de pedidos e data sheets oficiais conferidos na rotina de catálogo de 16/12/2026. */
const FT_CHK = "2026-12-16";
const ftc = (id: string, title: string, url: string, note?: string) => ({ ...ft(id, title, url, note), accessedAt: FT_CHK });
const FTO = {
  adc: ftc("fortinet-fortiadc-og", "FortiADC Ordering Guide (FADC-OG-R21-20260806)", "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiadc.pdf", "Hardware FAD-220F, 320F, 420F, 1000G, 2000G, 4000G e 5000G; VM FAD-VM01 a VM32 e VMUL. Bundles Network Security (730), Application Security (731) e AI Security (732)."),
  adcDs: ftc("fortinet-fortiadc-ds", "FortiADC Data Sheet (FAD-DAT-R66-20261006)", "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/FortiADC.pdf"),
  ddos: ftc("fortinet-fortiddos-og", "FortiDDoS Ordering Guide (FDD-OG-R13-20261020)", "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiddos.pdf", "Hardware FDD-200F, 1500F, 1500F-LR, 2000F e 3000G; VM FDD-VM04, VM08 e VM16. Reputação de IP e de domínio são opcionais."),
  cam: ftc("fortinet-forticam-og", "FortiCamera and FortiRecorder Ordering Guide (FCM-OG-R14-20260720)", "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-forticam.pdf", "Gravadores FRC-400F (até 64 câmeras), FRC-100G (até 16) e FRC-VM-BASE (10 câmeras, com FRC-VM-10/50/100). Câmeras ONVIF de terceiros com FRC-EXC-1/5/10/20. FortiCamera Cloud por câmera, anual."),
  flex: ftc("fortinet-fortiflex-og", "The FortiFlex Program Ordering Guide (FVM-OG-R11-20260922)", "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-flex-vm.pdf", "FortiFlex Enterprise pré-pago por pontos; FortiFlex MSSP pós-pago por consumo, com mínimo anual de 50.000 pontos. Cobre VMs, appliances e serviços de nuvem e SaaS."),
};

export const fortinetFortiextender = quick(F, {
  id: "fortinet-fortiextender", name: "Fortinet FortiExtender", technology: "WAN 4G/5G gerenciada pelo FortiGate", category: "networking", line: "fortinet-secure-lan",
  metric: "HARDWARE_ATTACHED", unit: ["extender", "extenders"], coverageLabel: "FortiCare por equipamento",
  tiers: [["fcp", "FortiCare Premium"]], features: [["lte", "Link 4G/5G primário ou de contingência, gerenciado pelo FortiGate", "*"]],
  hardware: hwl([["FEX-201F", "FortiExtender 201F (4G)", inLine([FT.fex.id])], ["FEX-211F", "FortiExtender 211F (4G)", inLine([FT.fex.id])], ["FEX-311F", "FortiExtender 311F (5G)", inLine([FT.fex.id])], ["FEX-511G", "FortiExtender 511G (5G)", inLine([FT.fex.id])], ["FEX-201E", "FortiExtender 201E", noDates([FT.fex.id]), "FEX-201F"]]),
  parseSku: hwParser("fortinet", "fortinet-fortiextender", /^FEX-(\d{3}[A-Z])/, (m) => `FEX-${m[1]}`, "FortiExtender", [FT.fex.id]),
  rules: [["Suporte por equipamento", "Cada FortiExtender tem FortiCare próprio; o plano de dados é contratado com a operadora."]], sources: [FT.fex, FT.services], notes: [DRAFT, "FortiExtender Cloud License: fim de pedido e de extensão em 06/12/2026 e fim de suporte em 06/12/2027 (feed oficial de serviços, consulta em 15/12/2026). Quem gerencia extenders pela nuvem precisa planejar a troca antes da renovação.", "Datas de hardware (FEX-201E e demais) não carregadas: a aba Hardware da página Product Life Cycle não pôde ser lida.", "Em 27/12/2026 a página de produto (cópia de 21/12/2026, lida em resumo) mostrava FortiExtender WAN 50G, 101G, 211G, 511G e 511G-WiFi, os modelos veiculares 211F, 212F e 511G e o Rugged 511G; FEX-201F, 211F e 311F não apareciam na tabela. A gerência em nuvem aparece como FortiEdge Cloud. Modelos e SKUs novos não foram cadastrados: conferir no guia de pedidos, que não pôde ser lido."],
});

const applianceTiers = (std: string, adv: string): [string, string][] => [["std", std], ["adv", adv]];
const fortiAppliance = (id: string, name: string, technology: string, category: "security" | "datacenter" | "observability" | "collaboration" | "iot", src: typeof FT.fsa, prefix: string, models: string[], tiers: [string, string][], features: QuickFeatures, rule: string) =>
  quick(F, {
    id, name, technology, category, metric: "HARDWARE_ATTACHED", unit: ["appliance", "appliances"], coverageLabel: "Bundle ou FortiCare por appliance",
    tiers, features,
    hardware: hwl([...models.map((m) => [`${prefix}-${m}`, `${name.replace("Fortinet ", "")} ${m}`, inLine([src.id])] as [string, string, ReturnType<typeof inLine>]), [`${prefix}-VM`, `${name.replace("Fortinet ", "")} VM`, inLine([src.id])]]),
    parseSku: hwParser("fortinet", id, new RegExp(`^${prefix}-(\\d{3,4}[A-Z])\\b`), (m) => `${prefix}-${m[1]}`, name.replace("Fortinet ", ""), [src.id]),
    rules: [["Por appliance", rule]], sources: [src], notes: [DRAFT],
  });
type QuickFeatures = [string, string, string[] | "*"][];

export const fortinetFortisandbox = fortiAppliance("fortinet-fortisandbox", "Fortinet FortiSandbox", "Sandbox para o Security Fabric", "security", FT.fsa, "FSA", ["500G", "1000F", "2000E", "3000F"], applianceTiers("Threat Intelligence", "Threat Intelligence + inspeção estendida"), [["sandbox", "Análise dinâmica de arquivos integrada a FortiGate, FortiMail e FortiClient", "*"]], "Capacidade de VMs de análise conforme o modelo; assinatura de inteligência por appliance.");
const ADC_OG = inLine([FTO.adc.id], "No guia de pedidos FADC-OG-R21-20260806, sem anúncio de fim de venda.");
const ADC_OUT = noDates([FT.adc.id, FTO.adc.id], "Não consta do guia de pedidos FADC-OG-R21-20260806. Fim de venda não confirmado: conferir o Product Life Cycle.");
export const fortinetFortiadc = quick(F, {
  id: "fortinet-fortiadc", name: "Fortinet FortiADC", technology: "Balanceamento de carga e entrega de aplicações", category: "datacenter", metric: "HARDWARE_ATTACHED", unit: ["appliance", "appliances"], coverageLabel: "Bundle ou FortiCare por appliance",
  tiers: applianceTiers("Standard", "Advanced (WAF e segurança)"), features: [["lb", "Balanceamento L4/L7, GSLB e offload SSL", "*"], ["waf", "WAF e proteção de API", ["adv"]]],
  hardware: hwl([
    ["FAD-120F", "FortiADC 120F", ADC_OUT],
    ["FAD-220F", "FortiADC 220F", ADC_OG],
    ["FAD-320F", "FortiADC 320F", ADC_OG],
    ["FAD-420F", "FortiADC 420F", ADC_OG],
    ["FAD-1000G", "FortiADC 1000G", ADC_OG],
    ["FAD-1200F", "FortiADC 1200F", ADC_OUT],
    ["FAD-2000G", "FortiADC 2000G", ADC_OG],
    ["FAD-4000G", "FortiADC 4000G", ADC_OG],
    ["FAD-5000G", "FortiADC 5000G", ADC_OG],
    ["FAD-VM", "FortiADC VM", inLine([FT.adc.id, FTO.adc.id], "VM por assinatura (FAD-VM01 a VM32 e VMUL).")],
  ]),
  parseSku: hwParser("fortinet", "fortinet-fortiadc", /^FAD-(\d{3,4}[A-Z])\b/, (m) => `FAD-${m[1]}`, "FortiADC", [FT.adc.id]),
  rules: [["Por appliance", "Bundle por appliance ou VM."], ["Bundles do guia atual", "O guia de pedidos de 06/08/2026 vende três bundles por appliance ou VM: Network Security (SKU 730), Application Security (731) e AI Security (732)."]],
  sources: [FT.adc, FTO.adc, FTO.adcDs],
  notes: [DRAFT, "Os níveis Standard e Advanced deste pacote não existem no guia atual, que vende Network Security, Application Security e AI Security. O guia não deixa claro se os bundles são cumulativos; remapear os níveis quando isso for confirmado.", "FAD-120F e FAD-1200F ficaram fora do guia de pedidos atual, sem data de fim de venda carregada."],
});
export const fortinetFortiproxy = fortiAppliance("fortinet-fortiproxy", "Fortinet FortiProxy", "Secure web gateway em appliance", "security", FT.proxy, "FPX", ["400G", "2000G", "4000G"], applianceTiers("Unified Threat Protection", "Enterprise Protection"), [["swg", "Proxy web com filtro, antivírus e inspeção SSL", "*"], ["dlp", "DLP, CASB e isolamento", ["adv"]]], "Licenciado por appliance e usuários.");
/* Guias de pedidos conferidos na rotina de catálogo de 25/12/2026. */
const FT25 = {
  ndr: { ...ft("fortinet-fortindr-og", "FortiNDR Ordering Guide", "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortindr.pdf", "Sem código de revisão no texto lido (cópia de 22/12/2026). On-premises: FNR-1000F (standalone ou sensor), FNR-2500G (standalone, sensor ou center) e FNR-3600G (só center), com bundles FNR-xxxx-BDL-331; VMs VM08 (só sensor), VM16 e VM32, e VM Center para até 10 sensores ou ilimitado. FortiNDR Cloud em SaaS por dispositivo/IP único (mínimo de 150), com o add-on Security Automation obrigatório."), accessedAt: "2026-12-25" },
  pam: { ...ft("fortinet-fortipam-og", "FortiPAM Ordering Guide (FPA-OG-R14-20260825)", "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortipam.pdf", "Hardware FPA-400G (até 25 usuários), FPA-1000G e FPA-1100G (até 50) e FPA-3000G (até 100), com upgrades perpétuos de usuários (FPM-HW-25UG a 200UG). VM com SRA por usuário nomeado (FC1 a FC6-10-PAVUL-591, mínimo de 5) ou por sessão concorrente (FC1 a FC6-10-PAVUL-1303, mínimo de 1), em 1, 3 ou 5 anos."), accessedAt: "2026-12-25" },
};
const NDR_OG = inLine([FT25.ndr.id], "No guia de pedidos do FortiNDR lido em 25/12/2026, sem anúncio de fim de venda.");
export const fortinetFortindr = quick(F, {
  id: "fortinet-fortindr", name: "Fortinet FortiNDR", technology: "Detecção e resposta de rede", category: "security", metric: "HARDWARE_ATTACHED", unit: ["appliance", "appliances"], coverageLabel: "Bundle ou FortiCare por appliance",
  tiers: applianceTiers("NDR", "NDR com resposta automatizada"), features: [["ndr", "Detecção de ameaças por IA no tráfego de rede", "*"]],
  hardware: hwl([
    ["FNR-1000F", "FortiNDR 1000F (standalone ou sensor)", NDR_OG],
    ["FNR-2500G", "FortiNDR 2500G (standalone, sensor ou center)", NDR_OG],
    ["FNR-3600G", "FortiNDR 3600G (só center)", NDR_OG],
    ["FNR-3500F", "FortiNDR 3500F", noDates([FT.ndr.id, FT25.ndr.id], "Não consta do guia de pedidos atual, que vende 1000F, 2500G e 3600G. Fim de venda não confirmado: conferir o Product Life Cycle.")],
    ["FNR-VM", "FortiNDR VM", inLine([FT.ndr.id, FT25.ndr.id], "VM08 (só sensor), VM16 e VM32 por assinatura, e VM Center (FC1/FC5-10-AIVMC-757).")],
  ]),
  parseSku: hwParser("fortinet", "fortinet-fortindr", /^FNR-(\d{3,4}[A-Z])\b/, (m) => `FNR-${m[1]}`, "FortiNDR", [FT.ndr.id]),
  rules: [
    ["Por appliance", "Assinatura por appliance ou capacidade virtual."],
    ["Bundles e modos do guia atual", "O guia vende bundles por appliance (FNR-1000F-BDL-331, FNR-2500G-BDL-331 e FNR-3600G-BDL-331), com NetFlow (588) e OT Security (723) à parte. O 3600G só funciona como center e a VM08 só como sensor, que exige um center."],
    ["FortiNDR Cloud por dispositivo", "O FortiNDR Cloud é SaaS licenciado por dispositivo ou IP único somado em todos os sensores, com mínimo de 150 e faixas de FC1 a FC6-10-NDRCD-1418. O add-on Security Automation (FC1-10-NDRCD-1300) é obrigatório. O guia diz que essa regra vale a partir do 4º trimestre de 2026."],
  ],
  sources: [FT.ndr, FT25.ndr],
  notes: [DRAFT, "Os níveis NDR e NDR com resposta automatizada deste pacote não aparecem no guia atual, que vende bundles por appliance e assinaturas por VM.", "O guia descreve o licenciamento on-premises de duas formas (por vazão monitorada e por appliance ou VM comprado); o pacote mantém por appliance."],
});
const DDOS_NOW = inLine([FT.ddos.id]);
export const fortinetFortiddos = quick(F, {
  id: "fortinet-fortiddos", name: "Fortinet FortiDDoS", technology: "Proteção contra DDoS", category: "security", metric: "HARDWARE_ATTACHED", unit: ["appliance", "appliances"], coverageLabel: "Bundle ou FortiCare por appliance",
  tiers: [["std", "FortiCare + assinaturas de ameaça"]], features: [["ddos", "Mitigação de DDoS L3, L4 e L7 em linha", "*"]],
  hardware: hwl([
    ["FDD-200F", "FortiDDoS 200F", DDOS_NOW],
    ["FDD-1500F", "FortiDDoS 1500F", DDOS_NOW, undefined, ["FDD-1500F", "FDD-1500F-LR"]],
    ["FDD-2000F", "FortiDDoS 2000F", DDOS_NOW],
    ["FDD-3000G", "FortiDDoS 3000G", inLine([FTO.ddos.id], "No guia de pedidos FDD-OG-R13-20261020, sem anúncio de fim de venda.")],
    ["FDD-VM", "FortiDDoS VM", inLine([FT.ddos.id, FTO.ddos.id], "VM perpétua FDD-VM04, VM08 e VM16. O data sheet diz que a VM não serve para ambientes de nuvem pública.")],
  ]),
  parseSku: hwParser("fortinet", "fortinet-fortiddos", /^FDD-(\d{3,4}[A-Z])\b/, (m) => `FDD-${m[1]}`, "FortiDDoS", [FT.ddos.id]),
  rules: [["Por appliance", "Suporte e assinaturas por appliance."], ["Reputação opcional", "Os serviços de reputação de IP (SKU 140) e de domínio (191) são opcionais e não são exigidos para a mitigação de DDoS. O suporte 24x7 é o SKU 247 (hardware) ou 248 (VM)."]],
  sources: [FT.ddos, FTO.ddos],
  notes: [DRAFT, "O guia pede contato com a Fortinet (CSE/PLM) antes de cotar ou responder RFP."],
});

export const fortinetFortisiem = quick(F, {
  id: "fortinet-fortisiem", name: "Fortinet FortiSIEM", technology: "SIEM e UEBA", category: "observability", metric: "PER_DEVICE", unit: ["dispositivo monitorado", "dispositivos monitorados"],
  tiers: [["std", "FortiSIEM"], ["ueba", "FortiSIEM com UEBA"]], features: [["siem", "Coleta de logs, correlação e CMDB", "*"], ["ueba", "Análise de comportamento de usuários", ["ueba"]]],
  rules: [["Dispositivos e EPS", "Licença por dispositivos monitorados e eventos por segundo (EPS)."]], sources: [FT.siem], notes: [DRAFT],
});
export const fortinetFortisoar = quick(F, {
  id: "fortinet-fortisoar", name: "Fortinet FortiSOAR", technology: "Orquestração e resposta de segurança", category: "security", metric: "PER_USER", unit: ["usuário analista", "usuários analistas"],
  tiers: [["ent", "Enterprise"], ["mt", "Multi-tenant"]], features: [["playbooks", "Playbooks, casos e integrações", "*"], ["mssp", "Multi-tenant para MSSP", ["mt"]]],
  rules: [["Por analista", "Licenciado por usuários analistas e edição."]], sources: [FT.soar], notes: [DRAFT],
});
const PAM_OG = inLine([FT25.pam.id], "No guia de pedidos FPA-OG-R14-20260825, sem anúncio de fim de venda.");
export const fortinetFortipam = quick(F, {
  id: "fortinet-fortipam", name: "Fortinet FortiPAM", technology: "Gestão de acesso privilegiado", category: "security", metric: "PER_USER", unit: ["usuário privilegiado", "usuários privilegiados"],
  tiers: [["pam", "FortiPAM"]], features: [["vault", "Cofre de senhas, gravação de sessões e acesso just-in-time", "*"]],
  hardware: hwl([
    ["FPA-400G", "FortiPAM 400G (até 25 usuários)", PAM_OG],
    ["FPA-1000G", "FortiPAM 1000G (até 50 usuários)", PAM_OG],
    ["FPA-1100G", "FortiPAM 1100G (até 50 usuários)", PAM_OG],
    ["FPA-3000G", "FortiPAM 3000G (até 100 usuários)", PAM_OG],
  ]),
  parseSku: hwParser("fortinet", "fortinet-fortipam", /^FPA-(\d{3,4}G)\b/, (m) => `FPA-${m[1]}`, "FortiPAM", [FT25.pam.id]),
  rules: [
    ["Por usuário", "Licença por usuário privilegiado, em appliance ou VM."],
    ["Dois modelos de licença na VM", "A FortiPAM-VM com SRA é vendida por usuário nomeado (mínimo de 5, FC1 a FC6-10-PAVUL-591) ou por sessão concorrente (mínimo de 1, FC1 a FC6-10-PAVUL-1303). Os dois tipos não se misturam, e em HA cada nó precisa do mesmo tipo de licença. No hardware, os usuários são perpétuos e crescem com os upgrades FPM-HW-25UG a FPM-HW-200UG."],
  ],
  sources: [FT.pam, FT25.pam], notes: [DRAFT, "O guia cita disponibilidade em nuvem pública, sem SKU próprio de nuvem nas tabelas."],
});
export const fortinetFortivoice = quick(F, {
  id: "fortinet-fortivoice", name: "Fortinet FortiVoice e FortiFone", technology: "PBX IP e telefones", category: "collaboration", metric: "PER_USER", unit: ["ramal", "ramais"],
  tiers: [["std", "FortiVoice"]], features: [["pbx", "PBX, URA, gravação e integração com FortiFone", "*"]],
  rules: [["Por ramal", "Capacidade de ramais conforme o modelo de FortiVoice; telefones com suporte próprio."]], sources: [FT.voice], notes: [DRAFT],
});
export const fortinetForticamera = quick(F, {
  id: "fortinet-forticamera", name: "Fortinet FortiCamera e FortiRecorder", technology: "Videomonitoramento", category: "iot", metric: "PER_DEVICE", unit: ["câmera", "câmeras"],
  tiers: [["std", "FortiRecorder"], ["cloud", "FortiCamera Cloud"]], features: [["vms", "Gravação, visualização e eventos", "*"], ["cloud", "Gerência e armazenamento em nuvem", ["cloud"]]],
  rules: [
    ["Por câmera", "Licença de canal por câmera no FortiRecorder ou assinatura de nuvem."],
    ["Capacidade do gravador", "FRC-400F grava até 64 câmeras e FRC-100G até 16. O FRC-VM-BASE inclui 10 câmeras e cresce com FRC-VM-10, FRC-VM-50 e FRC-VM-100."],
    ["Câmeras de terceiros", "Câmeras ONVIF de outros fabricantes precisam de licença FRC-EXC (1, 5, 10 ou 20 câmeras, empilháveis)."],
    ["Nuvem por câmera", "Cada câmera no FortiCamera Cloud precisa de assinatura anual ativa, de 1, 3 ou 5 anos."],
    ["Câmeras de nuvem com SKU próprio", "No guia FCM-OG-R14-20260720, as câmeras para o FortiCamera Cloud têm SKU próprio (FCM-FB85-CA, FCM-FD55-CA, FCM-FE120B-CA, FCM-CD51-C, FCM-CD55-C e FCM-MC51-C), separado das câmeras para gravador local (FCM-CD51, FCM-CD55, FCM-FD50, FCM-FD51, FCM-FB50H, FCM-MC51 e FCM-FE120B). A assinatura de nuvem por câmera é a FC1-10-FCCLD-518-01-DD."],
    ["Suporte dos gravadores", "O FortiCare 24x7 dos gravadores é cotado por modelo: FC-10-FK4HF-247-02-DD (FRC-400F), FC-10-FK10G-247-02-DD (FRC-100G) e FC1-10-K00VM-248-02-DD (FRC-VM)."],
  ],
  sources: [FT.cam, FTO.cam], notes: [DRAFT, "O FortiCentral é o software gratuito de gerência de vídeo. O guia de 20/07/2026 não traz aviso de fim de venda (relido em 29/12/2026, mesma revisão).", "O guia diverge sobre o limite da FRC-VM: a tabela de gravadores diz até 1.024 câmeras e as perguntas frequentes dizem até 1.000, com clusters de menos de 250 recomendados. Conferir com a Fortinet antes de dimensionar."],
});
export const fortinetFortiflex = quick(F, {
  id: "fortinet-fortiflex", name: "Fortinet FortiFlex", technology: "Pontos para FortiGate VM e serviços virtuais", category: "security", metric: "CONSUMPTION_BASED", unit: ["ponto", "pontos"],
  tiers: [["points", "FortiFlex"]], features: [["vm", "FortiGate VM, FortiWeb VM e outros, debitados de um saldo de pontos", "*"]],
  rules: [
    ["Consumo de pontos", "Cada configuração consome pontos por dia. Comparar o saldo contratado com o consumo no portal."],
    ["Pré-pago ou pós-pago", "FortiFlex Enterprise é pré-pago por pontos; FortiFlex MSSP é pós-pago, com fatura mensal e mínimo anual de 50.000 pontos."],
    ["Carência de 90 dias", "No pré-pago, se o consumo passar do saldo há 90 dias de carência; depois disso os serviços são suspensos."],
    ["SKU do programa e registro", "Toda ativação ou renovação exige o SKU do programa FortiFlex, e os SKUs comprados precisam ser registrados em até 365 dias. Pacotes de pontos (LIC-FLXPTS) valem 3 anos (1K e 50K) ou 5 anos (1M) a partir do registro."],
    ["SKUs dos programas", "No guia FVM-OG-R11-20260922, o programa Enterprise pré-pago é o FC-10-ELAVR-221-02-DD (12, 36 ou 60 meses; governo: FC-10-FLXGR-221-02-DD) e o MSSP pós-pago é o FC-10-ELAVS-221-02-12 (governo: FC-10-FLXGS-221-02-12), faturado mês a mês pelos SKUs FCB-ELAVM-01, -02 e -03. Se o consumo anual do MSSP ficar abaixo do mínimo, há ajuste (true-up)."],
  ],
  sources: [FT.flex, FTO.flex], notes: [DRAFT, "Transferência de FortiPoints para FortiFlex: abaixo de 50.000 pontos, 1 ponto FortiFlex custa 1,2 FortiPoints; a transferência é definitiva.", "O guia diverge sobre o pacote de 1M pontos: a tabela diz 5 anos a partir do registro e a seção de transferência diz 5 anos a partir da transferência. Conferir antes de cotar."], activeHelp: "Pontos consumidos por mês (portal FortiFlex).",
});

/* ======================= Palo Alto Networks ======================= */
const pa = official("Palo Alto Networks");
const P = { vendor: "paloalto" as const, vendorName: "Palo Alto Networks" };
const PA = {
  xsiam: pa("pan-xsiam", "Cortex XSIAM", "https://www.paloaltonetworks.com/cortex/cortex-xsiam"),
  xsoar: pa("pan-xsoar", "Cortex XSOAR", "https://www.paloaltonetworks.com/cortex/cortex-xsoar"),
  cloud: pa("pan-cortex-cloud", "Cortex Cloud (antigo Prisma Cloud)", "https://www.paloaltonetworks.com/cortex/cloud", "Créditos por workload de nuvem."),
  iot: pa("pan-iot", "IoT Security (Device Security)", "https://www.paloaltonetworks.com/network-security/iot-security"),
  scm: pa("pan-scm", "Strata Cloud Manager e Strata Logging Service", "https://www.paloaltonetworks.com/network-security/strata-cloud-manager"),
  saas: pa("pan-saas-security", "SaaS Security e Enterprise DLP", "https://www.paloaltonetworks.com/sase/saas-security"),
};

/* Documentação oficial de licenciamento conferida na rotina de catálogo de 17/12/2026. */
const PA_CHK = "2026-12-17";
const pac = (id: string, title: string, url: string, note?: string) => ({ ...pa(id, title, url, note), accessedAt: PA_CHK });
const PAD = {
  xsiamLic: pac("pan-xsiam-license-tiers", "Cortex XSIAM license tiers and product licenses", "https://cortex-docs.paloaltonetworks.com/cortex-xsiam/learn-about-cortex-xsiam/cortex-xsiam-product-licenses", "Níveis NG-SIEM (sem agentes), Enterprise (agentes XDR, Host Insights e XTH) e Premium (Cloud Posture, Cloud Runtime, XTI, TIM e ASM). Analytics com mínimo de 100 GB/dia; Cloud Runtime com mínimo de 200 workloads."),
  xsiamAlloc: pac("pan-xsiam-license-allocation", "Cortex XSIAM license allocation", "https://cortex-docs.paloaltonetworks.com/cortex-xsiam/learn-about-cortex-xsiam/cortex-xsiam-product-licenses/license-allocation", "Endpoints licenciados na proporção 1:1. A página também cita um nível Enterprise Plus."),
  xsoarLic: pac("pan-xsoar-licenses", "Understand Cortex XSOAR licenses (Cortex XSOAR 8 SaaS)", "https://cortex-docs.paloaltonetworks.com/cortex-xsoar-8-saas/investigate-and-respond-to-threats/threat-intel-management/get-started-with-threat-intel-management/understand-cortex-xsoar-licenses", "Edições Starter (SOAR Enterprise), Threat Intel Management (TIM Enterprise) e Enterprise (SOAR + TIM). Licença anual por usuário."),
  agentix: pac("pan-agentix-press-2025", "Palo Alto Networks Unveils Cortex AgentiX (comunicado de 28/10/2025)", "https://www.paloaltonetworks.com/company/press/2025/palo-alto-networks-unveils-cortex-agentix-to-build--deploy-and-govern-the-agentic-workforce-of-the-future", "Apresenta o AgentiX como a próxima geração do Cortex XSOAR."),
  agentixLic: pac("pan-agentix-licenses", "Understand Cortex AgentiX licenses", "https://cortex-docs.paloaltonetworks.com/cortex-agentix/learn-about-cortex-agentix/understand-cortex-agentix-licenses", "AgentiX Base (2 usuários, 400 compute units por ano) e AgentiX Enterprise com threat intel (4 usuários, 800 compute units por ano). Licença anual por usuário."),
  eolSummary: pac("pan-eol-summary-software", "Palo Alto Networks End-of-Life Summary (software)", "https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-life-summary", "Fim de vida por versão: Cortex XSOAR 8.11 em 13/11/2026, 8.12 em 25/01/2027, 8.13 em 22/05/2027 e 8.14 em 10/08/2027; VM-Series de capacidade fixa com fim de venda em 31/07/2021 e fim de vida em 31/07/2024."),
  cloudLic: pac("pan-cortex-cloud-license-plans", "Cortex Cloud: Understand license plans", "https://cortex-docs.paloaltonetworks.com/cortex-cloud-runtime-security/get-started/understand-license-plans.md", "Planos Cloud Posture Management e Cloud Runtime Security. Métrica: workload protegido (1 VM, 10 contêineres gerenciados, 10 buckets, 10 usuários SaaS), pela média de 90 dias."),
  cloudPress: pac("pan-cortex-cloud-press-2025", "Palo Alto Networks Introduces Cortex Cloud (comunicado de 13/02/2025)", "https://www.paloaltonetworks.com/company/press/2025/palo-alto-networks-introduces-cortex-cloud--the-future-of-real-time-cloud-security", "Prisma Cloud foi unido ao Cortex CDR para formar o Cortex Cloud, com upgrade para os clientes atuais."),
  devLic: pac("pan-device-security-licenses", "Licenses and Activation for Device Security", "https://docs.paloaltonetworks.com/iot/activation-and-onboarding/licenses-and-activation-for-iot-security", "Assinaturas Enterprise, Medical e OT por firewall que envia logs; Device Security X por dispositivo aprendido."),
  devLaunch: pac("pan-device-security-launch", "Device Security: New Features in August 2025", "https://docs.paloaltonetworks.com/iot/release-notes/new-features-in-2025/new-features-in-august-2025", "Lançamento do Device Security em agosto de 2025, como evolução do IoT/OT Security."),
  saasLic: pac("pan-saas-security-license-types", "SaaS Security License Types", "https://docs.paloaltonetworks.com/saas-security/activation-and-onboarding/license-types", "Data Security All Apps por usuário (1 ou 3 anos), SSPM por usuário, Public Cloud Storage por volume. SaaS Security Inline em CASB-X, CASB-PA, Prisma Access Enterprise, add-on (mínimo de 200 usuários), por NGFW ou em créditos do VM-Series."),
  /* Página de avisos de fim de venda conferida na rotina de catálogo de 20/12/2026. */
  eosSw: { ...pa("pan-eos-announcements-software", "Palo Alto Networks End-of-Sale Announcements (software e assinaturas)", "https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-sale", "XSIAM Enterprise Plus (anúncio de 23/04/2025): SKU PAN-XSIAM-BASE-ENT-PLUS fora de venda em 30/04/2025, sem fim de vida do produto e sem substituto. IoT Security (anúncio de 01/08/2025): a partir de 15/08/2025 passa para a assinatura Device Security, sem fim de vida; SKUs à la carte do PA-Series (PAN-PAN-IOT-XXX-ENT, PAN-PA-XX-IOT-DRDL, PAN-PA-XX-IOT, PAN-IOT-XX ENT-PLUS/MED/OT) fora de venda em 01/11/2025, com migração para PAN-PA-XX-DEVICE-SEC; modificadores PAN-CDSS-IOT-PUBSEC-CLOUD e PAN-IOT-CHINA-LEVEL2 viram PAN-CDSS-PUBSEC-CLOUD e PAN-DEVICE-SEC-CHINA-LEVEL2; add-on PAN-IOT-3P-ADDON-XX deixou de ser SKU separado. VM-Series, CN-Series e Prisma Access Remote Networks seguem nos SKUs atuais (ex.: PAN-PRISMA-ACCESS-IOT), com fim de venda a anunciar."), accessedAt: "2026-12-20" },
  /* Fontes lidas na rotina de catálogo de 29/12/2026. */
  qradar: { ...pa("pan-eos-qradar-saas", "End of Sale for Threat Management (including QRadar) SaaS Products acquired from IBM (página de avisos de fim de venda)", "https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-sale", "Fim de venda e de vida dos produtos QRadar SaaS comprados da IBM (31/08/2024), com efeito desde 14/04/2025. Fim de vida em 14/04/2026: QRadar on Cloud, QRadar Suite Cloud-Native SIEM, QRadar Suite SOAR, a parte SOAR do Cloud Pak for Security as a Service, Security SOAR on Cloud, Randori Recon e QRadar Suite Log Insights. Fim de vida em 31/08/2026: QRadar Suite EDR, QRadar Suite XDR, X-Force Threat Intelligence, Randori Attack e QRadar Advisor with Watson. Renovação só com término até a data de fim de vida. Migração sem custo para Cortex XSIAM ou outras soluções Cortex. Não afeta o QRadar on-premises."), accessedAt: "2026-12-29" },
  cloudLic29: { ...pa("pan-cortex-cloud-license-plans-2912", "Cortex Cloud: Understand license plans (leitura de 29/12/2026)", "https://cortex-docs.paloaltonetworks.com/cortex-cloud-runtime-security/get-started/understand-license-plans", "Cloud Posture Management (CSPM, CIEM, ASPM, DSPM, AI-SPM, Cloud ASM, KSPM, CI/CD Posture e varredura de workloads sem agente) e Cloud Runtime Security (Posture + CWP + WAAS). Assinatura anual por workload protegido, pela média de 90 dias: 1 VM, 1 endpoint, 10 contêineres gerenciados com agente, 10 buckets, 2 bancos PaaS, 1 TB em DBaaS, 4 usuários SaaS, 1 conexão de dados on-premises ou 4 ativos não gerenciados do Cloud ASM. Transbordo só de Posture para Runtime."), accessedAt: "2026-12-29" },
  dlpLic: pac("pan-enterprise-dlp-licenses", "Enterprise DLP Licenses", "https://docs.paloaltonetworks.com/enterprise-dlp/activation-and-onboarding/enterprise-dlp-licenses", "Licença separada por canal (ponto de aplicação): CASB-X, CASB-PA, AI Access Security, Data Security, Enterprise DLP standalone (1, 3 ou 5 anos), Email DLP, Endpoint DLP e ELA."),
};

export const paloaltoXsiam = quick(P, {
  id: "paloalto-cortex-xsiam", name: "Palo Alto Cortex XSIAM", technology: "Plataforma de SOC com SIEM, XDR e automação", category: "security", metric: "PER_ENDPOINT", unit: ["endpoint", "endpoints"],
  tiers: [["ngsiem", "NG-SIEM"], ["ent", "Enterprise"], ["prem", "Premium"]],
  features: [["soc", "Ingestão de dados, detecção por IA e automação", "*"], ["agents", "Agentes XDR, Host Insights e Extended Threat Hunting", ["ent", "prem"]], ["cloud", "Cloud Posture, Cloud Runtime, XTI, TIM e ASM", ["prem"]]],
  rules: [
    ["Por endpoint e ingestão", "Licenciado por endpoints e volume de dados (GB/dia)."],
    ["Níveis do XSIAM", "NG-SIEM não inclui agentes. Enterprise inclui agentes XDR, Host Insights e XTH. Premium soma Cloud Posture, Cloud Runtime, XTI, TIM e ASM."],
    ["Mínimos de contratação", "O nível Analytics de ingestão tem mínimo de 100 GB/dia e o add-on Cortex Data Lake, 50 GB/dia. Cloud Runtime (Premium) tem mínimo de 200 workloads. Endpoints são contados 1:1."],
    ["Enterprise Plus fora de venda", "O SKU PAN-XSIAM-BASE-ENT-PLUS (XSIAM Enterprise Plus) saiu de venda em 30/04/2025, sem fim de vida do produto: clientes atuais seguem com suporte. O aviso não indica substituto; na renovação, cotar um dos níveis atuais."],
    ["QRadar SaaS fora de vida", "Os produtos QRadar SaaS comprados da IBM saíram de venda em 14/04/2025. QRadar on Cloud, Cloud-Native SIEM, QRadar Suite SOAR, SOAR on Cloud, Randori Recon e Log Insights chegaram ao fim de vida em 14/04/2026; QRadar Suite EDR e XDR, X-Force Threat Intelligence, Randori Attack e QRadar Advisor with Watson, em 31/08/2026. A Palo Alto Networks oferece migração sem custo para o Cortex XSIAM ou outras soluções Cortex. O QRadar on-premises não foi afetado."],
  ],
  sources: [PA.xsiam, PAD.xsiamLic, PAD.xsiamAlloc, PAD.eosSw, PAD.qradar], notes: [DRAFT, "A página de alocação de licenças cita também um nível Enterprise Plus. Pelo aviso de 23/04/2025 (conferido em 20/12/2026), esse SKU saiu de venda em 30/04/2025; por isso ele não é um nível deste pacote."],
});
export const paloaltoXsoar = quick(P, {
  id: "paloalto-cortex-xsoar", name: "Palo Alto Cortex XSOAR", technology: "Orquestração e resposta de segurança", category: "security", metric: "PER_USER", unit: ["usuário", "usuários"],
  tiers: [["starter", "Starter"], ["tim-ed", "Threat Intel Management Edition"], ["ent", "Enterprise"]], addons: [["tim", "Threat Intel Management"]],
  features: [["playbooks", "Playbooks e casos", ["starter", "ent"]], ["tim", "Threat Intel Management (TIM Enterprise)", ["tim-ed", "ent"]], ["marketplace", "Marketplace completo e multi-tenant", ["ent"]]],
  rules: [
    ["Por usuário", "Licença por usuário do SOC e edição."],
    ["Edições", "Starter inclui só SOAR Enterprise; Threat Intel Management Edition inclui só TIM Enterprise; Enterprise inclui SOAR e TIM. A licença é anual, por usuário."],
  ],
  sources: [PA.xsoar, PAD.xsoarLic, PAD.agentix, PAD.agentixLic, PAD.eolSummary],
  hints: { refresh: "Cortex AgentiX é apresentado pela Palo Alto Networks como a próxima geração do Cortex XSOAR (Base: 2 usuários e 400 compute units por ano; Enterprise: 4 usuários e 800). Não há aviso de fim de venda do XSOAR: avaliar a migração na renovação." },
  notes: [DRAFT, "Fim de vida das versões on-premises (End-of-Life Summary, 17/12/2026): 8.11 em 13/11/2026 (já passou), 8.12 em 25/01/2027, 8.13 em 22/05/2027 e 8.14 em 10/08/2027. A mesma página também diz que o XSOAR 8.x on-premises tem fim de vida em 30/09/2029; as duas informações não batem, conferir com o fabricante."],
});
export const paloaltoCortexCloud = quick(P, {
  id: "paloalto-cortex-cloud", name: "Palo Alto Cortex Cloud (Prisma Cloud)", technology: "CNAPP: postura, workloads e código", category: "security", metric: "CONSUMPTION_BASED", unit: ["workload protegido", "workloads protegidos"],
  tiers: [["posture", "Cloud Posture Management"], ["runtime", "Cloud Runtime Security"], ["full", "Plataforma completa"]], addons: [["appsec", "Application Security"]],
  features: [["cspm", "Postura de nuvem: CSPM, CIEM, DSPM e AI-SPM, sem agente", "*"], ["cwp", "Proteção de workloads (CWP) e WAAS", ["runtime", "full"]], ["code", "Segurança de código e pipelines", ["full"]]],
  rules: [
    ["Créditos", "Cada recurso de nuvem consome créditos. Comparar o consumo com o contratado no console."],
    ["Workload protegido", "A métrica oficial é o workload protegido, em assinatura anual e pela média de 90 dias. Pela página lida em 29/12/2026, contam como um workload: 1 VM, 1 endpoint, 10 contêineres gerenciados com agente, 10 buckets, 2 bancos PaaS, 1 TB em DBaaS, 4 usuários SaaS, 1 conexão de dados on-premises ou 4 ativos não gerenciados do Cloud ASM."],
    ["Add-ons e transbordo", "Add-ons de segurança: Data Ingestion, Application Security (IaC, SCA e segredos), Enterprise Runtime Security (XDR), ITDR, Forensics, Host Insights, Extended Threat Hunting, Advanced Email Security, DLP (beta) e XTI (só com Runtime). Add-ons de capacidade: retenção de dados e Compute Units de consulta. O consumo excedente transborda só de Posture para Runtime, nunca ao contrário."],
  ],
  sources: [PA.cloud, PAD.cloudLic, PAD.cloudPress, PAD.cloudLic29],
  notes: [DRAFT, "Os planos oficiais são Cloud Posture Management e Cloud Runtime Security (que inclui o Posture). O nível \"Plataforma completa\" não aparece na documentação lida em 17/12/2026; segurança de código é o add-on Application Security. Remapear quando houver guia de pedidos.", "O Prisma Cloud virou Cortex Cloud (comunicado de 13/02/2025); o tenant Prisma Cloud segue ativo durante o período de upgrade combinado. Sem data de fim de venda publicada.", "Em 29/12/2026 a página de planos lista 4 usuários SaaS por workload protegido; a leitura de 17/12/2026 tinha registrado 10. A regra segue a leitura mais recente."],
});
export const paloaltoIot = quick(P, {
  id: "paloalto-iot-security", name: "Palo Alto IoT Security", technology: "Visibilidade e segurança de dispositivos IoT/OT (Device Security)", category: "iot", metric: "HARDWARE_ATTACHED", unit: ["firewall", "firewalls"], coverageLabel: "Assinatura por firewall",
  tiers: [["ent", "Enterprise Device Security (Enterprise IoT)"], ["med", "Medical Device Security (Medical IoT)"], ["ind", "OT Device Security (Industrial OT)"]], addons: [["x", "Device Security X (por dispositivo)"]],
  features: [["discovery", "Descoberta e perfil de dispositivos", "*"], ["policy", "Recomendação de políticas Device-ID", "*"]],
  rules: [
    ["Por firewall", "Assinatura associada a cada firewall ou ao Prisma Access."],
    ["Device Security X por dispositivo", "Enterprise, Medical e OT são licenciados por firewall que envia logs (NGFW, VM-Series, CN-Series ou Prisma Access). Device Security X é licenciado por dispositivo aprendido, independentemente do número de firewalls."],
    ["IoT Security virou Device Security", "Desde 15/08/2025 a assinatura IoT Security passou para a Device Security (não é fim de vida). Os SKUs à la carte do PA-Series (PAN-PAN-IOT-XXX-ENT, PAN-PA-XX-IOT-DRDL, PAN-PA-XX-IOT e PAN-IOT-XX ENT-PLUS, MED ou OT) saíram de venda em 01/11/2025: na renovação, cotar PAN-PA-XX-DEVICE-SEC. Enterprise IoT migra sem custo até o fim do prazo atual; Enterprise IoT Plus, Medical e OT renovam nas assinaturas verticais de Device Security. No VM-Series, CN-Series e Prisma Access Remote Networks, os SKUs atuais (ex.: PAN-PRISMA-ACCESS-IOT) seguem à venda, com fim de venda a anunciar."],
  ],
  sources: [PA.iot, PAD.devLic, PAD.devLaunch, PAD.eosSw],
  hints: { refresh: "SKUs IoT Security do PA-Series saíram de venda em 01/11/2025: renovar como Device Security (PAN-PA-XX-DEVICE-SEC)." },
  notes: [DRAFT, "IoT Security evoluiu para Device Security em agosto de 2025; o portal antigo aparece como \"(Legacy) IoT Security\". O aviso de 01/08/2025 (conferido em 20/12/2026) tira de venda os SKUs à la carte do PA-Series em 01/11/2025 e não é fim de vida. Os SKUs com XX são padrões do aviso, não SKUs completos; por isso não entraram como SKUs legados."],
});
export const paloaltoStrataCloud = quick(P, {
  id: "paloalto-strata-cloud", name: "Palo Alto Strata Cloud Manager e Logging", technology: "Gerência em nuvem, AIOps e armazenamento de logs", category: "observability", metric: "PER_CAPACITY", unit: ["TB de logs", "TB de logs"],
  tiers: [["ess", "Essentials"], ["pro", "Pro"]], features: [["aiops", "Saúde dos firewalls, best practices e AIOps", "*"], ["mgmt", "Gerência de políticas em nuvem", ["pro"]]],
  rules: [["Logs por TB", "Strata Logging Service é dimensionado por TB e dias de retenção."]], sources: [PA.scm], notes: [DRAFT],
});
export const paloaltoSaasSecurity = quick(P, {
  id: "paloalto-saas-security", name: "Palo Alto SaaS Security e Enterprise DLP", technology: "CASB e DLP", category: "security", metric: "PER_USER", unit: ["usuário", "usuários"],
  tiers: [["inline", "SaaS Security Inline"], ["api", "Data Security (antigo SaaS Security API)"], ["dlp", "Enterprise DLP"]], addons: [["sspm", "SSPM"], ["storage", "Public Cloud Storage"]],
  features: [["casb", "Visibilidade e controle de apps SaaS", ["inline", "api"]], ["dlp", "DLP para web, SaaS e e-mail", ["dlp"]]],
  rules: [
    ["Por usuário", "Assinaturas por usuário, em firewalls ou no Prisma Access."],
    ["Formas de compra do Inline", "SaaS Security Inline vem nos bundles CASB-X (Prisma Access e NGFW) e CASB-PA (Prisma Access), incluído no Prisma Access Enterprise, como add-on do Prisma Access (mínimo de 200 usuários), por NGFW ou em créditos do VM-Series (20% dos créditos do firewall). Nem sempre é por usuário."],
    ["DLP por canal", "Enterprise DLP exige uma licença por canal de aplicação (Prisma Access, NGFW, e-mail, endpoint, SaaS). O standalone é vendido por 1, 3 ou 5 anos. Data Security All Apps é por usuário, por 1 ou 3 anos; Public Cloud Storage é por volume."],
  ],
  sources: [PA.saas, PAD.saasLic, PAD.dlpLic], notes: [DRAFT, "A licença da parte API se chama hoje Data Security All Apps. Não há aviso de fim de venda do SaaS Security API nas páginas lidas em 17/12/2026."],
});

/* ======================= HPE Aruba Networking ======================= */
const ar = official("HPE Aruba Networking");
const A = { vendor: "hpe-aruba" as const, vendorName: "HPE Aruba Networking" };
const AR = {
  gw: ar("aruba-gateways", "HPE Aruba Networking Gateways", "https://www.arubanetworks.com/products/sd-wan/gateways/", "Gateways 7000 e 9000 com assinatura Central Foundation ou Advanced."),
  dc: ar("aruba-cx-dc", "HPE Aruba Networking CX data center", "https://www.arubanetworks.com/products/switches/data-center/", "CX 8000, 9300 e 10000 com Fabric Composer."),
  uxi: ar("aruba-uxi", "HPE Aruba Networking User Experience Insight", "https://www.arubanetworks.com/products/network-management-operations/uxi/"),
  io: ar("aruba-instant-on", "HPE Aruba Networking Instant On", "https://www.arubainstanton.com/"),
  sse: ar("aruba-sse", "HPE Aruba Networking SSE", "https://www.arubanetworks.com/products/security/sse/"),
  eol: ar("aruba-eol-2", "HPE Aruba Networking End-of-Life Products", "https://www.arubanetworks.com/support-services/end-of-life/"),
  eos7005: { ...ar("aruba-eos-7005-7008", "End of Sale (EOS) External Announcement: 7005/7008 Branch Controllers", "https://asp-documents.arubanetworks.com/portals/0/el/EOS_Notice_7005-7008-Branch-Controllers.pdf", "Anúncio em 20/04/2022, fim de venda em 31/10/2022, fim de suporte (EOSL) em 31/10/2027. SKUs do 7005: JW633A a JW640A e JY849A, com substituto 9004 (R1B20A a R1B28A); 7008: JX925A a JX932A, com substituto 9012. O aviso não cobre 7010, 7030 nem 7205."), accessedAt: "2026-12-23" },
};

/* Documentação oficial conferida na rotina de catálogo de 17/12/2026. */
const arc = (id: string, title: string, url: string, note?: string) => ({ ...ar(id, title, url, note), accessedAt: "2026-12-17" });
const ARD = {
  sseQs: arc("hpe-aruba-sse-quickspecs", "HPE Aruba Networking SSE QuickSpecs (a50009212enw, V8, 17/08/2026)", "https://www.hpe.com/us/en/collaterals/collateral.a50009212enw.html", "Assinatura por usuário: SSE Foundation (ZTNA), Foundation (SWG), Foundation Plus, Advanced e Advanced Plus, mais SWG por site (10 Mbps empilháveis). Faixas de 1-999, 1K-9999 e 10K+ usuários; 1, 3 ou 5 anos; suporte Basic, Select ou Premier CSP."),
  uxiQs: arc("hpe-aruba-uxi-quickspecs", "HPE Aruba Networking User Experience Insight QuickSpecs (a00067750enw, V18, 06/07/2026)", "https://www.hpe.com/us/en/collaterals/collateral.a00067750enw.html", "Sensores à venda: S0U51A e S0U52A (6 GHz, 11ax; o segundo com celular) e S4W52A e S4W53A (Wi-Fi 7; o segundo com celular). Assinatura de nuvem por sensor; sensor celular precisa também de assinatura LTE; agente por dispositivo."),
  uxiEosF: arc("hpe-aruba-uxi-eos-f-series", "End of Sale (EOS) & End of Support Life (EOSL) Announcement: Aruba UXI F-Series Sensor", "https://asp-documents.arubanetworks.com/portals/0/el/EOS_Notice_UXI-F-Series-Sensors.pdf", "Anunciado em 05/02/2021. Q9X65A e Q9X68A: fim de venda em 31/07/2021 e fim de suporte em 31/07/2026. Substitutos R3R67A (G-Series .11ac+Eth) e R3S69A (.11ac+Eth+Cell)."),
};
const uxiSub = (sku: string, description: string, extra: { kind: "base" | "addon"; tierId?: string; termMonths?: number; entitlements?: string[] }) => ({
  vendor: "hpe-aruba" as const, familyId: "hpe-aruba-uxi", sku, category: "SUBSCRIPTION" as const, description, status: "draft" as const, sourceIds: [ARD.uxiQs.id], ...extra,
});
const UXI_SKUS = [
  ...(["R4W97AAE", "R4W98AAE", "R4W99AAE"] as const).map((sku, i) => uxiSub(sku, `UXI Cloud, assinatura por sensor (E-STU), ${[1, 3, 5][i]} ${i ? "anos" : "ano"}`, { kind: "base", tierId: "uxi", termMonths: [12, 36, 60][i] })),
  ...(["R4X00AAE", "R4X01AAE", "R4X02AAE"] as const).map((sku) => uxiSub(sku, "UXI LTE, assinatura de dados para sensor celular (E-STU)", { kind: "addon", entitlements: ["lte"] })),
  ...(["S3M51AAS", "S3M52AAS", "S3M53AAS"] as const).map((sku) => uxiSub(sku, "UXI Cloud, assinatura por sensor (SaaS)", { kind: "base", tierId: "uxi" })),
  ...(["S3M56AAS", "S3M57AAS", "S3M58AAS"] as const).map((sku) => uxiSub(sku, "UXI LTE, assinatura de dados para sensor celular (SaaS)", { kind: "addon", entitlements: ["lte"] })),
  ...(["S2D97AAE", "S2D98AAE", "S2D99AAE", "S2D97AAS", "S2D98AAS", "S2D99AAS"] as const).map((sku) => uxiSub(sku, `Agente UXI, licença por dispositivo (${sku.endsWith("AAE") ? "E-STU" : "SaaS"})`, { kind: "addon", entitlements: ["agent"] })),
];
const AOLD = noDates([AR.eol.id], "Geração anterior. Conferir o aviso de fim de venda.");
export const arubaGateways = quick(A, {
  id: "hpe-aruba-gateways", name: "HPE Aruba Networking Gateways", technology: "Gateways de campus e SD-Branch (7000 e 9000)", category: "networking", line: "hpe-aruba-central",
  metric: "HARDWARE_ATTACHED", unit: ["gateway", "gateways"], coverageLabel: "Assinatura Central por gateway",
  tiers: [["found", "Gateway Foundation"], ["adv", "Gateway Advanced"]], addons: [["sec", "Security (IDS/IPS)"]],
  features: [["wlan", "Controladora de APs, firewall por papel e VPN", "*"], ["sdwan", "SD-Branch e orquestração de túneis", ["adv"]]],
  hardware: hwl([["7005", "Gateway 7005", life([AR.eos7005.id], { ann: "2022-04-20", eos: "2022-10-31", eost: "2027-10-31", note: "Aviso de fim de venda dos 7005/7008 Branch Controllers (mesmo hardware do gateway 7005)." }), to("GW-9004", "GW-9004", "Substituto indicado no aviso de fim de venda (9004 Branch Gateway).", "validated")], ["7010", "Gateway 7010", AOLD, "9004"], ["7030", "Gateway 7030", AOLD, "9012"], ["7205", "Gateway 7205", AOLD, "9240"], ["9004", "Gateway 9004", inLine([AR.gw.id])], ["9012", "Gateway 9012", inLine([AR.gw.id])], ["9114", "Gateway 9114", inLine([AR.gw.id])], ["9240", "Gateway 9240", inLine([AR.gw.id])]].map(([m, d, l, s]) => [`GW-${m}`, d as string, l as ReturnType<typeof inLine>, typeof s === "string" ? `GW-${s}` : (s as ReturnType<typeof to> | undefined), [`GW-${m}`, `ARUBA-${m}`, ...(m === "7005" ? ["JW633A", "JW634A", "JW635A", "JW636A", "JW637A", "JW638A", "JW639A", "JW640A", "JY849A"] : [])]])),
  rules: [["Assinatura por gateway", "Cada gateway gerenciado pelo Central consome Foundation ou Advanced, conforme o modelo."]], sources: [AR.gw, AR.eol, AR.eos7005], notes: [DRAFT, "Reconhecidos pelo nome (GW-9004 ou ARUBA-9004); part numbers completos a carregar."],
});
export const arubaCxDatacenter = quick(A, {
  id: "hpe-aruba-cx-dc", name: "HPE Aruba Networking CX data center", technology: "Switches CX 8000, 9300 e 10000", category: "datacenter",
  metric: "HARDWARE_ATTACHED", unit: ["switch", "switches"], coverageLabel: "Suporte e Fabric Composer",
  tiers: [["std", "AOS-CX"], ["afc", "AOS-CX com Fabric Composer"]], features: [["evpn", "VSX, EVPN-VXLAN e telemetria", "*"], ["afc", "Automação de fabric com Fabric Composer", ["afc"]]],
  hardware: hwl([["CX8360", "CX 8360", inLine([AR.dc.id]), undefined, ["JL700A", "JL701A", "JL702A"]], ["CX9300", "CX 9300 (100/400G)", inLine([AR.dc.id]), undefined, ["R9A29A", "R9A30A"]], ["CX10000", "CX 10000 (com DPU)", inLine([AR.dc.id]), undefined, ["R8P13A", "R8P14A"]]]),
  rules: [["Suporte por switch", "Cada switch tem suporte próprio; Fabric Composer é licenciado por switch gerenciado."]], sources: [AR.dc], notes: [DRAFT],
});
export const arubaUxi = quick(A, {
  id: "hpe-aruba-uxi", name: "HPE Aruba Networking UXI", technology: "Sensores de experiência do usuário", category: "observability", metric: "PER_DEVICE", unit: ["sensor", "sensores"],
  tiers: [["uxi", "UXI"]], addons: [["lte", "UXI LTE (sensor celular)"], ["agent", "Agente UXI"]], features: [["tests", "Testes contínuos de Wi-Fi, rede e aplicações", "*"]],
  hardware: hwl([
    ["UXI-F", "Sensor UXI série F (LTE)", life([ARD.uxiEosF.id], { ann: "2021-02-05", eos: "2021-07-31", eost: "2026-07-31" }), to("UXI-G", "R3R67A", "Substitutos indicados no aviso: R3R67A (G-Series .11ac+Eth) e R3S69A (.11ac+Eth+Cell).", "validated"), ["Q9X65A", "Q9X68A"]],
    ["UXI-G", "Sensor UXI série G (11ac)", noDates([ARD.uxiEosF.id, ARD.uxiQs.id], "Substituto da série F. Não consta da tabela de pedidos da QuickSpecs V18; fim de venda não confirmado."), undefined, ["R3R67A", "R3S69A"]],
    ["UXI-G6", "Sensor UXI G6 e G6C", noDates([ARD.uxiQs.id], "Citado na QuickSpecs V18 só nas especificações, fora da tabela de pedidos. Fim de venda não confirmado."), undefined, ["R7H75A", "R7H76A"]],
    ["UXI-6GHZ", "Sensor UXI 6 GHz 11ax (S0U51A; S0U52A com celular)", inLine([ARD.uxiQs.id], "Na tabela de pedidos da QuickSpecs V18, sem aviso de fim de venda."), undefined, ["S0U51A", "S0U52A"]],
    ["UXI-WIFI7", "Sensor UXI Wi-Fi 7 (S4W52A; S4W53A com celular)", inLine([ARD.uxiQs.id], "Modelo novo na QuickSpecs V18, sem aviso de fim de venda."), undefined, ["S4W52A", "S4W53A"]],
  ]),
  skus: UXI_SKUS,
  rules: [
    ["Por sensor", "Assinatura por sensor ou agente UXI."],
    ["Nuvem, LTE e agente", "Cada sensor em uso precisa de assinatura UXI Cloud. Sensores com celular precisam também da assinatura LTE. O agente UXI é licenciado por dispositivo."],
  ],
  sources: [AR.uxi, ARD.uxiQs, ARD.uxiEosF],
  notes: [DRAFT, "Sensores série F (Q9X65A e Q9X68A) estão sem suporte desde 31/07/2026.", "SKUs de assinatura da QuickSpecs V18 cadastrados; o prazo só foi carregado no UXI Cloud E-STU, o único com prazo lido. Os SKUs do agente Zebra não foram cadastrados."],
});
export const arubaInstantOn = quick(A, {
  id: "hpe-aruba-instant-on", name: "HPE Aruba Networking Instant On", technology: "APs e switches para pequenas empresas", category: "networking", metric: "HARDWARE_ATTACHED", unit: ["equipamento", "equipamentos"], coverageLabel: "Garantia",
  tiers: [["hw", "Equipamento"]], features: [["app", "Gerência por app e nuvem sem assinatura", "*"]],
  rules: [["Sem assinatura", "Instant On não tem licença de gerência; a renovação é só de garantia ou troca de equipamento."]], sources: [AR.io], notes: [DRAFT],
});
export const arubaSse = quick(A, {
  id: "hpe-aruba-sse", name: "HPE Aruba Networking SSE", technology: "SSE: ZTNA, SWG e CASB (antiga Axis)", category: "security", metric: "PER_USER", unit: ["usuário", "usuários"],
  tiers: [["ztna", "SSE Foundation (ZTNA)"], ["fswg", "SSE Foundation (SWG)"], ["sse", "SSE Foundation Plus"], ["adv", "SSE Advanced"], ["advp", "SSE Advanced Plus"]],
  addons: [["sandbox", "Sandbox"], ["site-swg", "SWG por site (banda)"]],
  features: [["ztna", "Acesso a aplicações privadas sem VPN", ["ztna", "sse", "adv", "advp"]], ["swg", "SWG, CASB e DLP", ["sse", "adv", "advp"]], ["swg-only", "Secure Web Gateway", ["fswg", "sse", "adv", "advp"]], ["advanced", "DLP avançado, ZTNA local (edge), sandbox e segurança avançada", ["adv", "advp"]]],
  supportedTerms: [12, 36, 60],
  rules: [
    ["Por usuário", "Licença por usuário."],
    ["Níveis da QuickSpecs", "Foundation vem em ZTNA ou SWG. Foundation Plus soma ZTNA, SWG, CASB, DLP e DEM. Advanced acrescenta DLP avançado, ZTNA local, sandbox e recursos avançados de segurança. Faixas de 1-999, 1K-9999 e 10K+ usuários, por 1, 3 ou 5 anos, com suporte Basic, Select ou Premier."],
    ["SWG por site", "Há também SWG por site, em blocos empilháveis de 10 Mbps."],
    ["SKU configurável e suporte", "No SKU configurável S0H30AAS (HPE Aruba Networking SSE Configurable Subscription SaaS), o atributo do nível é Fnd (Foundation ZTNA), FndSWG (Foundation SWG), FndP (Foundation Plus), ADV (Advanced) ou ADVP (Advanced Plus). O suporte vem no Customer Success Package: Basic (horário comercial e SLA padrão; não vale para a assinatura de banda do SWG), Select (24x7 e apoio à implantação) ou Premier (24x7, SLA melhorado, CSM designado e health checks). O Sandbox Package tem SKU configurável próprio (S0H31AAS)."],
  ],
  sources: [AR.sse, ARD.sseQs],
  notes: [DRAFT, "A QuickSpecs V8 (17/08/2026) lista cerca de 295 SKUs, mas a tabela não pôde ser lida linha a linha; SKUs não cadastrados. O site da HPE chama o produto de HPE Networking SSE. Nenhum aviso de fim de venda encontrado em 17/12/2026.", "Advanced Plus (TRK5), pela QuickSpecs relida em 29/12/2026: ZTNA, SWG, CASB, DEM, DLP avançado, ZTNA local (edge), Sandbox e recursos avançados de segurança. A data de consulta da QuickSpecs não foi trocada porque um teste de 17/12/2026 a fixa."],
});

/* ======================= Check Point ======================= */
const cp = official("Check Point");
const K = { vendor: "checkpoint" as const, vendorName: "Check Point" };
const CP = {
  maestro: cp("cp-maestro", "Quantum Maestro", "https://www.checkpoint.com/quantum/maestro-hyperscale-network-security/"),
  mobile: cp("cp-harmony-mobile", "Harmony Mobile", "https://www.checkpoint.com/harmony/mobile-security/"),
  browse: cp("cp-harmony-browse", "Harmony Browse", "https://www.checkpoint.com/harmony/browse/"),
  horizon: cp("cp-horizon", "Infinity XDR/XPR e MDR", "https://www.checkpoint.com/infinity/xdr-xpr/"),
  waf: cp("cp-cloudguard-waf", "CloudGuard WAF", "https://www.checkpoint.com/cloudguard/appsec/"),
  iot: cp("cp-iot-protect", "Quantum IoT Protect", "https://www.checkpoint.com/quantum/iot-protect/"),
  iotIntro: { ...cp("cp-iot-protect-admin-intro", "Quantum IoT Protect Administration Guide: Introduction to Quantum IoT Protect", "https://sc1.checkpoint.com/documents/Infinity_Portal/WebAdminGuides/EN/Quantum-IoT-Admin-Guide/Topics-Admin-Guide/Introduction-to-Quantum-IoT-Protect.htm", "Descoberta de ativos IoT pelo Security Gateway, políticas geradas no Infinity Portal e aplicadas no gateway. Versões mínimas: R81.20 para gateways, clusters, Security Management, Multi-Domain e ElasticXL/Maestro/Scalable Chassis; R81.10.00 para Quantum Spark. Sem suporte a VSNext, VSX em Scalable Platforms e IPv6. Não fala de licenciamento."), accessedAt: "2026-12-27" },
  lifecycle: { ...cp("cp-support-lifecycle-scalable", "Check Point Support Life Cycle Policy (Scalable Platforms: Chassis & Maestro)", "https://www.checkpoint.com/support-services/support-life-cycle-policy/", "Tabela Scalable Platforms (Chassis & Maestro), lida literalmente em 15/12/2026. Datas com mês e ano; o pacote usa o primeiro dia do mês."), accessedAt: "2026-12-15" },
  maestroDs: { ...cp("cp-maestro-datasheet", "Maestro Hyperscale Orchestrator 140 | 175 | 200 (data sheet)", "https://www.checkpoint.com/downloads/products/maestro-hyperscale-orchestrator-datasheet.pdf", "Data sheet atual com os orquestradores MHO-140, MHO-175 e MHO-200."), accessedAt: "2026-12-15" },
};
const MHO_ACTIVE = (ga: string) => life([CP.lifecycle.id], { note: `Status Active na política de ciclo de vida, disponível desde ${ga}, sem fim de venda publicado (dez/2026).`, status: "validated" });
export const checkpointMaestro = quick(K, {
  id: "checkpoint-maestro", name: "Check Point Quantum Maestro", technology: "Firewall em hyperscale com orquestradores", category: "security", metric: "HARDWARE_ATTACHED", unit: ["orquestrador", "orquestradores"], coverageLabel: "Suporte do orquestrador",
  tiers: [["hw", "Orquestrador com suporte"]], features: [["hyperscale", "Cluster ativo-ativo de gateways sob demanda", "*"]],
  hardware: hwl([
    ["MHO-140", "Maestro MHO-140", MHO_ACTIVE("jan/2019"), undefined, ["CPAP-MHO-140", "MHO-140"]],
    ["MHO-175", "Maestro MHO-175", MHO_ACTIVE("abr/2021"), undefined, ["CPAP-MHO-175", "MHO-175"]],
    ["MHO-200", "Maestro MHO-200", MHO_ACTIVE("out/2026"), undefined, ["MHO-200"]],
    ["MHO-170", "Maestro MHO-170 (geração anterior)", life([CP.lifecycle.id], { eos: "2021-07-01", eost: "2026-07-01", note: "Fim de venda em jul/2021 e fim de suporte em jul/2026, já encerrado (fim do suporte de engenharia em jul/2024). Datas com mês e ano; dia ajustado para o primeiro do mês." }), to("MHO-175", "MHO-175", "Sucessor indicado na política de ciclo de vida da Check Point.", "validated"), ["MHO-170"]],
  ]),
  rules: [["Gateways contam à parte", "Os gateways do grupo de segurança têm licença própria no pacote Quantum."]], sources: [CP.maestro, CP.lifecycle, CP.maestroDs], notes: [DRAFT, "MHO-200 incluído em 15/12/2026 (disponível desde out/2026). SKU de pedido do MHO-200 e do MHO-170 não conferido: o pacote usa o nome do modelo."],
});
const cpUser = (id: string, name: string, technology: string, src: typeof CP.mobile, tiers: [string, string][], features: QuickFeatures, rule: string, metric: "PER_USER" | "PER_ENDPOINT" = "PER_USER", extra: { sources?: typeof CP.mobile[]; notes?: string[] } = {}) =>
  quick(K, { id, name, technology, category: "security", metric, unit: metric === "PER_USER" ? ["usuário", "usuários"] : ["endpoint", "endpoints"], tiers, features, rules: [["Licenciamento", rule]], sources: [src, ...(extra.sources ?? [])], notes: [DRAFT, ...(extra.notes ?? [])] });
/* Documentos da Check Point lidos na rotina de catálogo de 25/12/2026. */
const CP25 = {
  mobileBrief: { ...cp("cp-harmony-mobile-brief", "Check Point Harmony Mobile Solution Brief (© 2023)", "https://www.checkpoint.com/downloads/products/harmony-mobile-solution-brief.pdf", "Harmony Mobile como parte da suíte Check Point Harmony. Não cita níveis, métrica de licença nem fim de venda."), accessedAt: "2026-12-25" },
  mobileLic: { ...cp("cp-harmony-mobile-licensing", "Harmony Mobile Administration Guide: Licensing the Product", "https://sc1.checkpoint.com/documents/Infinity_Portal/WebAdminGuides/EN/Harmony-Mobile-Admin-Guide/Topics-Admin-Guide/Licensing.htm", "Teste de 30 dias no Infinity Portal; depois, licença de produção comprada pelo User Center. A contagem do painel considera só dispositivos cobertos por licença de produção. Não cita níveis nem SKUs."), accessedAt: "2026-12-25" },
  xdr: { ...cp("cp-xdr-xpr-page", "Check Point XDR: Extended Prevention & Response (XDR/XPR)", "https://www.checkpoint.com/infinity/xdr/", "Página modificada em 28/07/2026. Produto chamado XDR/XPR (Infinity XDR/XPR na descrição), disponível também no AWS Marketplace. Lista o MDR/MPR (MDR com foco em prevenção, SOC como serviço) entre os itens da plataforma. Não cita níveis, métrica de licença nem fim de venda."), accessedAt: "2026-12-25" },
};
export const checkpointHarmonyMobile = cpUser("checkpoint-harmony-mobile", "Check Point Harmony Mobile", "Segurança de dispositivos móveis (MTD)", CP.mobile, [["mtd", "Harmony Mobile"]], [["mtd", "Proteção contra apps maliciosos, phishing e redes inseguras", "*"]], "Por dispositivo móvel.", "PER_ENDPOINT", { sources: [CP25.mobileBrief, CP25.mobileLic], notes: ["Nenhum aviso de fim de venda encontrado em 25/12/2026. As fontes lidas não trazem níveis nem SKUs; a licença de produção conta dispositivos."] });
export const checkpointHarmonyBrowse = cpUser("checkpoint-harmony-browse", "Check Point Harmony Browse", "Segurança no navegador", CP.browse, [["browse", "Harmony Browse"]], [["browser", "Anti-phishing, filtro web e proteção de senhas no navegador", "*"]], "Por usuário.");
export const checkpointInfinityXdr = cpUser("checkpoint-infinity-xdr", "Check Point Infinity XDR e MDR", "XDR, prevenção estendida e serviço gerenciado", CP.horizon, [["xdr", "Infinity XDR/XPR"], ["mdr", "MDR (serviço gerenciado)"]], [["xdr", "Correlação de eventos de rede, endpoint, e-mail e nuvem", "*"], ["mdr", "Monitoramento 24x7 pelo time da Check Point", ["mdr"]]], "Por usuário ou endpoint protegido.", "PER_USER", { sources: [CP25.xdr], notes: ["A página atual do produto (checkpoint.com/infinity/xdr/) usa o nome XDR/XPR e trata o MDR/MPR como serviço da plataforma. Nenhum aviso de fim de venda; níveis e métrica não aparecem na página."] });
export const checkpointCloudguardWaf = quick(K, {
  id: "checkpoint-cloudguard-waf", name: "Check Point CloudGuard WAF", technology: "WAF e proteção de API", category: "security", metric: "CONSUMPTION_BASED", unit: ["requisição (milhões)", "requisições (milhões)"],
  tiers: [["waf", "CloudGuard WAF"]], features: [["waf", "WAF com aprendizado de máquina e proteção de API", "*"]],
  rules: [["Por ativo e tráfego", "Licenciado por ativos protegidos e volume de requisições."]], sources: [CP.waf], notes: [DRAFT],
});
export const checkpointIotProtect = quick(K, {
  id: "checkpoint-iot-protect", name: "Check Point Quantum IoT Protect", technology: "Descoberta e segmentação de IoT/OT", category: "iot", metric: "HARDWARE_ATTACHED", unit: ["gateway", "gateways"], coverageLabel: "Assinatura por gateway",
  tiers: [["iot", "IoT Protect"]], features: [["iot", "Descoberta de dispositivos, políticas e IPS para IoT", "*"]],
  rules: [["Por gateway", "Assinatura adicionada a cada gateway Quantum."], ["Versão mínima do gateway", "O IoT Protect exige R81.20 ou superior nos gateways, clusters e na gerência (Security Management, Multi-Domain, ElasticXL, Maestro e Scalable Chassis) e R81.10.00 ou superior nos Quantum Spark. Não funciona em VSNext, em VSX nas Scalable Platforms nem com IPv6. Gateway em versão anterior precisa de upgrade antes da renovação."]], sources: [CP.iot, CP.lifecycle, CP.iotIntro], notes: [DRAFT, "O guia de administração lido em 27/12/2026 não traz licenciamento nem SKUs: a unidade \"por gateway\" segue sem conferência.", "A política de ciclo de vida da Check Point lista o \"Check Point IoT Protect Firmware\" com fim de venda em set/2025 e fim de suporte em dez/2025 (consulta em 15/12/2026). Conferir se o cliente usa esse firmware antes de renovar."],
});

/* ======================= Sophos ======================= */
const so = official("Sophos");
const SOP = { vendor: "sophos" as const, vendorName: "Sophos" };
const SO = {
  ztna: so("sophos-ztna", "Sophos ZTNA", "https://www.sophos.com/en-us/products/zero-trust-network-access"),
  mobile: so("sophos-mobile", "Sophos Mobile", "https://www.sophos.com/en-us/products/mobile-control"),
  ndr: so("sophos-ndr", "Sophos NDR", "https://www.sophos.com/en-us/products/network-detection-and-response"),
  phish: so("sophos-phish-threat", "Sophos Phish Threat", "https://www.sophos.com/en-us/products/phish-threat"),
  ztnaWsp: { ...so("sophos-ztna-workspace-protection", "Sophos ZTNA Transition to Sophos Workspace Protection (Sophos Partner News)", "https://www.sophos.com/en-us/partner-news/sophos-ztna-transition-to-sophos-workspace-protection", "O Sophos ZTNA passa a fazer parte do Sophos Workspace Protection (GA previsto para 26/02/2026), pacote por usuário com Sophos Protected Browser, Sophos ZTNA, Sophos DNS Protection for Endpoints e Sophos Email Monitoring System. Clientes atuais recebem o pacote em 28/02/2026, sem custo até o fim do prazo. MSP Flex: ZTNA avulso deixa de ser implantado em 27/04/2026. Licença por prazo: SKUs avulsos do Sophos ZTNA deixam de ser vendidos em 01/05/2026. Na renovação, a cotação é de Workspace Protection (o preço pode subir ou descer). A oferta gratuita de 1 ano de ZTNA para clientes do Sophos Firewall foi encerrada."), accessedAt: "2026-12-26" },
  ztnaWspCommunity: { ...so("sophos-ztna-workspace-protection-community", "Sophos ZTNA Transition to Sophos Workspace Protection (Sophos Community, 04/02/2026)", "https://community.sophos.com/zero-trust-network-access/b/announcements/posts/sophos-ztna-transition-to-sophos-workspace-protection", "Mesmo cronograma da Partner News; pede que parceiros MSP revisem o mapeamento de produtos no PSA."), accessedAt: "2026-12-26" },
  ztnaAws: { ...so("sophos-ztna-aws-gateway-eol", "End of Life/End of Support: ZTNA Gateway on Amazon AWS Platform (Sophos Community, 06/03/2024)", "https://community.sophos.com/zero-trust-network-access/b/announcements/posts/end-of-life-end-of-support-ztna-gateway-on-amazon-aws-platform", "Gateways ZTNA avulsos na AWS sem suporte depois de 31/03/2024; migrar para o gateway ZTNA do Sophos Firewall na AWS (AWS Marketplace)."), accessedAt: "2026-12-26" },
  emailPhish: { ...so("sophos-email-includes-phish-threat", "Sophos Email now includes Sophos Phish Threat (Sophos Partner News)", "https://www.sophos.com/en-us/partner-news/sophos-email-now-includes-sophos-phish-threat", "Desde 10/12/2025, Sophos Phish Threat (CPHISH/CPHISH-MSP) vem incluso nas licenças Sophos Email (CEMA/CEMA-MSP), em licença por prazo e MSP Flex, sem aumento de preço. Na renovação por prazo basta renovar o Sophos Email (CEMA). Phish Threat avulso continua à venda e com renovação."), accessedAt: "2026-12-26" },
  ndrNew: { ...so("sophos-ndr-standalone", "Introducing the new Sophos NDR (Sophos Partner News)", "https://www.sophos.com/en-us/partner-news/introducing-the-new-sophos-ndr", "Sophos NDR passa a ser vendido avulso, sem exigir Sophos MDR ou XDR (antes era complemento de MDR/XDR, desde 2024). Implantação em appliance virtual, hardware Sophos NDR (NDR 5500, compra ou Right of Use, com par de módulos de bypass e suporte escolhido à parte) ou hardware compatível de terceiros. Modos SPAN/TAP, inline passivo e inline ativo; bloqueio ativo só no appliance dedicado com o complemento IDS/IPS. O artigo não traz unidade de licença, níveis nem SKUs."), accessedAt: "2026-12-26" },
  lifecycle: { ...so("sophos-product-lifecycle-content", "Sophos End of Sale, End of Life", "https://www.sophos.com/en-us/content/product-lifecycle", "Sophos Mobile gerenciado on-premises aparece em \"Sophos Products Now End of Life\" (pode ter erro de atualização depois de 20/07/2023). Não há itens de Phish Threat, ZTNA ou NDR; em e-mail, só PureMessage, Sophos Email Appliance e itens Reflexion. Relida em 30/12/2026: sem itens novos de Email, Mobile, Phish Threat, ZTNA, NDR ou Workspace Protection."), accessedAt: "2026-12-30" },
  cloud: so("sophos-cloud-security", "Sophos Cloud Native Security", "https://www.sophos.com/en-us/products/cloud-native-security"),
  red: { ...so("sophos-red", "Sophos SD-RED Remote Ethernet Devices", "https://www.sophos.com/en-us/products/next-gen-firewall/sd-red-sd-wan-edge-device", "Lista dois modelos: SD-RED 20 (250 Mbps de túnel) e SD-RED 60 (850 Mbps, 2 portas PoE), com módulos opcionais de Wi-Fi, 3G/4G e SFP."), accessedAt: "2026-12-24" },
  redRetirement: { ...so("sophos-red-retirement-calendar", "Network products retirement calendar: EOS and EOL dates", "https://docs.sophos.com/nsg/product-retirement-calendar/index.html", "Atualizado em 04/12/2026. RED 15, RED 15w e RED 50: fim de venda em 31/08/2020 (fora de estoque) e fim de vida em 31/08/2023; migração RED 15 para SD-RED 20, RED 15w para SD-RED 20 com módulo Wi-Fi ou APX, RED 50 para SD-RED 60. SD-RED 20 e 60 disponíveis, sem datas declaradas. Módulo 3G/4G (SD-RED 20/60 e SG/XG 125/135 Rev.3): fim de venda em 22/12/2026 e fim de vida em 22/12/2029, sem substituto."), accessedAt: "2026-12-24" },
};
const soUser = (id: string, name: string, technology: string, src: typeof SO.ztna, tiers: [string, string][], features: QuickFeatures, rule: string, unit: [string, string] = ["usuário", "usuários"]) =>
  quick(SOP, { id, name, technology, category: "security", metric: unit[0] === "usuário" ? "PER_USER" : "PER_ENDPOINT", unit, tiers, features, rules: [["Licenciamento", rule]], sources: [src], notes: [DRAFT] });
const soUserX = (base: FamilyPack, extra: { rules?: { name: string; description: string; sourceIds: string[] }[]; sources?: Source[]; notes?: string[]; hints?: FamilyPack["hints"] }): FamilyPack => {
  const prefix = base.rules[0].id.split("-")[0];
  return {
    ...base,
    rules: [...base.rules, ...(extra.rules ?? []).map((r, i) => ({ id: `${prefix}-${String(base.rules.length + i + 1).padStart(2, "0")}`, ...r }))],
    sources: [...base.sources, ...(extra.sources ?? [])],
    notes: [...(base.notes ?? []), ...(extra.notes ?? [])],
    hints: extra.hints ? { ...base.hints, ...extra.hints } : base.hints,
  };
};
export const sophosZtna = soUserX(soUser("sophos-ztna", "Sophos ZTNA", "Acesso a aplicações privadas sem VPN", SO.ztna, [["ztna", "Sophos ZTNA"]], [["ztna", "Acesso por identidade e postura do dispositivo", "*"]], "Por usuário."), {
  rules: [
    { name: "ZTNA avulso fora de venda", description: "SKUs avulsos do Sophos ZTNA por prazo deixaram de ser vendidos em 01/05/2026 (MSP Flex: 27/04/2026). O ZTNA agora faz parte do Sophos Workspace Protection, por usuário, com Protected Browser, DNS Protection for Endpoints e Email Monitoring System. A renovação é cotada como Workspace Protection e o preço pode mudar.", sourceIds: [SO.ztnaWsp.id, SO.ztnaWspCommunity.id] },
    { name: "Gateway na AWS", description: "Gateways ZTNA avulsos na AWS ficaram sem suporte depois de 31/03/2024; usar o gateway ZTNA do Sophos Firewall na AWS.", sourceIds: [SO.ztnaAws.id] },
  ],
  sources: [SO.ztnaWsp, SO.ztnaWspCommunity, SO.ztnaAws],
  hints: { lifecycle: "Sophos ZTNA avulso saiu de venda em 01/05/2026: renovar como Sophos Workspace Protection." },
  notes: ["O Sophos Workspace Protection é um pacote único (sem níveis descritos) e ainda não tem família própria no catálogo. SKUs e preço da renovação a conferir com a Sophos."],
});
export const sophosMobile = soUserX(soUser("sophos-mobile", "Sophos Mobile", "Gerência de dispositivos móveis (UEM)", SO.mobile, [["std", "Mobile Standard"], ["adv", "Mobile Advanced (com Intercept X for Mobile)"]], [["uem", "Gerência de dispositivos e apps", "*"], ["mtd", "Proteção contra ameaças móveis", ["adv"]]], "Por usuário."), {
  sources: [SO.lifecycle],
  notes: ["Sophos Mobile gerenciado on-premises está na lista \"Now End of Life\" da Sophos (erros de atualização depois de 20/07/2023). O calendário de retirada do Sophos Mobile e dos apps (KBA-000003377) não pôde ser lido em 26/12/2026; datas do Sophos Mobile no Central não carregadas."],
});
export const sophosNdr = soUserX(soUser("sophos-ndr", "Sophos NDR", "Detecção e resposta de rede", SO.ndr, [["ndr", "Sophos NDR"]], [["ndr", "Detecção de ameaças no tráfego integrada ao XDR/MDR", "*"]], "Por usuário, junto ao XDR ou MDR."), {
  rules: [{ name: "NDR avulso", description: "O Sophos NDR passou a ser vendido avulso, sem exigir MDR ou XDR. Implantação em appliance virtual, hardware Sophos NDR 5500 (compra ou Right of Use) ou hardware de terceiros; bloqueio inline ativo só no appliance dedicado com o complemento IDS/IPS.", sourceIds: [SO.ndrNew.id] }],
  sources: [SO.ndrNew],
  notes: ["A regra de licenciamento antiga (por usuário, junto ao XDR ou MDR) vale para o NDR como complemento; a unidade de licença do NDR avulso, os níveis e os SKUs não estão no artigo da Sophos (só no Partner Portal)."],
});
export const sophosPhishThreat = soUserX(soUser("sophos-phish-threat", "Sophos Phish Threat", "Simulação de phishing e treinamento", SO.phish, [["phish", "Phish Threat"]], [["sim", "Campanhas de phishing simuladas e treinamentos", "*"]], "Por usuário."), {
  rules: [{ name: "Incluso no Sophos Email", description: "Desde 10/12/2025, Phish Threat vem incluso nas licenças Sophos Email (CEMA), por prazo e MSP Flex. Quem tem Sophos Email não precisa renovar o Phish Threat à parte. Phish Threat avulso continua à venda.", sourceIds: [SO.emailPhish.id] }],
  sources: [SO.emailPhish],
  hints: { downgrade: "Cliente com Sophos Email (CEMA) já tem Phish Threat incluso desde 10/12/2025: a renovação avulsa do Phish Threat pode sair." },
});
export const sophosCloud = quick(SOP, {
  id: "sophos-cloud-native", name: "Sophos Cloud Native Security", technology: "Postura de nuvem e proteção de workloads", category: "security", metric: "PER_DEVICE", unit: ["workload", "workloads"],
  tiers: [["cspm", "Postura de nuvem (CSPM)"], ["cwp", "Postura + proteção de workloads"]], features: [["cspm", "Postura e conformidade de AWS, Azure e GCP", "*"], ["cwp", "Proteção de servidores e contêineres em nuvem", ["cwp"]]],
  rules: [["Por workload", "Licenciado por workloads ou recursos de nuvem monitorados."]], sources: [SO.cloud], notes: [DRAFT],
});
const RED_EOL = life([SO.redRetirement.id], { eos: "2020-08-31", eost: "2023-08-31", note: "Fim de venda em 31/08/2020 (fora de estoque) e fim de vida em 31/08/2023, pelo calendário de retirada da Sophos. Sem última renovação aplicável." });
export const sophosRed = quick(SOP, {
  id: "sophos-sd-red", name: "Sophos SD-RED", technology: "Extensão de rede para filiais gerenciada pelo firewall", category: "networking", metric: "HARDWARE_ATTACHED", unit: ["equipamento", "equipamentos"], coverageLabel: "Suporte por equipamento",
  tiers: [["hw", "Equipamento com suporte"]], features: [["tunnel", "Túnel para o firewall central, sem configuração local", "*"]],
  hardware: hwl([
    ["SD-RED20", "SD-RED 20", inLine([SO.red.id, SO.redRetirement.id], "Em linha: disponível no calendário de retirada da Sophos (dez/2026), sem fim de venda declarado.")],
    ["SD-RED60", "SD-RED 60", inLine([SO.red.id, SO.redRetirement.id], "Em linha: disponível no calendário de retirada da Sophos (dez/2026), sem fim de venda declarado.")],
    ["RED15", "RED 15 (geração anterior)", RED_EOL, to("SD-RED20", "SD-RED20", "Migração indicada no calendário de retirada da Sophos.", "validated")],
    ["RED15W", "RED 15w (geração anterior, com Wi-Fi)", RED_EOL, to("SD-RED20", "SD-RED20", "Migração indicada pela Sophos: SD-RED 20 com módulo Wi-Fi, ou um APX.", "validated")],
    ["RED50", "RED 50 (geração anterior)", RED_EOL, to("SD-RED60", "SD-RED60", "Migração indicada no calendário de retirada da Sophos.", "validated")],
  ]),
  rules: [["Gerência pelo firewall", "SD-RED é gerenciado pelo Sophos Firewall; o contrato cobre suporte e troca."]], sources: [SO.red, SO.redRetirement],
  notes: [DRAFT, "RED 15, RED 15w e RED 50 chegaram ao fim de vida em 31/08/2023 (calendário de retirada da Sophos, consulta em 24/12/2026).", "Módulo 3G/4G do SD-RED 20/60: fim de venda em 22/12/2026 e fim de vida em 22/12/2029, sem substituto indicado. Conferir antes de propor módulo 3G/4G novo."],
});

/* ======================= WatchGuard ======================= */
const wg = official("WatchGuard");
const W = { vendor: "watchguard" as const, vendorName: "WatchGuard" };
const WG = {
  firecloud: wg("wg-firecloud", "WatchGuard FireCloud Internet Access", "https://www.watchguard.com/wgrd-products/firecloud"),
  threatsync: wg("wg-threatsync", "WatchGuard ThreatSync (XDR e NDR)", "https://www.watchguard.com/wgrd-products/threatsync"),
  fbv: wg("wg-firebox-virtual", "WatchGuard Firebox V e Firebox Cloud", "https://www.watchguard.com/wgrd-products/firebox-cloud-virtual"),
  fcLic: { ...wg("wg-firecloud-licensing", "About FireCloud Licenses (Help Center)", "https://www.watchguard.com/help/docs/help-center/en-US/Content/en-US/FireCloud/licensing/firecloud_about-licensing.html", "FireCloud Internet Access e FireCloud Total Access, licenciados por usuário. Tipos: prazo (usuários e duração fixos), assinatura (cobrança mensal pelos usuários alocados), teste de 30 dias e NFR. Conta de cliente final só tem uma licença FireCloud. Descer de Total Access para Internet Access apaga as configurações de Gateway e de recursos privados."), accessedAt: "2026-12-26" },
  fcSub: { ...wg("wg-firecloud-subscription", "About FireCloud Subscription Licenses (Help Center)", "https://www.watchguard.com/help/docs/help-center/en-US/Content/en-US/FireCloud/licensing/firecloud_subscription-license.html", "Assinatura sem limite de alocação, cobrada pelo número de usuários no último dia do mês."), accessedAt: "2026-12-26" },
  fcTotal: { ...wg("wg-firecloud-total-access-pr", "FireCloud Total Access: The First Hybrid SASE that Scales from Main Street to Enterprise (press release, 25/09/2025)", "https://www.watchguard.com/wgrd-news/press-releases/firecloud-total-access-first-hybrid-sase-scales-main-street-enterprise", "FireCloud Total Access disponível desde 25/09/2025: ZTNA, FWaaS e SWG, integrado a AuthPoint, ThreatSync e Endpoint Security, com licença por usuário."), accessedAt: "2026-12-26" },
  fcEol: { ...wg("wg-eol-policy-firecloud", "WatchGuard End of Life Policy (FireCloud Connection Manager)", "https://www.watchguard.com/wgrd-trust-center/end-of-life-policy", "FireCloud Connection Manager: fim de venda e fim de vida em 01/03/2027; migração para o WatchGuard Access App. A tabela não tem linhas para FireboxV, Firebox Cloud ou ThreatSync."), accessedAt: "2026-12-26" },
  totalNdr: { ...wg("wg-total-ndr-licensing", "About Total NDR Licenses (Help Center)", "https://www.watchguard.com/help/docs/help-center/en-us/Content/en-US/WG-Cloud/Total%20NDR/Licensing/total-ndr_about-licensing.html", "A licença Total NDR inclui WatchGuard NDR, WatchGuard SaaS DR, WatchGuard Compliance Reporting e ThreatSync Open, por usuário (prazo, assinatura ou NFR). Depois do vencimento, NDR e SaaS DR têm 7 dias de carência; depois o NDR para e os dados são apagados. A página não diz se substitui ThreatSync+ NDR ou SaaS."), accessedAt: "2026-12-26" },
  fbvIntro: { ...wg("wg-fireboxv-intro", "Introduction to FireboxV (Help Center)", "https://www.watchguard.com/help/docs/help-center/en-US/Content/en-us/Fireware/firebox_v/fbv_intro.html", "Modelos FireboxV Micro, Small, Medium, Large e Extra Large, com feature key ligada ao número de série. Hipervisores: VMware ESXi, Hyper-V, KVM (Fireware 12.6.2 ou superior) e Proxmox VE."), accessedAt: "2026-12-26" },
};
export const watchguardFirecloud = quick(W, {
  id: "watchguard-firecloud", name: "WatchGuard FireCloud Internet Access", technology: "Firewall como serviço e SWG (SASE)", category: "security", metric: "PER_USER", unit: ["usuário", "usuários"],
  tiers: [["fia", "FireCloud Internet Access"], ["total", "FireCloud Total Access"]], features: [["swg", "Firewall em nuvem e SWG com as políticas do Firebox", "*"], ["ztna", "ZTNA para aplicações privadas", ["total"]]],
  rules: [
    ["Por usuário", "Licença por usuário."],
    ["Prazo ou assinatura", "FireCloud é vendido por prazo (usuários e duração fixos) ou por assinatura mensal pelos usuários alocados. Conta de cliente final tem uma licença FireCloud só."],
    ["Downgrade apaga configuração", "Descer de Total Access para Internet Access apaga as configurações de Gateway e de recursos privados (ZTNA). Confirmar que o cliente não usa acesso privado antes de propor."],
    ["Connection Manager em fim de vida", "O FireCloud Connection Manager tem fim de venda e fim de vida em 01/03/2027; migrar os usuários para o WatchGuard Access App."],
  ],
  hints: { downgrade: "Sem acesso a aplicações privadas, Total Access pode descer para Internet Access, mas a troca apaga Gateways e recursos privados." },
  sources: [WG.firecloud, WG.fcLic, WG.fcSub, WG.fcTotal, WG.fcEol], notes: [DRAFT, "Nome do nível superior corrigido para FireCloud Total Access, como na documentação e no lançamento de 25/09/2025."],
});
export const watchguardThreatsync = quick(W, {
  id: "watchguard-threatsync", name: "WatchGuard ThreatSync+", technology: "XDR, NDR e proteção de SaaS", category: "security", metric: "PER_USER", unit: ["usuário", "usuários"],
  tiers: [["xdr", "ThreatSync (XDR, incluso)"], ["ndr", "ThreatSync+ NDR"], ["saas", "ThreatSync+ SaaS"]], features: [["xdr", "Correlação entre Firebox, endpoint e AuthPoint", "*"], ["ndr", "Detecção de anomalias de rede", ["ndr"]], ["saas", "Monitoramento de Microsoft 365", ["saas"]]],
  rules: [["Por usuário ou dispositivo", "ThreatSync+ NDR e SaaS são licenças adicionais."], ["Total NDR", "A licença Total NDR, por usuário, reúne WatchGuard NDR, SaaS DR, Compliance Reporting e ThreatSync Open. Depois do vencimento há 7 dias de carência; em seguida o NDR para e os dados são apagados: renovar antes."]],
  sources: [WG.threatsync, WG.totalNdr], notes: [DRAFT, "A documentação da WatchGuard usa hoje o nome Total NDR (NDR + SaaS DR). As páginas de licença do ThreatSync+ NDR, do ThreatSync+ SaaS e do Total XDR não puderam ser lidas em 26/12/2026; a relação entre os nomes antigos e o Total NDR não foi confirmada."],
});
export const watchguardFireboxVirtual = quick(W, {
  id: "watchguard-firebox-virtual", name: "WatchGuard Firebox V e Firebox Cloud", technology: "Firewall virtual e em nuvem pública", category: "security", metric: "PER_DEVICE", unit: ["instância", "instâncias"],
  tiers: [["basic", "Basic Security"], ["total", "Total Security"]], features: [["fw", "Firewall, VPN e IPS", "*"], ["adv", "APT Blocker, DNSWatch e inteligência", ["total"]]],
  rules: [["Por instância", "Licença por instância, no porte (small, medium, large, xlarge)."], ["Portes do FireboxV", "FireboxV tem os modelos Micro, Small, Medium, Large e Extra Large; a feature key fica ligada ao número de série da instância. Roda em VMware ESXi, Hyper-V, KVM e Proxmox VE."]],
  sources: [WG.fbv, WG.fbvIntro], notes: [DRAFT, "A política de fim de vida da WatchGuard (dez/2026) não tem linhas para FireboxV ou Firebox Cloud. A página de licenças do Firebox Cloud não pôde ser lida em 26/12/2026."],
});

/* ======================= Huawei ======================= */
const hu = official("Huawei");
const H = { vendor: "huawei" as const, vendorName: "Huawei" };
const HU = {
  ar: hu("huawei-ar-router", "Huawei NetEngine AR Routers", "https://e.huawei.com/en/products/routers/ar", "Roteadores AR com licenças de software por equipamento."),
  storage: hu("huawei-oceanstor", "Huawei OceanStor Storage", "https://e.huawei.com/en/products/storage"),
  nce: hu("huawei-imaster-nce", "Huawei iMaster NCE", "https://e.huawei.com/en/products/network-management-and-analysis-software", "Licenças por dispositivo gerenciado."),
  eol: hu("huawei-eol-2", "Huawei Enterprise End-of-Life Notices", "https://support.huawei.com/enterprise/en/bulletins-product"),
};
const HOLD = noDates([HU.eol.id], "Geração anterior com aviso de fim de venda. Conferir o boletim.");
export const huaweiArRouter = quick(H, {
  id: "huawei-ar-router", name: "Huawei NetEngine AR (roteadores)", technology: "Roteadores de filial e SD-WAN", category: "networking", metric: "HARDWARE_ATTACHED", unit: ["roteador", "roteadores"], coverageLabel: "Licença e suporte por roteador",
  tiers: [["base", "Software básico"], ["sec", "Segurança (IPS, URL, AV)"], ["sdwan", "SD-WAN (CloudCampus)"]], features: [["routing", "Roteamento, VPN e QoS", "*"], ["security", "Firewall e assinaturas de ameaça", ["sec", "sdwan"]], ["sdwan", "SD-WAN e orquestração pelo iMaster NCE", ["sdwan"]]],
  hardware: hwl([["AR6140-16G4XG", "AR6140", inLine([HU.ar.id])], ["AR6280", "AR6280", inLine([HU.ar.id])], ["AR8140-12G10XG", "AR8140", inLine([HU.ar.id])], ["AR651", "AR651 (pequena filial)", inLine([HU.ar.id])], ["AR2220E", "AR2220E (geração anterior)", HOLD, "AR6140-16G4XG"], ["AR3260", "AR3260 (geração anterior)", HOLD, "AR6280"]]),
  parseSku: hwParser("huawei", "huawei-ar-router", /^(AR\d{3,4}[A-Z]?(?:-[A-Z0-9]+)*)$/, (m) => m[1], "Roteador Huawei", [HU.ar.id]),
  rules: [["Licença por roteador", "Recursos de segurança e SD-WAN são licenças por equipamento."]], sources: [HU.ar, HU.eol], notes: [DRAFT],
});
export const huaweiOceanstor = quick(H, {
  id: "huawei-oceanstor", name: "Huawei OceanStor (storage)", technology: "Storage all-flash e híbrido", category: "datacenter", metric: "HARDWARE_ATTACHED", unit: ["storage", "storages"], coverageLabel: "Suporte e licenças de software",
  tiers: [["basic", "Software básico"], ["adv", "Pacote avançado (replicação, snapshot)"]], features: [["block", "Bloco e arquivo, thin provisioning", "*"], ["replication", "Replicação, HyperMetro e snapshots", ["adv"]]],
  hardware: hwl([["DORADO-3000", "OceanStor Dorado 3000", inLine([HU.storage.id])], ["DORADO-5000", "OceanStor Dorado 5000", inLine([HU.storage.id])], ["DORADO-6000", "OceanStor Dorado 6000", inLine([HU.storage.id])], ["OCEANSTOR-5310", "OceanStor 5310", inLine([HU.storage.id])], ["OCEANSTOR-5510", "OceanStor 5510", inLine([HU.storage.id])], ["OCEANSTOR-2600-V3", "OceanStor 2600 V3", HOLD, "OCEANSTOR-5310"], ["OCEANSTOR-5300-V5", "OceanStor 5300 V5", HOLD, "OCEANSTOR-5310"]]),
  rules: [["Capacidade e software", "Licenças de recursos avançados seguem a capacidade e o modelo do storage."]], sources: [HU.storage, HU.eol], notes: [DRAFT],
});
export const huaweiNce = quick(H, {
  id: "huawei-imaster-nce", name: "Huawei iMaster NCE", technology: "Gerência e automação de rede", category: "networking", metric: "PER_DEVICE", unit: ["dispositivo gerenciado", "dispositivos gerenciados"],
  tiers: [["basic", "Gerência básica"], ["adv", "Automação e análise"]], features: [["mgmt", "Inventário, configuração e monitoramento", "*"], ["insight", "Análise com IA (CampusInsight, FabricInsight)", ["adv"]]],
  rules: [["Por dispositivo", "Licença por dispositivo gerenciado e por módulo."]],
  sources: [HU.nce, { ...hu("huawei-network-analysis", "Huawei iMaster NCE (família de produtos)", "https://e.huawei.com/en/products/network-analysis", "Variantes: iMaster NCE-Campus, NCE-CampusInsight, NCE-Fabric, NCE-FabricInsight, NCE-IP, NCE-FAN e NCE-T, além do iMaster NeoSight."), accessedAt: "2026-12-17" }],
  notes: [DRAFT, "A página da família (17/12/2026) não lista mais o iMaster NCE-WAN; os níveis deste pacote e a métrica de licença não foram conferidos, porque o portal de suporte da Huawei (avisos de ciclo de vida e guias de licença) não pôde ser lido."],
});

/* ======================= Juniper ======================= */
const jn = official("Juniper Networks (HPE)");
const J = { vendor: "juniper" as const, vendorName: "Juniper Networks" };
const JN = {
  qfx: jn("juniper-qfx", "Juniper QFX Series", "https://www.juniper.net/us/en/products/switches/qfx-series.html"),
  apstra: jn("juniper-apstra", "Juniper Apstra", "https://www.juniper.net/us/en/products/network-automation/apstra.html", "Licença por dispositivo gerenciado: Standard, Advanced, Premium."),
  mx: jn("juniper-mx", "Juniper MX Series Routers", "https://www.juniper.net/us/en/products/routers/mx-series.html"),
  ssr: jn("juniper-ssr", "Juniper Session Smart Router", "https://www.juniper.net/us/en/products/routers/session-smart-router.html"),
  sse: { ...jn("juniper-secure-edge", "Juniper Secure Edge", "https://www.juniper.net/us/en/products/security/secure-edge.html/", "Página de produto lida em 29/12/2026 (em parte): SSE completo (FWaaS, SWG, CASB, DLP e prevenção avançada de ameaças), sem aviso de fim de venda e sem menção ao HPE Aruba Networking SSE. Não cita níveis nem SKUs."), accessedAt: "2026-12-29" },
  eol: jn("juniper-eol-2", "Juniper End of Life Products", "https://support.juniper.net/support/eol/"),
};

/* Documentação oficial conferida na rotina de catálogo de 17/12/2026. */
const jnc = (id: string, title: string, url: string, note?: string) => ({ ...jn(id, title, url, note), accessedAt: "2026-12-17" });
const JND = {
  apstraLic: jnc("hpe-apstra-dcd-licenses", "Software Licenses for HPE Networking Apstra Data Center Director", "https://networkingdocs.hpe.com/documentation/us/en/software/license/juniper-licensing-user-guide/topics/concept/licenses-for-juniper-apstra.html", "Assinatura Standard, Advanced ou Premium (S-APSTRA-S/A/P), de 1, 3, 5 ou 7 anos. Add-ons S-APSTRA-VM-S (integração VMware) e S-APSTRA-FLOW (Flow Collector para dispositivos não gerenciados)."),
  apstraUsage: jnc("juniper-apstra-61-usage", "Apstra 6.1: Product Usage License Report", "https://www.juniper.net/documentation/us/en/software/apstra6.1/apstra-user-guide/topics/topic-map/product-usage.html", "O relatório compara o total de dispositivos gerenciados com as licenças aplicadas, no modelo Flex de três níveis."),
  mistHw: jnc("hpe-mist-supported-hardware", "HPE Mist Supported Hardware", "https://networkingdocs.hpe.com/documentation/us/en/software/mist/content/mist-supported-hardware.html", "Session Smart Routers suportados: SSR120, SSR130, SSR400, SSR440, SSR1200, SSR1300, SSR1400 e SSR1500, sem marca de fim de vida."),
  mistSubs: jnc("hpe-mist-subscription-types", "Subscription Types for HPE Mist", "https://www.juniper.net/documentation/us/en/software/mist/mist-management/topics/topic-map/mist-subscription-types.html", "SSR: Standard (L3NID), Advanced (SER) e Premium (SSR com segurança avançada), códigos S, A1, A2, P1 e P2, por banda máxima de cada roteador. SKUs S-SSN, S-WAN, S-WAN-VNA, SUB-PMA e S-AIWAN (P3 inclui Marvis e Premium Analytics)."),
  sseCsd: jnc("juniper-secure-edge-csd", "Juniper Secure Edge Cloud Services Description", "https://support.juniper.net/sites/support/pdf/guidelines/juniper-secure-edge-cloud-services-description.pdf", "Assinatura por número de usuários, níveis Standard e Advanced, prazos de 1 e 3 anos."),
};
const APSTRA_TIER: Record<string, string> = { std: "S", adv: "A", prem: "P" };
const APSTRA_TERMS = [1, 3, 5, 7] as const;
const apstraSku = (sku: string, desc: string, years: number, extra: { tierId?: string; kind: "base" | "addon"; entitlements?: string[] }) => ({
  vendor: "juniper" as const, familyId: "juniper-apstra", sku, category: "SUBSCRIPTION" as const, kind: extra.kind, tierId: extra.tierId, entitlements: extra.entitlements,
  termMonths: years * 12, description: `${desc}, ${years} ${years === 1 ? "ano" : "anos"}`, status: "draft" as const, sourceIds: [JND.apstraLic.id],
});
const APSTRA_SKUS = APSTRA_TERMS.flatMap((y) => [
  ...Object.entries(APSTRA_TIER).map(([tierId, c]) => apstraSku(`S-APSTRA-${c}-${y}`, `Apstra Data Center Director ${({ S: "Standard", A: "Advanced", P: "Premium" } as Record<string, string>)[c]}`, y, { tierId, kind: "base" })),
  apstraSku(`S-APSTRA-VM-S-${y}`, "Apstra Data Center Director, integração VMware (Standard)", y, { kind: "addon", entitlements: ["vmware"] }),
  apstraSku(`S-APSTRA-FLOW-${y}`, "Apstra Data Center Director, Flow Collector para dispositivos não gerenciados (Premium)", y, { kind: "addon", entitlements: ["flow"] }),
]);
const SSR_TIER: Record<string, string> = { S: "std", A1: "adv", A2: "adv", P1: "prem", P2: "prem", P3: "prem" };
const ssrParser = (sku: string) => {
  const m = /^S-(SSN|WAN|AIWAN)-(S|A1|A2|P1|P2|P3)-(\d+)M-(1|3|5)$/.exec(sku);
  if (!m || (m[2] === "S" && m[1] !== "SSN") || (m[2] === "P3" && m[1] !== "AIWAN")) return null;
  return {
    vendor: "juniper" as const, familyId: "juniper-ssr", sku, category: "SUBSCRIPTION" as const, kind: "base" as const, tierId: SSR_TIER[m[2]], termMonths: Number(m[4]) * 12,
    description: `Session Smart Router ${m[1]} ${m[2]}, até ${m[3]} Mbps por roteador, ${m[4]} ${m[4] === "1" ? "ano" : "anos"}`, status: "draft" as const, sourceIds: [JND.mistSubs.id],
  };
};
const JOLD = noDates([JN.eol.id], "Modelo com aviso de fim de vida. Conferir datas no portal da Juniper.");
const flex3: [string, string][] = [["std", "Flex Standard"], ["adv", "Flex Advanced"], ["prem", "Flex Premium"]];
export const juniperQfx = quick(J, {
  id: "juniper-qfx", name: "Juniper QFX", technology: "Switches de data center", category: "datacenter", metric: "HARDWARE_ATTACHED", unit: ["switch", "switches"], coverageLabel: "Licença Flex por switch",
  tiers: flex3, features: [["l2l3", "L2/L3 e MC-LAG", "*"], ["evpn", "EVPN-VXLAN e recursos de fabric", ["adv", "prem"]]],
  hardware: hwl([["QFX5110-48S", "QFX5110 (geração anterior)", JOLD, "QFX5120-48Y"], ["QFX5120-48Y", "QFX5120 48x 25G", inLine([JN.qfx.id])], ["QFX5130-32CD", "QFX5130 32x 400G", inLine([JN.qfx.id])], ["QFX5220-32CD", "QFX5220 32x 400G", inLine([JN.qfx.id])], ["QFX10002-36Q", "QFX10002 (geração anterior)", JOLD, "QFX5220-32CD"]].map(([m, d, l, s]) => [m as string, d as string, l as ReturnType<typeof inLine>, s as string | undefined, [m as string, `${m}-AFO`]])),
  parseSku: hwParser("juniper", "juniper-qfx", /^QFX(\d{4,5})-(\d{2}[A-Z]{1,2})/, (m) => `QFX${m[1]}-${m[2]}`, "Juniper", [JN.qfx.id]),
  rules: [["Licença por switch", "EVPN e recursos avançados pedem Flex Advanced ou Premium por switch."]], sources: [JN.qfx, JN.eol], notes: [DRAFT],
});
export const juniperApstra = quick(J, {
  id: "juniper-apstra", name: "Juniper Apstra", technology: "Automação de data center baseada em intenção", category: "datacenter", metric: "PER_DEVICE", unit: ["dispositivo gerenciado", "dispositivos gerenciados"],
  tiers: [["std", "Standard"], ["adv", "Advanced"], ["prem", "Premium"]], addons: [["vmware", "Integração VMware"], ["flow", "Flow Collector (dispositivos não gerenciados)"]],
  features: [["intent", "Projeto, implantação e validação contínua da fabric", "*"], ["analytics", "Analytics de intenção e flow data", ["adv", "prem"]], ["multivendor", "Recursos multivendor e escala", ["prem"]]],
  skus: APSTRA_SKUS,
  renewalSku: ({ tierId, termMonths }) => (APSTRA_TIER[tierId] && [12, 36, 60, 84].includes(termMonths) ? `S-APSTRA-${APSTRA_TIER[tierId]}-${termMonths / 12}` : null),
  supportedTerms: [12, 36, 60, 84],
  rules: [
    ["Por dispositivo", "Licença por switch gerenciado, inclusive de outros fabricantes."],
    ["Assinatura Flex de três níveis", "Apstra Data Center Director é vendido só por assinatura, Standard, Advanced ou Premium (S-APSTRA-S/A/P), por 1, 3, 5 ou 7 anos. O relatório de uso compara dispositivos gerenciados com licenças aplicadas."],
  ],
  sources: [JN.apstra, JND.apstraLic, JND.apstraUsage],
  notes: [DRAFT, "O produto passou a se chamar Apstra Data Center Director (HPE Networking Apstra Data Center Director na documentação da HPE). O Juniper Data Center Assurance deriva as licenças das assinaturas do Apstra. Nenhum aviso de fim de venda encontrado em 17/12/2026."],
});
export const juniperMx = quick(J, {
  id: "juniper-mx", name: "Juniper MX e ACX (roteamento)", technology: "Roteadores de borda, operadora e agregação", category: "networking", metric: "HARDWARE_ATTACHED", unit: ["roteador", "roteadores"], coverageLabel: "Licença Flex por roteador",
  tiers: flex3, features: [["routing", "BGP, MPLS e serviços L2/L3", "*"], ["scale", "Escala de rotas, L3VPN e Segment Routing avançados", ["adv", "prem"]], ["services", "Serviços avançados (CGNAT, inline services)", ["prem"]]],
  hardware: hwl([["MX104", "MX104 (geração anterior)", JOLD, "MX204"], ["MX204", "MX204", inLine([JN.mx.id])], ["MX304", "MX304", inLine([JN.mx.id])], ["MX480", "MX480 (chassi)", inLine([JN.mx.id])], ["MX960", "MX960 (chassi)", inLine([JN.mx.id])], ["MX10003", "MX10003", inLine([JN.mx.id])], ["ACX7100", "ACX7100", inLine([JN.mx.id]), undefined, ["ACX7100-48L", "ACX7100-32C"]], ["ACX5448", "ACX5448 (geração anterior)", JOLD, "ACX7100"]]),
  parseSku: hwParser("juniper", "juniper-mx", /^(MX\d{3,5}|ACX\d{4})/, (m) => m[1], "Juniper", [JN.mx.id]),
  rules: [["Licença por roteador", "Recursos de escala e serviços são licenças Flex por equipamento ou por banda."]], sources: [JN.mx, JN.eol], notes: [DRAFT],
});
export const juniperSsr = quick(J, {
  id: "juniper-ssr", name: "Juniper Session Smart Router (SD-WAN)", technology: "SD-WAN por sessão (antiga 128 Technology)", category: "networking", metric: "PER_SITE", unit: ["site", "sites"],
  tiers: [["std", "Standard"], ["adv", "Advanced"], ["prem", "Premium"]], features: [["sdwan", "Roteamento por sessão e WAN Assurance no Mist", "*"], ["security", "IDP e filtro de URL", ["adv", "prem"]]],
  hardware: hwl([
    ["SSR120", "SSR120", inLine([JN.ssr.id])], ["SSR130", "SSR130", inLine([JN.ssr.id])],
    ["SSR400", "SSR400", inLine([JND.mistHw.id], "Na lista de hardware suportado do HPE Mist, sem marca de fim de vida (dez/2026).")],
    ["SSR440", "SSR440", inLine([JND.mistHw.id], "Na lista de hardware suportado do HPE Mist, sem marca de fim de vida (dez/2026).")],
    ["SSR1200", "SSR1200", inLine([JN.ssr.id])], ["SSR1300", "SSR1300", inLine([JN.ssr.id])],
    ["SSR1400", "SSR1400 (data center médio ou campus)", inLine([JND.mistHw.id], "Na lista de hardware suportado do HPE Mist, sem marca de fim de vida (dez/2026).")],
    ["SSR1500", "SSR1500", inLine([JND.mistHw.id], "Na lista de hardware suportado do HPE Mist, sem marca de fim de vida (dez/2026).")],
  ]),
  parseSku: ssrParser,
  rules: [
    ["Por site e banda", "Assinatura por roteador e faixa de banda."],
    ["Níveis por banda", "Standard é a licença L3NID, Advanced a SER (códigos A1 e A2) e Premium a SSR com segurança avançada (P1 e P2; P3 no pacote AI-WAN, com Marvis e Premium Analytics). Cada licença dá direito a uma banda máxima por roteador, por 1, 3 ou 5 anos."],
    ["Par em alta disponibilidade", "O nó secundário de um par HA precisa de licença própria (SKU com sufixo -H)."],
  ],
  sources: [JN.ssr, JND.mistHw, JND.mistSubs], notes: [DRAFT, "Nenhum aviso de fim de venda dos SSR encontrado em 17/12/2026; as páginas de fim de vida da Juniper e da HPE não puderam ser lidas."],
});
export const juniperSecureEdge = quick(J, {
  id: "juniper-secure-edge", name: "Juniper Secure Edge", technology: "SSE: SWG, CASB e ZTNA", category: "security", metric: "PER_USER", unit: ["usuário", "usuários"],
  tiers: [["std", "Standard"], ["adv", "Advanced"]], features: [["swg", "SWG e filtro web em nuvem", "*"], ["casb", "CASB, DLP e ZTNA", ["adv"]]],
  supportedTerms: [12, 36],
  rules: [["Por usuário", "Licença por usuário."], ["Prazos", "Standard e Advanced são vendidos por 1 ou 3 anos, por número de usuários."]], sources: [JN.sse, JND.sseCsd], notes: [DRAFT, "Nenhum aviso de fim de venda ou mudança de marca encontrado em 17/12/2026 nem em 29/12/2026 (a página de produto segue descrevendo o Secure Edge como produto atual). SKUs não constam da descrição de serviço."],
});

/* ======================= Extreme ======================= */
const ex = official("Extreme Networks");
const X = { vendor: "extreme" as const, vendorName: "Extreme Networks" };
const EX = {
  fabric: ex("extreme-fabric", "Extreme Fabric Engine e Switch Engine (VSP e 7000)", "https://www.extremenetworks.com/products/switches"),
  control: ex("extreme-control", "ExtremeControl / ExtremeCloud IQ NAC", "https://www.extremenetworks.com/products/network-access-control"),
  sdwan: ex("extreme-sdwan", "ExtremeCloud SD-WAN", "https://www.extremenetworks.com/products/sd-wan"),
  eol: ex("extreme-eol-2", "Extreme Networks End of Sale and End of Service Life", "https://www.extremenetworks.com/support/policies/end-of-life"),
  eosList: { ...ex("extreme-eos-list", "Extreme Networks End of Sale and End of Service Life (lista de avisos)", "https://www.extremenetworks.com/support/end-of-sale-and-end-of-support-products", "Avisos publicados: ExtremeControl NAC Subscriptions e ExtremeCloud UZTNA Subscriptions (07/10/2026); ExtremeCloud SDWAN subscriptions and associated appliances (12/05/2026); ExtremeCloud SDWAN IPE-40ax-V2 based appliances and bundles (28/09/2026). A lista mostra a data de publicação, não a data efetiva."), accessedAt: "2026-12-16" },
  xiqLic: { ...ex("extreme-xiq-licensing-25-13", "Extreme Platform ONE Networking and ExtremeCloud IQ v25.13.0 Subscription and Licensing Guide", "https://documentation.extremenetworks.com/Extreme_Platform_ONE_Networking_and_ExtremeCloud_IQ_25_13_0_Subscription_Licensing_Guide.pdf", "ExtremeCloud IQ NAC por end-system: XIQ-NAC-S-1K, 10K e 100K, com suporte PartnerWorks Plus (-PWP) ou ExtremeWorks (-EW), por um ano. Compatível com ExtremeCloud A3 4.0+ e Site Engine 21.9+."), accessedAt: "2026-12-16" },
  sdwanRn: { ...ex("extreme-sdwan-rn-26-1", "ExtremeCloud SD-WAN v26.1.0 Release Notes", "https://documentation.extremenetworks.com/SD-WAN/latest/ExtremeCloud_SD_WAN_v26_1_0_Release_Notes.pdf", "Notas de 24/06/2026, com licenciamento Standard e Advanced para MSP na Extreme Platform ONE."), accessedAt: "2026-12-16" },
};
const XIQ_NAC = (["1K", "10K", "100K"] as const).flatMap((q) =>
  (["PWP", "EW"] as const).map((sup) => ({
    vendor: "extreme" as const,
    familyId: "extreme-control",
    sku: `XIQ-NAC-S-${q}-${sup}`,
    category: "SUBSCRIPTION" as const,
    kind: "base" as const,
    tierId: "nac",
    termMonths: 12,
    description: `ExtremeCloud IQ NAC, ${q} end-systems por um ano, suporte ${sup === "PWP" ? "PartnerWorks Plus" : "ExtremeWorks"}`,
    status: "draft" as const,
    sourceIds: ["extreme-xiq-licensing-25-13"],
  })),
);
export const extremeFabric = quick(X, {
  id: "extreme-fabric", name: "Extreme Fabric Engine (VSP e 7000)", technology: "Switches de core e data center com Fabric Connect", category: "datacenter", metric: "HARDWARE_ATTACHED", unit: ["switch", "switches"], coverageLabel: "Suporte e licença por switch",
  tiers: [["base", "Base"], ["prem", "Premier (Fabric e MACsec)"]], features: [["fabric", "Fabric Connect (SPB) e automação de borda", "*"], ["adv", "Recursos avançados e escala", ["prem"]]],
  hardware: hwl([["VSP4900", "VSP 4900", inLine([EX.fabric.id]), undefined, ["VSP4900-48P", "VSP4900-24XE"]], ["VSP7400", "VSP 7400", inLine([EX.fabric.id]), undefined, ["VSP7400-48Y-8C", "VSP7400-32C"]], ["7520", "Extreme 7520", inLine([EX.fabric.id]), undefined, ["7520-48Y-8C"]], ["7720", "Extreme 7720", inLine([EX.fabric.id]), undefined, ["7720-32C"]], ["VSP4450", "VSP 4450 (geração anterior)", noDates([EX.eol.id]), "VSP4900", ["VSP4450GSX-PWR+"]]]),
  rules: [["Licença por switch", "Recursos Premier são licenciados por switch."]], sources: [EX.fabric, EX.eol], notes: [DRAFT],
});
export const extremeControl = quick(X, {
  id: "extreme-control", name: "ExtremeControl e ExtremeCloud IQ NAC", technology: "Controle de acesso à rede", category: "security", metric: "PER_ENDPOINT", unit: ["endpoint", "endpoints"],
  tiers: [["nac", "NAC"]], features: [["nac", "802.1X, guest, onboarding e perfis de dispositivo", "*"]],
  skus: XIQ_NAC,
  rules: [
    ["Por endpoint", "Licença por endpoint simultâneo."],
    ["ExtremeCloud IQ NAC por end-system", "A assinatura ExtremeCloud IQ NAC é vendida em pacotes de 1K, 10K e 100K end-systems por um ano (XIQ-NAC-S-<qtd>-PWP ou -EW)."],
    ["Aviso de fim de venda", "Em 07/10/2026 a Extreme publicou o aviso de fim de venda das assinaturas ExtremeControl NAC e ExtremeCloud UZTNA. As datas efetivas e o substituto estão no boletim, que não pôde ser lido nesta conferência."],
  ],
  sources: [EX.control, EX.xiqLic, EX.eosList], notes: [DRAFT, "Fim de venda das assinaturas ExtremeControl NAC e ExtremeCloud UZTNA anunciado em 07/10/2026 (data de publicação). Datas efetivas não carregadas: conferir o boletim antes de renovar."],
});
export const extremeSdwan = quick(X, {
  id: "extreme-sdwan", name: "ExtremeCloud SD-WAN", technology: "SD-WAN gerenciado em nuvem", category: "networking", metric: "PER_SITE", unit: ["site", "sites"],
  tiers: [["std", "SD-WAN"]], features: [["sdwan", "Roteamento por aplicação e visibilidade de experiência", "*"]],
  rules: [
    ["Por site", "Assinatura por appliance e banda."],
    ["Aviso de fim de venda", "Em 12/05/2026 a Extreme publicou o aviso de fim de venda das assinaturas ExtremeCloud SD-WAN e dos appliances associados; em 28/09/2026, o dos appliances e bundles baseados no IPE-40ax-V2. Datas efetivas e substitutos estão nos boletins, que não puderam ser lidos nesta conferência."],
  ],
  hints: { refresh: "A Extreme anunciou o fim de venda das assinaturas ExtremeCloud SD-WAN e dos appliances. Planejar a migração antes da próxima renovação." },
  sources: [EX.sdwan, EX.eosList, EX.sdwanRn], notes: [DRAFT, "Fim de venda anunciado em 12/05/2026 (assinaturas e appliances) e 28/09/2026 (IPE-40ax-V2), pelas datas de publicação. Datas efetivas não carregadas.", "A página de produto do ExtremeCloud SD-WAN no site da Extreme responde com página não encontrada."],
});
