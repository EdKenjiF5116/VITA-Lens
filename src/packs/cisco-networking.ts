import type { HardwareModel, Source } from "@/domain/types";
import { PORTFOLIO_DATE as D, defineFamily, feat, inLine, life, noDates, rec, tier, to, years } from "./kit";

/* ---------- Fontes oficiais (consultadas em dez/2026) ---------- */

const src = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, accessedAt: D, official: true, note });

/* Avisos conferidos em cisco.com na rotina de catálogo de 01/01/2027. */
const R0101 = "2027-01-01";
const eol0101 = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, accessedAt: R0101, official: true, note });

const S = {
  c9300og: src("cat9300-og", "Cisco Catalyst 9300 Series Ordering Guide", "https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/nb-06-cat9300-swit-ser-cte-en.html", "Hardware + Network Essentials/Advantage perpétuo + assinatura DNA ou Catalyst de 3, 5 ou 7 anos."),
  c9300ds: src("cat9300-ds", "Cisco Catalyst 9300 Series Switches Data Sheet", "https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/nb-06-cat9300-ser-data-sheet-cte-en.pdf", "DNA Essentials: automação, gerência, visibilidade e assurance básicos. O nível DNA precisa corresponder ao Network Essentials/Advantage."),
  c9kLic: src("cat9k-licenses", "Configuring Licenses on Cisco Catalyst 9000 Series Switches", "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst_9000/cat9000-config-available-licenses.html"),
  c9500og: src("cat9500-og", "Cisco Catalyst 9500 Series Switches Ordering Guide", "https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9500-series-switches/nb-06-cat9500-swit-ser-cte-en.html"),
  c2960x: src("eol-c2960x", "End-of-Sale and End-of-Life Announcement for the Cisco Catalyst 2960X Product Family", "https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-2960-x-series-switches/eos-eol-notice-c51-744432.html"),
  c2960xr: src("eol-c2960xr", "End-of-Sale and End-of-Life Announcement for the Cisco Catalyst 2960XR Product Family", "https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-2960-xr-series-switches/eos-eol-notice-c51-744422.html"),
  c3650: src("eol-c3650", "End-of-Sale and End-of-Life Announcement for the Cisco Catalyst 3650", "https://www.cisco.com/site/us/en/products/collateral/switches/catalyst-3650-series-switches/eos-eol-notice-c51-744426.html", "A Cisco recomenda migrar para a série Catalyst 9300."),
  c3850a: src("eol-c3850-2019", "End-of-Sale and End-of-Life Announcement for the Cisco Catalyst 3850 switches (EOL de 2019)", "https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-3850-series-switches/eos-eol-notice-c51-743072.pdf"),
  c3850b: src("eol-c3850-2023", "End-of-Sale and End-of-Life Announcement for the Cisco Catalyst 3850 Series Switches (EOL14973)", "https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-3850-series-switches/catalyst-3850-series-switch-eol.html"),
  wirelessOg: src("cisco-wireless-og", "Cisco Wireless Ordering Guide", "https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/nb-06-wrles-dna-sub-lic-og-cte-en.html", "Licenças DNA por AP: Essentials (AIR-DNA-E) e Advantage (AIR-DNA-A), exigidas para APs Wi-Fi 6/6E na Catalyst 9800."),
  ap2800: src("eol-ap2800", "Cisco Aironet 2800 Series Access Points (status e EOL)", "https://www.cisco.com/c/en/us/support/wireless/aironet-2800-series-access-points/series.html"),
  ap3800: src("eol-ap3800", "Cisco Aironet 3800 Series Access Points (status e EOL)", "https://cisco-apps.cisco.com/c/en/us/support/wireless/aironet-3800-series-access-points/series.html"),
  wifi6Eol: { ...src("eol-wifi6-indoor-aps", "End-of-Sale and End-of-Life Announcement for the Cisco and Meraki Wi-Fi 6 Indoor Access Points (EOL15855, emendado)", "https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/meraki-wi-fi-6-indoor-access-points-eol.html", "Anúncio em 30/03/2026 (atualizado em 19/08/2026). C9105AX, C9115AX, C9120AX e C9130AX e os Meraki MR36, MR36H, MR44, MR46 e MR46E: fim de venda em 31/12/2026 (C9120AXE/AXP em 10/07/2026, C9120AXI em 31/07/2026, C9130AXI em 23/11/2026), última entrega em 31/03/2027, última renovação de contrato em 31/03/2031, fim de suporte em 31/12/2031. Fora do aviso: C9124AX, MR28, MR76, MR78 e MR86. Substitutos: Cisco Wireless 9171I, 9172I, 9172H, 9174I, 9174E, 9176I, 9178I e 9179F."), accessedAt: "2026-12-21" },
  ap1800: src("eol-ap1800", "Cisco Aironet 1800 Family of Access Points (status e EOL)", "https://www.cisco.com/c/en/us/support/wireless/aironet-1800-access-points/series.html", "Família 1815, 1830, 1840 e 1850. A Cisco indica a linha Catalyst 9100."),
  wlc3504: src("eol-wlc3504", "End-of-Sale and End-of-Life Announcement for the Cisco 3504 Wireless controller", "https://www.cisco.com/c/en/us/products/collateral/wireless/3504-wireless-controller/eos-eol-notice-c51-744737.html"),
  wlc5520: src("eol-wlc5520", "End-of-Sale and End-of-Life Announcement for the Cisco 5520 Wireless controller", "https://www.cisco.com/c/en/us/products/collateral/wireless/5520-wireless-controller/eos-eol-notice-c51-744430.html"),
  wlc8540: src("eol-wlc8540", "End-of-Sale and End-of-Life Announcement for the Cisco 8540 Wireless controller", "https://www.cisco.com/c/en/us/products/collateral/wireless/8540-wireless-controller/eos-eol-notice-c51-744431.html"),
  aireos: src("aireos-ldos", "Recommended AireOS Wireless LAN Controller Releases", "https://www.cisco.com/c/en/us/support/docs/wireless/wireless-lan-controller-software/200046-tac-recommended-aireos.html", "TAC atende AireOS em 8540, 5520, 3504 e vWLC até 31/01/2027."),
  routingOg: src("cisco-dna-routing-og", "Cisco DNA Software for SD-WAN and Routing Ordering Guide", "https://www.cisco.com/c/en/us/products/collateral/software/dna-subscription-routing/guide-c07-740642.html", "ISR 1000/4000 incluem Network Essentials ou Advantage conforme o nível DNA; ASR 1000 só Network Advantage."),
  isr4k: src("eol-isr4k", "End-of-Sale and End-of-Life Announcement for the Cisco ISR4200, ISR4300 and select ISR4400 Series Platform (EOL14896)", "https://www.cisco.com/c/en/us/products/collateral/routers/4000-series-integrated-services-routers-isr/select-isr4k-series-platform-eol.pdf"),
  eolIsr1111: { ...src("eol-isr1111", "End-of-Sale and End-of-Life Announcement for the Cisco ISR 1111 Series Ethernet Routers (EOL15719, emendado)", "https://www.cisco.com/c/en/us/products/collateral/routers/1000-series-integrated-services-routers-isr/isr-1111-series-ethernet-routers-eol.html", "Anúncio em 28/07/2025 (atualizado em 03/03/2026). Fim de venda em 28/07/2026, última entrega em 27/10/2026, última renovação de contrato em 26/10/2030, fim de suporte em 31/07/2031. C1111-4P migra para C1121-4P, C1111-8P para C1121-8P; C1111-4P-DNA, C1111-8P-DNA e C1111X-8P para C1121X-8P."), accessedAt: "2026-12-26" },
  eolIsr1100: { ...src("eol-isr1100", "End-of-Sale and End-of-Life Announcement for the Cisco ISR1100 and ISR1100X Series Routers (EOL15648, emendado)", "https://www.cisco.com/c/en/us/products/collateral/routers/1000-series-integrated-services-routers-isr/isr1100-isr1100x-series-routers-eol.html", "Anúncio em 28/07/2025 (atualizado em 02/03/2026). Fim de venda em 28/07/2026, última renovação em 26/10/2030, fim de suporte em 31/07/2031. ISR1100-4G e ISR1100X-4G migram para C1121X-8P; ISR1100-6G e ISR1100X-6G para C8200-1N-4T; versões LTE para C1121X-8PLTEP."), accessedAt: "2026-12-26" },
  eolC1161: { ...src("eol-c1112-c1161", "End-of-Sale and End-of-Life Announcement for the Cisco C1112, C1113, C1116, C1117, C1131 and C1161 Series Integrated Service Routers (EOL15945)", "https://www.cisco.com/c/en/us/products/collateral/routers/1000-series-integrated-services-routers-isr/c1112-1113-1116-1117-1131-1161-series-isr-eol.html", "Anúncio em 29/07/2026. Fim de venda em 31/01/2027, última entrega em 30/04/2027, última renovação em 30/04/2031, fim de suporte em 31/01/2032. C1161-8P e C1161X-8P sem produto de migração; C1117-4P para C1127-8PLTEP, C1116-4P para C1126-8PLTEP."), accessedAt: "2026-12-26" },
  isr1kList: { ...src("isr1k-eol-listing", "Cisco 1000 Series Integrated Services Routers: End-of-Life and End-of-Sale Notices", "https://www.cisco.com/c/en/us/products/routers/1000-series-integrated-services-routers-isr/eos-eol-notice-listing.html", "Avisos de hardware de 2025 e 2026: ISR 1111 (EOL15719), ISR1100/ISR1100X (EOL15648), ISR 1101 e 1109 selecionados, e C1112/C1113/C1116/C1117/C1131/C1161 (EOL15945, 30/07/2026). Nenhum aviso cobre C1121-8P, C1121-4P ou C1121X-8P."), accessedAt: "2026-12-26" },
  eolAsr1kX: { ...src("eol-asr1001x-1002x", "End-of-Sale and End-of-Life Announcement for the Cisco ASR1001-X, ASR1002-X, ASR1000-6TGE, ASR1000-2T+20X1GE and associated miscellaneous ASR1000 SKUs (EOL14624, emendado)", "https://www.cisco.com/c/en/us/products/collateral/routers/asr-1000-series-aggregation-services-routers/asr1001-x-1002-x-eol.html", "Anúncio em 31/01/2022 (atualizado em 11/09/2025). Fim de venda em 01/08/2022, última renovação em 27/10/2026, fim de suporte em 31/07/2027. ASR1001-X migra para C8500L-8S4X; ASR1002-X para C8500-12X ou C8500L-8S4X."), accessedAt: "2026-12-26" },
  eolAsr1001hx: { ...src("eol-asr1001hx", "End-of-Sale and End-of-Life Announcement for the Cisco ASR1001-HX and Miscellaneous parts (EOL15582)", "https://www.cisco.com/c/en/us/products/collateral/routers/asr-1000-series-aggregation-services-routers/asr1001-hx-and-miscellaneous-parts-eol.html", "Anúncio em 30/01/2025. Fim de venda em 31/07/2025, última renovação em 26/10/2029, fim de suporte em 31/07/2030. Sem substituto; a Cisco recomenda a linha Catalyst 8500, sem indicar modelo."), accessedAt: "2026-12-26" },
  eolAsr1002hx: { ...src("eol-asr1002hx", "End-of-Sale and End-of-Life Announcement for the Cisco ASR1002-HX and associated parts (EOL15470, emendado)", "https://www.cisco.com/c/en/us/products/collateral/routers/asr-1000-series-aggregation-services-routers/asr1002-hx-asso-part-eol.html", "Anúncio em 30/09/2024 (atualizado em 05/02/2025). Fim de venda em 31/03/2025, última renovação em 26/06/2029, fim de suporte em 31/03/2030. ASR1002-HX migra para C8500-12X ou C8500-12X4QC."), accessedAt: "2026-12-26" },
  asr1kList: { ...src("asr1k-eol-listing", "Cisco ASR 1000 Series Aggregation Services Routers: End-of-Life and End-of-Sale Notices", "https://www.cisco.com/c/en/us/products/routers/asr-1000-series-aggregation-services-routers/eos-eol-notice-listing.html", "Avisos de 2024 a 2026: ASR1006 (26/03/2024), ASR1002-HX (05/02/2025), ASR1001-HX (30/01/2025), ASR1001-X/1002-X (11/09/2025), ASR1006-X (29/01/2026), ASR1009-X (01/05/2026), licenças de software ASR1000 (03/05/2026) e peças do RP2 (28/09/2026)."), accessedAt: "2026-12-26" },
  c1000: eol0101("eol-c1000-series", "End-of-Sale and End-of-Life Announcement for the Cisco Catalyst 1000 Series Switches (EOL15390, emendado)", "https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-1000-series-switches/catalyst-1000-series-switches-eol.html", "Série inteira. Anúncio em 30/04/2024, último pedido em 30/04/2025, última entrega em 30/07/2025, fim das correções de vulnerabilidade em 30/04/2028, última renovação em 29/07/2029, fim de suporte em 30/04/2030. Substitutos da série C1300 (ex.: C1000-24T-4G-L para C1300-24T-4G, C1000-48P-4G-L para C1300-48P-4G); C1000-24PP, C1000-48PP e C1000FE sem substituto."),
  c1000in: eol0101("eol-c1000-select", "End-of-Sale and End-of-Life Announcement for the Cisco Catalyst 1000 Series Switches (Select Models) (EOL15537)", "https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-1000-series-switches/catalyst-1000-ser-switches-eol.html", "Só seis PIDs com sufixo -IN (C1000-16FP/16P/16T-2G-IN, C1000-24P/24T-4G-IN, C1000-24T-4X-IN). Último pedido em 30/04/2025, última renovação em 26/07/2029, fim de suporte em 30/04/2030. Substitutos C1300 equivalentes."),
  c9117: eol0101("eol-c9117", "End-of-Sale and End-of-Life Announcement for the Cisco Catalyst 9117 Series Access Points (EOL13598)", "https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/eos-eol-notice-c51-744421.html", "Anúncio em 30/10/2020, último pedido em 30/04/2021, última renovação em 26/07/2025, fim de suporte em 30/04/2026. Substituto C9130AXI (mesmo domínio)."),
  c9800: eol0101("eol-c9800-40-80", "End-of-Sale and End-of-Life Announcement for the Cisco Catalyst C9800-40/-80 Wireless LAN Controller (EOL15034, emendado)", "https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/catalyst-c9800-wireless-lan-controller-eol.html", "Anúncio em 09/01/2025, último pedido em 31/12/2025, última entrega em 31/03/2026, fim das versões de manutenção em 31/12/2027, última renovação em 31/03/2030, fim de suporte em 31/12/2030. C9800-40-K9 para CW9800M; C9800-80-K9 para CW9800H1 ou CW9800H2. Os CW9800 rodam IOS XE a partir da 17.14.1."),
  c9800l: eol0101("eol-c9800-l", "End-of-Sale and End-of-Life Announcement for the Cisco Catalyst 9800-L Wireless Controller (EOL15987)", "https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/catalyst-9800-l-wireless-controller-eol.pdf", "Anúncio em 18/12/2026, último pedido em 30/06/2027, última entrega em 30/09/2027, fim das versões de manutenção em 30/06/2028, última renovação em 30/09/2031, fim de suporte em 30/06/2032. C9800-L-C-K9 e C9800-L-F-K9 migram para CW9800L; a licença LIC-C9800L-PERF sai de venda sem substituto."),
  c9800list: eol0101("c9800-eol-listing", "Cisco Catalyst 9800 Series Wireless Controllers: End-of-Life and End-of-Sale Notices", "https://www.cisco.com/c/en/us/products/wireless/catalyst-9800-series-wireless-controllers/eos-eol-notice-listing.html", "Cópia de 25/10/2026: único aviso de hardware é o do C9800-40/-80 (25/08/2026, emendado); os demais são de versões do IOS XE e licenças. O aviso do 9800-L (18/12/2026) ainda não aparecia."),
  isr4kSeries: src("isr4k-series", "Cisco 4000 Series Integrated Services Routers (status da série)", "https://www.cisco.com/c/en/us/support/routers/4000-series-integrated-services-routers-isr/series.html", "Série com fim de venda em 20/01/2025 e fim de suporte em 31/01/2030 (últimos modelos)."),
};

const LINE_CATALYST = "cisco-catalyst";
const base = { vendor: "cisco" as const, vendorName: "Cisco" };

/* ======================= Catalyst switching ======================= */

const SW_SRC = [S.c9300og.id, S.c9300ds.id];
const swFeatures = [
  feat("network-stack-ess", "Network Essentials: switching L2, roteamento de acesso, QoS, PoE e segurança de porta", ["ess", "adv"], SW_SRC),
  feat("dna-ess", "Automação, gerência, visibilidade e assurance básicos (Catalyst Center: PnP, SWIM, inventário)", ["ess", "adv"], SW_SRC),
  feat("network-stack-adv", "Network Advantage: roteamento completo (OSPF, BGP, EIGRP), VRF, MPLS e EVPN", ["adv"], SW_SRC),
  feat("sd-access", "SD-Access e política por grupo (TrustSec/SGT)", ["adv"], SW_SRC, { needsService: true }),
  feat("assurance-ai", "Assurance avançado e AI Network Analytics", ["adv"], SW_SRC),
  feat("eta", "Encrypted Traffic Analytics e visibilidade de aplicações", ["adv"], SW_SRC),
];

const ACTIVE_C9K = inLine([S.c9300og.id], "Série em linha. Modelos específicos podem ter aviso próprio de fim de venda: conferir no CCW.");
const L_2960X = life([S.c2960x.id], { ann: "2020-10-31", eos: "2022-10-31", eost: "2027-10-31" });
const L_2960XR = life([S.c2960xr.id], { ann: "2020-10-31", eos: "2022-10-31", eost: "2027-10-31" });
const L_3650 = life([S.c3650.id], { ann: "2020-10-31", eos: "2021-10-31", eost: "2026-10-31" });
const L_3850A = life([S.c3850a.id], { ann: "2019-10-31", eos: "2020-10-30", eost: "2025-10-31", note: "Modelos de cobre do aviso de 2019." });
const L_3850B = life([S.c3850b.id], { ann: "2023-03-07", eos: "2023-09-05", note: "Modelos de fibra (12S, 24S, 12XS, 24XS, 48XS). Fim de suporte: consultar o aviso EOL14973.", status: "draft" });
const C9300_REC = (model: string, sku: string) => to(model, sku, "A Cisco recomenda migrar para a série Catalyst 9300.", "validated");

const swHardware: HardwareModel[] = [
  { model: "C9200-24", skus: ["C9200-24T-E", "C9200-24P-E", "C9200-24T-A", "C9200-24P-A"], description: "Catalyst 9200 até 24 portas", lifecycle: ACTIVE_C9K },
  { model: "C9200-48", skus: ["C9200-48T-E", "C9200-48P-E", "C9200-48T-A", "C9200-48P-A"], description: "Catalyst 9200 48 portas", lifecycle: ACTIVE_C9K },
  { model: "C9200L-24", skus: ["C9200L-24T-4G-E", "C9200L-24P-4G-E", "C9200L-24T-4X-E", "C9200L-24P-4X-E"], description: "Catalyst 9200L até 24 portas (uplinks fixos)", lifecycle: ACTIVE_C9K },
  { model: "C9200L-48", skus: ["C9200L-48T-4G-E", "C9200L-48P-4G-E", "C9200L-48T-4X-E", "C9200L-48P-4X-E"], description: "Catalyst 9200L 48 portas (uplinks fixos)", lifecycle: ACTIVE_C9K },
  { model: "C9200CX", skus: ["C9200CX-12P-2X2G-E", "C9200CX-8P-2X2G-E", "C9200CX-12T-2X2G-E"], description: "Catalyst 9200CX compacto", lifecycle: ACTIVE_C9K },
  { model: "C9300-24", skus: ["C9300-24T-E", "C9300-24P-E", "C9300-24T-A", "C9300-24P-A", "C9300-24U-A", "C9300-24UX-A"], description: "Catalyst 9300 até 24 portas", lifecycle: ACTIVE_C9K },
  { model: "C9300-48", skus: ["C9300-48T-E", "C9300-48P-E", "C9300-48T-A", "C9300-48P-A", "C9300-48U-A", "C9300-48UXM-A"], description: "Catalyst 9300 48 portas", lifecycle: ACTIVE_C9K },
  { model: "C9300L-24", skus: ["C9300L-24T-4G-E", "C9300L-24P-4G-E", "C9300L-24T-4G-A", "C9300L-24P-4X-A"], description: "Catalyst 9300L até 24 portas", lifecycle: ACTIVE_C9K },
  { model: "C9300L-48", skus: ["C9300L-48T-4G-E", "C9300L-48P-4G-E", "C9300L-48T-4X-A", "C9300L-48P-4X-A"], description: "Catalyst 9300L 48 portas", lifecycle: ACTIVE_C9K },
  { model: "C9300X-24", skus: ["C9300X-12Y-A", "C9300X-24Y-A", "C9300X-24HX-A"], description: "Catalyst 9300X até 24 portas (mGig/SFP28)", lifecycle: ACTIVE_C9K },
  { model: "C9300X-48", skus: ["C9300X-48HX-A", "C9300X-48TX-A", "C9300X-48HXN-A"], description: "Catalyst 9300X 48 portas mGig", lifecycle: ACTIVE_C9K },
  { model: "C9400", skus: ["C9404R", "C9407R", "C9410R"], description: "Catalyst 9400 modular (chassi)", lifecycle: ACTIVE_C9K },
  { model: "C9500", skus: ["C9500-24Y4C-A", "C9500-48Y4C-A", "C9500-32C-A", "C9500-16X-A"], description: "Catalyst 9500 (core e agregação)", lifecycle: ACTIVE_C9K },
  { model: "C9600", skus: ["C9606R"], description: "Catalyst 9600 modular (core)", lifecycle: ACTIVE_C9K },
  { model: "C1000", skus: ["C1000-24T-4G-L", "C1000-24P-4G-L", "C1000-48T-4G-L", "C1000-48P-4G-L"], description: "Catalyst 1000 (sem licença DNA)", lifecycle: life([S.c1000.id, S.c1000in.id], { ann: "2024-04-30", eos: "2025-04-30", lr: "2029-07-29", eost: "2030-04-30", note: "Aviso EOL15390 (série inteira). Última entrega em 30/07/2025; fim das versões de manutenção em 30/04/2026; fim das correções de vulnerabilidade em 30/04/2028. Os PIDs -IN do EOL15537 têm as mesmas datas de venda e suporte, com última renovação em 26/07/2029." }), successors: [to("C1300-24", "C1300-24T-4G", "Substituto do C1000-24T-4G-L indicado no aviso EOL15390. Outros PIDs do C1000 têm o C1300 equivalente no aviso, exceto C1000-24PP, C1000-48PP e C1000FE, sem substituto.", "validated"), to("C1300-48", "C1300-48P-4G", "Substituto do C1000-48P-4G-L indicado no aviso EOL15390.", "validated")] },
  { model: "C2960X-24", skus: ["WS-C2960X-24TS-L", "WS-C2960X-24PS-L", "WS-C2960X-24TD-L", "WS-C2960X-24PD-L"], description: "Catalyst 2960-X 24 portas", lifecycle: L_2960X, successors: [to("C9200L-24", "C9200L-24P-4G-E")] },
  { model: "C2960X-48", skus: ["WS-C2960X-48TS-L", "WS-C2960X-48FPS-L", "WS-C2960X-48LPS-L", "WS-C2960X-48TD-L"], description: "Catalyst 2960-X 48 portas", lifecycle: L_2960X, successors: [to("C9200L-48", "C9200L-48P-4G-E")] },
  { model: "C2960XR-24", skus: ["WS-C2960XR-24TS-I", "WS-C2960XR-24PS-I", "WS-C2960XR-24TD-I"], description: "Catalyst 2960-XR 24 portas", lifecycle: L_2960XR, successors: [to("C9200-24", "C9200-24P-E")] },
  { model: "C2960XR-48", skus: ["WS-C2960XR-48TS-I", "WS-C2960XR-48FPS-I", "WS-C2960XR-48LPS-I", "WS-C2960XR-48TD-I"], description: "Catalyst 2960-XR 48 portas", lifecycle: L_2960XR, successors: [to("C9200-48", "C9200-48P-E")] },
  { model: "C3650", skus: ["WS-C3650-24TS-S", "WS-C3650-24PS-S", "WS-C3650-48TS-S", "WS-C3650-48PS-S", "WS-C3650-48FQ-S"], description: "Catalyst 3650", lifecycle: L_3650, successors: [C9300_REC("C9300-48", "C9300-48P-E")] },
  { model: "C3850-COBRE", skus: ["WS-C3850-24T-S", "WS-C3850-24P-S", "WS-C3850-48T-S", "WS-C3850-48P-S", "WS-C3850-48F-S", "WS-C3850-24XU-L"], description: "Catalyst 3850 (cobre)", lifecycle: L_3850A, successors: [C9300_REC("C9300-48", "C9300-48P-A")] },
  { model: "C3850-FIBRA", skus: ["WS-C3850-12S-S", "WS-C3850-24S-S", "WS-C3850-12XS-S", "WS-C3850-24XS-S", "WS-C3850-48XS-S"], description: "Catalyst 3850 (fibra)", lifecycle: L_3850B, successors: [C9300_REC("C9300X-24", "C9300X-24Y-A")] },
];

const SIZED = new Set(["200", "200L", "300", "300L", "300X"]);
function switchClass(series: string, size?: string): string {
  if (series === "300LM") series = "300L";
  if (!SIZED.has(series)) return series === "200CX" ? "C9200CX" : `C9${series}`;
  const n = Number(size ?? 24);
  return `C9${series}-${n <= 24 ? 24 : 48}`;
}

export const ciscoCatalystSwitching = defineFamily({
  ...base,
  id: "cisco-catalyst-switching",
  name: "Cisco Catalyst switching",
  technology: "Switches de campus (Catalyst 9000 e linhas anteriores)",
  category: "networking",
  line: LINE_CATALYST,
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "switch", plural: "switches" },
  coverageLabel: "Assinatura DNA/Catalyst por switch",
  tiers: [tier("ess", "DNA/Catalyst Essentials", 1, "Com Network Essentials."), tier("adv", "DNA/Catalyst Advantage", 2, "Com Network Advantage.")],
  features: swFeatures,
  hardware: swHardware,
  parseSku: (sku) => {
    if (/-M$/.test(sku)) return null; // Catalyst gerenciado pelo Meraki: pacote MS
    const lic = /^C9(200L?|200CX|300L?M?|300X|400|500|600)-(DNA|DNX)-(?:([0-9A-Z]+)-)?(E|A)-(?:(\d{1,2})-)?(\d)Y$/.exec(sku);
    if (lic) {
      const [, series, kind, , lvl, size, y] = lic;
      const model = switchClass(series, size);
      const tierId = lvl === "A" ? "adv" : "ess";
      return { vendor: "cisco", familyId: "cisco-catalyst-switching", sku, category: "SUBSCRIPTION", kind: "base", tierId, serviceKey: "protection", model, termMonths: Number(y) * 12, description: `Assinatura ${kind === "DNX" ? "Catalyst" : "DNA"} ${tierId === "adv" ? "Advantage" : "Essentials"}, ${model}, ${years(Number(y) * 12)}`, status: "validated", sourceIds: [S.c9300og.id] };
    }
    const hw = /^C9(200L?|200CX|300L?M?|300X)-(\d{1,2})/.exec(sku) ?? /^C9(4)\d{2}R/.exec(sku) ?? /^C9(5)00-/.exec(sku) ?? /^C9(6)\d{2}R/.exec(sku);
    if (hw) {
      const series = hw[1].length === 1 ? `${hw[1]}00` : hw[1];
      return { vendor: "cisco", familyId: "cisco-catalyst-switching", sku, category: "HARDWARE", kind: "hardware", model: switchClass(series, hw[2]), description: `Catalyst ${sku}`, status: "draft", sourceIds: [S.c9300og.id] };
    }
    const legacy = /^WS-C2960(XR?)-(24|48)/.exec(sku);
    if (legacy) return { vendor: "cisco", familyId: "cisco-catalyst-switching", sku, category: "HARDWARE", kind: "hardware", model: `C2960${legacy[1]}-${legacy[2]}`, description: `Catalyst 2960-${legacy[1]} ${legacy[2]} portas`, status: "draft", sourceIds: [legacy[1] === "XR" ? S.c2960xr.id : S.c2960x.id] };
    if (/^WS-C3650-/.test(sku)) return { vendor: "cisco", familyId: "cisco-catalyst-switching", sku, category: "HARDWARE", kind: "hardware", model: "C3650", description: "Catalyst 3650", status: "draft", sourceIds: [S.c3650.id] };
    const c3850 = /^WS-C3850-(\d{2})(XS|S)?/.exec(sku);
    if (c3850) return { vendor: "cisco", familyId: "cisco-catalyst-switching", sku, category: "HARDWARE", kind: "hardware", model: c3850[2] ? "C3850-FIBRA" : "C3850-COBRE", description: "Catalyst 3850", status: "draft", sourceIds: [c3850[2] ? S.c3850b.id : S.c3850a.id] };
    if (/^C1000(FE)?-/.test(sku)) return { vendor: "cisco", familyId: "cisco-catalyst-switching", sku, category: "HARDWARE", kind: "hardware", model: "C1000", description: "Catalyst 1000", status: "draft", sourceIds: [S.c1000.id] };
    return null;
  },
  renewalSku: ({ tierId, termMonths, model }) => {
    const m = model ? /^C9(200L?|300L?|300X)-(24|48)$/.exec(model) : null;
    if (!m || ![36, 60, 84].includes(termMonths)) return null;
    return `C9${m[1]}-DNA-${tierId === "adv" ? "A" : "E"}-${m[2]}-${termMonths / 12}Y`;
  },
  supportedTerms: [36, 60, 84],
  rules: [
    { id: "CAT-01", name: "Assinatura obrigatória com o hardware", description: "Catalyst 9000 é vendido com Network Essentials ou Advantage perpétuo e uma assinatura DNA ou Catalyst de 3, 5 ou 7 anos.", sourceIds: [S.c9300og.id] },
    { id: "CAT-02", name: "Nível da assinatura acompanha o Network stack", description: "A assinatura Essentials anda com Network Essentials e a Advantage com Network Advantage. Network Advantage com DNA Essentials só existe na renovação.", sourceIds: [S.c9300ds.id, S.c9kLic.id] },
    { id: "CAT-03", name: "Licença por série e tamanho", description: "A assinatura é por série e quantidade de portas (ex.: C9300-DNA-A-48-3Y para um Catalyst 9300 de 48 portas).", sourceIds: [S.c9300og.id] },
    { id: "CAT-04", name: "Sem assinatura, só o Network stack", description: "Se a assinatura vencer, o switch continua com os recursos do Network Essentials/Advantage, sem Catalyst Center e assurance.", sourceIds: [S.c9kLic.id] },
  ],
  hints: {
    downgrade: "Renovar Advantage como Essentials só faz sentido se SD-Access, assurance avançado e TrustSec não estiverem em uso.",
    refresh: "Catalyst 2960-X, 3650 e 3850 já estão fora de venda. A Cisco direciona 3650/3850 para o Catalyst 9300; 2960-X costuma ir para 9200/9200L.",
    lifecycle: "Datas dos avisos oficiais de fim de vida da Cisco.",
  },
  sources: [S.c9300og, S.c9300ds, S.c9kLic, S.c9500og, S.c2960x, S.c2960xr, S.c3650, S.c3850a, S.c3850b, S.c1000, S.c1000in],
  status: "validated",
  activeHelp: "Cada membro de pilha conta como um switch.",
  haHelp: "Switches não têm desconto de redundância. Deixe em branco.",
  notes: [
    "Catalyst 9300-M e outros modelos gerenciados pelo Meraki ficam no pacote Meraki MS.",
    "Assinaturas de 9400, 9500 e 9600 são reconhecidas, mas o SKU de renovação depende do supervisor e fica a definir.",
    "Contratos Smart Net (CON-...) ficam no pacote Cisco Smart Net e Solution Support.",
  ],
});

/* ======================= Catalyst wireless ======================= */

const L_AP2800 = life([S.ap2800.id], { ann: "2022-04-27", eos: "2022-10-31", eost: "2027-10-31" });
const L_AP3800 = life([S.ap3800.id], { ann: "2022-04-26", eos: "2022-10-31", eost: "2027-10-31" });
const L_AP1800 = life([S.ap1800.id], { eos: "2022-05-01", eost: "2027-04-30" });
const WIFI_SRC = [S.wirelessOg.id];
/** Aviso EOL15855 (APs Wi-Fi 6 internos Cisco e Meraki): datas comuns, fim de venda por modelo. */
const wifi6Life = (eos: string, extra: string) =>
  life([S.wifi6Eol.id], {
    ann: "2026-03-30",
    eos,
    lr: "2031-03-31",
    eost: "2031-12-31",
    status: "validated",
    note: `Aviso EOL15855. ${extra} Última entrega em 31/03/2027; fim das versões de manutenção de software em 31/12/2027; fim das correções de vulnerabilidade em 31/12/2031.`,
  });
const wifi6To = (model: string, note: string) => to(model, model, `Substituto indicado no aviso EOL15855 (Cisco Wireless ${model.slice(2)} Access Point). ${note}`, "validated");

export const ciscoCatalystWireless = defineFamily({
  ...base,
  id: "cisco-catalyst-wireless",
  name: "Cisco Catalyst wireless (APs)",
  technology: "Access points Catalyst 9100 e Aironet com controladora",
  category: "networking",
  line: LINE_CATALYST,
  metric: "PER_AP",
  unit: { singular: "access point", plural: "access points" },
  tiers: [tier("ess", "DNA Wireless Essentials", 1), tier("adv", "DNA Wireless Advantage", 2)],
  features: [
    feat("wlan", "Rede sem fio gerenciada pela Catalyst 9800 e Catalyst Center (provisionamento e assurance básicos)", ["ess", "adv"], WIFI_SRC),
    feat("assurance-adv", "Assurance avançado, AI Network Analytics e análise de RF", ["adv"], WIFI_SRC),
    feat("sd-access-wireless", "SD-Access wireless e política por grupo", ["adv"], WIFI_SRC, { needsService: true }),
    feat("spaces", "Integração com Cisco Spaces e localização", ["adv"], WIFI_SRC),
  ],
  hardware: [
    { model: "C9105", skus: ["C9105AXI-E"], description: "Catalyst 9105 (Wi-Fi 6 2x2, parede/mesa)", lifecycle: wifi6Life("2026-12-31", "Vale para C9105AXI e C9105AXW (wallplate)."), successors: [wifi6To("CW9171I", "Para o C9105AXI."), wifi6To("CW9172I", "Para o C9105AXI (exceto o domínio -A, que indica só o 9171I)."), wifi6To("CW9172H", "Para o C9105AXW (wallplate).")] },
    { model: "C9115", skus: ["C9115AXI-E"], description: "Catalyst 9115 (Wi-Fi 6 4x4)", lifecycle: wifi6Life("2026-12-31", "Vale para C9115AXI e C9115AXE."), successors: [wifi6To("CW9174I", "Para o C9115AXI."), wifi6To("CW9174E", "Para o C9115AXE (antenas externas).")] },
    ...[
      ["C9124", "C9124AXI-E", "Wi-Fi 6 outdoor", "O aviso EOL15855 exclui expressamente o C9124AX (outdoor). Sem aviso próprio encontrado (dez/2026)."],
      ["C9136", "C9136I-E", "Wi-Fi 6E", "Fora do aviso EOL15855 dos APs Wi-Fi 6 internos; sem aviso próprio encontrado (dez/2026). Conferir no CCW."],
    ].map<HardwareModel>(([m, sku, d, note]) => ({ model: m, skus: [sku], description: `Catalyst ${m.slice(1)} (${d})`, lifecycle: noDates([S.wirelessOg.id, S.wifi6Eol.id], note) })),
    { model: "C9117", skus: ["C9117AXI-E"], description: "Catalyst 9117 (Wi-Fi 6 8x8)", lifecycle: life([S.c9117.id], { ann: "2020-10-30", eos: "2021-04-30", lr: "2025-07-26", eost: "2026-04-30", note: "Aviso EOL13598 (fora do EOL15855). Última entrega em 29/07/2021; fim das correções de vulnerabilidade em 30/04/2026." }), successors: [to("C9130", "C9130AXI-E", "Substituto indicado no aviso EOL13598 (C9117AXI-x para C9130AXI-x). O C9130AXI também saiu de venda (EOL15855) e migra para o CW9178I.", "validated")] },
    { model: "C9120", skus: ["C9120AXI-E"], description: "Catalyst 9120 (Wi-Fi 6 4x4 com rádio de RF ASIC)", lifecycle: wifi6Life("2026-07-31", "Fim de venda antecipado: C9120AXI em 31/07/2026; C9120AXE e C9120AXP em 10/07/2026."), successors: [wifi6To("CW9176I", "Para o C9120AXI."), wifi6To("CW9174E", "Para o C9120AXE e o C9120AXP.")] },
    { model: "C9130", skus: ["C9130AXI-E"], description: "Catalyst 9130 (Wi-Fi 6 8x8 alta densidade)", lifecycle: wifi6Life("2026-11-23", "Fim de venda antecipado do C9130AXI para 23/11/2026; o C9130AXE segue com 31/12/2026."), successors: [wifi6To("CW9178I", "Para o C9130AXI."), wifi6To("CW9174E", "Para o C9130AXE."), wifi6To("CW9179F", "Para o C9130AXE-STA.")] },
    { model: "AP1815", skus: ["AIR-AP1815I-E-K9"], description: "Aironet 1815", lifecycle: L_AP1800, successors: [to("CW9162I")] },
    { model: "AP1830", skus: ["AIR-AP1832I-E-K9"], description: "Aironet 1830", lifecycle: L_AP1800, successors: [to("CW9162I")] },
    { model: "AP1840", skus: ["AIR-AP1840I-E-K9"], description: "Aironet 1840", lifecycle: L_AP1800, successors: [to("CW9164I")] },
    { model: "AP1850", skus: ["AIR-AP1852I-E-K9"], description: "Aironet 1850", lifecycle: L_AP1800, successors: [to("CW9164I")] },
    { model: "AP2800", skus: ["AIR-AP2802I-E-K9", "AIR-AP2802E-E-K9"], description: "Aironet 2800", lifecycle: L_AP2800, successors: [to("CW9164I")] },
    { model: "AP3800", skus: ["AIR-AP3802I-E-K9", "AIR-AP3802E-E-K9"], description: "Aironet 3800", lifecycle: L_AP3800, successors: [to("CW9166I")] },
  ],
  skus: [3, 5, 7].flatMap((y) =>
    (["E", "A"] as const).map((l) => rec("cisco", "cisco-catalyst-wireless", `AIR-DNA-${l}-${y}Y`, { category: "SUBSCRIPTION", kind: "base", tierId: l === "A" ? "adv" : "ess", termMonths: y * 12, description: `DNA Wireless ${l === "A" ? "Advantage" : "Essentials"} por AP, ${years(y * 12)}`, status: "validated", sourceIds: WIFI_SRC })),
  ),
  parseSku: (sku) => {
    const ap = /^AIR-AP(18[1345]\d|28\d{2}|38\d{2})[IEWMT]/.exec(sku);
    if (ap) {
      const n = ap[1];
      const model = n.startsWith("28") ? "AP2800" : n.startsWith("38") ? "AP3800" : ({ "181": "AP1815", "183": "AP1830", "184": "AP1840", "185": "AP1850" } as Record<string, string>)[n.slice(0, 3)];
      return { vendor: "cisco", familyId: "cisco-catalyst-wireless", sku, category: "HARDWARE", kind: "hardware", model, description: `Aironet ${n}`, status: "draft", sourceIds: n.startsWith("18") ? [S.ap1800.id] : [n.startsWith("28") ? S.ap2800.id : S.ap3800.id] };
    }
    const c91 = /^C9(105|115|117|120|124|130|136)A?X?[IEWMT]?/.exec(sku);
    if (c91) return { vendor: "cisco", familyId: "cisco-catalyst-wireless", sku, category: "HARDWARE", kind: "hardware", model: `C9${c91[1]}`, description: `Catalyst ${c91[1]}`, status: "draft", sourceIds: WIFI_SRC };
    return null;
  },
  renewalSku: ({ tierId, termMonths }) => ([36, 60, 84].includes(termMonths) ? `AIR-DNA-${tierId === "adv" ? "A" : "E"}-${termMonths / 12}Y` : null),
  supportedTerms: [36, 60, 84],
  rules: [
    { id: "CWL-01", name: "Licença DNA por AP", description: "APs Wi-Fi 6 e 6E na Catalyst 9800 precisam de licença DNA Essentials ou Advantage, contada por AP.", sourceIds: WIFI_SRC },
    { id: "CWL-02", name: "Aironet em fim de vida", description: "Aironet 1800 sai de suporte em 30/04/2027; Aironet 2800 e 3800 em 31/10/2027.", sourceIds: [S.ap1800.id, S.ap2800.id, S.ap3800.id] },
    { id: "CWL-03", name: "Catalyst 9100 Wi-Fi 6 internos fora de venda", description: "Pelo aviso EOL15855, C9105AX, C9115AX, C9120AX e C9130AX saem de venda em 31/12/2026 (C9120AXE/AXP já em 10/07/2026, C9120AXI em 31/07/2026, C9130AXI em 23/11/2026). Contratos de serviço podem ser renovados até 31/03/2031 e o suporte termina em 31/12/2031. A Cisco indica os Cisco Wireless 917x (9171I, 9172I/H, 9174I/E, 9176I, 9178I e 9179F). C9124AX, C9117AX e C9136I não estão no aviso.", sourceIds: [S.wifi6Eol.id] },
    { id: "CWL-04", name: "Catalyst 9117 fora de suporte", description: "Pelo aviso EOL13598, o C9117AXI saiu de venda em 30/04/2021 e o suporte terminou em 30/04/2026 (última renovação de contrato em 26/07/2025). O substituto indicado é o C9130AXI, que também saiu de venda; a migração atual é para os Cisco Wireless 917x.", sourceIds: [S.c9117.id] },
  ],
  hints: { refresh: "A Cisco indica a linha Catalyst 9100/CW9100 como sucessora das Aironet. Os Catalyst 9100 Wi-Fi 6 internos (C9105, C9115, C9120 e C9130) saem de venda até 31/12/2026 (EOL15855) e migram para os Cisco Wireless 917x. Os CW916x e CW917x também rodam no Meraki." },
  sources: [S.wirelessOg, S.ap1800, S.ap2800, S.ap3800, S.wifi6Eol, S.c9117],
  status: "validated",
  sparesHelp: "APs de estoque não consomem licença enquanto não se associam à controladora.",
});

/* ======================= Controladoras ======================= */

export const ciscoWlc = defineFamily({
  ...base,
  id: "cisco-wlc",
  name: "Cisco controladoras wireless",
  technology: "Catalyst 9800 e controladoras AireOS",
  category: "networking",
  line: LINE_CATALYST,
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "controladora", plural: "controladoras" },
  coverageLabel: "Contrato de suporte",
  haHelp: "Controladoras em SSO (alta disponibilidade) contam como duas unidades.",
  tiers: [tier("hw", "Hardware com suporte", 1)],
  features: [feat("controller", "Controle de APs, mobilidade e políticas de WLAN", ["hw"], [S.wirelessOg.id])],
  hardware: [
    { model: "C9800-L", skus: ["C9800-L-C-K9", "C9800-L-F-K9"], description: "Catalyst 9800-L (até 250 APs)", lifecycle: life([S.c9800l.id], { ann: "2026-12-18", eos: "2027-06-30", lr: "2031-09-30", eost: "2032-06-30", note: "Aviso EOL15987. Última entrega em 30/09/2027; fim das versões de manutenção de software em 30/06/2028; fim das correções de vulnerabilidade em 30/06/2032. A licença LIC-C9800L-PERF sai de venda sem substituto." }), successors: [to("CW9800L", "CW9800L", "Migração indicada no aviso EOL15987 (C9800-L-C-K9 e C9800-L-F-K9).", "validated")] },
    { model: "C9800-40", skus: ["C9800-40-K9"], description: "Catalyst 9800-40 (até 2.000 APs)", lifecycle: life([S.c9800.id], { ann: "2025-01-09", eos: "2025-12-31", lr: "2030-03-31", eost: "2030-12-31", note: "Aviso EOL15034 (emendado em 25/08/2026). Última entrega em 31/03/2026; fim das versões de manutenção de software em 31/12/2027; fim das correções de vulnerabilidade em 31/12/2030." }), successors: [to("CW9800M", "CW9800M", "Substituto indicado no aviso EOL15034.", "validated")] },
    { model: "C9800-80", skus: ["C9800-80-K9"], description: "Catalyst 9800-80 (até 6.000 APs)", lifecycle: life([S.c9800.id], { ann: "2025-01-09", eos: "2025-12-31", lr: "2030-03-31", eost: "2030-12-31", note: "Aviso EOL15034 (emendado em 25/08/2026). Última entrega em 31/03/2026; fim das versões de manutenção de software em 31/12/2027; fim das correções de vulnerabilidade em 31/12/2030." }), successors: [to("CW9800H1", "CW9800H1", "Substituto indicado no aviso EOL15034.", "validated"), to("CW9800H2", "CW9800H2", "Substituto indicado no aviso EOL15034 (segunda opção para o C9800-80-K9).", "validated")] },
    { model: "C9800-CL", skus: ["C9800-CL-K9"], description: "Catalyst 9800-CL (virtual, nuvem privada ou pública)", lifecycle: inLine([S.wirelessOg.id, S.c9800.id], "Fora dos avisos EOL15034 e EOL15987; sem anúncio de fim de venda conhecido (jan/2027).") },
    ...[
      ["CW9800L", "Cisco Catalyst CW9800L (migração do 9800-L)"],
      ["CW9800M", "Cisco Catalyst CW9800M (substituto do 9800-40)"],
      ["CW9800H1", "Cisco Catalyst CW9800H1 (substituto do 9800-80)"],
      ["CW9800H2", "Cisco Catalyst CW9800H2 (substituto do 9800-80)"],
    ].map<HardwareModel>(([m, d]) => ({ model: m, skus: [m], description: d, lifecycle: inLine([m === "CW9800L" ? S.c9800l.id : S.c9800.id], "Em linha; indicado como substituto nos avisos de fim de venda do Catalyst 9800 (jan/2027).") })),
    { model: "AIR-CT3504", skus: ["AIR-CT3504-K9"], description: "Controladora 3504 (AireOS)", lifecycle: life([S.wlc3504.id, S.aireos.id], { ann: "2021-01-11", eos: "2021-01-31", eost: "2027-01-31" }), successors: [to("C9800-L", "C9800-L-C-K9")] },
    { model: "AIR-CT5520", skus: ["AIR-CT5520-K9"], description: "Controladora 5520 (AireOS)", lifecycle: life([S.wlc5520.id, S.aireos.id], { ann: "2021-01-31", eos: "2021-12-10", eost: "2027-01-31" }), successors: [to("C9800-40", "C9800-40-K9")] },
    { model: "AIR-CT8540", skus: ["AIR-CT8540-K9"], description: "Controladora 8540 (AireOS)", lifecycle: life([S.wlc8540.id, S.aireos.id], { ann: "2021-01-31", eos: "2022-01-31", eost: "2027-01-31" }), successors: [to("C9800-80", "C9800-80-K9")] },
  ],
  rules: [
    { id: "WLC-01", name: "AireOS até 31/01/2027", description: "O TAC atende AireOS em 3504, 5520, 8540 e vWLC até 31/01/2027. A migração é para Catalyst 9800 (IOS XE).", sourceIds: [S.aireos.id] },
    { id: "WLC-02", name: "Catalyst 9800 de hardware em fim de venda", description: "C9800-40 e C9800-80 saíram de venda em 31/12/2025 (EOL15034), com suporte até 31/12/2030 e renovação de contrato até 31/03/2030. O C9800-L sai de venda em 30/06/2027 (EOL15987, anunciado em 18/12/2026), com suporte até 30/06/2032. A Cisco indica a série CW9800 (CW9800L, CW9800M, CW9800H1 e CW9800H2), com o mesmo IOS XE a partir da 17.14.1. O C9800-CL (virtual) não está nos avisos.", sourceIds: [S.c9800.id, S.c9800l.id, S.c9800list.id] },
  ],
  hints: { refresh: "A troca de AireOS para Catalyst 9800 muda o licenciamento dos APs para DNA por AP. Em troca de controladora de hardware, use a série CW9800: C9800-40 e C9800-80 já estão fora de venda e o C9800-L sai em 30/06/2027." },
  sources: [S.wirelessOg, S.wlc3504, S.wlc5520, S.wlc8540, S.aireos, S.c9800, S.c9800l, S.c9800list],
  status: "validated",
});

/* ======================= Roteamento e SD-WAN ======================= */

const L_ISR4K = life([S.isr4k.id], { ann: "2022-11-07", eos: "2023-11-07", eost: "2028-11-30" });
const L_ISR4K_LATE = life([S.isr4kSeries.id], { eos: "2025-01-20", eost: "2030-01-31", note: "Datas da página da série (modelos mais recentes da linha 4000). Conferir o aviso do modelo.", status: "draft" });
const RT = [S.routingOg.id];
const L_ISR1111 = life([S.eolIsr1111.id], { ann: "2025-07-28", eos: "2026-07-28", lr: "2030-10-26", eost: "2031-07-31", note: "EOL15719: fim de venda em 28/07/2026, última renovação em 26/10/2030 e fim de suporte em 31/07/2031." });
const L_ISR1100 = life([S.eolIsr1100.id], { ann: "2025-07-28", eos: "2026-07-28", lr: "2030-10-26", eost: "2031-07-31", note: "EOL15648: fim de venda em 28/07/2026, última renovação em 26/10/2030 e fim de suporte em 31/07/2031." });
const L_C1161 = life([S.eolC1161.id], { ann: "2026-07-29", eos: "2027-01-31", lr: "2031-04-30", eost: "2032-01-31", note: "EOL15945: fim de venda em 31/01/2027, última renovação em 30/04/2031 e fim de suporte em 31/01/2032. Sem produto de migração indicado." });
const L_ASR1KX = life([S.eolAsr1kX.id], { ann: "2022-01-31", eos: "2022-08-01", lr: "2026-10-27", eost: "2027-07-31", note: "EOL14624: fim de venda em 01/08/2022, última renovação em 27/10/2026 (já passou) e fim de suporte em 31/07/2027." });
const L_ASR1001HX = life([S.eolAsr1001hx.id], { ann: "2025-01-30", eos: "2025-07-31", lr: "2029-10-26", eost: "2030-07-31", note: "EOL15582: fim de venda em 31/07/2025, última renovação em 26/10/2029 e fim de suporte em 31/07/2030. Sem substituto; a Cisco recomenda a linha Catalyst 8500, sem indicar modelo." });
const L_ASR1002HX = life([S.eolAsr1002hx.id], { ann: "2024-09-30", eos: "2025-03-31", lr: "2029-06-26", eost: "2030-03-31", note: "EOL15470: fim de venda em 31/03/2025, última renovação em 26/06/2029 e fim de suporte em 31/03/2030." });
const C1121_NOW = inLine([S.isr1kList.id], "Em linha: nenhum aviso da lista da série 1000 (jul/2026) cobre o modelo; indicado como substituto no EOL15719 ou no EOL15648.");
const eolTo = (model: string, eol: string) => to(model, model, `Migração indicada pela Cisco no ${eol}.`, "validated");
const isr1k = (model: string, lifecycle: HardwareModel["lifecycle"], successors?: HardwareModel["successors"]): HardwareModel => ({ model, skus: [model], description: `ISR 1100 (${model})`, lifecycle, successors });
const asr1k = (model: string, lifecycle: HardwareModel["lifecycle"], successors?: HardwareModel["successors"]): HardwareModel => ({ model, skus: [model], description: `ASR 1000 (${model})`, lifecycle, successors });

export const ciscoRouting = defineFamily({
  ...base,
  id: "cisco-routing-sdwan",
  name: "Cisco roteamento e Catalyst SD-WAN",
  technology: "ISR, Catalyst 8000 e ASR com assinatura DNA de roteamento",
  category: "networking",
  metric: "PER_DEVICE",
  unit: { singular: "roteador", plural: "roteadores" },
  tiers: [tier("ess", "DNA Routing Essentials", 1, "Inclui Network Essentials."), tier("adv", "DNA Routing Advantage", 2, "Inclui Network Advantage."), tier("prem", "DNA Routing Premier", 3)],
  features: [
    feat("routing", "Roteamento, VPN e Catalyst SD-WAN Manager, Analytics, Validator e Controller", ["ess", "adv", "prem"], RT),
    feat("sdwan-adv", "SD-WAN com segmentação, políticas avançadas e otimização de aplicações", ["adv", "prem"], RT),
    feat("umbrella-sig-ess", "Umbrella SIG Essentials integrado", ["prem"], RT, { description: "Conferir a composição exata do Premier no guia de pedidos." }),
  ],
  hardware: [
    { model: "ISR4221", skus: ["ISR4221/K9"], description: "ISR 4221", lifecycle: L_ISR4K, successors: [to("C8200L-1N-4T")] },
    { model: "ISR4321", skus: ["ISR4321/K9"], description: "ISR 4321", lifecycle: L_ISR4K, successors: [to("C8200L-1N-4T")] },
    { model: "ISR4331", skus: ["ISR4331/K9"], description: "ISR 4331", lifecycle: L_ISR4K, successors: [to("C8200-1N-4T")] },
    { model: "ISR4351", skus: ["ISR4351/K9"], description: "ISR 4351", lifecycle: L_ISR4K, successors: [to("C8300-1N1S-6T")] },
    { model: "ISR4431", skus: ["ISR4431/K9"], description: "ISR 4431", lifecycle: L_ISR4K, successors: [to("C8300-2N2S-6T")] },
    { model: "ISR4451", skus: ["ISR4451-X/K9"], description: "ISR 4451-X", lifecycle: L_ISR4K_LATE, successors: [to("C8300-2N2S-4T2X")] },
    { model: "ISR4461", skus: ["ISR4461/K9"], description: "ISR 4461", lifecycle: L_ISR4K_LATE, successors: [to("C8300-2N2S-4T2X")] },
    ...["C8200L-1N-4T", "C8200-1N-4T", "C8300-1N1S-6T", "C8300-2N2S-6T", "C8300-2N2S-4T2X", "C8500L-8S4X", "C8500-12X"].map<HardwareModel>((m) => ({ model: m, skus: [m], description: `Catalyst ${m.split("-")[0].slice(1)} Edge`, lifecycle: inLine(RT) })),
    { model: "C8500-12X4QC", skus: ["C8500-12X4QC"], description: "Catalyst 8500-12X4QC Edge", lifecycle: inLine([S.eolAsr1002hx.id, S.asr1kList.id], "Em linha: indicado como substituto do ASR1002-HX no EOL15470, sem aviso de fim de venda na lista do ASR 1000 (set/2026).") },
    isr1k("C1111-4P", L_ISR1111, [eolTo("C1121-4P", "EOL15719")]),
    isr1k("C1111-8P", L_ISR1111, [eolTo("C1121-8P", "EOL15719")]),
    isr1k("C1121-8P", C1121_NOW),
    isr1k("C1121-4P", C1121_NOW),
    isr1k("C1121X-8P", C1121_NOW),
    isr1k("C1161-8P", L_C1161),
    isr1k("ISR1100-4G", L_ISR1100, [eolTo("C1121X-8P", "EOL15648")]),
    isr1k("ISR1100-6G", L_ISR1100, [eolTo("C8200-1N-4T", "EOL15648")]),
    isr1k("ISR1100X-4G", L_ISR1100, [eolTo("C1121X-8P", "EOL15648")]),
    isr1k("ISR1100X-6G", L_ISR1100, [eolTo("C8200-1N-4T", "EOL15648")]),
    asr1k("ASR1001-X", L_ASR1KX, [eolTo("C8500L-8S4X", "EOL14624")]),
    asr1k("ASR1002-X", L_ASR1KX, [eolTo("C8500-12X", "EOL14624"), eolTo("C8500L-8S4X", "EOL14624")]),
    asr1k("ASR1001-HX", L_ASR1001HX),
    asr1k("ASR1002-HX", L_ASR1002HX, [eolTo("C8500-12X", "EOL15470"), eolTo("C8500-12X4QC", "EOL15470")]),
  ],
  parseSku: (sku) => {
    const m = /^DNA-([CP])-(T[0-3]|\d+[MG])-(E|A|P)-(\d)Y$/.exec(sku);
    if (!m) return null;
    const tierId = { E: "ess", A: "adv", P: "prem" }[m[3]]!;
    return { vendor: "cisco", familyId: "cisco-routing-sdwan", sku, category: "SUBSCRIPTION", kind: "base", tierId, termMonths: Number(m[4]) * 12, description: `DNA Routing ${{ ess: "Essentials", adv: "Advantage", prem: "Premier" }[tierId]}, faixa ${m[2]}, ${m[1] === "C" ? "nuvem" : "on-premise"}, ${years(Number(m[4]) * 12)}`, status: "draft", sourceIds: RT };
  },
  rules: [
    { id: "RT-01", name: "Assinatura por faixa de throughput", description: "A assinatura DNA de roteamento é por equipamento e faixa de banda agregada (T0 a T3). Network Essentials ou Advantage vem como parte perpétua.", sourceIds: RT },
    { id: "RT-02", name: "ISR 4000 fora de venda", description: "ISR 4200, 4300 e parte da 4400 saíram de venda em 07/11/2023 e perdem suporte em 30/11/2028.", sourceIds: [S.isr4k.id] },
    { id: "RT-03", name: "ISR 1100 fora de venda", description: "ISR 1111 (C1111-4P e C1111-8P) e ISR1100/ISR1100X saíram de venda em 28/07/2026; última renovação em 26/10/2030 e fim de suporte em 31/07/2031. C1161-8P sai de venda em 31/01/2027 (fim de suporte em 31/01/2032), sem produto de migração indicado pela Cisco.", sourceIds: [S.eolIsr1111.id, S.eolIsr1100.id, S.eolC1161.id] },
    { id: "RT-04", name: "ASR 1000 fora de venda", description: "ASR1001-X e ASR1002-X: fim de venda em 01/08/2022, última renovação em 27/10/2026 e fim de suporte em 31/07/2027. ASR1002-HX: fim de suporte em 31/03/2030, substituto C8500-12X ou C8500-12X4QC. ASR1001-HX: fim de suporte em 31/07/2030, sem substituto indicado.", sourceIds: [S.eolAsr1kX.id, S.eolAsr1002hx.id, S.eolAsr1001hx.id] },
  ],
  hints: {
    refresh: "Catalyst 8200/8300 substituem ISR 4000; C1121 substitui ISR 1111; Catalyst 8500 substitui ASR 1000. A faixa de throughput da assinatura precisa ser revista na troca.",
    lifecycle: "C1161-8P sai de venda em 31/01/2027 sem substituto indicado; ASR1001-X e ASR1002-X já passaram da última renovação (27/10/2026) e perdem suporte em 31/07/2027.",
  },
  sources: [S.routingOg, S.isr4k, S.isr4kSeries, S.eolIsr1111, S.eolIsr1100, S.eolC1161, S.isr1kList, S.eolAsr1kX, S.eolAsr1001hx, S.eolAsr1002hx, S.asr1kList],
  status: "draft",
  notes: ["SKUs DNA de roteamento reconhecidos pelo padrão DNA-<C|P>-<faixa>-<E|A|P>-<prazo>Y, em rascunho até conferir no guia de pedidos."],
});
