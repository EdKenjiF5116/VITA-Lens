import type { HardwareModel, Source } from "@/domain/types";
import { PORTFOLIO_DATE as D, defineFamily, feat, inLine, life, noDates, tier, to, years } from "./kit";

const src = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, accessedAt: D, official: true, note });

const S = {
  dcnOg: src("cisco-dcn-og", "Cisco Data Center Networking (DCN) Licensing Ordering Guide", "https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/nexus-dashboard/guide-c07-744361.html", "Licença por switch: DCN Essentials, Advantage ou Premier, assinatura de 3, 5 ou 7 anos pedida com o Nexus 9000."),
  nxLic: src("cisco-nexus-licensing", "Cisco Nexus Licensing Options Guide", "https://www.cisco.com/c/en/us/td/docs/switches/datacenter/licensing-options/cisco-nexus-licensing-options-guide.html", "Mesmos níveis para ACI e NX-OS. Perpétuo só existe no Advantage."),
  aciOg: src("cisco-aci-og", "Cisco Application Centric Infrastructure Ordering Guide", "https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/guide-c07-736255.html"),
  intersight: src("cisco-intersight-lic", "Cisco Intersight Licensing At a Glance", "https://www.cisco.com/c/en/us/products/collateral/computing/hybrid-cloud-operations/intersight-licensing-aag.html", "Dois níveis: Essentials e Advantage, por servidor."),
  intersightTiers: src("cisco-intersight-tiers", "Cisco Intersight Licenses (comparativo)", "https://www.cisco.com/site/us/en/products/computing/hybrid-cloud-operations/intersight-platform/licensing.html", "Essentials coleta dados a cada 10 minutos e guarda 90 dias; Advantage coleta a cada minuto e guarda 2 anos."),
  m4: src("eol-ucs-m4", "End-of-Sale and End-of-Life Announcement for the Cisco UCS C-Series (C220 M4, C240 M4, C460 M4)", "https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/eos-eol-notice-c51-741235.html"),
  m5: src("eol-ucs-m5-rack", "End-of-Sale and End-of-Life Announcement for the Cisco UCS M5 Rack Servers (EOL15060)", "https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/ucs-m5-rack-server-c220-c240-c480-eol.html", "Último pedido em 30/10/2023."),
  b200m5: src("eol-ucs-b200m5", "End-of-Sale and End-of-Life Announcement for the Cisco UCS M5 Blade Server (EOL15068)", "https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-b-series-blade-servers/ucs-m5-blade-server-b200-eol.html", "Último pedido em 30/10/2023. Migração para B200 M6 ou UCS X210c."),
  b200m6: src("eol-ucs-b200m6", "End-of-Sale and End-of-Life Announcement for the Cisco UCS B200 M6 Blade Server and UCS 5108 Chassis", "https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-b-series-blade-servers/ucs-b200-m6-5108-blade-server-chassis-eol.html", "Último pedido em 31/12/2025. Chassi 5108 migra para UCS X9508."),
};

/* ======================= Nexus / DCN ======================= */

const DCN = [S.dcnOg.id, S.nxLic.id];
const N9K = inLine([S.dcnOg.id], "Série Nexus 9000 em linha. Alguns modelos (EX, FX) já têm aviso próprio: conferir no CCW.");

export const ciscoNexus = defineFamily({
  vendor: "cisco",
  vendorName: "Cisco",
  id: "cisco-nexus-dcn",
  name: "Cisco Nexus (Data Center Networking)",
  technology: "Switches de data center Nexus 9000/3000 com NX-OS ou ACI",
  category: "datacenter",
  metric: "PER_DEVICE",
  unit: { singular: "switch", plural: "switches" },
  tiers: [tier("ess", "DCN Essentials", 1), tier("adv", "DCN Advantage", 2), tier("prem", "DCN Premier", 3)],
  features: [
    feat("nxos-base", "NX-OS/ACI: L2/L3, VXLAN EVPN, telemetria streaming e Nexus Dashboard Fabric Controller (LAN)", ["ess", "adv", "prem"], DCN),
    feat("nd-insights-basic", "Recursos selecionados do Nexus Dashboard Insights", ["ess", "adv", "prem"], DCN),
    feat("multisite", "Nexus Dashboard Orchestrator, ACI Multi-Site e remote leaf", ["adv", "prem"], DCN, { needsService: true }),
    feat("segmentation", "Segmentação avançada, PTP e recursos de escala do Advantage", ["adv", "prem"], DCN),
    feat("nd-insights-full", "Nexus Dashboard Insights completo (Day-2 Operations) e integração com Splunk", ["prem"], DCN),
  ],
  hardware: [
    ...[
      ["N9K-C93180YC-FX3", "48x 1/10/25G + 6x 40/100G"],
      ["N9K-C93108TC-FX3P", "48x 100M-10GBASE-T + 6x 40/100G"],
      ["N9K-C93360YC-FX2", "96x 1/10/25G + 12x 40/100G"],
      ["N9K-C9336C-FX2", "36x 40/100G"],
      ["N9K-C9348GC-FXP", "48x 100M/1G + 4x 10/25G + 2x 40/100G (gerência)"],
      ["N9K-C93600CD-GX", "28x 40/100G + 8x 400G"],
      ["N9K-C9364C-GX", "64x 40/100G"],
      ["N9K-C9332D-GX2B", "32x 400G"],
      ["N9K-C9408", "Chassi modular 4 slots"],
      ["N9K-C9508", "Chassi modular 8 slots"],
    ].map<HardwareModel>(([m, d]) => ({ model: m, skus: [m], description: `Nexus 9000 (${d})`, lifecycle: N9K })),
    { model: "N9K-C93180YC-EX", skus: ["N9K-C93180YC-EX"], description: "Nexus 93180YC-EX (geração EX)", lifecycle: noDates([S.dcnOg.id], "Geração EX com aviso de fim de venda. Datas não carregadas: conferir o aviso no CCW."), successors: [to("N9K-C93180YC-FX3")] },
    { model: "N9K-C93108TC-EX", skus: ["N9K-C93108TC-EX"], description: "Nexus 93108TC-EX (geração EX)", lifecycle: noDates([S.dcnOg.id], "Geração EX com aviso de fim de venda. Datas não carregadas: conferir o aviso no CCW."), successors: [to("N9K-C93108TC-FX3P")] },
    { model: "N3K-C3172PQ", skus: ["N3K-C3172PQ-10GE"], description: "Nexus 3172PQ", lifecycle: noDates([S.nxLic.id], "Linha antiga. Conferir o aviso de fim de vida."), successors: [to("N9K-C93180YC-FX3")] },
    { model: "N5K-C5672UP", skus: ["N5K-C5672UP"], description: "Nexus 5672UP", lifecycle: noDates([S.nxLic.id], "Linha Nexus 5600 fora de venda. Conferir o aviso de fim de vida."), successors: [to("N9K-C93180YC-FX3")] },
    { model: "N7K-C7009", skus: ["N7K-C7009"], description: "Nexus 7009", lifecycle: noDates([S.nxLic.id], "Linha Nexus 7000 fora de venda. Conferir o aviso de fim de vida."), successors: [to("N9K-C9508")] },
  ],
  parseSku: (sku) => {
    const n9k = /^N9K-C9\d{3,4}/.exec(sku);
    if (n9k) return { vendor: "cisco", familyId: "cisco-nexus-dcn", sku, category: "HARDWARE", kind: "hardware", model: sku.replace(/=$/, ""), description: `Nexus ${sku}`, status: "draft", sourceIds: [S.dcnOg.id] };
    const lic = /^(?:DCN|ACI|NXOS|NX-OS)-(ESS|ADV|AD|PRE|PREM|PR)-.*?(\d)Y$/.exec(sku);
    if (lic) {
      const tierId = lic[1].startsWith("E") ? "ess" : lic[1].startsWith("A") ? "adv" : "prem";
      return { vendor: "cisco", familyId: "cisco-nexus-dcn", sku, category: "SUBSCRIPTION", kind: "base", tierId, termMonths: Number(lic[2]) * 12, description: `Assinatura DCN ${{ ess: "Essentials", adv: "Advantage", prem: "Premier" }[tierId]}, ${years(Number(lic[2]) * 12)}`, status: "draft", sourceIds: DCN };
    }
    return null;
  },
  supportedTerms: [36, 60, 84],
  rules: [
    { id: "DCN-01", name: "Uma licença por switch", description: "As licenças DCN são por equipamento, com assinatura de 3, 5 ou 7 anos pedida junto com o Nexus 9000.", sourceIds: [S.dcnOg.id] },
    { id: "DCN-02", name: "Níveis aninhados", description: "Premier inclui Advantage, que inclui Essentials. Perpétuo só existe no Advantage. Na renovação dá para trocar de nível.", sourceIds: [S.nxLic.id] },
    { id: "DCN-03", name: "Insights completo exige Premier", description: "Nexus Dashboard Insights completo vem no Premier ou no add-on Day-2 Operations para quem tem Essentials ou Advantage.", sourceIds: [S.dcnOg.id] },
  ],
  hints: {
    downgrade: "Antes de descer de Premier para Advantage, conferir se o Nexus Dashboard Insights é usado em operação.",
    refresh: "Nexus 5000/7000 e 3000 antigos migram para Nexus 9000. A troca muda o licenciamento para DCN por switch.",
  },
  sources: [S.dcnOg, S.nxLic, S.aciOg],
  status: "draft",
  notes: ["SKUs de assinatura DCN reconhecidos por padrão e em rascunho até conferir no guia de pedidos."],
});

/* ======================= UCS e Intersight ======================= */

const IS = [S.intersight.id, S.intersightTiers.id];
const L_M5 = life([S.m5.id], { eos: "2023-10-30", note: "Fim de suporte: consultar o aviso EOL15060." });
const L_B200M5 = life([S.b200m5.id], { eos: "2023-10-30", note: "Fim de suporte: consultar o aviso EOL15068." });
const L_B200M6 = life([S.b200m6.id], { eos: "2025-12-31", note: "Fim de suporte: consultar o aviso." });
const L_M4 = life([S.m4.id], { eos: "2019-02-14", note: "Fim de suporte: consultar o aviso." });
const UCS_NEW = inLine(IS, "Geração atual (M7/M8 e UCS X-Series).");

export const ciscoUcs = defineFamily({
  vendor: "cisco",
  vendorName: "Cisco",
  id: "cisco-ucs-intersight",
  name: "Cisco UCS e Intersight",
  technology: "Servidores UCS (C-Series, B-Series, X-Series) com gerência Intersight",
  category: "datacenter",
  line: "cisco-ucs",
  metric: "PER_DEVICE",
  unit: { singular: "servidor", plural: "servidores" },
  tiers: [tier("ess", "Intersight Essentials", 1), tier("adv", "Intersight Advantage", 2)],
  features: [
    feat("inventory", "Inventário, firmware, perfis e políticas de servidor UCS", ["ess", "adv"], IS),
    feat("advisories", "Alertas de security advisories, field notices e suporte proativo (RMA, logs)", ["ess", "adv"], IS),
    feat("orchestration", "Orquestração de workflows, automação de terceiros e Cloud Orchestrator", ["adv"], IS),
    feat("third-party", "Gerência de servidores de terceiros (Dell, HPE via Redfish) e storage de terceiros", ["adv"], IS),
    feat("virtualization", "Inventário e gestão de virtualização, FlexPod e Nutanix", ["adv"], IS, { needsService: true }),
    feat("os-deploy", "Instalação de sistema operacional com Stack Automation by Quali", ["adv"], IS),
  ],
  hardware: [
    { model: "C220-M4", skus: ["UCSC-C220-M4S", "UCSC-C220-M4L"], description: "UCS C220 M4", lifecycle: L_M4, successors: [to("C220-M7", "UCSC-C220-M7S")] },
    { model: "C240-M4", skus: ["UCSC-C240-M4SX", "UCSC-C240-M4L"], description: "UCS C240 M4", lifecycle: L_M4, successors: [to("C240-M7", "UCSC-C240-M7SX")] },
    { model: "C220-M5", skus: ["UCSC-C220-M5SX", "UCSC-C220-M5L", "UCSC-C220-M5SN"], description: "UCS C220 M5", lifecycle: L_M5, successors: [to("C220-M7", "UCSC-C220-M7S", "A Cisco indica a linha M6/M7 no aviso.", "validated")] },
    { model: "C240-M5", skus: ["UCSC-C240-M5SX", "UCSC-C240-M5L", "UCSC-C240-M5SN"], description: "UCS C240 M5", lifecycle: L_M5, successors: [to("C240-M7", "UCSC-C240-M7SX", "A Cisco indica a linha M6/M7 no aviso.", "validated")] },
    { model: "B200-M5", skus: ["UCSB-B200-M5", "UCSB-B200-M5-U"], description: "UCS B200 M5 (blade)", lifecycle: L_B200M5, successors: [to("X210C-M7", "UCSX-210C-M7", "A Cisco indica B200 M6 ou UCS X210c no aviso.", "validated")] },
    { model: "B200-M6", skus: ["UCSB-B200-M6", "UCSB-B200-M6-U"], description: "UCS B200 M6 (blade)", lifecycle: L_B200M6, successors: [to("X210C-M7", "UCSX-210C-M7")] },
    { model: "C480-M5", skus: ["UCSC-C480-M5"], description: "UCS C480 M5", lifecycle: L_M5, successors: [to("C240-M7", "UCSC-C240-M7SX")] },
    { model: "C125-M5", skus: ["UCSC-C125"], description: "UCS C125 M5 (AMD, C4200)", lifecycle: noDates(IS) },
    { model: "C225-M6", skus: ["UCSC-C225-M6S", "UCSC-C225-M6N"], description: "UCS C225 M6 (AMD)", lifecycle: noDates(IS), successors: [to("C225-M8", "UCSC-C225-M8S")] },
    { model: "C245-M6", skus: ["UCSC-C245-M6SX"], description: "UCS C245 M6 (AMD)", lifecycle: noDates(IS), successors: [to("C245-M8", "UCSC-C245-M8SX")] },
    { model: "C225-M8", skus: ["UCSC-C225-M8S", "UCSC-C225-M8N"], description: "UCS C225 M8 (AMD)", lifecycle: UCS_NEW },
    { model: "C245-M8", skus: ["UCSC-C245-M8SX"], description: "UCS C245 M8 (AMD)", lifecycle: UCS_NEW },
    { model: "B480-M5", skus: ["UCSB-B480-M5"], description: "UCS B480 M5 (blade 4 sockets)", lifecycle: noDates([S.b200m5.id], "Linha B-Series M5. Conferir o aviso de fim de vida."), successors: [to("X410C-M7", "UCSX-410C-M7")] },
    { model: "X410C-M7", skus: ["UCSX-410C-M7"], description: "UCS X410c M7 (4 sockets)", lifecycle: UCS_NEW },
    { model: "X215C-M8", skus: ["UCSX-215C-M8"], description: "UCS X215c M8 (AMD)", lifecycle: UCS_NEW },
    { model: "C220-M6", skus: ["UCSC-C220-M6S", "UCSC-C220-M6N"], description: "UCS C220 M6", lifecycle: noDates(IS) },
    { model: "C240-M6", skus: ["UCSC-C240-M6SX", "UCSC-C240-M6L"], description: "UCS C240 M6", lifecycle: noDates(IS) },
    { model: "C220-M7", skus: ["UCSC-C220-M7S", "UCSC-C220-M7N"], description: "UCS C220 M7", lifecycle: UCS_NEW },
    { model: "C240-M7", skus: ["UCSC-C240-M7SX", "UCSC-C240-M7SN"], description: "UCS C240 M7", lifecycle: UCS_NEW },
    { model: "C220-M8", skus: ["UCSC-C220-M8S", "UCSC-C220-M8E3S"], description: "UCS C220 M8", lifecycle: UCS_NEW },
    { model: "C240-M8", skus: ["UCSC-C240-M8SX", "UCSC-C240-M8E3S"], description: "UCS C240 M8", lifecycle: UCS_NEW },
    { model: "X210C-M7", skus: ["UCSX-210C-M7"], description: "UCS X210c M7 (nó de computação)", lifecycle: UCS_NEW },
    { model: "X210C-M8", skus: ["UCSX-210C-M8"], description: "UCS X210c M8 (nó de computação)", lifecycle: UCS_NEW },
  ],
  parseSku: (sku) => {
    const m = /^DC-MGT-(?:IS-)?SAAS-(EST|ES|ADV|AD|ESS)-?C?$/.exec(sku);
    if (!m) return null;
    const tierId = m[1].startsWith("A") ? "adv" : "ess";
    return { vendor: "cisco", familyId: "cisco-ucs-intersight", sku, category: "SUBSCRIPTION", kind: "base", tierId, description: `Intersight ${tierId === "adv" ? "Advantage" : "Essentials"} por servidor`, status: "draft", sourceIds: IS };
  },
  rules: [
    { id: "UCS-01", name: "Intersight por servidor", description: "Intersight é licenciado por servidor gerenciado, em Essentials ou Advantage.", sourceIds: [S.intersight.id] },
    { id: "UCS-02", name: "M5 fora de venda", description: "UCS C220/C240/C480 M5 e B200 M5 saíram de venda em 30/10/2023. B200 M6 e o chassi 5108 saíram em 31/12/2025 (o chassi migra para o UCS X9508).", sourceIds: [S.m5.id, S.b200m5.id, S.b200m6.id] },
  ],
  hints: {
    downgrade: "Advantage só se justifica com orquestração, servidores de terceiros ou gestão de virtualização em uso.",
    refresh: "Servidores M4/M5 e a linha B-Series migram para M7/M8 e UCS X-Series. Avaliar o impacto em licenças de VMware e sistemas operacionais.",
  },
  sources: [S.intersight, S.intersightTiers, S.m4, S.m5, S.b200m5, S.b200m6],
  status: "draft",
  activeHelp: "Servidores em produção gerenciados pelo Intersight.",
  notes: ["HyperFlex está fora de venda. Clusters HyperFlex entram aqui como servidores UCS, com refresh a avaliar caso a caso."],
});
