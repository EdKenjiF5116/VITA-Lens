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

const UNKNOWN = { sourceIds: ["aruba-eos"], status: "draft" as const, note: "Sem data carregada. Consultar o EOS Notice do modelo no portal da HPE." };
const NO_EOS = { sourceIds: ["aruba-eos"], status: "draft" as const, note: "Sem anúncio de fim de venda conhecido em dez/2026. Confirmar nos EoX Announcements da HPE." };
/** Datas transcritas de listas de EoX (fonte secundária). Fim de suporte: 5 anos depois do fim de venda (política HPE). */
const eosx = (announcedAt: string, endOfSaleAt: string, endOfSupportAt: string) => ({ announcedAt, endOfSaleAt, endOfSupportAt, sourceIds: ["aruba-eox-list", "hpe-eol-policy"], status: "draft" as const });
const succ = (model: string) => ({ model, sku: model, note: "Sugestão do pacote pela mesma faixa (Wi-Fi 6/6E). Validar rádios e PoE.", status: "draft" as const });

const hardware: HardwareModel[] = [
  { model: "AP-315", skus: ["AP-315", "JW797A"], description: "Access point Wi-Fi 5 (802.11ac wave 2)", lifecycle: eosx("2021-03-31", "2024-01-01", "2029-01-01"), successors: [succ("AP-515")] },
  { model: "AP-325", skus: ["AP-325", "JW186A"], description: "Access point Wi-Fi 5 4x4", lifecycle: eosx("2021-01-31", "2022-08-01", "2027-08-01"), successors: [succ("AP-535")] },
  ...["AP-303", "AP-305"].map((model) => ({ model, skus: [model], description: "Access point Wi-Fi 5 (802.11ac wave 2)", lifecycle: UNKNOWN, successors: [succ("AP-505")] })),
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
