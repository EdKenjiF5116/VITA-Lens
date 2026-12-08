import type { HardwareModel, Lifecycle, Source } from "@/domain/types";
import { defineFamily, feat, inLine, noDates, tier, to } from "./kit";

const ref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "HPE Aruba Networking", url, official: true, note });

const S = {
  cx: ref("aruba-cx", "HPE Aruba Networking CX Switches", "https://www.arubanetworks.com/products/switches/", "Switches CX (AOS-CX) e linha ArubaOS-Switch, com assinatura Central Foundation ou Advanced por switch."),
  eol: ref("aruba-eol", "HPE Aruba Networking End-of-Life Products", "https://www.arubanetworks.com/support-services/end-of-life/", "Avisos de fim de venda e de suporte por produto."),
  cppm: ref("aruba-clearpass", "HPE Aruba Networking ClearPass", "https://www.arubanetworks.com/products/security/network-access-control/", "Licenças Access por endpoint e módulos Onboard e OnGuard."),
  ec: ref("aruba-edgeconnect", "HPE Aruba Networking EdgeConnect SD-WAN", "https://www.arubanetworks.com/products/sd-wan/edgeconnect/", "Assinatura por appliance e banda: Foundation ou Advanced, com Boost opcional."),
};

const V = { vendor: "hpe-aruba" as const, vendorName: "HPE Aruba Networking" };
const DRAFT_NOTE = "Pacote em rascunho: modelos e part numbers conferidos nas páginas do fabricante; datas de fim de vida e SKUs de assinatura a carregar.";

const CX = inLine([S.cx.id]);
const PROVISION: Lifecycle = noDates([S.eol.id], "Linha ArubaOS-Switch. A HPE direciona para AOS-CX. Conferir o aviso de fim de venda do modelo.");
const sw = (model: string, skus: string[], description: string, lifecycle: Lifecycle = CX, successor?: string): HardwareModel => ({ model, skus, description, lifecycle, successors: successor ? [to(successor)] : undefined });

export const arubaCxSwitching = defineFamily({
  ...V,
  id: "hpe-aruba-switching",
  name: "HPE Aruba Networking switches (CX e ArubaOS-Switch)",
  technology: "Switches de acesso, agregação e core",
  category: "networking",
  line: "hpe-aruba-central",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "switch", plural: "switches" },
  coverageLabel: "Assinatura Central por switch",
  tiers: [tier("found", "Central Foundation", 1), tier("adv", "Central Advanced", 2)],
  features: [
    feat("mgmt", "Gerência, monitoramento, configuração e firmware pelo Central", ["found", "adv"], [S.cx.id]),
    feat("netconductor", "NetConductor, segmentação por papel (dynamic segmentation) e EVPN", ["adv"], [S.cx.id], { needsService: true }),
    feat("ai-insights", "AI Insights avançados e analytics de rede", ["adv"], [S.cx.id]),
  ],
  hardware: [
    sw("CX6000-24", ["R8N87A", "R8N88A"], "CX 6000 24 portas"),
    sw("CX6000-48", ["R8N85A", "R8N86A"], "CX 6000 48 portas"),
    sw("CX6000-12", ["R8N89A"], "CX 6000 12 portas"),
    sw("CX6100-24", ["JL677A", "JL678A"], "CX 6100 24 portas"),
    sw("CX6100-48", ["JL675A", "JL676A"], "CX 6100 48 portas"),
    sw("CX6100-12", ["JL679A"], "CX 6100 12 portas"),
    sw("CX6200F-24", ["JL724A", "JL725A"], "CX 6200F 24 portas"),
    sw("CX6200F-48", ["JL726A", "JL727A", "JL728A"], "CX 6200F 48 portas"),
    sw("CX6300M-24", ["JL660A", "JL662A", "JL664A"], "CX 6300M 24 portas (modular)"),
    sw("CX6300M-48", ["JL659A", "JL661A", "JL663A"], "CX 6300M 48 portas (modular)"),
    sw("CX6300F-24", ["JL666A", "JL668A"], "CX 6300F 24 portas"),
    sw("CX6300F-48", ["JL665A", "JL667A"], "CX 6300F 48 portas"),
    sw("CX8320", ["JL479A"], "CX 8320 (core/agregação)", noDates([S.eol.id]), "CX8325"),
    sw("CX8325", ["JL624A", "JL625A"], "CX 8325 (core/agregação)"),
    sw("2530-8", ["J9774A", "J9777A"], "Aruba 2530 8 portas", PROVISION, "CX6000-12"),
    sw("2530-24", ["J9773A", "J9776A"], "Aruba 2530 24 portas", PROVISION, "CX6000-24"),
    sw("2530-48", ["J9772A", "J9775A"], "Aruba 2530 48 portas", PROVISION, "CX6000-48"),
    sw("2930F-24", ["JL253A", "JL255A", "JL259A", "JL261A"], "Aruba 2930F 24 portas", PROVISION, "CX6100-24"),
    sw("2930F-48", ["JL254A", "JL256A", "JL260A", "JL262A"], "Aruba 2930F 48 portas", PROVISION, "CX6100-48"),
    sw("2930F-8", ["JL258A"], "Aruba 2930F 8 portas", PROVISION, "CX6100-12"),
    sw("2930M-24", ["JL319A", "JL320A"], "Aruba 2930M 24 portas", PROVISION, "CX6200F-24"),
    sw("2930M-48", ["JL321A", "JL322A"], "Aruba 2930M 48 portas", PROVISION, "CX6200F-48"),
    sw("3810M-24", ["JL071A", "JL073A"], "Aruba 3810M 24 portas", PROVISION, "CX6300M-24"),
    sw("3810M-48", ["JL072A", "JL074A"], "Aruba 3810M 48 portas", PROVISION, "CX6300M-48"),
    sw("5400R", ["J9821A", "J9822A"], "Aruba 5400R zl2 (chassi 5406R/5412R)", PROVISION, "CX6300M-48"),
  ],
  rules: [
    { id: "ACX-01", name: "Assinatura por switch", description: "Cada switch gerenciado pelo Central consome uma assinatura Foundation ou Advanced, conforme a classe do switch.", sourceIds: [S.cx.id] },
    { id: "ACX-02", name: "ArubaOS-Switch para AOS-CX", description: "A linha 2530/2930/3810/5400R usa ArubaOS-Switch. A evolução é a família CX.", sourceIds: [S.cx.id, S.eol.id] },
  ],
  hints: { refresh: "Na troca de 2930/3810 para CX, conferir stacking (VSF/VSX), PoE e módulos de uplink." },
  sources: [S.cx, S.eol],
  status: "draft",
  activeHelp: "Switches em produção (membros de pilha contam um a um).",
  notes: [DRAFT_NOTE],
});

export const arubaClearpass = defineFamily({
  ...V,
  id: "hpe-aruba-clearpass",
  name: "HPE Aruba Networking ClearPass",
  technology: "Controle de acesso à rede (NAC)",
  category: "security",
  metric: "PER_ENDPOINT",
  unit: { singular: "endpoint", plural: "endpoints" },
  tiers: [tier("access", "ClearPass Access", 1)],
  addons: [tier("onboard", "Onboard (BYOD e certificados)", 1), tier("onguard", "OnGuard (postura)", 2)],
  features: [
    feat("aaa", "802.1X, MAB, guest e profiling", ["access"], [S.cppm.id]),
  ],
  rules: [{ id: "CPPM-01", name: "Access por endpoint, módulos à parte", description: "ClearPass Access conta endpoints simultâneos. Onboard e OnGuard são licenças adicionais.", sourceIds: [S.cppm.id] }],
  sources: [S.cppm],
  status: "draft",
  notes: [DRAFT_NOTE],
});

export const arubaEdgeconnect = defineFamily({
  ...V,
  id: "hpe-aruba-edgeconnect",
  name: "HPE Aruba Networking EdgeConnect SD-WAN",
  technology: "SD-WAN (antigo Silver Peak)",
  category: "networking",
  metric: "PER_SITE",
  unit: { singular: "appliance", plural: "appliances" },
  tiers: [tier("found", "EdgeConnect Foundation", 1), tier("adv", "EdgeConnect Advanced", 2)],
  addons: [tier("boost", "Boost (otimização WAN)", 1), tier("ids", "Dynamic Threat Defense (IDS/IPS)", 2)],
  features: [
    feat("sdwan", "SD-WAN por aplicação, roteamento e firewall de zonas", ["found", "adv"], [S.ec.id]),
    feat("adv-routing", "Topologias complexas, segmentação e roteamento avançado", ["adv"], [S.ec.id], { needsService: true }),
  ],
  rules: [{ id: "EC-01", name: "Por appliance e banda", description: "Assinatura por appliance com faixa de banda; Boost é contratado à parte.", sourceIds: [S.ec.id] }],
  sources: [S.ec],
  status: "draft",
  notes: [DRAFT_NOTE],
});
