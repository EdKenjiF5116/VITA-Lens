import type { HardwareModel, Lifecycle, Source } from "@/domain/types";
import { defineFamily, feat, inLine, life, noDates, tier, to } from "./kit";

const ref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "HPE Aruba Networking", url, official: true, note });

const S = {
  cx: ref("aruba-cx", "HPE Aruba Networking CX Switches", "https://www.arubanetworks.com/products/switches/", "Switches CX (AOS-CX) e linha ArubaOS-Switch, com assinatura Central Foundation ou Advanced por switch."),
  eol: ref("aruba-eol", "HPE Aruba Networking End-of-Life Products", "https://www.arubanetworks.com/support-services/end-of-life/", "Avisos de fim de venda e de suporte por produto."),
  cppm: ref("aruba-clearpass", "HPE Aruba Networking ClearPass", "https://www.arubanetworks.com/products/security/network-access-control/", "Licenças Access por endpoint e módulos Onboard e OnGuard."),
  eos2530: { ...ref("aruba-eos-2530", "End of Sale (EOS) Announcement, Aruba 2530 24 & 48 port Gigabit Switches", "https://asp-documents.arubanetworks.com/portals/0/el/EOS_2530-Gigabit-24-48-port-Switches.pdf", "Anúncio em 31/05/2021. Fim de venda em 31/10/2021 ou enquanto houver estoque. Substitutos CX 6000 (R8N85A a R8N88A). Sem data de fim de suporte no aviso."), accessedAt: "2026-12-13" },
  eos2530x8: { ...ref("aruba-eos-2530-8", "End of Sale (EOS) Announcement, Aruba 2530 8 port Gigabit Switches", "https://asp-documents.arubanetworks.com/portals/0/el/EOS_2530-Gigabit-8-port-Switches.pdf", "Fim de venda em 31/05/2021 ou enquanto houver estoque. Substituto R8N89A (CX 6000 12G). Sem data de fim de suporte no aviso."), accessedAt: "2026-12-13" },
  eos3810: { ...ref("aruba-eos-3810", "End of Sale (EOS) External Announcement, Aruba 3810 Switches (rev. 2024-05-08)", "https://asp-documents.arubanetworks.com/portals/0/External%20End%20of%20Sale%20Announcement%20-%20Aruba%203810%20Revisedv5.pdf", "Anúncio em 09/11/2022. Fim de venda em 31/01/2025 e fim de suporte em 31/01/2030. Substitutos CX 6300M."), accessedAt: "2026-12-13" },
  eos6200f: { ...ref("aruba-eos-6200f-a", "End of Sale (EoS) External Announcement, Aruba 6200F Switch Series (1ª geração, SKUs A)", "https://asp-documents.arubanetworks.com/portals/0/External_EoS%20Announcement_Aruba_6200F_v0.4_September2023.pdf", "Anúncio em 17/05/2023. SKUs JL724A a JL728A: fim de venda em 31/07/2024 e fim de suporte em 31/07/2032. Substituídos pela nova revisão do CX 6200F (SKUs B)."), accessedAt: "2026-12-13" },
  ec: ref("aruba-edgeconnect", "HPE Aruba Networking EdgeConnect SD-WAN", "https://www.arubanetworks.com/products/sd-wan/edgeconnect/", "Assinatura por appliance e banda: Foundation ou Advanced, com Boost opcional."),
};

const V = { vendor: "hpe-aruba" as const, vendorName: "HPE Aruba Networking" };
const DRAFT_NOTE = "Pacote em rascunho: modelos e part numbers conferidos nas páginas do fabricante; datas de fim de vida e SKUs de assinatura a carregar.";

const CX = inLine([S.cx.id]);
const sw = (model: string, skus: string[], description: string, lifecycle: Lifecycle = CX, successor?: string): HardwareModel => ({ model, skus, description, lifecycle, successors: successor ? [to(successor)] : undefined });
const hpeTo = (model: string, sku: string) => to(model, sku, "Substituto indicado no aviso de fim de venda da HPE Aruba Networking.", "validated");
const NO_NOTICE: Lifecycle = noDates([S.eol.id], "Sem aviso de fim de venda encontrado em fonte oficial (dez/2026). A HPE direciona a linha ArubaOS-Switch para AOS-CX.");
const L2530: Lifecycle = life([S.eos2530.id], { ann: "2021-05-31", eos: "2021-10-31", note: "Fim de venda ou enquanto houver estoque. O aviso não traz data de fim de suporte." });
const L3810: Lifecycle = life([S.eos3810.id], { ann: "2022-11-09", eos: "2025-01-31", eost: "2030-01-31" });
const CX6200F_A: Lifecycle = inLine([S.cx.id, S.eos6200f.id], "Modelo em linha na nova revisão (SKUs B). Os SKUs da 1ª geração (JL724A a JL728A) saíram de venda em 31/07/2024, com fim de suporte em 31/07/2032.");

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
    sw("CX6200F-24", ["JL724A", "JL725A"], "CX 6200F 24 portas", CX6200F_A),
    sw("CX6200F-48", ["JL726A", "JL727A", "JL728A"], "CX 6200F 48 portas", CX6200F_A),
    sw("CX6300M-24", ["JL660A", "JL662A", "JL664A"], "CX 6300M 24 portas (modular)"),
    sw("CX6300M-48", ["JL659A", "JL661A", "JL663A"], "CX 6300M 48 portas (modular)"),
    sw("CX6300F-24", ["JL666A", "JL668A"], "CX 6300F 24 portas"),
    sw("CX6300F-48", ["JL665A", "JL667A"], "CX 6300F 48 portas"),
    sw("CX8320", ["JL479A"], "CX 8320 (core/agregação)", noDates([S.eol.id], "Sem aviso de fim de venda encontrado em fonte oficial (dez/2026)."), "CX8325"),
    sw("CX8325", ["JL624A", "JL625A"], "CX 8325 (core/agregação)"),
    { ...sw("2530-8", ["J9774A", "J9777A"], "Aruba 2530 8 portas", life([S.eos2530x8.id], { eos: "2021-05-31", note: "Fim de venda ou enquanto houver estoque. O aviso não traz data de fim de suporte." })), successors: [hpeTo("CX6000-12", "R8N89A")] },
    { ...sw("2530-24", ["J9773A", "J9776A"], "Aruba 2530 24 portas", L2530), successors: [hpeTo("CX6000-24", "R8N87A")] },
    { ...sw("2530-48", ["J9772A", "J9775A"], "Aruba 2530 48 portas", L2530), successors: [hpeTo("CX6000-48", "R8N85A")] },
    sw("2930F-24", ["JL253A", "JL255A", "JL259A", "JL261A"], "Aruba 2930F 24 portas", NO_NOTICE, "CX6100-24"),
    sw("2930F-48", ["JL254A", "JL256A", "JL260A", "JL262A"], "Aruba 2930F 48 portas", NO_NOTICE, "CX6100-48"),
    sw("2930F-8", ["JL258A"], "Aruba 2930F 8 portas", NO_NOTICE, "CX6100-12"),
    sw("2930M-24", ["JL319A", "JL320A"], "Aruba 2930M 24 portas", NO_NOTICE, "CX6200F-24"),
    sw("2930M-48", ["JL321A", "JL322A"], "Aruba 2930M 48 portas", NO_NOTICE, "CX6200F-48"),
    { ...sw("3810M-24", ["JL071A", "JL073A"], "Aruba 3810M 24 portas", L3810), successors: [hpeTo("CX6300M-24", "JL660A")] },
    { ...sw("3810M-48", ["JL072A", "JL074A"], "Aruba 3810M 48 portas", L3810), successors: [hpeTo("CX6300M-48", "JL661A")] },
    sw("5400R", ["J9821A", "J9822A"], "Aruba 5400R zl2 (chassi 5406R/5412R)", NO_NOTICE, "CX6300M-48"),
  ],
  rules: [
    { id: "ACX-01", name: "Assinatura por switch", description: "Cada switch gerenciado pelo Central consome uma assinatura Foundation ou Advanced, conforme a classe do switch.", sourceIds: [S.cx.id] },
    { id: "ACX-02", name: "ArubaOS-Switch para AOS-CX", description: "A linha 2530/2930/3810/5400R usa ArubaOS-Switch. A evolução é a família CX.", sourceIds: [S.cx.id, S.eol.id] },
  ],
  hints: { refresh: "Na troca de 2930/3810 para CX, conferir stacking (VSF/VSX), PoE e módulos de uplink." },
  sources: [S.cx, S.eol, S.eos2530, S.eos2530x8, S.eos3810, S.eos6200f],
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
