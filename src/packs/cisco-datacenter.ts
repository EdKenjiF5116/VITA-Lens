import type { HardwareModel, Source } from "@/domain/types";
import { PORTFOLIO_DATE as D, defineFamily, feat, inLine, life, noDates, tier, to, years } from "./kit";

const src = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, accessedAt: D, official: true, note });
/** Data da conferência na rotina de catálogo. */
const R13 = "2026-12-13";

const S = {
  dcnOg: src("cisco-dcn-og", "Cisco Data Center Networking (DCN) Licensing Ordering Guide", "https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/nexus-dashboard/guide-c07-744361.html", "Licença por switch: DCN Essentials, Advantage ou Premier, assinatura de 3, 5 ou 7 anos pedida com o Nexus 9000."),
  nxLic: src("cisco-nexus-licensing", "Cisco Nexus Licensing Options Guide", "https://www.cisco.com/c/en/us/td/docs/switches/datacenter/licensing-options/cisco-nexus-licensing-options-guide.html", "Mesmos níveis para ACI e NX-OS. Perpétuo só existe no Advantage."),
  aciOg: src("cisco-aci-og", "Cisco Application Centric Infrastructure Ordering Guide", "https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/guide-c07-736255.html"),
  intersight: src("cisco-intersight-lic", "Cisco Intersight Licensing At a Glance", "https://www.cisco.com/c/en/us/products/collateral/computing/hybrid-cloud-operations/intersight-licensing-aag.html", "Dois níveis: Essentials e Advantage, por servidor."),
  intersightTiers: src("cisco-intersight-tiers", "Cisco Intersight Licenses (comparativo)", "https://www.cisco.com/site/us/en/products/computing/hybrid-cloud-operations/intersight-platform/licensing.html", "Essentials coleta dados a cada 10 minutos e guarda 90 dias; Advantage coleta a cada minuto e guarda 2 anos."),
  m4: { ...src("eol-ucs-m4", "End-of-Sale and End-of-Life Announcement for the Cisco UCS C-Series (C220 M4, C240 M4, C460 M4) (EOL12709)", "https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/eos-eol-notice-c51-741235.html", "Anúncio em 16/08/2018, último pedido em 14/02/2019, última renovação em 12/05/2023, fim de suporte em 29/02/2024."), accessedAt: R13 },
  m5: { ...src("eol-ucs-m5-rack", "End-of-Sale and End-of-Life Announcement for the Cisco UCS M5 Rack Servers (EOL15060)", "https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/ucs-m5-rack-server-c220-c240-c480-eol.html", "Anúncio em 01/05/2023, último pedido em 30/10/2023, última renovação em 25/01/2028, fim de suporte em 31/10/2028."), accessedAt: R13 },
  b200m5: { ...src("eol-ucs-b200m5", "End-of-Sale and End-of-Life Announcement for the Cisco UCS M5 Blade Server (EOL15068)", "https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-b-series-blade-servers/ucs-m5-blade-server-b200-eol.html", "Anúncio em 01/05/2023, último pedido em 30/10/2023, última renovação em 25/01/2028, fim de suporte em 31/10/2028. Migração para B200 M6 ou UCS X210c M6/M7."), accessedAt: R13 },
  b200m6: { ...src("eol-ucs-b200m6", "End-of-Sale and End-of-Life Announcement for the Cisco UCS B200 M6 Blade Server and UCS 5108 Chassis (EOL15630, emendado)", "https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-b-series-blade-servers/ucs-b200-m6-5108-blade-server-chassis-eol.html", "Anúncio em 02/04/2025, último pedido em 31/12/2025, última renovação em 31/03/2030, fim de suporte em 31/12/2030. B200 M6 migra para UCSX-210C-M7 ou M8; chassi 5108 para UCS X9508."), accessedAt: R13 },
  c125: { ...src("eol-ucs-c125", "End-of-Sale and End-of-Life Announcement for the Cisco UCS C4200 Series Rack Server Chassis and C125 Rack Server Node (EOL15460, emendado)", "https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/ucs-c4200-chassis-c125-rack-ser-node-eol.html", "Anúncio em 05/08/2024, último pedido em 03/02/2025, última renovação em 01/05/2029, fim de suporte em 28/02/2030. Sem substituto."), accessedAt: R13 },
  c2x5m6: { ...src("eol-ucs-c225-c245-m6", "End-of-Sale and End-of-Life Announcement for the Cisco UCS C225 M6 and C245 M6 Rack Servers (EOL15816)", "https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/ucs-c225m6-c245m6-rack-servers-eol.html", "Anúncio em 18/12/2025, último pedido em 18/06/2026, última renovação em 13/09/2030, fim de suporte em 30/06/2031. Substitutos C225 M8 e C245 M8."), accessedAt: R13 },
  c2x0m6: { ...src("eol-ucs-c220-c240-m6", "End-of-Sale and End-of-Life Announcement for the Cisco UCS C220 M6 and C240 M6 Rack Servers (EOL15631, emendado)", "https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/ucs-c220-m6-c240-rack-server-eol.html", "Anúncio em 02/04/2025, último pedido em 29/09/2025, última renovação em 25/12/2029, fim de suporte em 30/09/2030. Substitutos M8 (e M7 para C220-M6N e C240-M6SN)."), accessedAt: R13 },
  b480m5: { ...src("eol-ucs-b480m5", "End-of-Sale and End-of-Life Announcement for the Cisco UCS M5 Blade Server (B480 M5) (EOL15230)", "https://www.cisco.com/c/en/us/products/servers-unified-computing/ucs-b-series-blade-servers/ucs-m5-blade-server-b480-eol.html", "Anúncio em 30/11/2023, último pedido em 30/05/2024, última renovação em 25/08/2028, fim de suporte em 31/05/2029. Substituto UCSX-410C-M7."), accessedAt: R13 },
};

/* ======================= Nexus / DCN ======================= */

/* Avisos de fim de venda do Nexus conferidos em cisco.com na rotina de catálogo de 18/12/2026. */
const R18 = "2026-12-18";
const NX = {
  ex: { ...src("eol-n9k-93180yc-93108tc-ex", "End-of-Sale and End-of-Life Announcement for the Cisco N9K-C93180YC-EX and Cisco N9K-C93108TC-EX (EOL14472, emendado)", "https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/n9k-c93180yc-c93108tc-ex-eol.html", "Anúncio em 09/08/2021, último pedido em 09/08/2022, fim das correções de vulnerabilidade em 08/08/2025, última renovação em 07/11/2026, fim de suporte em 31/08/2027. N9K-C93180YC-EX vai para N9K-C93180YC-FX3 e N9K-C93108TC-EX para N9K-C93108TC-FX3P."), accessedAt: R18 },
  n3172: { ...src("eol-n3k-3172pq", "End-of-Sale and End-of-Life Announcement for the Cisco Nexus N3K-C3172PQ and N3K-C3172PQ-XL Switches (EOL13776, emendado)", "https://www.cisco.com/c/en/us/products/collateral/switches/nexus-3000-series-switches/eos-eol-notice-c51-2353526.html", "Anúncio em 25/02/2021, último pedido em 25/02/2022, fim das correções de vulnerabilidade em 24/02/2025, última renovação em 26/05/2026, fim de suporte em 28/02/2027. Todos os PIDs migram para N9K-C93180YC-FX3."), accessedAt: R18 },
  n7009: { ...src("eol-n7k-c7009", "End-of-Sale and End-of-Life Announcement for the Cisco Nexus N7K-C7009 Switches (EOL13785, emendado)", "https://www.cisco.com/c/en/us/products/collateral/switches/nexus-7000-series-switches/eos-eol-notice-c51-2356763.pdf", "Anúncio em 28/02/2021, último pedido em 28/02/2022, última renovação em 29/05/2026, fim das correções de vulnerabilidade e fim de suporte em 28/02/2027. O chassi N7K-C7009 migra para N9K-C9508."), accessedAt: R18 },
  n9500acc: { ...src("eol-n9500-fm-fans-sups", "End-of-Sale and End-of-Life Announcement for the Cisco N9500 Cloud-scale Fabric Modules, Fans, SUPs (EOL15935, emendado)", "https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/n9500-cloud-fabric-modules-fans-sups-eol.html", "Anúncio em 31/07/2026, último pedido em 31/07/2027, fim de suporte em 31/07/2032. Cobre N9K-C9508-FAN (vai para N9K-C9508-FAN2), N9K-C9508-FM-E2 (vai para N9K-C9508-FM-G) e N9K-SUP-A+ (vai para N9K-SUP-B+). O chassi N9K-C9508 não está no aviso."), accessedAt: R18 },
  n5kSeries: { ...src("cisco-nexus-5000-series-support", "Cisco Nexus 5000 Series Switches (página de suporte da série)", "https://www.cisco.com/c/en/us/support/switches/nexus-5000-series-switches/series.html", "Série com fim de venda em 05/05/2021 e status End of Support. Na lista de modelos: Nexus 5672UP com fim de suporte em 31/08/2026 e 5672UP-16G em 31/05/2026. Nenhum aviso da lista do Nexus 5000 cita o hardware N5K-C5672UP (só bundles e NX-OS)."), accessedAt: "2026-12-19" },
};
/* Avisos de UCS conferidos em cisco.com na rotina de catálogo de 24/12/2026. */
const UCS24 = {
  azureLocal: { ...src("eol-ucs-compute-azure-local-bundles", "End-of-Sale and End-of-Life Announcement for the Cisco Compute and Azure Local Bundles (EOL15959)", "https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/compute-azure-local-bundles-eol.html", "Anúncio em 24/07/2026, fim de venda do hardware em 24/10/2026, última entrega em 24/01/2027. Cobre só os bundles UCS-MAH-B00R00-M6 (Azure Stack MX HCI), UCS-MAN-S71A2T0V0 (nó C240 M7SN) e UCS-MAN-S72A2T0V0 (nó C220 M7SN), não os servidores avulsos. Sem substituto direto."), accessedAt: "2026-12-24" },
  accessories: { ...src("eol-ucs-ucsx-hci-accessories-15930", "End-of-Sale and End-of-Life Announcement for the Cisco Select UCS, UCSX and HCI accessories (EOL15930, emendado)", "https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/select-ucs-ucsx-hci-accessories-eol15930.html", "Anúncio em 23/06/2026, fim de venda dos acessórios em 22/09/2026, última entrega em 22/12/2026. Só acessórios (memórias, fontes, ventiladores, kits); nenhum servidor inteiro."), accessedAt: "2026-12-24" },
};
/* Avisos conferidos em cisco.com na rotina de catálogo de 21/12/2026. */
const R21 = "2026-12-21";
const NX21 = {
  fx: { ...src("eol-n9k-93180yc-93108tc-fx", "End-of-Sale and End-of-Life Announcement for the Cisco Nexus C93180YC-FX and C93108TC-FX Fixed Switches (EOL15110, emendado)", "https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/nexus-c93180yc-fx-c93108tc-fx-fixed-switches-eol.html", "Anúncio em 01/08/2023, último pedido em 31/07/2024, última entrega em 30/10/2024, fim das versões de manutenção em 31/07/2027, última renovação em 29/10/2028, fim das correções de vulnerabilidade e fim de suporte em 31/07/2029. N9K-C93180YC-FX vai para N9K-C93180YC-FX3 e N9K-C93108TC-FX para N9K-C93108TC-FX3P; as variantes -24 vão para as versões FX3H; bundles -B e -A sem substituto."), accessedAt: R21 },
  c9516: { ...src("eol-n9500-16-slot-chassis", "End-of-Sale and End-of-Life Announcement for the Cisco N9500 Cloud-scale 16-slot Chassis and Components (EOL15936)", "https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/n9500-cloud-16-slot-chassis-comp-eol.html", "Anúncio em 31/07/2026, último pedido em 29/01/2027, última entrega em 29/04/2027, fim das versões de manutenção em 29/01/2028, última renovação em 26/04/2031, fim de suporte em 31/01/2032. Cobre o N9K-C9516 e componentes (bundles, ventiladores, fabric modules). Sem substituto no momento. Não cobre o N9K-C9508 nem o N9K-C9408."), accessedAt: R21 },
  list: { ...src("cisco-nexus-9000-eos-list", "Cisco Nexus 9000 Series Switches: End-of-Life and End-of-Sale Notices", "https://www.cisco.com/c/en/us/products/switches/nexus-9000-series-switches/eos-eol-notice-listing.html", "Avisos de 2025 e 2026: N9K-C92348GC-X (03/03/2025), linha N9500 Cloud-scale (chassi de 16 slots, line cards, fabric modules, ventiladores e supervisoras, julho e agosto de 2026), N9500-R, CiscoONE legado e NX-OS 9.3(16). Nenhum cobre os modelos FX2, FX3, FXP, GX, GX2B, o N9K-C9408 ou o chassi N9K-C9508."), accessedAt: R21 },
};
/* Avisos conferidos em cisco.com na rotina de catálogo de 30/12/2026. */
const R30 = "2026-12-30";
const NX30 = {
  n92348: { ...src("eol-n9k-c92348gc-x", "End-of-Sale and End-of-Life Announcement for the Cisco Nexus N9K-C92348GC-X Fixed Switch (EOL15575, emendado)", "https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/nexus-n9k-c92348gc-x-fixed-switch-eol.html", "Anúncio em 03/03/2025, último pedido em 01/09/2025, última entrega em 30/11/2025, fim das versões de manutenção, da análise de falhas e de novos contratos em 01/09/2026, última renovação em 27/11/2029, fim das correções de vulnerabilidade e fim de suporte em 31/08/2030. N9K-C92348GC-X vai para N9K-C92348GC-FX3; as fontes NXA-PHV-500W não têm substituto."), accessedAt: R30 },
  nxos9316: { ...src("eol-nxos-9-3-16", "End-of-Sale and End-of-Life Announcement for the Cisco Nexus 3000/9000 Releases 9.3(16)", "https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/nexus-3000-9000-releases-9-3-16-eol.html", "Anúncio em 07/04/2026 (atualizado em 11/05/2026). Fim de venda, última entrega e fim das versões de manutenção em 07/04/2026; último dia de suporte em 31/12/2027. Sem release substituto indicado. A data de fim das correções de vulnerabilidade impressa no aviso (31/08/2025) é anterior ao anúncio e não foi usada."), accessedAt: R30 },
  series: { ...src("cisco-nexus-9000-series-support", "Cisco Nexus 9000 Series Switches (página de suporte da série)", "https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/series.html", "Série Available. Avisos de 2026: N9500-R fabric modules e line cards (atualizado em 11/12/2026), N9500 Cloud-scale fabric modules, ventiladores e supervisoras (04/08/2026), line cards, chassi de 16 slots e line card X9732C-FX (31/07/2026), CiscoONE legado (09/06/2026) e NX-OS 9.3(16) (11/05/2026). Nenhum cita N9K-C93180YC-FX3, N9K-C93108TC-FX3P, N9K-C93360YC-FX2, N9K-C9336C-FX2, N9K-C9348GC-FXP, N9K-C93600CD-GX, N9K-C9364C-GX, N9K-C9332D-GX2B, N9K-C9408, N9K-C9508 ou N9K-C92348GC-FX3. Avisos de campo de 2026 (não são fim de venda): FN74406 (N9K-C93108TC-FX3, 04/11/2026), FN74095 (FX3P e FX3H, 17/06/2026)."), accessedAt: R30 },
  model92348: { ...src("cisco-nexus-92348gc-x-model", "Cisco Nexus 92348GC-X Switch (página de suporte do modelo)", "https://www.cisco.com/c/en/us/support/switches/nexus-92348gc-x-switch/model.html", "Status End of Sale: fim de venda em 01/09/2025 e fim de suporte em 31/08/2030."), accessedAt: R30 },
};
const NX_FX = life([NX21.fx.id], { ann: "2023-08-01", eos: "2024-07-31", lr: "2028-10-29", eost: "2029-07-31", note: "Aviso EOL15110. Última entrega em 30/10/2024; fim das versões de manutenção em 31/07/2027; fim das correções de vulnerabilidade em 31/07/2029. A variante -24 migra para a versão FX3H." });
const NX_EX = life([NX.ex.id], { ann: "2021-08-09", eos: "2022-08-09", lr: "2026-11-07", eost: "2027-08-31", note: "Aviso EOL14472. Fim das correções de vulnerabilidade em 08/08/2025; última renovação em 07/11/2026." });

const DCN = [S.dcnOg.id, S.nxLic.id];
const N9K = inLine([S.dcnOg.id, NX21.list.id], "Série Nexus 9000 em linha, sem aviso de fim de venda na lista do Nexus 9000 (dez/2026). As gerações EX e FX já têm aviso próprio.");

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
      ["N9K-C92348GC-FX3", "48x 100M/1G + 4x 10/25G + 2x 40/100G (gerência)"],
      ["N9K-C93600CD-GX", "28x 40/100G + 8x 400G"],
      ["N9K-C9364C-GX", "64x 40/100G"],
      ["N9K-C9332D-GX2B", "32x 400G"],
      ["N9K-C9408", "Chassi modular 4 slots"],
      ["N9K-C9508", "Chassi modular 8 slots"],
    ].map<HardwareModel>(([m, d]) => ({
      model: m,
      skus: [m],
      description: `Nexus 9000 (${d})`,
      lifecycle:
        m === "N9K-C9508"
          ? inLine([S.dcnOg.id, NX.n9500acc.id, NX21.list.id], "Chassi sem aviso de fim de venda (dez/2026); o aviso EOL15936 de 31/07/2026 cobre só o chassi de 16 slots (N9K-C9516). O aviso EOL15935 encerra a venda de ventiladores, fabric modules FM-E2 e da supervisora SUP-A+ em 31/07/2027 (substitutos FAN2, FM-G e SUP-B+).")
          : m === "N9K-C92348GC-FX3"
            ? inLine([NX30.series.id, NX30.n92348.id], "Em linha: substituto do N9K-C92348GC-X no aviso EOL15575; nenhum aviso da série Nexus 9000 o cita (dez/2026).")
            : N9K,
    })),
    { model: "N9K-C92348GC-X", skus: ["N9K-C92348GC-X"], description: "Nexus 92348GC-X (48x 100M/1G + 4x 10/25G + 2x 40/100G, gerência)", lifecycle: life([NX30.n92348.id, NX30.model92348.id], { ann: "2025-03-03", eos: "2025-09-01", lr: "2029-11-27", eost: "2030-08-31", note: "Aviso EOL15575. Última entrega em 30/11/2025; fim das versões de manutenção e de novos contratos em 01/09/2026; fim das correções de vulnerabilidade em 31/08/2030." }), successors: [to("N9K-C92348GC-FX3", "N9K-C92348GC-FX3", "Migração indicada no aviso EOL15575.", "validated")] },
    { model: "N9K-C93180YC-FX", skus: ["N9K-C93180YC-FX"], description: "Nexus 93180YC-FX (geração FX)", lifecycle: NX_FX, successors: [to("N9K-C93180YC-FX3", "N9K-C93180YC-FX3", "Migração indicada no aviso EOL15110.", "validated")] },
    { model: "N9K-C93108TC-FX", skus: ["N9K-C93108TC-FX"], description: "Nexus 93108TC-FX (geração FX)", lifecycle: NX_FX, successors: [to("N9K-C93108TC-FX3P", "N9K-C93108TC-FX3P", "Migração indicada no aviso EOL15110.", "validated")] },
    { model: "N9K-C9516", skus: ["N9K-C9516"], description: "Nexus 9516 (chassi modular 16 slots)", lifecycle: life([NX21.c9516.id], { ann: "2026-07-31", eos: "2027-01-29", lr: "2031-04-26", eost: "2032-01-31", note: "Aviso EOL15936 (chassi de 16 slots e componentes). Última entrega em 29/04/2027; fim das versões de manutenção em 29/01/2028. A Cisco não indica substituto no momento." }) },
    { model: "N9K-C93180YC-EX", skus: ["N9K-C93180YC-EX"], description: "Nexus 93180YC-EX (geração EX)", lifecycle: NX_EX, successors: [to("N9K-C93180YC-FX3", "N9K-C93180YC-FX3", "Migração indicada no aviso EOL14472.", "validated")] },
    { model: "N9K-C93108TC-EX", skus: ["N9K-C93108TC-EX"], description: "Nexus 93108TC-EX (geração EX)", lifecycle: NX_EX, successors: [to("N9K-C93108TC-FX3P", "N9K-C93108TC-FX3P", "Migração indicada no aviso EOL14472.", "validated")] },
    { model: "N3K-C3172PQ", skus: ["N3K-C3172PQ-10GE"], description: "Nexus 3172PQ", lifecycle: life([NX.n3172.id], { ann: "2021-02-25", eos: "2022-02-25", lr: "2026-05-26", eost: "2027-02-28", note: "Aviso EOL13776 (inclui o 3172PQ-XL). Fim das correções de vulnerabilidade em 24/02/2025." }), successors: [to("N9K-C93180YC-FX3", "N9K-C93180YC-FX3", "Migração indicada no aviso EOL13776.", "validated")] },
    { model: "N5K-C5672UP", skus: ["N5K-C5672UP"], description: "Nexus 5672UP", lifecycle: life([NX.n5kSeries.id], { eost: "2026-08-31", note: "Fim de suporte em 31/08/2026 pela página de suporte da série (já passou); o 5672UP-16G terminou em 31/05/2026. Sem aviso de fim de venda próprio do modelo: a série saiu de venda em 05/05/2021." }), successors: [to("N9K-C93180YC-FX3")] },
    { model: "N7K-C7009", skus: ["N7K-C7009"], description: "Nexus 7009", lifecycle: life([NX.n7009.id], { ann: "2021-02-28", eos: "2022-02-28", lr: "2026-05-29", eost: "2027-02-28", note: "Aviso EOL13785 (chassi de 9 slots)." }), successors: [to("N9K-C9508", "N9K-C9508", "Migração do chassi indicada no aviso EOL13785. Bundles e kits seguem a seção de migração do aviso.", "validated")] },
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
    { id: "DCN-04", name: "NX-OS 9.3(16) fora de venda", description: "O NX-OS 9.3(16) para Nexus 3000 e 9000 saiu de venda e de manutenção em 07/04/2026, com último dia de suporte em 31/12/2027 e sem release substituto indicado no aviso. Na renovação, planejar a atualização para um trem de NX-OS suportado.", sourceIds: [NX30.nxos9316.id] },
  ],
  hints: {
    downgrade: "Antes de descer de Premier para Advantage, conferir se o Nexus Dashboard Insights é usado em operação.",
    refresh: "Nexus 5000/7000 e 3000 antigos migram para Nexus 9000. A troca muda o licenciamento para DCN por switch.",
  },
  sources: [S.dcnOg, S.nxLic, S.aciOg, NX.ex, NX.n3172, NX.n7009, NX.n9500acc, NX.n5kSeries, NX21.fx, NX21.c9516, NX21.list, NX30.n92348, NX30.nxos9316, NX30.series, NX30.model92348],
  status: "draft",
  notes: ["SKUs de assinatura DCN reconhecidos por padrão e em rascunho até conferir no guia de pedidos."],
});

/* ======================= UCS e Intersight ======================= */

const IS = [S.intersight.id, S.intersightTiers.id];
const L_M5 = life([S.m5.id], { ann: "2023-05-01", eos: "2023-10-30", lr: "2028-01-25", eost: "2028-10-31", note: "Aviso EOL15060." });
const L_B200M5 = life([S.b200m5.id], { ann: "2023-05-01", eos: "2023-10-30", lr: "2028-01-25", eost: "2028-10-31", note: "Aviso EOL15068." });
const L_B200M6 = life([S.b200m6.id], { ann: "2025-04-02", eos: "2025-12-31", lr: "2030-03-31", eost: "2030-12-31", note: "Aviso EOL15630." });
const L_M4 = life([S.m4.id], { ann: "2018-08-16", eos: "2019-02-14", lr: "2023-05-12", eost: "2024-02-29", note: "Aviso EOL12709. Suporte encerrado." });
const L_C2X5M6 = life([S.c2x5m6.id], { ann: "2025-12-18", eos: "2026-06-18", lr: "2030-09-13", eost: "2031-06-30", note: "Aviso EOL15816." });
const L_C2X0M6 = life([S.c2x0m6.id], { ann: "2025-04-02", eos: "2025-09-29", lr: "2029-12-25", eost: "2030-09-30", note: "Aviso EOL15631." });
const okU = (model: string, sku: string, note = "Migração indicada no aviso de fim de venda da Cisco.") => to(model, sku, note, "validated");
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
    { model: "B200-M6", skus: ["UCSB-B200-M6", "UCSB-B200-M6-U"], description: "UCS B200 M6 (blade)", lifecycle: L_B200M6, successors: [okU("X210C-M7", "UCSX-210C-M7", "O aviso indica UCSX-210C-M7 ou UCSX-210C-M8.")] },
    { model: "C480-M5", skus: ["UCSC-C480-M5"], description: "UCS C480 M5", lifecycle: L_M5, successors: [to("C240-M7", "UCSC-C240-M7SX")] },
    { model: "C125-M5", skus: ["UCSC-C125"], description: "UCS C125 M5 (AMD, C4200)", lifecycle: life([S.c125.id], { ann: "2024-08-05", eos: "2025-02-03", lr: "2029-05-01", eost: "2030-02-28", note: "Aviso EOL15460. A Cisco não indica substituto." }) },
    { model: "C225-M6", skus: ["UCSC-C225-M6S", "UCSC-C225-M6N"], description: "UCS C225 M6 (AMD)", lifecycle: L_C2X5M6, successors: [okU("C225-M8", "UCSC-C225-M8S", "Migração indicada no aviso (C225-M6N vai para UCSC-C225-M8N).")] },
    { model: "C245-M6", skus: ["UCSC-C245-M6SX"], description: "UCS C245 M6 (AMD)", lifecycle: L_C2X5M6, successors: [okU("C245-M8", "UCSC-C245-M8SX")] },
    { model: "C225-M8", skus: ["UCSC-C225-M8S", "UCSC-C225-M8N"], description: "UCS C225 M8 (AMD)", lifecycle: UCS_NEW },
    { model: "C245-M8", skus: ["UCSC-C245-M8SX"], description: "UCS C245 M8 (AMD)", lifecycle: UCS_NEW },
    { model: "B480-M5", skus: ["UCSB-B480-M5"], description: "UCS B480 M5 (blade 4 sockets)", lifecycle: life([S.b480m5.id], { ann: "2023-11-30", eos: "2024-05-30", lr: "2028-08-25", eost: "2029-05-31", note: "Aviso EOL15230." }), successors: [okU("X410C-M7", "UCSX-410C-M7")] },
    { model: "X410C-M7", skus: ["UCSX-410C-M7"], description: "UCS X410c M7 (4 sockets)", lifecycle: UCS_NEW },
    { model: "X215C-M8", skus: ["UCSX-215C-M8"], description: "UCS X215c M8 (AMD)", lifecycle: UCS_NEW },
    { model: "C220-M6", skus: ["UCSC-C220-M6S", "UCSC-C220-M6N"], description: "UCS C220 M6", lifecycle: L_C2X0M6, successors: [okU("C220-M8", "UCSC-C220-M8S", "Migração indicada no aviso (C220-M6N vai para UCSC-C220-M7N).")] },
    { model: "C240-M6", skus: ["UCSC-C240-M6SX", "UCSC-C240-M6L"], description: "UCS C240 M6", lifecycle: L_C2X0M6, successors: [okU("C240-M8", "UCSC-C240-M8SX", "Migração indicada no aviso (C240-M6L vai para UCSC-C240-M8L).")] },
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
    { id: "UCS-03", name: "M6 fora de venda", description: "UCS C220/C240 M6 saíram de venda em 29/09/2025 e C225/C245 M6 em 18/06/2026. Os substitutos indicados pela Cisco são da geração M8.", sourceIds: [S.c2x0m6.id, S.c2x5m6.id] },
  ],
  hints: {
    downgrade: "Advantage só se justifica com orquestração, servidores de terceiros ou gestão de virtualização em uso.",
    refresh: "Servidores M4/M5 e a linha B-Series migram para M7/M8 e UCS X-Series. Avaliar o impacto em licenças de VMware e sistemas operacionais.",
  },
  sources: [S.intersight, S.intersightTiers, S.m4, S.m5, S.b200m5, S.b200m6, S.c125, S.c2x5m6, S.c2x0m6, S.b480m5, UCS24.azureLocal, UCS24.accessories],
  status: "draft",
  activeHelp: "Servidores em produção gerenciados pelo Intersight.",
  notes: [
    "HyperFlex está fora de venda. Clusters HyperFlex entram aqui como servidores UCS, com refresh a avaliar caso a caso.",
    "Bundles Azure Local (UCS-MAN-S71A2T0V0 e UCS-MAN-S72A2T0V0, nós C240 M7SN e C220 M7SN, e UCS-MAH-B00R00-M6) saíram de venda em 24/10/2026 (EOL15959), sem substituto direto. Os servidores C220 M7 e C240 M7 avulsos seguem em linha.",
  ],
});
