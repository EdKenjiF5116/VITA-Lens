import type { FamilyPack, HardwareModel, SkuRecord, Source } from "@/domain/types";
import { unitQuestions } from "./common";

const ACCESSED = "2026-12-07";

const sources: Source[] = [
  {
    id: "aruba-ap-features",
    title: "AP Foundation and Advanced License",
    publisher: "HPE Aruba Networking",
    url: "https://arubanetworking.hpe.com/techdocs/central/latest/content/nms/subscriptions/lic-ovr-sup-ftrs-ap.htm",
    accessedAt: ACCESSED,
    official: true,
  },
  {
    id: "aruba-skus-reseller",
    title: "Aruba Central SaaS Subscription (Q9Y58AAE a Q9Y67AAE)",
    publisher: "Secure Wireless Works (revenda)",
    url: "https://www.securewirelessworks.com/Aruba-Central-SaaS-Subscription.asp",
    accessedAt: ACCESSED,
    official: false,
  },
  {
    id: "aruba-eox-list",
    title: "ARUBA End-of-Life Product List (transcrição dos EoX da HPE)",
    publisher: "router-switch.com",
    url: "https://www.router-switch.com/eol-eosl-checker/aruba/?page=40",
    accessedAt: ACCESSED,
    official: false,
  },
  {
    id: "hpe-eol-policy",
    title: "HPE Networking Product End of Life information",
    publisher: "HPE",
    url: "https://support.hpe.com/docs/display/public/hpe-networking-eos/information.html",
    accessedAt: ACCESSED,
    official: true,
    note: "Fim de suporte de engenharia em geral 5 anos depois do fim de venda.",
  },
  {
    id: "aruba-eos-300",
    title: "EOS-AP-2101: End of Sale (EOS) & End of Support Life (EOSL) Announcement, Aruba 300 Series Campus APs (v1.3)",
    publisher: "HPE Aruba Networking",
    url: "https://asp-documents.arubanetworks.com/portals/0/el/EOS_Notice_300_Series_Campus_APs.pdf",
    accessedAt: "2026-12-13",
    official: true,
    note: "AP-304/305: fim de venda em 31/12/2021 e fim de suporte em 31/12/2026. Substitutos AP-504/505.",
  },
  {
    id: "aruba-eos-310",
    title: "EOS-AP-2102: End of Sale (EOS) & End of Support Life (EOSL) Announcement, Aruba 310 Series Campus APs (v1.3)",
    publisher: "HPE Aruba Networking",
    url: "https://asp-documents.arubanetworks.com/portals/0/el/EOS_Notice_310_Series_Campus_APs.pdf",
    accessedAt: "2026-12-13",
    official: true,
    note: "AP-314/315: fim de venda em 30/12/2021 e fim de suporte em 30/12/2026. Substitutos AP-514/515.",
  },
  {
    id: "aruba-eos-320",
    title: "End of Sale (EOS) & End of Support Life (EOSL) Announcement, Aruba 320 Series Campus APs (v1.2)",
    publisher: "HPE Aruba Networking",
    url: "https://asp-documents.arubanetworks.com/portals/0/el/EOS_Notice_320_Series_Campus_APs.pdf",
    accessedAt: "2026-12-13",
    official: true,
    note: "AP-324/325: fim de venda em 31/10/2021 e fim de suporte em 31/10/2026. Substitutos AP-534/535.",
  },
  {
    id: "aruba-eos-303p",
    title: "End of Sale (EOS) & End of Support Life (EOSL) Announcement, Aruba AP-303P Campus APs",
    publisher: "HPE Aruba Networking",
    url: "https://asp-documents.arubanetworks.com/portals/0/el/EOS_Notice_303P_Campus_APs.pdf",
    accessedAt: "2026-12-13",
    official: true,
    note: "AP-303/303P: anúncio em 31/03/2022, fim de venda em 31/03/2023, fim de suporte em 31/03/2028. A Warranty Quick Reference (out/2024) traz outras datas para o AP-303 (31/01/2025 e 31/01/2030).",
  },
  {
    id: "aruba-eos",
    title: "Avisos de fim de venda (EOS Notices) HPE Aruba Networking",
    publisher: "HPE Aruba Networking",
    url: "https://www.arubanetworks.com/support-services/end-of-life/",
    official: true,
    note: "Fonte a consultar. Datas ainda não carregadas no pacote.",
  },
];

const F = ["foundation", "advanced"];
const A = ["advanced"];
const features = [
  { id: "monitoring", name: "Monitoramento, dashboards e relatórios de 90 dias", tiers: F, sourceIds: ["aruba-ap-features"] },
  { id: "ai-insights", name: "AI Insights (conectividade, qualidade, disponibilidade)", tiers: F, sourceIds: ["aruba-ap-features"] },
  { id: "airmatch-clientmatch", name: "AirMatch e ClientMatch", tiers: F, sourceIds: ["aruba-ap-features"] },
  { id: "cloud-guest-auth", name: "Cloud Guest e Cloud Auth", tiers: F, sourceIds: ["aruba-ap-features"] },
  { id: "presence-analytics", name: "Presence Analytics", tiers: F, sourceIds: ["aruba-ap-features"] },
  { id: "wips", name: "WIPS/WIDS", tiers: F, sourceIds: ["aruba-ap-features"] },
  { id: "air-slice", name: "Air Slice (priorização de aplicações)", tiers: A, sourceIds: ["aruba-ap-features"] },
  { id: "live-upgrades", name: "Live Upgrades", tiers: A, sourceIds: ["aruba-ap-features"] },
  { id: "multi-zone", name: "Multi-zone", tiers: A, sourceIds: ["aruba-ap-features"] },
  { id: "ai-advanced", name: "AI Insights avançados (buracos de cobertura, potência)", tiers: A, sourceIds: ["aruba-ap-features"] },
  { id: "streaming-api", name: "Streaming API", tiers: A, sourceIds: ["aruba-ap-features"] },
  { id: "sse-cloud-connect", name: "Integração SSE via Cloud Connect (SD-Branch)", tiers: A, needsService: true, sourceIds: ["aruba-ap-features"] },
];

const NO_EOS = { sourceIds: ["aruba-eos"], status: "draft" as const, note: "Sem anúncio de fim de venda conhecido em dez/2026. Confirmar nos EoX Announcements da HPE." };
/** Datas transcritas de listas de EoX (fonte secundária). Fim de suporte: 5 anos depois do fim de venda (política HPE). */
const eosOfficial = (src: string, d: { ann?: string; eos: string; eost: string; note?: string }) => ({ announcedAt: d.ann, endOfSaleAt: d.eos, endOfSupportAt: d.eost, sourceIds: [src], status: "validated" as const, note: d.note });
const hpeSucc = (model: string) => ({ model, sku: model, note: "Substituto indicado no aviso de fim de venda da HPE Aruba Networking.", status: "validated" as const });
const succ = (model: string) => ({ model, sku: model, note: "Sugestão do pacote pela mesma faixa (Wi-Fi 6/6E). Validar rádios e PoE.", status: "draft" as const });

const hardware: HardwareModel[] = [
  { model: "AP-315", skus: ["AP-315", "JW797A"], description: "Access point Wi-Fi 5 (802.11ac wave 2)", lifecycle: eosOfficial("aruba-eos-310", { eos: "2021-12-30", eost: "2026-12-30", note: "Aviso EOS-AP-2102. Corrige as datas da lista de revenda usadas antes (2024/2029)." }), successors: [hpeSucc("AP-515")] },
  { model: "AP-325", skus: ["AP-325", "JW186A"], description: "Access point Wi-Fi 5 4x4", lifecycle: eosOfficial("aruba-eos-320", { eos: "2021-10-31", eost: "2026-10-31", note: "Suporte encerrado. Corrige as datas da lista de revenda usadas antes (2022/2027)." }), successors: [hpeSucc("AP-535")] },
  { model: "AP-303", skus: ["AP-303"], description: "Access point Wi-Fi 5 (802.11ac wave 2)", lifecycle: { ...eosOfficial("aruba-eos-303p", { ann: "2022-03-31", eos: "2023-03-31", eost: "2028-03-31", note: "Datas do aviso do AP-303P. A Warranty Quick Reference (out/2024) indica 31/01/2025 e 31/01/2030 para o AP-303: confirmar com a HPE." }), status: "draft" as const }, successors: [succ("AP-505")] },
  { model: "AP-305", skus: ["AP-305"], description: "Access point Wi-Fi 5 (802.11ac wave 2)", lifecycle: eosOfficial("aruba-eos-300", { eos: "2021-12-31", eost: "2026-12-31", note: "Aviso EOS-AP-2101." }), successors: [hpeSucc("AP-505")] },
  ...["AP-503", "AP-505", "AP-515", "AP-535", "AP-555", "AP-565", "AP-575", "AP-584", "AP-585", "AP-587"].map((model) => ({ model, skus: [model], description: "Access point Wi-Fi 6", lifecycle: NO_EOS })),
  ...["AP-615", "AP-635", "AP-655"].map((model) => ({ model, skus: [model], description: "Access point Wi-Fi 6E", lifecycle: NO_EOS })),
  ...["AP-735", "AP-755"].map((model) => ({ model, skus: [model], description: "Access point Wi-Fi 7", lifecycle: NO_EOS })),
];

const base = { vendor: "hpe-aruba" as const, familyId: "hpe-aruba-central-ap" };
const TERMS = [12, 36, 60, 84, 120];
const FOUNDATION = ["Q9Y58AAE", "Q9Y59AAE", "Q9Y60AAE", "Q9Y61AAE", "Q9Y62AAE"];
const ADVANCED = ["Q9Y63AAE", "Q9Y64AAE", "Q9Y65AAE", "Q9Y66AAE", "Q9Y67AAE"];

const skus: SkuRecord[] = [
  ...FOUNDATION.map<SkuRecord>((sku, i) => ({ ...base, sku, category: "SUBSCRIPTION", kind: "base", tierId: "foundation", termMonths: TERMS[i], description: `Central AP Foundation, ${TERMS[i] / 12} ano(s)`, status: "validated", sourceIds: ["aruba-skus-reseller"] })),
  ...ADVANCED.map<SkuRecord>((sku, i) => ({ ...base, sku, category: "SUBSCRIPTION", kind: "base", tierId: "advanced", termMonths: TERMS[i], description: `Central AP Advanced, ${TERMS[i] / 12} ano(s)`, status: "validated", sourceIds: ["aruba-skus-reseller"] })),
  ...hardware.flatMap((h) => h.skus.map<SkuRecord>((sku) => ({ ...base, sku, category: "HARDWARE", kind: "hardware", model: h.model, description: `${h.model}: ${h.description}`, status: "draft", sourceIds: h.lifecycle?.sourceIds ?? ["aruba-eos"] }))),
];

export const arubaCentralAp: FamilyPack = {
  id: "hpe-aruba-central-ap",
  vendor: "hpe-aruba",
  vendorName: "HPE Aruba Networking",
  name: "HPE Aruba Networking Central (APs)",
  technology: "Wireless gerenciado em nuvem",
  category: "networking",
  line: "hpe-aruba-central",
  metric: "PER_AP",
  unit: { singular: "access point", plural: "access points" },
  tiers: [
    { id: "foundation", name: "Foundation", rank: 1 },
    { id: "advanced", name: "Advanced", rank: 2, description: "Inclui todos os recursos do Foundation." },
  ],
  features,
  hardware,
  skus,
  renewalSku: ({ tierId, termMonths }) => {
    const i = TERMS.indexOf(termMonths);
    if (i < 0) return null;
    return tierId === "foundation" ? FOUNDATION[i] : tierId === "advanced" ? ADVANCED[i] : null;
  },
  supportedTerms: TERMS,
  questions: unitQuestions({ unitSingular: "access point", unitPlural: "access points", features }),
  rules: [
    { id: "ARUBA-01", name: "Advanced inclui Foundation", description: "O AP Advanced inclui todos os recursos do Foundation e adiciona Air Slice, Live Upgrades, Multi-zone, Streaming API e AI Insights avançados.", sourceIds: ["aruba-ap-features"] },
  ],
  sources,
  status: "draft",
  validatedAt: ACCESSED,
  validatedBy: "Pacote inicial VITA Lens (rascunho)",
  notes: [
    "Recursos por nível validados na documentação oficial. Part numbers vistos em revenda.",
    "Ciclo de vida de AP-315 e AP-325 transcrito de lista de EoX (rascunho). Demais modelos sem data carregada.",
  ],
};
