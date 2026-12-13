import type { FamilyPack, HardwareModel, Lifecycle, SkuRecord, Source, Successor } from "@/domain/types";
import { attachedQuestions } from "./common";

const ACCESSED = "2026-12-07";

const sources: Source[] = [
  {
    id: "fortinet-og-ngfw",
    title: "NGFW/Perimeter Firewalls Ordering Guide",
    publisher: "Fortinet",
    url: "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-next-generation-firewall.pdf",
    accessedAt: ACCESSED,
    official: true,
    note: "Códigos de modelo das renovações FC-10, bundles 809 (Enterprise), 950 (UTP), 1329/1337 (SD-WAN) e conteúdo do Enterprise Protection.",
  },
  {
    id: "fortinet-skus-resellers",
    title: "Lista de preços FortiGate com códigos de serviço (FC-10-...-928/950/811/100/108/112...)",
    publisher: "Revendas (rackfinity.com, datacenter360.ca, tnp.net.uk)",
    url: "https://www.rackfinity.com/content/FortiGateWarranties.pdf",
    accessedAt: ACCESSED,
    official: false,
    note: "Transcrição da lista de preços da Fortinet. Conteúdo de ATP e UTP e códigos à la carte.",
  },
  {
    id: "fortinet-datasheet",
    title: "FortiGate datasheets e Product Matrix",
    publisher: "Fortinet",
    url: "https://www.fortinet.com/products/next-generation-firewall",
    accessedAt: ACCESSED,
    official: true,
  },
  {
    id: "fortinet-lifecycle",
    title: "Fortinet Product Life Cycle (Hardware)",
    publisher: "Fortinet Support",
    url: "https://support.fortinet.com/Information/ProductLifeCycle.aspx",
    official: true,
    note: "Portal com login. Política: fim de suporte 60 meses depois do fim de venda (EOO); última extensão (LSED) 12 meses antes do fim de suporte.",
  },
  {
    id: "fortinet-g-series-2025-2026",
    title: "Fortinet press releases: novos FortiGate G (700G em 05/2025, 3800G em 11/2025, 400G e 3500G em 05/2026, 1200G em 07/2026)",
    publisher: "Fortinet",
    url: "https://www.fortinet.com/corporate/about-us/newsroom/press-releases/2026/fortinet-expands-fortigate-g-series-to-secure-ai-from-data-center-to-modern-enterprise-edges",
    accessedAt: "2026-12-13",
    official: true,
    note: "Datasheets oficiais: fortigate-1200g-series.pdf, fortigate-3000g-series.pdf, fortigate-3500g-series.pdf e fortigate-3800g-series.pdf em fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/. O 1200G foi anunciado em 28/07/2026 com disponibilidade prevista para o 3º trimestre de 2026.",
  },
  {
    id: "fortinet-fortiguard-bundles",
    title: "FortiGuard Security Bundles for Network and AI Security",
    publisher: "Fortinet",
    url: "https://www.fortinet.com/support/support-services/fortiguard-security-subscriptions/fortigate-security-bundles",
    accessedAt: "2026-12-13",
    official: true,
    note: "Bundles Enterprise AI Service e NGFW Service, com FortiCare Premium incluído e FortiCare Elite como upgrade. Exemplos de SKU no FortiGuard Ordering Guide: FG-70G-BDL-809-DD e FG-70G-BDL-950-DD.",
  },
  {
    id: "fortinet-community-1100e",
    title: "Our company bought FG1100E in 2026 (resposta da equipe Fortinet na Fortinet Community)",
    publisher: "Fortinet Community (Staff)",
    url: "https://community.fortinet.com/support-forum-92/our-company-bought-fg1100e-in-2026-229781",
    accessedAt: "2026-12-13",
    official: true,
    note: "FG-1100E: fim de venda (EOO) em 13/09/2026, última extensão (LSED) em 13/09/2030 e fim de suporte em 13/09/2031, conforme resposta da equipe Fortinet.",
  },
  {
    id: "fortinet-lifecycle-mirror",
    title: "FortiGate appliances: datas de fim de suporte lidas do Product Life Cycle",
    publisher: "endoflife.ai",
    url: "https://endoflife.ai/fortigate-appliances",
    accessedAt: ACCESSED,
    official: false,
    note: "Fonte secundária que transcreve o portal da Fortinet. Datas de EOO e LSED calculadas pela política de 60 e 12 meses.",
  },
];

/* ---------- Modelos, códigos e ciclo de vida ---------- */

/** Código do modelo dentro do part number FC-10-XXXXX (guia oficial e listas de preço). */
const MODEL_CODE: Record<string, string> = {
  // Linha G (guia de pedidos oficial)
  "FG-30G": "FG30G",
  "FG-31G": "GT31G",
  "FG-50G": "GT50G",
  "FG-50G-5G": "F50G5",
  "FG-50G-POE": "F50GP",
  "FG-51G": "GT51G",
  "FG-51G-5G": "F51G5",
  "FG-51G-POE": "F51GP",
  "FG-70G": "GT70G",
  "FG-70G-POE": "G70GP",
  "FG-71G": "GT71G",
  "FG-71G-POE": "G71GP",
  "FG-90G": "0090G",
  "FG-91G": "0091G",
  "FG-120G": "F120G",
  "FG-121G": "F121G",
  "FG-200G": "FG2HG",
  "FG-201G": "F2H1G",
  "FG-400G": "FG4H0",
  "FG-700G": "0700G",
  "FG-900G": "0900G",
  "FWF-30G": "FW30G",
  "FWF-31G": "WF31G",
  "FWF-50G": "FW50G",
  "FWF-50G-5G": "W50G5",
  "FWF-51G": "FW51G",
  "FWF-70G": "FW70G",
  "FWF-70G-POE": "FW70P",
  "FWF-71G": "W071G",
  // Linha F e E (guia oficial e listas de preço)
  "FG-40F": "0040F",
  "FG-60F": "0060F",
  "FG-80F": "0080F",
  "FG-100F": "F100F",
  "FG-200F": "F200F",
  "FG-1000F": "F1K0F",
  "FG-1001F": "F1K1F",
  "FG-1800F": "F18HF",
  "FG-2600F": "F26HF",
  "FG-3000F": "F3K0F",
  "FG-3200F": "F3K2F",
  "FG-3500F": "F3K5F",
  "FG-4200F": "F42HF",
  "FG-4400F": "F44HF",
  "FG-4800F": "F48HF",
  "FG-60E": "0060E",
  "FG-401E": "0401E",
  "FG-600F": "0600F",
  "FG-2200E": "F22HE",
  "FG-3300E": "F33HE",
  "FG-3400E": "F3K4E",
};
const CODE_MODEL = Object.fromEntries(Object.entries(MODEL_CODE).map(([m, c]) => [c, m]));

const MIRROR = ["fortinet-lifecycle-mirror", "fortinet-lifecycle"];
const shiftMonths = (iso: string, months: number) => {
  const [y, m, d] = iso.split("-").map(Number);
  const t = y * 12 + (m - 1) + months;
  return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
};
/** Ciclo de vida a partir do fim de suporte publicado (EOO = EOS - 60 meses; LSED = EOS - 12 meses). */
function life(eos: string): Lifecycle {
  return {
    endOfSaleAt: shiftMonths(eos, -60),
    lastRenewalAt: shiftMonths(eos, -12),
    endOfSupportAt: eos,
    sourceIds: MIRROR,
    status: "draft",
    note: "Fim de suporte do Product Life Cycle da Fortinet (fonte secundária). Fim de venda e última renovação calculados pela política. Conferir no portal.",
  };
}
const ACTIVE: Lifecycle = {
  sourceIds: MIRROR,
  status: "draft",
  note: "Sem data de fim de suporte publicada no Product Life Cycle (dez/2026). Confirmar no portal.",
};
/** Modelos G lançados em 2025-2026, conferidos em press release e datasheet oficiais. Código de serviço FC-10 ainda não carregado. */
const NEW_G: Lifecycle = { sourceIds: ["fortinet-g-series-2025-2026"], status: "draft", note: "Lançamento recente da linha G. Código do modelo nos SKUs de serviço (FC-10-...) ainda não carregado: conferir no guia de pedidos." };
const to = (model: string, note?: string): Successor => ({ model, sku: model, note: note ?? "Sugestão do pacote pela faixa de desempenho. Validar throughput com inspeção e portas.", status: "draft" });

const HW: [string, string, Lifecycle, Successor[]?][] = [
  // Linha G
  ["FG-30G", "FortiGate 30G (desktop)", ACTIVE],
  ["FG-31G", "FortiGate 31G (desktop, com armazenamento)", ACTIVE],
  ["FG-50G", "FortiGate 50G (desktop)", ACTIVE],
  ["FG-50G-5G", "FortiGate 50G com 5G", ACTIVE],
  ["FG-50G-POE", "FortiGate 50G com PoE", ACTIVE],
  ["FG-51G", "FortiGate 51G (desktop, com armazenamento)", ACTIVE],
  ["FG-51G-5G", "FortiGate 51G com 5G", ACTIVE],
  ["FG-51G-POE", "FortiGate 51G com PoE", ACTIVE],
  ["FG-70G", "FortiGate 70G (desktop)", ACTIVE],
  ["FG-70G-POE", "FortiGate 70G com PoE", ACTIVE],
  ["FG-71G", "FortiGate 71G (desktop, com armazenamento)", ACTIVE],
  ["FG-71G-POE", "FortiGate 71G com PoE", ACTIVE],
  ["FG-90G", "FortiGate 90G (desktop)", ACTIVE],
  ["FG-91G", "FortiGate 91G (desktop, com armazenamento)", ACTIVE],
  ["FG-120G", "FortiGate 120G (1U)", ACTIVE],
  ["FG-121G", "FortiGate 121G (1U, com armazenamento)", ACTIVE],
  ["FG-200G", "FortiGate 200G", ACTIVE],
  ["FG-201G", "FortiGate 201G (com armazenamento)", ACTIVE],
  ["FG-400G", "FortiGate 400G", ACTIVE],
  ["FG-700G", "FortiGate 700G", ACTIVE],
  ["FG-900G", "FortiGate 900G", ACTIVE],
  ["FG-1200G", "FortiGate 1200G", NEW_G],
  ["FG-3000G", "FortiGate 3000G", NEW_G],
  ["FG-3500G", "FortiGate 3500G", NEW_G],
  ["FG-3800G", "FortiGate 3800G", NEW_G],
  ["FWF-30G", "FortiWiFi 30G", ACTIVE],
  ["FWF-31G", "FortiWiFi 31G", ACTIVE],
  ["FWF-50G", "FortiWiFi 50G", ACTIVE],
  ["FWF-50G-5G", "FortiWiFi 50G com 5G", ACTIVE],
  ["FWF-51G", "FortiWiFi 51G", ACTIVE],
  ["FWF-70G", "FortiWiFi 70G", ACTIVE],
  ["FWF-70G-POE", "FortiWiFi 70G com PoE", ACTIVE],
  ["FWF-71G", "FortiWiFi 71G", ACTIVE],
  // Linha F
  ["FG-40F", "FortiGate 40F (desktop)", ACTIVE],
  ["FG-60F", "FortiGate 60F (desktop)", life("2032-01-13"), [to("FG-70G")]],
  ["FG-61F", "FortiGate 61F (desktop, com armazenamento)", life("2032-01-13"), [to("FG-71G")]],
  ["FG-70F", "FortiGate 70F (desktop)", ACTIVE],
  ["FG-71F", "FortiGate 71F (desktop, com armazenamento)", ACTIVE],
  ["FG-80F", "FortiGate 80F (desktop)", ACTIVE],
  ["FG-81F", "FortiGate 81F (desktop, com armazenamento)", ACTIVE],
  ["FG-100F", "FortiGate 100F (1U)", life("2031-04-16"), [to("FG-120G")]],
  ["FG-101F", "FortiGate 101F (1U, com armazenamento)", life("2031-04-16"), [to("FG-121G")]],
  ["FG-200F", "FortiGate 200F", life("2031-03-01"), [to("FG-200G")]],
  ["FG-201F", "FortiGate 201F (com armazenamento)", ACTIVE],
  ["FG-400F", "FortiGate 400F", ACTIVE],
  ["FG-401F", "FortiGate 401F (com armazenamento)", ACTIVE],
  ["FG-600F", "FortiGate 600F", ACTIVE],
  ["FG-601F", "FortiGate 601F (com armazenamento)", ACTIVE],
  ["FG-1000F", "FortiGate 1000F", ACTIVE],
  ["FG-1001F", "FortiGate 1001F (com armazenamento)", ACTIVE],
  ["FG-1800F", "FortiGate 1800F", ACTIVE],
  ["FG-2600F", "FortiGate 2600F", ACTIVE],
  ["FG-3000F", "FortiGate 3000F", ACTIVE],
  ["FG-3200F", "FortiGate 3200F", ACTIVE],
  ["FG-3500F", "FortiGate 3500F", ACTIVE],
  ["FG-4200F", "FortiGate 4200F", ACTIVE],
  ["FG-4400F", "FortiGate 4400F", ACTIVE],
  ["FG-4800F", "FortiGate 4800F", ACTIVE],
  ["FWF-40F", "FortiWiFi 40F", life("2031-05-01"), [to("FWF-50G")]],
  ["FWF-60F", "FortiWiFi 60F", life("2031-05-01"), [to("FWF-70G")]],
  // Linha E
  ["FG-30E", "FortiGate 30E (desktop)", life("2027-03-31"), [to("FG-30G")]],
  ["FG-50E", "FortiGate 50E (desktop)", life("2027-03-31"), [to("FG-50G")]],
  ["FG-51E", "FortiGate 51E (desktop)", life("2027-07-15"), [to("FG-51G")]],
  ["FG-52E", "FortiGate 52E (desktop)", life("2025-04-15"), [to("FG-51G")]],
  ["FG-60E", "FortiGate 60E (desktop)", life("2026-12-29"), [to("FG-70G")]],
  ["FG-60E-POE", "FortiGate 60E com PoE", life("2027-10-14"), [to("FG-70G-POE")]],
  ["FG-61E", "FortiGate 61E (desktop)", life("2026-07-15"), [to("FG-71G")]],
  ["FG-80E", "FortiGate 80E (desktop)", life("2026-08-17"), [to("FG-90G")]],
  ["FG-80E-POE", "FortiGate 80E com PoE", life("2027-07-15"), [to("FG-90G", "Sugestão do pacote. O 90G não tem PoE: avaliar FG-70G-POE ou switch PoE.")]],
  ["FG-81E", "FortiGate 81E (desktop)", life("2026-11-14"), [to("FG-91G")]],
  ["FG-90E", "FortiGate 90E (desktop)", life("2025-04-15"), [to("FG-90G")]],
  ["FG-91E", "FortiGate 91E (desktop)", life("2023-05-29"), [to("FG-91G")]],
  ["FG-100E", "FortiGate 100E", life("2026-08-17"), [to("FG-120G")]],
  ["FG-100EF", "FortiGate 100EF", life("2026-08-17"), [to("FG-120G")]],
  ["FG-101E", "FortiGate 101E", life("2026-07-15"), [to("FG-121G")]],
  ["FG-140E", "FortiGate 140E", life("2024-03-14"), [to("FG-120G")]],
  ["FG-140E-POE", "FortiGate 140E com PoE", life("2026-07-15"), [to("FG-120G", "Sugestão do pacote. Validar a necessidade de PoE.")]],
  ["FG-200E", "FortiGate 200E", life("2030-10-13"), [to("FG-200G")]],
  ["FG-201E", "FortiGate 201E", life("2030-10-13"), [to("FG-201G")]],
  ["FG-300E", "FortiGate 300E", life("2026-07-15"), [to("FG-400G")]],
  ["FG-301E", "FortiGate 301E", life("2026-07-15"), [to("FG-400G")]],
  ["FG-400E", "FortiGate 400E", life("2030-10-13"), [to("FG-400G")]],
  ["FG-401E", "FortiGate 401E", life("2030-10-13"), [to("FG-400G")]],
  ["FG-500E", "FortiGate 500E", life("2026-07-15"), [to("FG-700G")]],
  ["FG-501E", "FortiGate 501E", life("2026-07-15"), [to("FG-700G")]],
  ["FG-600E", "FortiGate 600E", life("2032-02-13"), [to("FG-700G")]],
  ["FG-601E", "FortiGate 601E", life("2032-02-13"), [to("FG-700G")]],
  ["FG-1100E", "FortiGate 1100E", { endOfSaleAt: "2026-09-13", lastRenewalAt: "2030-09-13", endOfSupportAt: "2031-09-13", sourceIds: ["fortinet-community-1100e", "fortinet-lifecycle"], status: "validated", note: "Datas confirmadas pela equipe Fortinet (EOO, LSED e EOS)." }, [to("FG-1000F")]],
  ["FG-2000E", "FortiGate 2000E", life("2030-05-02"), [to("FG-1800F")]],
  ["FG-2500E", "FortiGate 2500E", life("2032-02-13"), [to("FG-2600F")]],
  ["FWF-30E", "FortiWiFi 30E", life("2026-10-15"), [to("FWF-30G")]],
  ["FWF-60E", "FortiWiFi 60E", life("2026-07-15"), [to("FWF-70G")]],
  // Linha D (fora de suporte)
  ["FG-60D", "FortiGate 60D", life("2023-09-23"), [to("FG-70G")]],
  ["FG-90D", "FortiGate 90D", life("2023-10-14"), [to("FG-90G")]],
  ["FG-100D", "FortiGate 100D", life("2023-07-26"), [to("FG-120G")]],
  ["FG-200D", "FortiGate 200D", life("2023-05-22"), [to("FG-200G")]],
  ["FG-300D", "FortiGate 300D", life("2023-10-11"), [to("FG-400G")]],
  ["FG-500D", "FortiGate 500D", life("2023-05-08"), [to("FG-700G")]],
  ["FG-600D", "FortiGate 600D", life("2024-10-14"), [to("FG-700G")]],
  ["FG-1000D", "FortiGate 1000D", life("2028-04-16"), [to("FG-1000F")]],
  ["FG-3000D", "FortiGate 3000D", life("2028-04-16"), [to("FG-3000F")]],
];

const hardware: HardwareModel[] = HW.map(([model, description, lifecycle, successors]) => ({ model, skus: [model], description, lifecycle, successors }));

/* ---------- Bundles e serviços ---------- */

const BUNDLE: Record<string, { tierId: string; name: string; kind: "bundle" | "support"; category: SkuRecord["category"]; legacy?: string; src: string }> = {
  "247": { tierId: "fcp", name: "FortiCare Premium (suporte 24x7)", kind: "support", category: "SUPPORT", src: "fortinet-skus-resellers" },
  "928": { tierId: "atp", name: "Advanced Threat Protection (ATP) com FortiCare Premium", kind: "bundle", category: "SECURITY_SERVICE", src: "fortinet-skus-resellers" },
  "950": { tierId: "utp", name: "Unified Threat Protection (UTP) com FortiCare Premium", kind: "bundle", category: "SECURITY_SERVICE", src: "fortinet-og-ngfw" },
  "809": { tierId: "ent", name: "Enterprise Protection com FortiCare Premium", kind: "bundle", category: "SECURITY_SERVICE", src: "fortinet-og-ngfw" },
  "811": { tierId: "ent", name: "Enterprise Protection (código antigo)", kind: "bundle", category: "SECURITY_SERVICE", legacy: "809", src: "fortinet-skus-resellers" },
  "879": { tierId: "utp", name: "SMB Protection (bundle antigo)", kind: "bundle", category: "SECURITY_SERVICE", legacy: "950", src: "fortinet-skus-resellers" },
  "841": { tierId: "ent", name: "360 Protection (bundle antigo)", kind: "bundle", category: "SECURITY_SERVICE", legacy: "809", src: "fortinet-skus-resellers" },
};
const TIER_CODE: Record<string, string> = { fcp: "247", atp: "928", utp: "950", ent: "809" };

/** Serviços avulsos (à la carte) e de suporte, por código. */
const ADDON: Record<string, { key: string; name: string; category: SkuRecord["category"] }> = {
  "100": { key: "amp", name: "Advanced Malware Protection (antivírus e sandbox em nuvem)", category: "SECURITY_SERVICE" },
  "108": { key: "ips", name: "FortiGuard IPS", category: "SECURITY_SERVICE" },
  "112": { key: "web-filtering", name: "FortiGuard Web & Video Filtering", category: "SECURITY_SERVICE" },
  "131": { key: "fortigate-cloud", name: "FortiGate Cloud (gerência, análise e 1 ano de logs)", category: "CLOUD_SERVICE" },
  "159": { key: "ot-security", name: "FortiGuard Industrial (OT) Security", category: "SECURITY_SERVICE" },
  "175": { key: "security-rating", name: "FortiGuard Security Rating", category: "SECURITY_SERVICE" },
  "231": { key: "iot-detection", name: "IoT Detection", category: "SECURITY_SERVICE" },
  "179": { key: "fmg-cloud", name: "FortiManager Cloud", category: "CLOUD_SERVICE" },
  "464": { key: "faz-cloud-soc", name: "FortiAnalyzer Cloud com SOCaaS", category: "CLOUD_SERVICE" },
  "288": { key: "sdwan-monitoring", name: "SD-WAN Cloud Assisted Monitoring", category: "CLOUD_SERVICE" },
  "289": { key: "sdwan-overlay", name: "SD-WAN Overlay Controller VPN", category: "CLOUD_SERVICE" },
  "319": { key: "sdwan-orchestrator", name: "SD-WAN Orchestrator", category: "CLOUD_SERVICE" },
  "1329": { key: "sdwan-bundle", name: "Bundle SD-WAN (conteúdo a conferir no guia de pedidos)", category: "SECURITY_SERVICE" },
  "1337": { key: "sdwan-bundle", name: "Bundle SD-WAN para filial (conteúdo a conferir no guia de pedidos)", category: "SECURITY_SERVICE" },
  "189": { key: "forticonverter", name: "FortiConverter (migração única)", category: "PROFESSIONAL_SERVICE" },
  "204": { key: "elite", name: "Upgrade de FortiCare Premium para Elite", category: "SUPPORT" },
  "284": { key: "ase", name: "FortiCare ASE (24x7 com atendimento avançado)", category: "SUPPORT" },
  "210": { key: "rma-nbd", name: "RMA Premium com entrega no próximo dia útil", category: "SUPPORT" },
  "211": { key: "rma-4h", name: "RMA Premium com entrega em 4 horas", category: "SUPPORT" },
  "212": { key: "rma-4h-onsite", name: "RMA Premium em 4 horas com técnico no local", category: "SUPPORT" },
  "301": { key: "secure-rma", name: "Secure RMA (equipamento com defeito não volta)", category: "SUPPORT" },
};

const features = [
  { id: "app-control", name: "Controle de aplicações", tiers: ["fcp", "atp", "utp", "ent"], description: "Assinaturas de aplicação acompanham o FortiCare.", sourceIds: ["fortinet-skus-resellers"] },
  { id: "ips", name: "IPS", tiers: ["atp", "utp", "ent"], sourceIds: ["fortinet-skus-resellers", "fortinet-og-ngfw"] },
  { id: "amp", name: "Advanced Malware Protection (antivírus, botnet, sandbox em nuvem)", tiers: ["atp", "utp", "ent"], sourceIds: ["fortinet-skus-resellers", "fortinet-og-ngfw"] },
  { id: "web-filtering", name: "Filtro web (URL) e de vídeo", tiers: ["utp", "ent"], sourceIds: ["fortinet-skus-resellers", "fortinet-og-ngfw"] },
  { id: "dns-filtering", name: "Filtro DNS", tiers: ["utp", "ent"], sourceIds: ["fortinet-og-ngfw", "fortinet-datasheet"] },
  { id: "antispam", name: "Antispam", tiers: ["utp", "ent"], sourceIds: ["fortinet-skus-resellers", "fortinet-og-ngfw"] },
  { id: "inline-malware", name: "Prevenção de malware inline com IA", tiers: ["ent"], sourceIds: ["fortinet-og-ngfw"] },
  { id: "dlp", name: "Prevenção de perda de dados (DLP)", tiers: ["ent"], needsService: true, sourceIds: ["fortinet-og-ngfw"] },
  { id: "attack-surface", name: "Attack Surface Security (IoT e Security Rating)", tiers: ["ent"], needsService: true, sourceIds: ["fortinet-og-ngfw"] },
];

const base = { vendor: "fortinet" as const, familyId: "fortinet-fortigate", status: "draft" as const };
const years = (m: number) => `${m / 12} ${m === 12 ? "ano" : "anos"}`;

export const fortinetFortigate: FamilyPack = {
  id: "fortinet-fortigate",
  vendor: "fortinet",
  vendorName: "Fortinet",
  name: "Fortinet FortiGate",
  technology: "Firewall (NGFW) e SD-WAN",
  category: "security",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "firewall", plural: "firewalls" },
  coverageLabel: "Bundle FortiGuard ou FortiCare",
  tiers: [
    { id: "fcp", name: "Só FortiCare Premium", rank: 1 },
    { id: "atp", name: "ATP", rank: 2 },
    { id: "utp", name: "UTP", rank: 3 },
    { id: "ent", name: "Enterprise Protection", rank: 4 },
  ],
  features,
  hardware,
  skus: hardware.map((h) => ({ ...base, sku: h.model, category: "HARDWARE", kind: "hardware", model: h.model, description: h.description, sourceIds: ["fortinet-og-ngfw"] })),
  parseSku: (sku) => {
    const sub = /^FC-10-([0-9A-Z]{5,6})-(\d{3,4})-02-(\d{2})$/.exec(sku);
    if (sub) {
      const [, code, svc, term] = sub;
      const model = CODE_MODEL[code];
      const termMonths = Number(term);
      const where = model ?? `modelo ${code} não cadastrado`;
      const b = BUNDLE[svc];
      if (b) {
        return {
          ...base,
          sku,
          category: b.category,
          kind: b.kind,
          tierId: b.tierId,
          serviceKey: "protection",
          model,
          termMonths,
          legacy: b.legacy && model ? { replacedBy: `FC-10-${code}-${b.legacy}-02-${term}`, note: `${b.name}: substituído pelo bundle atual.` } : undefined,
          description: `${b.name}, ${where}, ${years(termMonths)}`,
          sourceIds: [b.src],
        };
      }
      const a = ADDON[svc];
      if (!a) return null;
      return { ...base, sku, category: a.category, kind: a.category === "SUPPORT" ? "addon" : a.category === "PROFESSIONAL_SERVICE" ? "service" : "addon", model, termMonths, serviceKey: a.key, description: `${a.name}, ${where}, ${years(termMonths)}`, sourceIds: ["fortinet-skus-resellers"] };
    }
    const hw = /^(FG|FWF)-(\d{2,4}[A-Z]{1,2}(?:-(?:POE|5G|DSL|SFP|3G4G))?)(-BDL-(\d{3,4})-(\d{2}))?$/.exec(sku);
    if (hw) {
      const model = `${hw[1]}-${hw[2]}`;
      const bundle = hw[4] ? BUNDLE[hw[4]] : undefined;
      return {
        ...base,
        sku,
        category: "HARDWARE",
        kind: "hardware",
        model,
        description: bundle ? `${model} com ${bundle.name} (${years(Number(hw[5]))} inicial)` : `${hw[1] === "FWF" ? "FortiWiFi" : "FortiGate"} ${hw[2]}`,
        sourceIds: ["fortinet-og-ngfw"],
      };
    }
    return null;
  },
  renewalSku: ({ tierId, termMonths, model }) => {
    const code = model ? MODEL_CODE[model] : undefined;
    const bundle = TIER_CODE[tierId];
    if (!code || !bundle || ![12, 36, 60].includes(termMonths)) return null;
    return `FC-10-${code}-${bundle}-02-${termMonths}`;
  },
  supportedTerms: [12, 36, 60],
  questions: attachedQuestions({
    features,
    haHelp: "Na Fortinet cada unidade do cluster HA precisa da própria assinatura. Informe para conferência.",
  }),
  rules: [
    { id: "FTNT-01", name: "Um bundle por unidade", description: "Cada FortiGate, inclusive a segunda unidade de um HA, precisa de suporte e serviços próprios.", sourceIds: ["fortinet-datasheet"] },
    { id: "FTNT-02", name: "Part number codifica modelo, serviço e prazo", description: "FC-10-[modelo]-[serviço]-02-[meses]. 247 = FortiCare Premium, 928 = ATP, 950 = UTP, 809 = Enterprise Protection, 1329/1337 = SD-WAN. Códigos de modelo seguem o guia de pedidos (ex.: GT70G, F120G).", sourceIds: ["fortinet-og-ngfw", "fortinet-skus-resellers"] },
    { id: "FTNT-03", name: "Bundles antigos", description: "811 (Enterprise Protection antigo), 879 (SMB Protection) e 841 (360 Protection) deram lugar aos bundles atuais.", sourceIds: ["fortinet-skus-resellers"] },
    { id: "FTNT-04", name: "Última extensão um ano antes do fim de suporte", description: "Depois da Last Service Extension Date (12 meses antes do fim de suporte) a Fortinet não aceita estender contratos do modelo.", sourceIds: ["fortinet-lifecycle"] },
  ],
  hints: {
    ha: "Na Fortinet não há desconto de HA por SKU: cada unidade do cluster leva o próprio bundle.",
    lifecycle: "Datas de fim de suporte do Product Life Cycle da Fortinet (fonte secundária). Conferir no portal e informar em Datas de ciclo de vida se o portal mostrar outra.",
    refresh: "Os sucessores são sugestões pela faixa de desempenho. Na linha G, 40G não existe: os desktops são 30G, 50G, 70G e 90G.",
  },
  sources,
  status: "draft",
  validatedAt: ACCESSED,
  validatedBy: "Pacote VITA Lens (guia de pedidos oficial + fontes secundárias)",
  notes: [
    "Códigos de modelo e bundles Enterprise/UTP do guia de pedidos oficial. Conteúdo de ATP e UTP pela lista de preços transcrita.",
    "Datas de fim de suporte de fonte secundária: o pacote fica em rascunho até conferir no portal da Fortinet.",
    "Renovação reconhecida para qualquer código FC-10. Códigos fora da tabela aparecem como modelo não cadastrado.",
    "Licenciamento em transição (dez/2026): a página FortiGuard Security Bundles e o FortiGuard Ordering Guide (FGD-OG-R33-20261120) usam os nomes Enterprise AI Service Bundle (código 809) e NGFW Service Bundle (código 950). O guia de NGFW de 28/08/2026 ainda lista Enterprise e UTP. Sem aviso oficial com data de troca: níveis mantidos.",
  ],
};
