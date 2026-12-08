import type { Feature, Source } from "@/domain/types";
import { attachedQuestions } from "./common";
import { MERAKI_ACTIVE, MERAKI_SOURCES, MERAKI_VALIDATED, eol, merakiAttachedPack, succ, termFrom, termLabel, type MerakiHardware } from "./meraki-shared";

const sources: Source[] = [
  {
    id: "meraki-mg-subscription",
    title: "Subscription - MG Licensing",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/Platform_Management/Product_Information/Meraki_Licensing/Subscription_Licensing/Subscription_-_MG_Licensing",
    accessedAt: MERAKI_VALIDATED,
    official: true,
  },
  {
    id: "meraki-mg-resellers",
    title: "Listagens de revendas com SKUs LIC-MG21/41/51/52-ENT-xY",
    publisher: "Revendas (CDW, SHI)",
    url: "https://www.cdw.com/product/cisco-meraki-enterprise-subscription-license-5-years-5-years-enterpri/6003016",
    accessedAt: MERAKI_VALIDATED,
    official: false,
    note: "Formato do SKU visto em várias revendas. A documentação oficial só diz que cada família de MG tem licença própria.",
  },
  MERAKI_SOURCES.eol,
  MERAKI_SOURCES.faq,
  MERAKI_SOURCES.subscriptionSkus,
];

const features: Feature[] = [
  { id: "cellular-uplink", name: "Uplink celular gerenciado pelo Dashboard (APN, SIM, failover)", tiers: ["ent"], sourceIds: ["meraki-mg-subscription"] },
  { id: "esim", name: "eSIM (MG52)", tiers: ["ent"], sourceIds: ["meraki-mg-subscription"] },
  { id: "api-cellular", name: "APIs de geolocalização, bandas e célula servidora", tiers: ["ent"], sourceIds: ["meraki-mg-subscription"] },
];

const T = [12, 36, 60];

const hardware: MerakiHardware[] = [
  {
    model: "MG21",
    skus: ["MG21-HW-NA", "MG21-HW-WW", "MG21E-HW-NA", "MG21E-HW-WW"],
    description: "Gateway LTE CAT6 (MG21 e MG21E com antena externa)",
    lifecycle: eol("2024-03-18", "2025-03-18", "2029-09-18", "MG21E-HW-WW saiu de venda em 10/07/2024 e MG21E-HW-NA em 18/09/2024."),
    successors: [succ("MG41", "MG41-HW", "Sugestão do pacote: LTE CAT18. Para 5G, avaliar o MG52.")],
    terms: T,
  },
  { model: "MG41", skus: ["MG41-HW", "MG41E-HW"], description: "Gateway LTE CAT18 (MG41 e MG41E)", lifecycle: MERAKI_ACTIVE, terms: T },
  {
    model: "MG51",
    skus: ["MG51-HW", "MG51E-HW"],
    description: "Gateway 5G (MG51 e MG51E)",
    lifecycle: eol("2025-05-30", "2025-11-28", "2030-05-30"),
    successors: [succ("MG52", "MG52-HW", "Sugestão do pacote: 5G com eSIM. Validar antena (MG52E) e bandas.")],
    terms: T,
  },
  { model: "MG52", skus: ["MG52-HW", "MG52E-HW"], description: "Gateway 5G com eSIM (MG52 e MG52E)", lifecycle: MERAKI_ACTIVE, terms: T },
];

export const ciscoMerakiMg = merakiAttachedPack({
  id: "cisco-meraki-mg",
  name: "Cisco Meraki MG",
  technology: "Gateway celular (LTE/5G)",
  category: "networking",
  unit: { singular: "gateway", plural: "gateways" },
  coverageLabel: "Licença MG por gateway",
  tiers: [{ id: "ent", name: "Enterprise / Essentials", rank: 1 }],
  features,
  hardware,
  hardwareLabel: (h) => `Meraki ${h.model}: ${h.description}`,
  licenseSku: (model, tierId, termMonths) => (hardware.some((h) => h.model === model) && tierId === "ent" && T.includes(termMonths) ? `LIC-${model}-ENT-${termMonths / 12}Y` : null),
  parseLicense: (sku) => {
    const m = /^LIC-(MG\d{2})E?-ENT-(\d{1,2}YR?)$/.exec(sku.toUpperCase());
    if (!m) return null;
    const termMonths = termFrom(m[2]);
    return { model: m[1], tierId: "ent", termMonths, description: `Licença ${m[1]} Enterprise, ${termLabel(termMonths ?? 0)}`, status: "draft", sourceIds: ["meraki-mg-resellers", MERAKI_SOURCES.faq.id] };
  },
  extraSkus: [
    {
      vendor: "cisco",
      familyId: "cisco-meraki-mg",
      sku: "LIC-MG-E",
      category: "SUBSCRIPTION",
      kind: "base",
      tierId: "ent",
      serviceKey: "protection",
      description: "Assinatura MG Essentials (todos os modelos de MG)",
      status: "validated",
      sourceIds: [MERAKI_SOURCES.subscriptionSkus.id],
    },
  ],
  licenseSourceIds: ["meraki-mg-resellers"],
  supportedTerms: T,
  questions: attachedQuestions({ features, haHelp: "Não se aplica ao MG. Deixe em branco." }),
  rules: [
    { id: "MG-01", name: "Licença por família de gateway", description: "No co-term cada família de MG tem licença própria. Na assinatura uma única licença (LIC-MG-E) cobre todos os modelos.", sourceIds: [MERAKI_SOURCES.faq.id, "meraki-mg-subscription"] },
    { id: "MG-02", name: "Edição única", description: "O MG tem um só nível: Enterprise no co-term e Essentials na assinatura.", sourceIds: [MERAKI_SOURCES.faq.id] },
  ],
  hints: { lifecycle: "MG21 e MG51 têm fim de venda anunciado. MG41 e MG52 seguem em linha." },
  sources,
  notes: ["SKU de licença co-term reconhecido por padrão (LIC-MG21-ENT-3Y) e marcado como rascunho até conferir no CCW."],
});
