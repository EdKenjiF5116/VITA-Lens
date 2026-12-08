import type { FamilyPack, Finding, HardwareModel, PendingQuestion, SkuRecord, Source } from "@/domain/types";
import { unitQuestions } from "./common";
import { MERAKI_SOURCES, MERAKI_VALIDATED, eol, MERAKI_LINE } from "./meraki-shared";

const sources: Source[] = [
  {
    id: "meraki-mt-eol",
    title: "End-of-Sale and End-of-Life Announcement for the Cisco Meraki MT Product Line",
    publisher: "Cisco",
    url: "https://www.cisco.com/c/en/us/products/collateral/security/physical-security/meraki-sensors/meraki-mt-sensors-eol.html",
    accessedAt: MERAKI_VALIDATED,
    official: true,
  },
  {
    id: "meraki-mt-eos-faq",
    title: "MT Sensors End-of-Sale FAQ",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/IoT/MT_-_Sensors/Product_Information/MT_Overviews_and_Datasheets/MT_Sensors_End-of-Sale_FAQ",
    accessedAt: MERAKI_VALIDATED,
    official: true,
    note: "Depois de 10/11/2026 só são vendidas licenças MT de 1 ano. Suporte até 30/11/2031.",
  },
  {
    id: "meraki-mt-faq",
    title: "MT Frequently Asked Questions (licenciamento)",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/MT/MT_General_Articles/MT_Frequently_Asked_Questions",
    accessedAt: MERAKI_VALIDATED,
    official: true,
  },
  MERAKI_SOURCES.eol,
  MERAKI_SOURCES.subscriptionSkus,
];

const LIFE = eol("2026-05-12", "2026-11-10", "2031-11-30", "Linha MT inteira com fim de venda. A Cisco não indicou substituto.");
const LIFE_SOURCES = { ...LIFE, sourceIds: ["meraki-mt-eol", MERAKI_SOURCES.eol.id] };

const NO_SUCCESSOR = { model: "Sem substituto Cisco", sku: "A-DEFINIR-MT", note: "A Cisco não indicou substituto para a linha MT. Avaliar sensores de terceiros ou o Cisco Spaces.", status: "draft" as const };

const models: [string, string][] = [
  ["MT10", "Sensor de temperatura e umidade"],
  ["MT11", "Sensor de temperatura com sonda"],
  ["MT12", "Sensor de vazamento de água"],
  ["MT14", "Sensor de qualidade do ar interno"],
  ["MT15", "Sensor de qualidade do ar com CO2"],
  ["MT20", "Sensor de porta (aberta/fechada)"],
  ["MT30", "Botão inteligente"],
  ["MT40", "Controlador de energia"],
];

const hardware: HardwareModel[] = models.map(([model, description]) => ({ model, skus: [`${model}-HW`], description, lifecycle: LIFE_SOURCES, successors: [NO_SUCCESSOR] }));

const base = { vendor: "cisco" as const, familyId: "cisco-meraki-mt", status: "validated" as const };

const skus: SkuRecord[] = [
  { ...base, sku: "LIC-MT-1Y", aliases: ["LIC-MT-1YR"], category: "LICENSE", kind: "base", tierId: "ent", termMonths: 12, description: "Licença MT por sensor, 1 ano (único prazo à venda depois de 10/11/2026)", sourceIds: ["meraki-mt-eos-faq"] },
  ...[3, 5, 7, 10].map<SkuRecord>((y) => ({
    ...base,
    sku: `LIC-MT-${y}Y`,
    aliases: [`LIC-MT-${y}YR`],
    category: "LICENSE",
    kind: "base",
    tierId: "ent",
    termMonths: y * 12,
    description: `Licença MT por sensor, ${y} anos (fim de venda em 10/11/2026)`,
    legacy: { replacedBy: "LIC-MT-1Y", note: "Depois de 10/11/2026 só a licença de 1 ano é vendida." },
    sourceIds: ["meraki-mt-eol", MERAKI_SOURCES.eol.id],
  })),
  { ...base, sku: "LIC-MT-E", category: "SUBSCRIPTION", kind: "base", tierId: "ent", description: "Assinatura MT Essentials", sourceIds: [MERAKI_SOURCES.subscriptionSkus.id] },
  ...hardware.map<SkuRecord>((h) => ({ ...base, sku: h.skus[0], aliases: [h.model], category: "HARDWARE", kind: "hardware", model: h.model, description: `Sensor Meraki ${h.model}: ${h.description}`, sourceIds: ["meraki-mt-eol"] })),
];

const features = [{ id: "monitoring", name: "Monitoramento de ambiente, alertas e API", tiers: ["ent"], sourceIds: ["meraki-mt-faq"] }];

export const ciscoMerakiMt: FamilyPack = {
  id: "cisco-meraki-mt",
  vendor: "cisco",
  vendorName: "Cisco",
  name: "Cisco Meraki MT",
  technology: "Sensores IoT de ambiente",
  category: "iot",
  line: MERAKI_LINE,
  metric: "PER_DEVICE",
  unit: { singular: "sensor", plural: "sensores" },
  coterm: true,
  tiers: [{ id: "ent", name: "Enterprise / Essentials", rank: 1 }],
  features,
  hardware,
  skus,
  renewalSku: ({ tierId, termMonths }) => (tierId === "ent" && termMonths === 12 ? "LIC-MT-1Y" : null),
  supportedTerms: [12],
  questions: unitQuestions({
    unitSingular: "sensor",
    unitPlural: "sensores",
    features,
    sparesHelp: "No co-term só contam os sensores adicionados a uma rede.",
  }),
  rules: [
    { id: "MT-01", name: "Linha em fim de vida", description: "Toda a linha MT teve fim de venda em 10/11/2026 e perde suporte em 30/11/2031. Depois do fim de venda só existe licença de 1 ano.", sourceIds: ["meraki-mt-eol", "meraki-mt-eos-faq"] },
    { id: "MT-02", name: "Licenças gratuitas", description: "No co-term e no PDL cada organização tem 5 licenças MT gratuitas que não vencem. Cada AP com MR Advanced (co-term) dá direito a 2 licenças MT. Na assinatura não há licença gratuita.", sourceIds: ["meraki-mt-faq"] },
  ],
  hints: {
    lifecycle: "A linha MT está em fim de vida e a Cisco não indicou substituto. Renovações só em 1 ano.",
    spares: "Sensores guardados fora de redes não consomem licença no co-term.",
  },
  extraRules: (ctx) => {
    const findings: Finding[] = [];
    const pending: PendingQuestion[] = [];
    const lic = ctx.licenseItems.filter((i) => i.record?.kind === "base");
    if (lic.length === 0) return { findings, pending };
    findings.push({
      key: "cisco-meraki-mt:MT-02",
      familyId: "cisco-meraki-mt",
      dimension: "quantity",
      verdict: "NEEDS_VALIDATION",
      severity: "opportunity",
      title: "Descontar as licenças MT gratuitas antes de renovar",
      explanation:
        "No co-term cada organização tem 5 licenças MT gratuitas, e cada AP com MR Advanced libera mais 2. Parte dos sensores pode já estar coberta sem custo.",
      recommendation: { type: "COLLECT_MORE_INFORMATION", text: "Conferir no Dashboard o limite de licenças MT e quantos APs usam MR Advanced." },
      affected: lic.map((i) => i.effectiveSku),
      rule: { id: "MT-02", name: "Licenças gratuitas" },
      evidence: [{ label: "Licenças MT na lista", value: String(lic.reduce((s, i) => s + i.quantity, 0)), origin: "documented" }],
      sourceIds: ["meraki-mt-faq"],
      confidence: "medium",
    });
    if (ctx.input.termMonths > 12) {
      findings.push({
        key: "cisco-meraki-mt:MT-01",
        familyId: "cisco-meraki-mt",
        dimension: "lifecycle",
        verdict: "RENEWAL_NOT_AVAILABLE",
        severity: "attention",
        title: `Licença MT só em 1 ano (prazo pedido: ${ctx.input.termMonths} meses)`,
        explanation: "Depois de 10/11/2026 a Cisco vende só a licença MT de 1 ano. Prazos maiores não estão mais disponíveis.",
        recommendation: { type: "MANUAL_REVIEW", text: "Renovar os sensores por 1 ano e planejar a saída da linha MT até 2031." },
        affected: lic.map((i) => i.effectiveSku),
        rule: { id: "MT-01", name: "Linha em fim de vida" },
        evidence: [{ label: "Fim de venda", value: "10/11/2026", origin: "validated" }],
        sourceIds: ["meraki-mt-eos-faq"],
        confidence: "high",
      });
    }
    return { findings, pending };
  },
  sources,
  status: "validated",
  validatedAt: MERAKI_VALIDATED,
  validatedBy: "Pacote VITA Lens (fontes oficiais Meraki)",
  notes: ["Licença MT não depende do modelo do sensor.", "Linha inteira em fim de vida: o refresh não tem substituto Cisco."],
};
