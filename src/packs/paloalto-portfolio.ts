import type { Source } from "@/domain/types";
import { defineFamily, feat, hw, hwParser, inLine, life, noDates, tier, to } from "./kit";

const ref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Palo Alto Networks", url, official: true, note });

const S = {
  pa: ref("pan-prisma-access", "Prisma Access", "https://www.paloaltonetworks.com/sase/access", "Usuários móveis por usuário; redes remotas por banda (Mbps) alocada."),
  sdwan: ref("pan-prisma-sdwan", "Prisma SD-WAN", "https://www.paloaltonetworks.com/sase/sd-wan", "Assinatura por site e banda, com appliances ION."),
  xdr: ref("pan-cortex-xdr", "Cortex XDR", "https://www.paloaltonetworks.com/cortex/cortex-xdr", "Prevent e Pro por endpoint; Pro por TB para fontes de rede e nuvem."),
  pano: ref("pan-panorama", "Panorama", "https://www.paloaltonetworks.com/network-security/panorama", "Gerência centralizada, licenciada pelo número de firewalls gerenciados."),
  vm: ref("pan-software-ngfw", "Software NGFW (VM-Series) com créditos flexíveis", "https://www.paloaltonetworks.com/network-security/software-firewalls", "Créditos consumidos por vCPU e serviços de segurança."),
  eol: { ...ref("pan-eol", "Palo Alto Networks End-of-Life Summary", "https://www.paloaltonetworks.com/services/support/end-of-life-announcements/hardware-end-of-life-dates", "Datas de fim de venda e fim de vida dos ION 1000, 2000, 3000, 7000 e 9000 e das variantes celulares do ION 1200."), accessedAt: "2026-12-13" },
  eosAnn: { ...ref("pan-eos-announcements", "Palo Alto Networks End-of-Sale Announcements", "https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-sale", "ION 1000/2000 anunciados em 01/08/2023; ION 3000/9000 em 18/12/2023."), accessedAt: "2026-12-13" },
  ion7000: { ...ref("pan-ion7000-eol", "End-of-Life Announcement: ION 7000 Hardware (LIVEcommunity, Palo Alto Networks)", "https://live.paloaltonetworks.com/t5/community-blogs/end-of-life-announcement-ion-7000-hardware/ba-p/453987", "Fim de vida em 01/02/2027. O anúncio indica o ION 9000, que também saiu de venda."), accessedAt: "2026-12-13" },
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
  tiers: [tier("bus", "Business", 1), tier("busp", "Business Premium", 2), tier("ent", "Enterprise", 3)],
  addons: [tier("adem", "Autonomous DEM", 1), tier("dlp", "Enterprise DLP", 2), tier("casb", "SaaS Security (CASB)", 3)],
  features: [
    feat("swg-ztna", "GlobalProtect em nuvem, SWG, ZTNA e serviços de ameaça", ["bus", "busp", "ent"], [S.pa.id]),
    feat("remote-networks", "Redes remotas (filiais) e service connections", ["busp", "ent"], [S.pa.id], { needsService: true }),
    feat("multitenant", "Multi-tenant, mais localizações e recursos de escala", ["ent"], [S.pa.id]),
  ],
  rules: [
    { id: "PRA-01", name: "Usuários móveis e redes remotas", description: "Usuários móveis são contados por usuário; filiais por banda alocada (Mbps). As duas contagens são independentes.", sourceIds: [S.pa.id] },
  ],
  sources: [S.pa],
  status: "draft",
  registeredHelp: "Usuários únicos conectados nos últimos 90 dias (Strata Cloud Manager).",
  notes: [DRAFT_NOTE],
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
  tiers: [tier("prevent", "Cortex XDR Prevent", 1), tier("pro", "Cortex XDR Pro por endpoint", 2)],
  addons: [tier("host-insights", "Host Insights", 1), tier("pro-tb", "Cortex XDR Pro por TB (rede e nuvem)", 2)],
  features: [
    feat("epp", "Prevenção de malware, exploits e ransomware", ["prevent", "pro"], [S.xdr.id]),
    feat("edr", "EDR, investigação e resposta, análise comportamental", ["pro"], [S.xdr.id]),
  ],
  rules: [{ id: "XDR-01", name: "Por endpoint", description: "Prevent e Pro por endpoint. Dados de rede e nuvem contam à parte, por TB.", sourceIds: [S.xdr.id] }],
  sources: [S.xdr],
  status: "draft",
  notes: [DRAFT_NOTE],
});

const PANO_NOW = inLine([S.pano.id]);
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
    hw("PAN-M-200", "Panorama M-200", noDates([S.eol.id]), { successors: [to("PAN-M-300")] }),
    hw("PAN-M-300", "Panorama M-300", PANO_NOW),
    hw("PAN-M-600", "Panorama M-600", noDates([S.eol.id]), { successors: [to("PAN-M-700")] }),
    hw("PAN-M-700", "Panorama M-700", PANO_NOW),
  ],
  rules: [{ id: "PANO-01", name: "Licença por firewalls gerenciados", description: "A licença do Panorama define quantos firewalls ele gerencia (ex.: 25, 100, 1.000).", sourceIds: [S.pano.id] }],
  sources: [S.pano, S.eol],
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
  rules: [{ id: "VMS-01", name: "Consumo de créditos", description: "Cada firewall consome créditos conforme vCPU e serviços ativos. Sobra ou falta aparece no portal de créditos.", sourceIds: [S.vm.id] }],
  sources: [S.vm],
  status: "draft",
  activeHelp: "Créditos alocados hoje nos deployment profiles.",
  notes: [DRAFT_NOTE],
});
