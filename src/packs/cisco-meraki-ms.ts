import type { Feature, Lifecycle, SkuRecord, Source, Successor } from "@/domain/types";
import { attachedQuestions } from "./common";
import { MERAKI_ACTIVE, MERAKI_SOURCES, MERAKI_VALIDATED, eol, merakiAttachedPack, succ, termFrom, termLabel, type MerakiHardware } from "./meraki-shared";

const sources: Source[] = [
  {
    id: "meraki-ms-subscription",
    title: "Subscription - MS Licensing",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/Platform_Management/Product_Information/Meraki_Licensing/Subscription_Licensing/Subscription_-_MS_Licensing",
    accessedAt: MERAKI_VALIDATED,
    official: true,
    note: "Lista completa de modelos por classe e recursos Essentials x Advantage.",
  },
  {
    id: "meraki-ms130-ds",
    title: "MS130 Datasheet (licenciamento)",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/Switching/MS_-_Switches/Product_Information/Overviews_and_Datasheets/MS130_Datasheet",
    accessedAt: MERAKI_VALIDATED,
    official: true,
  },
  {
    id: "meraki-ms150-ds",
    title: "MS150 Datasheet (licenciamento)",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/Switching/MS_-_Switches/Product_Information/Overviews_and_Datasheets/MS150_Datasheet",
    accessedAt: MERAKI_VALIDATED,
    official: true,
  },
  {
    id: "meraki-ms390-ds",
    title: "MS390 Datasheet (licenciamento)",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/Switching/MS_-_Switches/Product_Information/Overviews_and_Datasheets/MS390_Datasheet",
    accessedAt: MERAKI_VALIDATED,
    official: true,
  },
  {
    id: "meraki-c9300m-ds",
    title: "Catalyst 9300X-M Datasheet (licenciamento)",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/Switching/Cloud_Management_with_IOS_XE/Product_Information/Overviews_and_Datasheets/Catalyst_9300X-M_Datasheet",
    accessedAt: MERAKI_VALIDATED,
    official: true,
  },
  {
    id: "meraki-ms120-eos",
    title: "End-of-Sale Announcement MS120 Family (substituto MS130)",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/@api/deki/files/25497/EOS_MS120_FAMILY_updated2.pdf?revision=1",
    accessedAt: MERAKI_VALIDATED,
    official: true,
  },
  {
    id: "meraki-ms225-eos",
    title: "End-of-Sale Announcement MS225 (substituto MS150)",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/@api/deki/files/35120/MS225_EOS_PDF.pdf?revision=1",
    accessedAt: MERAKI_VALIDATED,
    official: true,
  },
  MERAKI_SOURCES.eol,
  MERAKI_SOURCES.coterm,
  MERAKI_SOURCES.faq,
  MERAKI_SOURCES.subscriptionSkus,
  MERAKI_SOURCES.merakiSubEol,
];

const SUB = ["meraki-ms-subscription"];

const features: Feature[] = [
  { id: "l2-l3", name: "Gerenciamento central, VLANs, roteamento L3, ECMP, QoS e multicast", tiers: ["ent", "adv"], sourceIds: SUB },
  { id: "access-policies", name: "Políticas de acesso 802.1X, CoA e redirecionamento de URL", tiers: ["ent", "adv"], sourceIds: SUB },
  { id: "port-security", name: "Port isolation, DAI, UDLD e perfis de porta", tiers: ["ent", "adv"], sourceIds: SUB },
  { id: "warm-spare", name: "Warm spare e empilhamento", tiers: ["ent", "adv"], sourceIds: SUB },
  { id: "adaptive-policy", name: "Adaptive Policy (segmentação por SGT)", tiers: ["adv"], description: "Só em MS130X/R, MS150, MS390, Catalyst 9300-M e C9200L.", needsService: true, sourceIds: SUB },
  { id: "netflow-eta", name: "NetFlow v10 (IPFIX) e Encrypted Traffic Analytics", tiers: ["adv"], description: "Só em MS390 e Catalyst 9300-M.", sourceIds: SUB },
  { id: "cloud-evpn", name: "Cloud EVPN Fabric", tiers: ["adv"], description: "Catalyst gerenciado em nuvem com IOS XE 17.18.2 ou mais novo.", needsService: true, sourceIds: SUB },
];

const T_CLASSIC = [12, 36, 60, 84, 120];

/* ---------- Ciclo de vida por linha (página oficial de EOL) ---------- */

const LIFE: Record<string, Lifecycle> = {
  MS120: eol("2024-03-28", "2025-03-28", "2030-03-28"),
  MS125: eol("2024-03-28", "2025-03-28", "2030-03-28"),
  MS210: eol("2025-10-30", "2026-04-30", "2031-04-30"),
  MS225: eol("2025-10-30", "2026-04-30", "2031-04-30"),
  MS250: eol("2024-08-28", "2025-08-08", "2030-08-08"),
  MS350: eol("2024-08-28", "2025-08-08", "2030-08-08"),
  MS355: eol("2024-08-28", "2025-08-08", "2030-08-08"),
  MS410: eol("2024-03-28", "2024-09-28", "2029-09-28"),
  MS425: eol("2024-03-28", "2024-06-24", "2029-09-28"),
  MS450: eol("2026-04-30", "2026-10-29", "2031-10-31"),
  MS220: eol("2017-03-16", "2017-07-29", "2024-07-29"),
  MS320: eol("2016-12-08", "2017-03-31", "2024-03-31"),
  MS420: eol("2016-08-01", "2016-10-31", "2023-10-31"),
  MS22: eol("2013-11-05", "2014-04-26", "2021-04-26"),
  MS42: eol("2013-11-05", "2014-04-26", "2021-04-26"),
};

/** Datas de fim de venda que diferem do restante da série. */
const EOS_OVERRIDE: Record<string, string> = {
  "MS120-8FP": "2025-02-20",
  "MS350-24": "2025-07-11",
  "MS350-24P": "2025-05-30",
  "MS350-48LP": "2025-05-30",
  "MS350-48FP": "2025-07-22",
  "MS355-48X": "2025-05-30",
};

function lifeFor(model: string): Lifecycle {
  if (model === "MS220-8" || model === "MS220-8P") return eol("2018-01-09", "2018-09-21", "2025-09-21");
  const series = /^(MS\d{2,3})/.exec(model)?.[1] ?? "";
  const base = LIFE[series];
  if (!base) return MERAKI_ACTIVE;
  const eos = EOS_OVERRIDE[model];
  return eos ? { ...base, endOfSaleAt: eos } : base;
}

/* ---------- Sucessores ---------- */

const official = (model: string, sku: string, src: string): Successor => ({ model, sku, note: `Substituto indicado no aviso oficial de fim de venda (${src}).`, status: "validated" });

const SUCC: Record<string, Successor[]> = {
  "MS120-8": [official("MS130-CMPT", "MS130-8-HW", "MS120")],
  "MS120-8LP": [official("MS130-CMPT", "MS130-8P-HW", "MS120")],
  "MS120-8FP": [official("MS130-CMPT", "MS130-8P-HW", "MS120")],
  "MS120-24": [official("MS130-24", "MS130-24-HW", "MS120")],
  "MS120-24P": [official("MS130-24", "MS130-24P-HW", "MS120")],
  "MS120-48": [official("MS130-48", "MS130-48-HW", "MS120")],
  "MS120-48LP": [official("MS130-48", "MS130-48P-HW", "MS120")],
  "MS120-48FP": [official("MS130-48", "MS130-48P-HW", "MS120")],
  "MS225-24": [official("MS150-24", "MS150-24T-4X", "MS225")],
  "MS225-24P": [official("MS150-24", "MS150-24P-4X", "MS225")],
  "MS225-48": [official("MS150-48", "MS150-48T-4X", "MS225")],
  "MS225-48LP": [official("MS150-48", "MS150-48LP-4X", "MS225")],
  "MS225-48FP": [official("MS150-48", "MS150-48FP-4X", "MS225")],
  "MS125-24": [succ("MS150-24", "MS150-24T-4X")],
  "MS125-24P": [succ("MS150-24", "MS150-24P-4X")],
  "MS125-48": [succ("MS150-48", "MS150-48T-4X")],
  "MS125-48LP": [succ("MS150-48", "MS150-48LP-4X")],
  "MS125-48FP": [succ("MS150-48", "MS150-48FP-4X")],
  "MS210-24": [succ("MS150-24", "MS150-24T-4G")],
  "MS210-24P": [succ("MS150-24", "MS150-24P-4G")],
  "MS210-48": [succ("MS150-48", "MS150-48T-4G")],
  "MS210-48LP": [succ("MS150-48", "MS150-48LP-4G")],
  "MS210-48FP": [succ("MS150-48", "MS150-48FP-4G")],
  "MS250-24": [succ("C9300-24", "C9300L-24T-4X-M")],
  "MS250-24P": [succ("C9300-24", "C9300L-24P-4X-M")],
  "MS250-48": [succ("C9300-48", "C9300L-48T-4X-M")],
  "MS250-48LP": [succ("C9300-48", "C9300L-48P-4X-M")],
  "MS250-48FP": [succ("C9300-48", "C9300L-48PF-4X-M")],
  "MS350-24": [succ("C9300-24", "C9300-24T-M")],
  "MS350-24P": [succ("C9300-24", "C9300-24P-M")],
  "MS350-24X": [succ("C9300-24", "C9300-24UX-M")],
  "MS350-48": [succ("C9300-48", "C9300-48T-M")],
  "MS350-48LP": [succ("C9300-48", "C9300-48P-M")],
  "MS350-48FP": [succ("C9300-48", "C9300-48U-M", "Sugestão do pacote: validar o orçamento de PoE (o MS350-48FP tem 740 W).")],
  "MS355-24X": [succ("C9300-24", "C9300X-24HX-M")],
  "MS355-24X2": [succ("C9300-24", "C9300X-24HX-M")],
  "MS355-48X": [succ("C9300-48", "C9300X-48HX-M")],
  "MS355-48X2": [succ("C9300-48", "C9300X-48HX-M")],
  "MS410-16": [succ("C9300-24", "C9300X-12Y-M", "Sugestão do pacote para agregação em fibra. Validar a quantidade de portas SFP.")],
  "MS410-32": [succ("C9300-24", "C9300X-24Y-M", "Sugestão do pacote para agregação em fibra. Validar a quantidade de portas SFP.")],
  "MS425-16": [succ("C9300-24", "C9300X-12Y-M", "Sugestão do pacote para agregação 10G. Validar portas e uplinks 40G/100G.")],
  "MS425-32": [succ("C9300-24", "C9300X-24Y-M", "Sugestão do pacote para agregação 10G. Validar portas e uplinks 40G/100G.")],
  "MS450-12": [succ("Catalyst 9500 gerenciado em nuvem", "A-DEFINIR-MS450", "Sucessor a definir com o especialista (agregação 40G/100G).")],
};

/* ---------- Modelos ---------- */

const CLASSIC: Record<string, string[]> = {
  MS120: ["8", "8LP", "8FP", "24", "24P", "48", "48LP", "48FP"],
  MS125: ["24", "24P", "48", "48LP", "48FP"],
  MS210: ["24", "24P", "48", "48LP", "48FP"],
  MS225: ["24", "24P", "48", "48LP", "48FP"],
  MS250: ["24", "24P", "48", "48LP", "48FP"],
  MS350: ["24", "24P", "24X", "48", "48LP", "48FP"],
  MS355: ["24X", "24X2", "48X", "48X2"],
  MS410: ["16", "32"],
  MS425: ["16", "32"],
  MS450: ["12"],
  MS220: ["8", "8P", "24", "24P", "48", "48LP", "48FP"],
  MS320: ["24", "24P", "48", "48LP", "48FP"],
  MS420: ["24", "48"],
};

const portsLabel = (v: string) => {
  const n = /^\d+/.exec(v)?.[0];
  const suf = v.slice(n?.length ?? 0);
  const extra: Record<string, string> = { P: "PoE+", LP: "PoE+ 370 W", FP: "PoE+ 740 W", X: "mGig/UPoE", X2: "mGig 5G/UPoE" };
  return `${n} portas${suf ? ` ${extra[suf] ?? suf}` : ""}`;
};

const classic: MerakiHardware[] = Object.entries(CLASSIC).flatMap(([series, variants]) =>
  variants.map<MerakiHardware>((v) => {
    const model = `${series}-${v}`;
    return { model, skus: [`${model}-HW`], description: `${series}, ${portsLabel(v)}`, lifecycle: lifeFor(model), successors: SUCC[model], terms: T_CLASSIC };
  }),
);

const legacy100: MerakiHardware[] = ["MS22", "MS22P", "MS42", "MS42P"].map((m) => ({
  model: m,
  skus: [`${m}-HW`],
  description: "Switch da primeira geração",
  lifecycle: LIFE[m.replace(/P$/, "")],
  successors: [succ(m.startsWith("MS22") ? "MS130-24" : "MS130-48", m.startsWith("MS22") ? (m.endsWith("P") ? "MS130-24P-HW" : "MS130-24-HW") : m.endsWith("P") ? "MS130-48P-HW" : "MS130-48-HW")],
  terms: T_CLASSIC,
}));

/** Linhas atuais: a licença vale para um grupo de modelos (classe de licença). */
const grouped: MerakiHardware[] = [
  { model: "MS130-CMPT", skus: ["MS130-8-HW", "MS130-8P-HW", "MS130-8P-I-HW", "MS130-8X-HW", "MS130-12X-HW", "MS130R-8P-HW"], description: "MS130 compacto (8 e 12 portas)", lifecycle: MERAKI_ACTIVE, terms: T_CLASSIC },
  { model: "MS130-24", skus: ["MS130-24-HW", "MS130-24P-HW", "MS130-24X-HW"], description: "MS130 24 portas", lifecycle: MERAKI_ACTIVE, terms: T_CLASSIC },
  { model: "MS130-48", skus: ["MS130-48-HW", "MS130-48P-HW", "MS130-48X-HW"], description: "MS130 48 portas", lifecycle: MERAKI_ACTIVE, terms: T_CLASSIC },
  { model: "MS150-24", skus: ["MS150-24T-4G", "MS150-24P-4G", "MS150-24T-4X", "MS150-24P-4X", "MS150-24MP-4X"], description: "MS150 24 portas", lifecycle: MERAKI_ACTIVE, terms: T_CLASSIC },
  { model: "MS150-48", skus: ["MS150-48T-4G", "MS150-48LP-4G", "MS150-48FP-4G", "MS150-48T-4X", "MS150-48LP-4X", "MS150-48FP-4X", "MS150-48MP-4X"], description: "MS150 48 portas", lifecycle: MERAKI_ACTIVE, terms: T_CLASSIC },
  {
    model: "MS390-24",
    skus: ["MS390-24-HW", "MS390-24P-HW", "MS390-24U-HW", "MS390-24UX-HW"],
    description: "MS390 24 portas",
    lifecycle: eol("2024-04-04", "2025-03-08", "2032-03-28"),
    successors: [succ("C9300-24", "C9300-24P-M")],
    terms: T_CLASSIC,
  },
  {
    model: "MS390-48",
    skus: ["MS390-48-HW", "MS390-48P-HW", "MS390-48U-HW", "MS390-48UX-HW", "MS390-48UX2-HW"],
    description: "MS390 48 portas",
    lifecycle: eol("2024-04-04", "2025-03-08", "2032-03-28", "MS390-48UX2: fim de venda em 13/02/2025 e fim de suporte em 04/04/2032."),
    successors: [succ("C9300-48", "C9300-48P-M")],
    terms: T_CLASSIC,
  },
  {
    model: "C9300-24",
    skus: ["C9300-24T-M", "C9300-24P-M", "C9300-24U-M", "C9300-24UX-M", "C9300-24S-M", "C9300X-12Y-M", "C9300X-24Y-M", "C9300X-24HX-M", "C9300L-24T-4X-M", "C9300L-24P-4X-M", "C9300L-24UXG-4X-M", "C9300LM-24U-4Y-M"],
    description: "Catalyst 9300/9300L/9300X-M gerenciado pelo Meraki, até 24 portas",
    lifecycle: MERAKI_ACTIVE,
    terms: T_CLASSIC,
  },
  {
    model: "C9300-48",
    skus: ["C9300-48T-M", "C9300-48P-M", "C9300-48U-M", "C9300-48S-M", "C9300-48UXM-M", "C9300-48UN-M", "C9300X-48TX-M", "C9300X-48HX-M", "C9300X-48HXN-M", "C9300L-48T-4X-M", "C9300L-48P-4X-M", "C9300L-48PF-4X-M", "C9300L-48UXG-4X-M", "C9300LM-48T-4Y-M", "C9300LM-48U-4Y-M", "C9300LM-48UX-4Y-M"],
    description: "Catalyst 9300/9300L/9300X-M gerenciado pelo Meraki, 48 portas",
    lifecycle: MERAKI_ACTIVE,
    terms: T_CLASSIC,
  },
];

const hardware: MerakiHardware[] = [...grouped, ...classic, ...legacy100];

/** Classes de licença que têm nível Advanced. */
const HAS_ADV = new Set(["MS130-CMPT", "MS130-24", "MS130-48", "MS150-24", "MS150-48", "MS390-24", "MS390-48", "C9300-24", "C9300-48"]);
const ADV_TERMS: Record<string, number[]> = { "MS130-CMPT": [12, 36, 60], "MS130-24": [12, 36, 60], "MS130-48": [12, 36, 60] };

function licenseSku(model: string, tierId: string, termMonths: number): string | null {
  const h = hardware.find((x) => x.model === model);
  if (!h) return null;
  const y = termMonths / 12;
  if (tierId === "adv" && !HAS_ADV.has(model)) return null;
  if (tierId === "adv" && !(ADV_TERMS[model] ?? T_CLASSIC).includes(termMonths)) return null;
  if (tierId !== "adv" && !(h.terms ?? T_CLASSIC).includes(termMonths)) return null;
  const adv = tierId === "adv";
  if (model.startsWith("MS130-") || model.startsWith("MS150-")) {
    const [line, size] = model.split("-");
    return `LIC-${line}-${size}${adv ? "A" : ""}-${y}Y`;
  }
  if (model.startsWith("MS390-") || model.startsWith("C9300-")) {
    const [line, size] = model.split("-");
    return `LIC-${line}-${size}${adv ? "A" : "E"}-${y}Y`;
  }
  return `LIC-${model}-${y}YR`;
}

function parseLicense(sku: string) {
  const s = sku.toUpperCase();
  let m = /^LIC-(MS130)-(CMPT|24|48)(A?)-(\d{1,2}YR?)$/.exec(s) ?? /^LIC-(MS150)-(24|48)(A?)-(\d{1,2}YR?)$/.exec(s);
  if (m) {
    const model = `${m[1]}-${m[2]}`;
    const tierId = m[3] ? "adv" : "ent";
    const termMonths = termFrom(m[4]);
    return { model, tierId, termMonths, description: `Licença ${model} ${tierId === "adv" ? "Advanced" : "Enterprise"}, ${termLabel(termMonths ?? 0)}`, sourceIds: [m[1] === "MS130" ? "meraki-ms130-ds" : "meraki-ms150-ds"] };
  }
  m = /^LIC-(MS390|C9300)-(24|48)(E|A)-(\d{1,2}YR?)$/.exec(s);
  if (m) {
    const model = `${m[1]}-${m[2]}`;
    const tierId = m[3] === "A" ? "adv" : "ent";
    const termMonths = termFrom(m[4]);
    return { model, tierId, termMonths, description: `Licença ${m[1] === "C9300" ? "Catalyst 9300-M" : "MS390"} ${m[2]} portas ${tierId === "adv" ? "Advanced" : "Enterprise"}, ${termLabel(termMonths ?? 0)}`, sourceIds: [m[1] === "C9300" ? "meraki-c9300m-ds" : "meraki-ms390-ds"] };
  }
  m = /^LIC-(MS\d{2,3}P?(?:-\d{1,2}[A-Z]{0,2}\d?)?)-(\d{1,2}YR?)$/.exec(s);
  if (m) {
    const model = m[1];
    const termMonths = termFrom(m[2]);
    return { model, tierId: "ent", termMonths, description: `Licença ${model} Enterprise, ${termLabel(termMonths ?? 0)}`, sourceIds: [MERAKI_SOURCES.coterm.id] };
  }
  return null;
}

const SUB_CLASSES: [string, string[]][] = [
  ["100", ["S", "M", "L"]],
  ["200", ["M", "L"]],
  ["300", ["M", "L"]],
  ["400", ["M", "L"]],
];
const subscription: SkuRecord[] = SUB_CLASSES.flatMap(([line, sizes]) =>
  sizes.flatMap((size) =>
    (["E", "A"] as const).map<SkuRecord>((t) => ({
      vendor: "cisco",
      familyId: "cisco-meraki-ms",
      sku: `LIC-MS-${line}-${size}-${t}`,
      aliases: t === "E" ? [`LIC-MS-${line}-${size}`] : undefined,
      category: "SUBSCRIPTION",
      kind: "base",
      tierId: t === "E" ? "ent" : "adv",
      serviceKey: "protection",
      description: `Assinatura MS${line} ${{ S: "Small", M: "Medium", L: "Large" }[size]} ${t === "E" ? "Essentials" : "Advantage"} (por classe de switch)`,
      status: "validated",
      sourceIds: ["meraki-ms-subscription", MERAKI_SOURCES.subscriptionSkus.id],
    })),
  ),
);

export const ciscoMerakiMs = merakiAttachedPack({
  id: "cisco-meraki-ms",
  name: "Cisco Meraki MS e Catalyst-M",
  technology: "Switching gerenciado em nuvem",
  category: "networking",
  unit: { singular: "switch", plural: "switches" },
  coverageLabel: "Licença MS por switch",
  tiers: [
    { id: "ent", name: "Enterprise / Essentials", rank: 1, description: "Recursos de switching, roteamento e políticas de acesso." },
    { id: "adv", name: "Advanced / Advantage", rank: 2, description: "Enterprise + Adaptive Policy, NetFlow/ETA e Cloud EVPN (conforme o modelo)." },
  ],
  features,
  hardware,
  hardwareLabel: (h) => `Switch ${h.model}: ${h.description}`,
  licenseSku,
  parseLicense,
  extraSkus: subscription,
  licenseSourceIds: [MERAKI_SOURCES.coterm.id],
  supportedTerms: [12, 36, 60],
  questions: attachedQuestions({
    features,
    activeHelp: "Switches empilhados contam um por um: cada membro da pilha precisa de licença.",
    haHelp: "No MS não há desconto para redundância. Deixe em branco.",
  }),
  rules: [
    { id: "MS-01", name: "Licença por modelo", description: "Nos MS clássicos cada modelo tem licença própria, inclusive variações PoE (uma licença MS220-48 não cobre MS320-48). MS130, MS150, MS390 e Catalyst 9300-M usam licença por tamanho (compacto, 24 ou 48 portas).", sourceIds: [MERAKI_SOURCES.coterm.id, "meraki-ms130-ds"] },
    { id: "MS-02", name: "Uma edição por organização", description: "Em co-term, MS130, MS150, MS390 e Catalyst 9300-M precisam da mesma edição (Enterprise ou Advanced) na organização inteira.", sourceIds: ["meraki-c9300m-ds", "meraki-ms150-ds"] },
    { id: "MS-03", name: "Advanced só em alguns modelos", description: "O nível Advanced existe para MS130, MS150, MS390 e Catalyst 9300-M. Os MS clássicos (MS120 a MS450) só têm Enterprise.", sourceIds: [MERAKI_SOURCES.faq.id, "meraki-ms-subscription"] },
    { id: "MS-04", name: "MS390 sem upgrade de licença", description: "O suporte da Meraki não converte licença MS390 de Enterprise para Advanced. É preciso comprar a licença Advanced nova.", sourceIds: ["meraki-ms390-ds"] },
    { id: "MS-05", name: "MS130 Advanced sem 7 e 10 anos", description: "A licença MS130 Advanced existe em 1, 3 e 5 anos. A Enterprise também tem 7 e 10 anos.", sourceIds: ["meraki-ms130-ds"] },
  ],
  hints: {
    upgrade: "Advanced só existe para MS130, MS150, MS390 e Catalyst 9300-M. Num MS clássico o recurso exige troca de equipamento.",
    downgrade: "A troca de edição vale para a organização inteira e é feita na renovação.",
    refresh:
      "MS120 e MS225 têm substitutos oficiais (MS130 e MS150). Para MS250, MS350, MS355, MS390 e MS4xx a Cisco direciona para a linha Catalyst 9300-M: validar portas, PoE e uplinks.",
    lifecycle: "Datas da página oficial de EOL da Meraki. A linha MS clássica está toda com fim de venda anunciado, exceto MS130 e MS150.",
  },
  sources,
  notes: [
    "Formato co-term clássico: LIC-<modelo>-<prazo>YR (ex.: LIC-MS225-48FP-3YR). MS130/MS150: LIC-MS130-24-3Y e LIC-MS130-24A-3Y. MS390 e Catalyst 9300-M: LIC-MS390-48E-3Y e LIC-C9300-48A-3Y.",
    "Assinaturas por classe (LIC-MS-100-M-E etc.) cobrem vários modelos e não são contadas por modelo.",
    "Catalyst 9300-M com licença DNA em modo de monitoramento não precisa de licença Meraki por assinatura.",
  ],
});
