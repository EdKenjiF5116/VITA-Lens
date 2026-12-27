import type { Source } from "@/domain/types";
import { defineFamily, feat, hw, hwParser, inLine, life, noDates, tier, to } from "./kit";

const ref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Palo Alto Networks", url, official: true, note });

const S = {
  pa: ref("pan-prisma-access", "Prisma Access", "https://www.paloaltonetworks.com/sase/access", "Usuários móveis por usuário; redes remotas por banda (Mbps) alocada."),
  sdwan: ref("pan-prisma-sdwan", "Prisma SD-WAN", "https://www.paloaltonetworks.com/sase/sd-wan", "Assinatura por site e banda, com appliances ION."),
  xdr: ref("pan-cortex-xdr", "Cortex XDR", "https://www.paloaltonetworks.com/cortex/cortex-xdr", "Prevent e Pro por endpoint; Pro por TB para fontes de rede e nuvem."),
  pano: ref("pan-panorama", "Panorama", "https://www.paloaltonetworks.com/network-security/panorama", "Gerência centralizada, licenciada pelo número de firewalls gerenciados."),
  vm: ref("pan-software-ngfw", "Software NGFW (VM-Series) com créditos flexíveis", "https://www.paloaltonetworks.com/network-security/software-firewalls", "Créditos consumidos por vCPU e serviços de segurança."),
  eol: { ...ref("pan-eol", "Palo Alto Networks End-of-Life Summary", "https://www.paloaltonetworks.com/services/support/end-of-life-announcements/hardware-end-of-life-dates", "Datas de fim de venda e fim de vida dos ION 1000, 2000, 3000, 7000 e 9000 e das variantes celulares do ION 1200."), accessedAt: "2026-12-18" },
  eosAnn: { ...ref("pan-eos-announcements", "Palo Alto Networks End-of-Sale Announcements", "https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-sale", "ION 1000/2000 anunciados em 01/08/2023; ION 3000/9000 em 18/12/2023."), accessedAt: "2026-12-13" },
  ion7000: { ...ref("pan-ion7000-eol", "End-of-Life Announcement: ION 7000 Hardware (LIVEcommunity, Palo Alto Networks)", "https://live.paloaltonetworks.com/t5/community-blogs/end-of-life-announcement-ion-7000-hardware/ba-p/453987", "Fim de vida em 01/02/2027. O anúncio indica o ION 9000, que também saiu de venda."), accessedAt: "2026-12-13" },
  paLic: { ...ref("pan-prisma-access-license", "Your Prisma Access License", "https://docs.paloaltonetworks.com/prisma-access/administration/your-prisma-access-license", "Edições atuais: Secure Web Gateway, ZTNA e Enterprise (Core, Pro ou Platinum). Usuário móvel = 1 unidade; rede remota = 1 Mbps. Alguns SKUs saíram de venda e migram para SKUs alternativos, sem lista publicada."), accessedAt: "2026-12-17" },
  xdrPlans: { ...ref("pan-cortex-xdr-license-plans", "Cortex XDR license plan", "https://cortex-docs.paloaltonetworks.com/cortex-xdr/learn-about-cortex-xdr/cortex-xdr-license-plan", "Planos atuais: Cortex XDR ONE, Cortex XDR Pro EP (hosts on-premises) e Cortex XDR EP Cloud (hosts em nuvem e contêineres)."), accessedAt: "2026-12-17" },
  xdrPlans3: { ...ref("pan-cortex-xdr-3x-license-plans", "Understand Cortex XDR license plans (Cortex XDR 3.x)", "https://cortex-docs.paloaltonetworks.com/cortex-xdr-3.x/cortex-xdr-3.x-documentation/readme/understand-cortex-xdr-license-plans", "Planos anteriores: Prevent, Pro per Endpoint, Cloud per Host e Pro per GB."), accessedAt: "2026-12-17" },
  xdrOne: { ...ref("pan-cortex-xdr-one-blog", "Reinventing Endpoint Security with Cortex XDR One (blog de 19/10/2026)", "https://www.paloaltonetworks.com/blog/2026/10/reinventing-endpoint-security-with-cortex-xdr-one/", "XDR One integra Cortex XDR e Cortex Agentic Endpoint Security com um único sensor e console."), accessedAt: "2026-12-17" },
  eolSw: { ...ref("pan-eol-summary", "Palo Alto Networks End-of-Life Summary", "https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-life-summary", "VM-50, VM-100, VM-200, VM-300, VM-500, VM-700 e VM-1000-HV: fim de venda em 31/07/2021 e fim de vida em 31/07/2024; usar Software NGFW Credits. Também traz o fim de vida das versões do agente Cortex XDR."), accessedAt: "2026-12-17" },
  vmLic: { ...ref("pan-vm-series-licensing", "VM-Series Firewall Licensing", "https://docs.paloaltonetworks.com/vm-series/activation-and-onboarding/vm-series-firewall-licensing", "Licenças de capacidade novas (fora dos Software NGFW Credits) não são mais vendidas; continuam as renovações de 1 ano das licenças perpétuas e por prazo."), accessedAt: "2026-12-17" },
  vmCredits: { ...ref("pan-software-ngfw-credits", "Software NGFW Credits", "https://docs.paloaltonetworks.com/vm-series/10-1/vm-series-deployment/license-the-vm-series-firewall/software-ngfw", "Créditos para VM-Series, CN-Series, serviços de segurança e Panorama virtual, por deployment profile (vCPUs, firewalls e serviços). Até 64 vCPUs por profile; prazo de 1 a 5 anos; créditos expiram no fim do prazo."), accessedAt: "2026-12-17" },
  cnLic: { ...ref("pan-cn-series-license", "License the CN-Series Firewall", "https://docs.paloaltonetworks.com/cn-series/getting-started/cn-series-deployment-prereq/license-the-cn-series-firewall", "CN-Series licenciado pelo total de vCPUs usados pelos pods CN-NGFW, debitado do pool de créditos."), accessedAt: "2026-12-17" },
  eos2026: { ...ref("pan-eos-announcements-2026", "Palo Alto Networks End-of-Sale Announcements (CN-Series, CSSP e Prisma Access)", "https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-sale", "CN-Series: anúncio em 30/04/2026, fim de venda em 01/11/2026, fim de suporte em 01/11/2029, substituto AI Runtime Firewall (AIRS); os Software NGFW Credits seguem valendo na migração. SKUs do programa CSSP (PAN-VM-****SP******-BND-YU/MU/HU, ex.: PAN-VM-100-SP-PREM-BND2-YU): fim de venda em 01/04/2026 e fim de vida em 01/10/2026, migração para o SKU MSSP pay-as-you-go ou Software NGFW Credits. Prisma Access Colo Connect 100G: anúncio em 15/12/2026, fim de venda em 13/01/2027, SKU PAN-PRISMA-ACCESS-COLO-CONNECT-100G troca por PAN-PRISMA-ACCESS-COLO-CONNECT-10G em quantidade; não é fim de vida da tecnologia."), accessedAt: "2026-12-21" },
  eolPlugin: { ...ref("pan-eol-summary-prisma-plugins", "Palo Alto Networks End-of-Life Summary (plugins Cloud Services do Panorama para o Prisma Access)", "https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-life-summary", "Plugin Cloud Services com fim de vida 18 meses após o lançamento: 7.0.0 (nov/2026) até 31/05/2028; 6.2.0 (jun/2026) até 31/12/2027; 6.1.0 (nov/2025) até 31/05/2027; 6.0.0 e 5.2.0 até 28/02/2027, com hotfixes até 30/09/2026; 5.1.0 terminou em 30/04/2026."), accessedAt: "2026-12-21" },
  eolPano: { ...ref("pan-hw-eol-panorama", "Palo Alto Networks Hardware End-of-Life Dates (linhas do Panorama)", "https://www.paloaltonetworks.com/services/support/end-of-life-announcements/hardware-end-of-life-dates", "M-200 e M-600: fim de venda em 15/02/2024, fim de vida em 15/02/2029, último PAN-OS suportado 11.2 (suporte padrão até 02/05/2027; estendido até o fim de vida do hardware), substitutos recomendados M-300 e M-700. M-500: fim de venda em 29/02/2020, fim de vida em 28/02/2025, PAN-OS 10.1, substitutos M-300 e M-700. M-100: fim de venda em 31/10/2018, fim de vida em 31/10/2023, PAN-OS 8.1 (16 GB) ou 9.1 (32 GB), substituto M-300."), accessedAt: "2026-12-27" },
  sdwanCompat: { ...ref("pan-prisma-sdwan-compat", "Prisma SD-WAN Compatibility Matrix", "https://docs.paloaltonetworks.com/compatibility-matrix/reference/prisma-sd-wan-compatibility-matrix", "Modelos atuais: ION 1200, 1200-S, 3200, 3200H, 5200 e 9200 (e variantes celulares). Último release para o ION 7000: 6.3.x."), accessedAt: "2026-12-13" },
};

const V = { vendor: "paloalto" as const, vendorName: "Palo Alto Networks" };
const SASE = "paloalto-prisma-sase";
const DRAFT_NOTE = "Pacote em rascunho: níveis conferidos nas páginas do fabricante; SKUs de licença a carregar.";

export const paloaltoPrismaAccess = defineFamily({
  ...V,
  id: "paloalto-prisma-access",
  name: "Palo Alto Prisma Access",
  technology: "SASE: SWG, ZTNA, CASB e firewall como serviço",
  category: "security",
  line: SASE,
  metric: "PER_USER",
  unit: { singular: "usuário móvel", plural: "usuários móveis" },
  tiers: [tier("bus", "Business (edição anterior)", 1), tier("busp", "Secure Web Gateway (antigo Business Premium)", 2), tier("ent", "Enterprise (Core, Pro ou Platinum)", 3)],
  addons: [tier("adem", "Autonomous DEM", 1), tier("dlp", "Enterprise DLP", 2), tier("casb", "SaaS Security (CASB)", 3)],
  features: [
    feat("swg-ztna", "GlobalProtect em nuvem, SWG, ZTNA e serviços de ameaça", ["bus", "busp", "ent"], [S.pa.id]),
    feat("remote-networks", "Redes remotas (filiais) e service connections", ["busp", "ent"], [S.pa.id], { needsService: true }),
    feat("multitenant", "Multi-tenant, mais localizações e recursos de escala", ["ent"], [S.pa.id]),
  ],
  rules: [
    { id: "PRA-01", name: "Usuários móveis e redes remotas", description: "Usuários móveis são contados por usuário; filiais por banda alocada (Mbps). As duas contagens são independentes.", sourceIds: [S.pa.id] },
    { id: "PRA-02", name: "Edições atuais", description: "A documentação de licenças vende três edições: Secure Web Gateway (acesso à internet), ZTNA (aplicações privadas) e Enterprise (todas as aplicações, em Core, Pro ou Platinum). Para clientes atuais, o conjunto Business Premium corresponde ao Secure Web Gateway. Um usuário móvel é uma unidade (inclui usuários de VPN clientless); uma rede remota conta por Mbps.", sourceIds: [S.paLic.id] },
    { id: "PRA-03", name: "Colo Connect 100G fora de venda", description: "O SKU PAN-PRISMA-ACCESS-COLO-CONNECT-100G sai de venda em 13/01/2027 (anúncio de 15/12/2026). A Palo Alto indica comprar PAN-PRISMA-ACCESS-COLO-CONNECT-10G na quantidade equivalente; o Colo Connect continua.", sourceIds: [S.eos2026.id] },
    { id: "PRA-04", name: "Plugin Cloud Services do Panorama", description: "Quem gerencia o Prisma Access pelo Panorama depende do plugin Cloud Services, que tem fim de vida 18 meses após o lançamento: 5.1.0 terminou em 30/04/2026; 5.2.0 e 6.0.0 terminam em 28/02/2027; 6.1.0 em 31/05/2027; 6.2.0 em 31/12/2027; 7.0.0 em 31/05/2028.", sourceIds: [S.eolPlugin.id] },
  ],
  sources: [S.pa, S.paLic, S.eos2026, S.eolPlugin],
  status: "draft",
  registeredHelp: "Usuários únicos conectados nos últimos 90 dias (Strata Cloud Manager).",
  notes: [DRAFT_NOTE, "A edição Business não aparece na documentação de licenças lida em 17/12/2026, e a edição ZTNA ainda não é um nível deste pacote. O fabricante diz que alguns SKUs do Prisma Access saíram de venda e migram para SKUs alternativos, mas não publica a lista nem as datas: conferir no pedido de renovação."],
});

const ION_NOW = inLine([S.sdwan.id]);
export const paloaltoPrismaSdwan = defineFamily({
  ...V,
  id: "paloalto-prisma-sdwan",
  name: "Palo Alto Prisma SD-WAN",
  technology: "SD-WAN com appliances ION",
  category: "networking",
  line: SASE,
  metric: "PER_SITE",
  unit: { singular: "site", plural: "sites" },
  tiers: [tier("ess", "Prisma SD-WAN", 1), tier("sec", "Prisma SD-WAN com segurança integrada (Prisma Access)", 2)],
  features: [
    feat("app-sdwan", "SD-WAN por aplicação, path selection e analytics", ["ess", "sec"], [S.sdwan.id]),
    feat("cloudblades", "CloudBlades e integração com Prisma Access", ["sec"], [S.sdwan.id], { needsService: true }),
  ],
  hardware: [
    hw("ION-1000", "ION 1000 (filial pequena)", life([S.eol.id, S.eosAnn.id], { ann: "2023-08-01", eos: "2024-02-01", eost: "2029-02-01" }), { successors: [to("ION-1200", "ION-1200", "Substituto indicado pela Palo Alto Networks.", "validated")] }),
    hw("ION-1200", "ION 1200", inLine([S.sdwan.id, S.eol.id], "Modelo base sem fim de venda. As variantes celulares 1200-C-ROW/NA e 1200-C5G-EXP saíram de venda em 01/09/2026 (fim de vida em 31/08/2031) e migram para o ION 1200-C5G-WW.")),
    hw("ION-1200-S", "ION 1200-S", inLine([S.sdwanCompat.id, S.eol.id], "Modelo base sem fim de venda. As variantes 1200-S-C-ROW/NA saíram de venda em 01/09/2026 e migram para o ION 1200-S-C5G-WW.")),
    hw("ION-2000", "ION 2000", life([S.eol.id, S.eosAnn.id], { ann: "2023-08-01", eos: "2024-02-01", eost: "2029-02-01" }), { successors: [to("ION-1200-S", "ION-1200-S", "Substituto indicado pela Palo Alto Networks.", "validated")] }),
    hw("ION-3000", "ION 3000", life([S.eol.id, S.eosAnn.id], { ann: "2023-12-18", eos: "2024-03-15", eost: "2029-08-01" }), { successors: [to("ION-3200", "ION-3200", "Substituto indicado pela Palo Alto Networks.", "validated")] }),
    hw("ION-3200", "ION 3200", ION_NOW),
    hw("ION-3200H", "ION 3200H (filial, versão robusta)", inLine([S.sdwanCompat.id], "Listado na matriz de compatibilidade. Data de lançamento não encontrada.")),
    hw("ION-5200", "ION 5200", ION_NOW),
    hw("ION-7000", "ION 7000 (data center)", life([S.eol.id, S.ion7000.id], { eos: "2022-02-01", eost: "2027-02-01", note: "Último release de software: 6.3.x." }), { successors: [to("ION-9200", "ION-9200", "O anúncio de 2022 indicava o ION 9000, que também saiu de venda. O ION 9200 é o sucessor do 9000.")] }),
    hw("ION-9000", "ION 9000 (data center)", life([S.eol.id, S.eosAnn.id], { ann: "2023-12-18", eos: "2024-06-15", eost: "2029-08-01" }), { successors: [to("ION-9200", "ION-9200", "Substituto indicado pela Palo Alto Networks.", "validated")] }),
    hw("ION-9200", "ION 9200 (data center)", ION_NOW),
  ],
  parseSku: hwParser("paloalto", "paloalto-prisma-sdwan", /^(?:PAN-)?ION-?(\d{4})\b/, (m) => `ION-${m[1]}`, "Prisma SD-WAN", [S.sdwan.id]),
  rules: [{ id: "PSD-01", name: "Assinatura por site", description: "A assinatura é por site e faixa de banda. O appliance ION tem suporte próprio.", sourceIds: [S.sdwan.id] }],
  sources: [S.sdwan, S.eol, S.eosAnn, S.ion7000, S.sdwanCompat],
  status: "draft",
  activeHelp: "Sites com ION em produção.",
  notes: [DRAFT_NOTE, "Os modelos ION são reconhecidos pelo nome (ex.: ION-3200 ou PAN-ION-3200)."],
});

export const paloaltoCortexXdr = defineFamily({
  ...V,
  id: "paloalto-cortex-xdr",
  name: "Palo Alto Cortex XDR",
  technology: "EPP/EDR e XDR",
  category: "security",
  metric: "PER_ENDPOINT",
  unit: { singular: "endpoint", plural: "endpoints" },
  tiers: [tier("prevent", "Cortex XDR Prevent", 1), tier("pro", "Cortex XDR Pro EP (antigo Pro por endpoint)", 2)],
  addons: [tier("host-insights", "Host Insights", 1), tier("pro-tb", "Cortex XDR Pro por GB (rede e nuvem, plano anterior)", 2)],
  features: [
    feat("epp", "Prevenção de malware, exploits e ransomware", ["prevent", "pro"], [S.xdr.id]),
    feat("edr", "EDR, investigação e resposta, análise comportamental", ["pro"], [S.xdr.id]),
  ],
  rules: [
    { id: "XDR-01", name: "Por endpoint", description: "Prevent e Pro por endpoint. Dados de rede e nuvem contam à parte, por GB no plano anterior (Pro per GB).", sourceIds: [S.xdr.id, S.xdrPlans3.id] },
    { id: "XDR-02", name: "Planos atuais", description: "A documentação atual vende Cortex XDR ONE, Cortex XDR Pro EP (hosts on-premises) e Cortex XDR EP Cloud (hosts em nuvem e contêineres). Quando as licenças Pro acabam, os endpoints excedentes caem para a política Prevent.", sourceIds: [S.xdrPlans.id, S.xdrOne.id] },
  ],
  sources: [S.xdr, S.xdrPlans, S.xdrPlans3, S.xdrOne, S.eolSw],
  status: "draft",
  notes: [DRAFT_NOTE, "Cortex XDR ONE (blog de 19/10/2026) junta o Cortex XDR e o Cortex Agentic Endpoint Security num único sensor. O fabricante não publicou data de disponibilidade, SKUs nem a relação com Prevent e Pro; não há aviso de fim de venda de Prevent ou Pro.", "Agente Cortex XDR (End-of-Life Summary): a versão 9.1 teve fim de vida em 22/11/2026; 9.2 vai até 28/02/2027, 9.3 até 16/05/2027 e 9.4 até 22/08/2027. As versões CE vão mais longe (8.7 CE até 02/07/2027, 9.1 CE até 22/06/2028)."],
});

const PANO_NOW = inLine([S.pano.id]);
const PANO_M200_M600 = life([S.eolPano.id], { eos: "2024-02-15", eost: "2029-02-15", note: "Último PAN-OS suportado: 11.2 (suporte padrão até 02/05/2027; estendido até o fim de vida do hardware)." });
export const paloaltoPanorama = defineFamily({
  ...V,
  id: "paloalto-panorama",
  name: "Palo Alto Panorama",
  technology: "Gerência centralizada de firewalls (appliance ou virtual)",
  category: "security",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "appliance", plural: "appliances" },
  coverageLabel: "Licença de gerência e suporte",
  tiers: [tier("mgmt", "Panorama", 1)],
  features: [feat("central", "Políticas, templates, logs e atualizações centralizados", ["mgmt"], [S.pano.id])],
  hardware: [
    hw("PAN-M-200", "Panorama M-200", PANO_M200_M600, { successors: [to("PAN-M-300", "PAN-M-300", "Substituto recomendado na tabela de fim de vida da Palo Alto Networks.", "validated")] }),
    hw("PAN-M-300", "Panorama M-300", PANO_NOW),
    hw("PAN-M-600", "Panorama M-600", PANO_M200_M600, { successors: [to("PAN-M-700", "PAN-M-700", "Substituto recomendado na tabela de fim de vida da Palo Alto Networks.", "validated")] }),
    hw("PAN-M-700", "Panorama M-700", PANO_NOW),
    hw("PAN-M-500", "Panorama M-500 (geração anterior)", life([S.eolPano.id], { eos: "2020-02-29", eost: "2025-02-28", note: "Fora de vida desde 28/02/2025. Último PAN-OS suportado: 10.1." }), { successors: [to("PAN-M-300", "PAN-M-300", "Substituto recomendado (M-300 ou M-700) na tabela de fim de vida da Palo Alto Networks.", "validated")] }),
    hw("PAN-M-100", "Panorama M-100 (geração anterior)", life([S.eolPano.id], { eos: "2018-10-31", eost: "2023-10-31", note: "Fora de vida desde 31/10/2023. Último PAN-OS suportado: 8.1 (16 GB) ou 9.1 (com memória ampliada para 32 GB)." }), { successors: [to("PAN-M-300", "PAN-M-300", "Substituto recomendado na tabela de fim de vida da Palo Alto Networks.", "validated")] }),
  ],
  rules: [
    { id: "PANO-01", name: "Licença por firewalls gerenciados", description: "A licença do Panorama define quantos firewalls ele gerencia (ex.: 25, 100, 1.000).", sourceIds: [S.pano.id] },
    { id: "PANO-02", name: "M-200 e M-600 fora de venda", description: "M-200 e M-600 saíram de venda em 15/02/2024 e chegam ao fim de vida em 15/02/2029. O último PAN-OS suportado é o 11.2, com suporte padrão até 02/05/2027 e estendido até o fim de vida do hardware. Substitutos recomendados: M-300 e M-700.", sourceIds: [S.eolPano.id] },
  ],
  hints: { refresh: "Panorama M-200 e M-600 estão fora de venda desde 15/02/2024 e não passam do PAN-OS 11.2 (suporte padrão até 02/05/2027). Para gerenciar firewalls com versões mais novas, planejar a troca por M-300 ou M-700. M-100 e M-500 já estão fora de vida." },
  sources: [S.pano, S.eol, S.eolPano],
  status: "draft",
  notes: [DRAFT_NOTE],
});

export const paloaltoSoftwareNgfw = defineFamily({
  ...V,
  id: "paloalto-software-ngfw",
  name: "Palo Alto Software NGFW (VM-Series e CN-Series)",
  technology: "Firewall virtual e em contêiner com créditos flexíveis",
  category: "security",
  metric: "CONSUMPTION_BASED",
  unit: { singular: "crédito", plural: "créditos" },
  tiers: [tier("credits", "Créditos de Software NGFW", 1)],
  features: [
    feat("vcpu", "Firewall virtual dimensionado por vCPU", ["credits"], [S.vm.id]),
    feat("services", "Serviços de segurança (Threat, URL, WildFire, DNS) debitados dos créditos", ["credits"], [S.vm.id]),
  ],
  hardware: (["VM-50", "VM-100", "VM-200", "VM-300", "VM-500", "VM-700", "VM-1000-HV"] as const).map((m) =>
    hw(m, `VM-Series ${m} (licença de capacidade fixa)`, life([S.eolSw.id], { eos: "2021-07-31", eost: "2024-07-31", note: "O fabricante indica usar Software NGFW Credits no lugar." })),
  ),
  rules: [
    { id: "VMS-01", name: "Consumo de créditos", description: "Cada firewall consome créditos conforme vCPU e serviços ativos. Sobra ou falta aparece no portal de créditos.", sourceIds: [S.vm.id] },
    { id: "VMS-02", name: "Capacidade fixa fora de venda", description: "Licenças de capacidade novas (VM-50 a VM-1000-HV) não são mais vendidas: fim de venda em 31/07/2021 e fim de vida em 31/07/2024. Só restam renovações de 1 ano das licenças perpétuas e por prazo já existentes; o caminho indicado é Software NGFW Credits.", sourceIds: [S.eolSw.id, S.vmLic.id] },
    { id: "VMS-03", name: "Deployment profile", description: "Os créditos são alocados em deployment profiles (vCPUs, número de firewalls e serviços), com até 64 vCPUs por profile. O prazo vai de 1 a 5 anos e o saldo expira no fim do prazo. CN-Series conta o total de vCPUs dos pods CN-NGFW.", sourceIds: [S.vmCredits.id, S.cnLic.id] },
    { id: "VMS-04", name: "CN-Series fora de venda", description: "O CN-Series saiu de venda em 01/11/2026 (anúncio de 30/04/2026) e tem fim de suporte em 01/11/2029. O substituto indicado é o AI Runtime Firewall (AIRS); os Software NGFW Credits continuam valendo durante a migração.", sourceIds: [S.eos2026.id] },
    { id: "VMS-05", name: "SKUs do programa CSSP fora de vida", description: "Os bundles VM-Series do programa CSSP (PAN-VM-****SP******-BND-YU/MU/HU, ex.: PAN-VM-100-SP-PREM-BND2-YU) saíram de venda em 01/04/2026 e de vida em 01/10/2026. Migração para o SKU MSSP pay-as-you-go ou Software NGFW Credits.", sourceIds: [S.eos2026.id] },
  ],
  sources: [S.vm, S.eolSw, S.vmLic, S.vmCredits, S.cnLic, S.eos2026],
  status: "draft",
  activeHelp: "Créditos alocados hoje nos deployment profiles.",
  hints: { refresh: "VM-Series de capacidade fixa (VM-50 a VM-1000-HV) está fora de venda desde 31/07/2021 e fora de vida desde 31/07/2024. A migração indicada é para Software NGFW Credits, dimensionados no Credit Estimator do fabricante. O CN-Series saiu de venda em 01/11/2026 (suporte até 01/11/2029), com migração para o AI Runtime Firewall (AIRS)." },
  notes: [DRAFT_NOTE, "O valor em créditos por vCPU e por serviço só aparece no Credit Estimator do fabricante; não foi carregado."],
});
