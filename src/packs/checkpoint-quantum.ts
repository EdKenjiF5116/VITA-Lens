import type { FamilyPack, HardwareModel, Lifecycle, SkuRecord, Source, Successor } from "@/domain/types";
import { attachedQuestions } from "./common";

const ACCESSED = "2026-12-07";

const sources: Source[] = [
  {
    id: "cp-lifecycle",
    title: "Support Life Cycle Policy (Latest Announcements)",
    publisher: "Check Point Software",
    url: "https://www.checkpoint.com/support-services/support-life-cycle-policy/",
    accessedAt: "2026-12-23",
    official: true,
    note: "Datas publicadas só com mês e ano. O pacote usa o primeiro dia do mês. Em 23/12/2026, Latest Announcements: 3600 e 3800 notificados em abr/2026 (fim de venda fev/2027, fim de suporte fev/2032); 6200, 6400, 6600, 6700, 6900, 7000, 16200, 16600, 26000, 28000, 28600, QLS250, QLS450, QLS650, QLS800, MLS200 e MLS400 notificados em jan/2026 (fim de venda out/2026, fim de suporte out/2031). Nenhum Quantum Force com fim de venda. A tabela de software da linha Spark dá suporte ao R81.10.xx até dez/2026 (1500 PRO, 1600, 1800, 1900 e 2000) e ao R82.00.xx até out/2029.",
  },
  {
    id: "cp-sk-appliances",
    title: "sk96246 / sk110052: documentação e datas por família de appliance",
    publisher: "Check Point Support Center",
    url: "https://support.checkpoint.com/results/sk/sk110052",
    accessedAt: ACCESSED,
    official: true,
  },
  {
    id: "cp-datasheet",
    title: "Quantum Security Gateway datasheets (pacotes NGFW, NGTP e SandBlast; SKUs CPSB)",
    publisher: "Check Point Software",
    url: "https://www.checkpoint.com/es/downloads/products/quantum-force-29200-datasheet.pdf",
    accessedAt: ACCESSED,
    official: true,
    note: "Formato de renovação CPSB-<pacote>-<modelo>[-PLUS]-<anos>Y. Add-ons IOTP, SDWAN e DLP.",
  },
];

const features = [
  { id: "firewall-vpn", name: "Firewall, VPN, Mobile Access e Identity Awareness", tiers: ["ngfw", "ngtp", "snbt"], sourceIds: ["cp-datasheet"] },
  { id: "ips-appctl", name: "IPS e controle de aplicações", tiers: ["ngfw", "ngtp", "snbt"], sourceIds: ["cp-datasheet"] },
  { id: "url-filtering", name: "Filtro de URL", tiers: ["ngtp", "snbt"], sourceIds: ["cp-datasheet"] },
  { id: "antivirus-antibot", name: "Antivírus e Anti-Bot", tiers: ["ngtp", "snbt"], sourceIds: ["cp-datasheet"] },
  { id: "antispam", name: "Anti-Spam e segurança de e-mail", tiers: ["ngtp", "snbt"], sourceIds: ["cp-datasheet"] },
  { id: "threat-emulation", name: "Threat Emulation (sandbox)", tiers: ["snbt"], sourceIds: ["cp-datasheet"] },
  { id: "threat-extraction", name: "Threat Extraction (limpeza de arquivos, CDR)", tiers: ["snbt"], sourceIds: ["cp-datasheet"] },
];

const TIER_CODE: Record<string, string> = { ngfw: "NGFW", ngtp: "NGTP", snbt: "SNBT" };
const CODE_TIER: Record<string, string> = { NGFW: "ngfw", NGTP: "ngtp", SNBT: "snbt", NGTX: "snbt" };
const TIER_NAME: Record<string, string> = { ngfw: "NGFW", ngtp: "NGTP", snbt: "SandBlast (SNBT/NGTX)" };
const ADDON: Record<string, string> = { IOTP: "Quantum IoT Network Protection", SDWAN: "Quantum SD-WAN", DLP: "Data Loss Prevention" };

const month = (ym: string) => `${ym}-01`;
const eol = (eos: string, eost: string, note?: string, ann?: string): Lifecycle => ({
  announcedAt: ann ? month(ann) : undefined,
  endOfSaleAt: month(eos),
  endOfSupportAt: month(eost),
  sourceIds: ["cp-lifecycle"],
  status: "validated",
  note: note ?? "Datas publicadas com mês e ano. Dia ajustado para o primeiro do mês.",
});
const ACTIVE: Lifecycle = { sourceIds: ["cp-lifecycle"], status: "validated", note: "Sem fim de venda publicado na política de ciclo de vida (dez/2026)." };
const UNKNOWN: Lifecycle = { sourceIds: ["cp-lifecycle"], status: "draft", note: "Linha Spark: as datas de hardware não apareceram no texto literal da política de ciclo de vida (13/12 e 23/12/2026); a tabela de software dá suporte ao R81.10.xx até dez/2026 e ao R82.00.xx até out/2029. Conferir as datas de hardware no Support Center." };
const NOTIF_JAN26 = "Aviso publicado em jan/2026. Datas publicadas com mês e ano; dia ajustado para o primeiro do mês.";
const NOTIF_APR26 = "Aviso publicado em abr/2026. Datas publicadas com mês e ano; dia ajustado para o primeiro do mês.";
const to = (model: string, note?: string): Successor => ({ model, sku: `CPAP-SG${model}-SNBT`, note: note ?? "Sucessor recomendado pela Check Point. Validar desempenho e portas.", status: "validated" });

const LIST: [string, string, Lifecycle, Successor[]?][] = [
  // Quantum Force (linha atual)
  ...(["3920", "3950", "9100", "9200", "9300", "9400", "9700", "9800", "19100", "19200", "29100", "29200"].map((m) => [m, `Quantum Force ${m}`, ACTIVE] as [string, string, Lifecycle])),
  // Quantum com fim de venda anunciado
  ["3600", "Quantum 3600", eol("2027-02", "2032-02", NOTIF_APR26, "2026-04"), [to("3920")]],
  ["3800", "Quantum 3800", eol("2027-02", "2032-02", NOTIF_APR26, "2026-04"), [to("3950")]],
  ["6200", "Quantum 6200", eol("2026-10", "2031-10", NOTIF_JAN26, "2026-01"), [to("9100")]],
  ["6400", "Quantum 6400", eol("2026-10", "2031-10", NOTIF_JAN26, "2026-01"), [to("9200")]],
  ["6600", "Quantum 6600", eol("2026-10", "2031-10", NOTIF_JAN26, "2026-01"), [to("9300")]],
  ["16200", "Quantum 16200", eol("2026-10", "2031-10", NOTIF_JAN26, "2026-01"), [to("19200")]],
  ["16600", "Quantum 16600 HyperScale", eol("2026-10", "2031-10", NOTIF_JAN26, "2026-01"), [to("19100")]],
  ["26000", "Quantum 26000", eol("2026-10", "2031-10", NOTIF_JAN26, "2026-01"), [to("19200", "Sucessor como publicado pela Check Point (19200). Para data center, avaliar também a linha 29000.")]],
  ["6700", "Quantum 6700", eol("2026-10", "2031-10", NOTIF_JAN26, "2026-01"), [to("9400")]],
  ["6900", "Quantum 6900", eol("2026-10", "2031-10", NOTIF_JAN26, "2026-01"), [to("9700")]],
  ["7000", "Quantum 7000", eol("2026-10", "2031-10", NOTIF_JAN26, "2026-01"), [to("9800")]],
  ["28000", "Quantum 28000", eol("2026-10", "2031-10", NOTIF_JAN26, "2026-01"), [to("29100")]],
  // Fora de suporte ou perto
  ["16000", "16000 Appliance", eol("2022-03", "2027-03"), [to("19100")]],
  ["6800", "6800 Appliance", eol("2020-12", "2025-12"), [to("9800")]],
  ["3100", "3100 Appliance", eol("2020-12", "2025-12"), [to("3920", "A Check Point indicou o 3600, que também já tem fim de venda. Sugestão do pacote: 3920.")]],
  ["3200", "3200 Appliance", eol("2020-12", "2025-12"), [to("3950", "A Check Point indicou o 3800, que também já tem fim de venda. Sugestão do pacote: 3950.")]],
  ["23500", "23500 Appliance", eol("2020-12", "2025-12", "Linha 23000: last time buy em dez/2020 e fim de suporte em dez/2025 (sk96246)."), [to("19200")]],
  ["23800", "23800 Appliance", eol("2020-12", "2025-12", "Linha 23000: last time buy em dez/2020 e fim de suporte em dez/2025 (sk96246)."), [to("29100")]],
  // Quantum Spark (SMB)
  ...(["1530", "1550", "1570", "1590", "1600", "1800", "1900", "2000"].map((m) => [m, `Quantum Spark ${m}`, UNKNOWN] as [string, string, Lifecycle])),
];

/** Base e Plus usam licenças diferentes (CPSB-...-6200 e CPSB-...-6200-PLUS). */
const hardware: HardwareModel[] = LIST.flatMap(([model, description, lifecycle, successors]) => {
  const base: HardwareModel = { model, skus: [`CPAP-SG${model}-SNBT`, `CPAP-SG${model}-NGTP`, `CPAP-SG${model}`], description, lifecycle, successors };
  if (/^(1[5-9]|20)\d{2}$/.test(model)) return [base];
  return [base, { model: `${model}-PLUS`, skus: [`CPAP-SG${model}-PLUS-SNBT`, `CPAP-SG${model}-PLUS`], description: `${description} Plus`, lifecycle, successors: successors?.map((s) => ({ ...s })) }];
});

const base = { vendor: "checkpoint" as const, familyId: "checkpoint-quantum" };

export const checkpointQuantum: FamilyPack = {
  id: "checkpoint-quantum",
  vendor: "checkpoint",
  vendorName: "Check Point",
  name: "Check Point Quantum (Security Gateways)",
  technology: "Firewall (NGFW)",
  category: "security",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "gateway", plural: "gateways" },
  coverageLabel: "Pacote de segurança por gateway",
  tiers: [
    { id: "ngfw", name: "NGFW", rank: 1 },
    { id: "ngtp", name: "NGTP", rank: 2 },
    { id: "snbt", name: "SandBlast (SNBT/NGTX)", rank: 3 },
  ],
  features,
  hardware,
  skus: hardware.flatMap((h) =>
    h.skus.map<SkuRecord>((sku) => ({ ...base, sku, category: "HARDWARE", kind: "hardware", model: h.model, description: `Check Point ${h.description}`, status: "validated", sourceIds: h.lifecycle?.sourceIds ?? ["cp-lifecycle"] })),
  ),
  parseSku: (sku) => {
    const m = /^CPSB-(NGFW|NGTP|SNBT|NGTX|IOTP|SDWAN|DLP)(?:-SS-PREM)?-(\d{4,5}W?)(-PLUS)?-(\d)Y$/.exec(sku);
    if (!m) return null;
    const [, code, num, plus, years] = m;
    const model = `${num}${plus ? "-PLUS" : ""}`;
    const termMonths = Number(years) * 12;
    const tierId = CODE_TIER[code];
    if (tierId) {
      return { ...base, sku, category: "SECURITY_SERVICE", kind: "bundle", tierId, serviceKey: "protection", model, termMonths, description: `Pacote ${TIER_NAME[tierId]}, ${model}, ${years} ${years === "1" ? "ano" : "anos"}`, status: "draft", sourceIds: ["cp-datasheet"] };
    }
    return { ...base, sku, category: "SECURITY_SERVICE", kind: "addon", serviceKey: code.toLowerCase(), model, termMonths, description: `${ADDON[code]}, ${model}, ${years} ${years === "1" ? "ano" : "anos"}`, status: "draft", sourceIds: ["cp-datasheet"] };
  },
  renewalSku: ({ tierId, termMonths, model }) => {
    const code = TIER_CODE[tierId];
    if (!model || !code || ![12, 24, 36, 48, 60].includes(termMonths)) return null;
    return `CPSB-${code}-${model}-${termMonths / 12}Y`;
  },
  supportedTerms: [12, 36, 60],
  questions: attachedQuestions({ features, haHelp: "Na Check Point cada membro do cluster precisa do próprio pacote de segurança. Informe quantos são secundários." }),
  rules: [
    { id: "CP-01", name: "Pacote por gateway e por modelo", description: "Os pacotes NGFW, NGTP e SandBlast são vendidos por modelo de appliance (Base e Plus têm SKUs próprios).", sourceIds: ["cp-datasheet"] },
    { id: "CP-02", name: "Fim de suporte cinco anos após o fim de venda", description: "Suporte TAC e RMA até cinco anos depois do fim de venda. Releases de manutenção até três anos depois.", sourceIds: ["cp-lifecycle"] },
    { id: "CP-03", name: "Primeiro ano com SandBlast", description: "Appliances novos vêm com o primeiro ano de SandBlast. Na renovação o cliente pode escolher NGFW, NGTP ou SandBlast conforme o uso.", sourceIds: ["cp-datasheet", "cp-lifecycle"] },
  ],
  hints: {
    downgrade: "Na renovação é possível descer de SandBlast para NGTP ou NGFW. Confirmar se Threat Emulation e Threat Extraction estão em uso.",
    lifecycle: "Datas da política de ciclo de vida da Check Point (mês e ano).",
    refresh: "A Check Point indica a linha Quantum Force (3900, 9000, 19000, 29000) como sucessora.",
  },
  sources,
  status: "draft",
  validatedAt: ACCESSED,
  validatedBy: "Pacote VITA Lens (fontes oficiais Check Point)",
  notes: [
    "Ciclo de vida e sucessores oficiais. SKUs de renovação reconhecidos pelo padrão do datasheet e marcados como rascunho até conferir no catálogo.",
    "Quantum Spark sem datas carregadas. Maestro, Smart-1 e CloudGuard ainda fora do pacote.",
  ],
};
