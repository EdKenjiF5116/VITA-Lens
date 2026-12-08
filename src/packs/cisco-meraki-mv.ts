import type { FamilyPack, HardwareModel, SkuRecord, Source } from "@/domain/types";
import { unitQuestions } from "./common";
import { MERAKI_ACTIVE, MERAKI_SOURCES, MERAKI_VALIDATED, eol, succ, termFrom, termLabel, MERAKI_LINE } from "./meraki-shared";

const sources: Source[] = [
  {
    id: "meraki-mv-subscription",
    title: "Subscription - MV Licensing",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/Platform_Management/Product_Information/Licensing/Subscription_-_MV_Licensing",
    accessedAt: MERAKI_VALIDATED,
    official: true,
    note: "Modelos cobertos pela licença de câmera, MULTCAM, MV Sense e Cloud Archive.",
  },
  {
    id: "meraki-mv-faq",
    title: "MV Smart Camera FAQ (MV Sense e Cloud Archive)",
    publisher: "Cisco Meraki",
    url: "https://documentation.meraki.com/IoT/MV_-_Smart_Cameras/Product_Information/MV_Overviews_and_Datasheets/MV_Smart_Camera_FAQ",
    accessedAt: MERAKI_VALIDATED,
    official: true,
  },
  {
    id: "meraki-mv-gen2-eos",
    title: "MV Gen 2 Family End-of-Sale Announcement (substitutos)",
    publisher: "Cisco Meraki",
    url: "https://manuals.plus/m/092b938005deb724339b13690cd30a659b9ac9d9111dd15fa549e8bb50d68fde",
    accessedAt: MERAKI_VALIDATED,
    official: false,
    note: "Cópia pública do aviso oficial MV_Gen_2_Family_EOS_PDF. As datas batem com a página oficial de EOL.",
  },
  {
    id: "meraki-mv-resellers",
    title: "Listagens de revendas com SKUs LIC-MV-SEN-xYR e LIC-MV-CA30-xY",
    publisher: "Revendas (CDW, Firewalls.com)",
    url: "https://www.firewalls.com/meraki-mv-30-day-cloud-archive-license-1yr.html",
    accessedAt: MERAKI_VALIDATED,
    official: false,
  },
  MERAKI_SOURCES.eol,
  MERAKI_SOURCES.coterm,
  MERAKI_SOURCES.subscriptionSkus,
];

const GEN2 = { ...eol("2025-08-11", "2025-12-31", "2030-12-31"), sourceIds: [MERAKI_SOURCES.eol.id, "meraki-mv-gen2-eos"] };
const GEN1 = eol("2019-03-19", "2019-06-19", "2026-06-19");
const official = (model: string) => ({ model, sku: `${model}-HW`, note: "Substituto indicado no aviso de fim de venda da MV Gen 2.", status: "validated" as const });

const hardware: HardwareModel[] = [
  // Geração 3 (em linha)
  ...[
    ["MV13", "Mini dome fixo"],
    ["MV13M", "Mini dome fixo, 512 GB"],
    ["MV23M", "Dome varifocal interno, 512 GB"],
    ["MV23X", "Dome varifocal interno, 1 TB"],
    ["MV33", "Mini fisheye 360° interno"],
    ["MV33M", "Mini fisheye 360° interno, 512 GB"],
    ["MV53X", "Bullet varifocal externa, 1 TB"],
    ["MV63", "Mini dome externo"],
    ["MV63M", "Mini dome externo, 512 GB"],
    ["MV63X", "Mini dome externo, 1 TB"],
    ["MV73M", "Dome varifocal externo, 512 GB"],
    ["MV73X", "Dome varifocal externo, 1 TB"],
    ["MV93", "Fisheye 360° externo"],
    ["MV93M", "Fisheye 360° externo, 512 GB"],
    ["MV93X", "Fisheye 360° externo, 1 TB"],
    ["MV44X", "Multicâmera (licença MULTCAM)"],
    ["MV84X", "Multicâmera externa (licença MULTCAM)"],
  ].map(([model, description]) => ({ model, skus: [`${model}-HW`], description, lifecycle: MERAKI_ACTIVE })),
  // Geração 2 (fim de venda em 31/12/2025)
  { model: "MV2", skus: ["MV2-HW"], description: "Câmera compacta (Gen 2)", lifecycle: GEN2, successors: [official("MV13")] },
  { model: "MV12N", skus: ["MV12N-HW"], description: "Mini dome (Gen 2)", lifecycle: GEN2, successors: [succ("MV13", "MV13-HW")] },
  { model: "MV12W", skus: ["MV12W-HW"], description: "Mini dome grande angular (Gen 2)", lifecycle: GEN2, successors: [official("MV13")] },
  { model: "MV12WE", skus: ["MV12WE-HW"], description: "Mini dome grande angular, armazenamento ampliado (Gen 2)", lifecycle: GEN2, successors: [succ("MV13M", "MV13M-HW")] },
  { model: "MV22", skus: ["MV22-HW"], description: "Dome varifocal interno (Gen 2)", lifecycle: GEN2, successors: [official("MV23M")] },
  { model: "MV22X", skus: ["MV22X-HW"], description: "Dome varifocal interno, armazenamento ampliado (Gen 2)", lifecycle: GEN2, successors: [official("MV23M")] },
  { model: "MV32", skus: ["MV32-HW"], description: "Mini dome 360° (Gen 2)", lifecycle: GEN2, successors: [official("MV33")] },
  { model: "MV52", skus: ["MV52-HW"], description: "Bullet varifocal externa (Gen 2)", lifecycle: GEN2, successors: [official("MV53X")] },
  { model: "MV72", skus: ["MV72-HW"], description: "Dome varifocal externo (Gen 2)", lifecycle: GEN2, successors: [official("MV73M")] },
  { model: "MV72X", skus: ["MV72X-HW"], description: "Dome varifocal externo, armazenamento ampliado (Gen 2)", lifecycle: GEN2, successors: [official("MV73M")] },
  // Geração 1 (fora de suporte)
  { model: "MV21", skus: ["MV21-HW"], description: "Dome interno (Gen 1)", lifecycle: GEN1, successors: [succ("MV23M", "MV23M-HW")] },
  { model: "MV71", skus: ["MV71-HW"], description: "Dome externo (Gen 1)", lifecycle: GEN1, successors: [succ("MV73M", "MV73M-HW")] },
];

const base = { vendor: "cisco" as const, familyId: "cisco-meraki-mv", status: "validated" as const };
const TERMS = [1, 3, 5, 7, 10];

const skus: SkuRecord[] = [
  ...TERMS.map<SkuRecord>((y) => ({ ...base, sku: `LIC-MV-${y}YR`, aliases: [`LIC-MV-${y}Y`], category: "LICENSE", kind: "base", tierId: "ent", termMonths: y * 12, description: `Licença MV Enterprise por câmera, ${termLabel(y * 12)}`, sourceIds: [MERAKI_SOURCES.coterm.id, "meraki-mv-subscription"] })),
  ...TERMS.map<SkuRecord>((y) => ({ ...base, sku: `LIC-MV-MULTCAM-${y}Y`, category: "LICENSE", kind: "base", tierId: "ent", termMonths: y * 12, description: `Licença MV para multicâmera (MV44X/MV84X), ${termLabel(y * 12)}`, sourceIds: ["meraki-mv-subscription"] })),
  { ...base, sku: "LIC-MV-E", category: "SUBSCRIPTION", kind: "base", tierId: "ent", description: "Assinatura MV Essentials por câmera", sourceIds: [MERAKI_SOURCES.subscriptionSkus.id] },
  { ...base, sku: "LIC-MV-SEN", category: "SUBSCRIPTION", kind: "addon", serviceKey: "sense", description: "Assinatura MV Sense (API de visão computacional)", sourceIds: [MERAKI_SOURCES.subscriptionSkus.id] },
  ...[7, 30, 90, 180, 365].map<SkuRecord>((d) => ({ ...base, sku: `LIC-MV-CA${d}`, category: "SUBSCRIPTION", kind: "addon", serviceKey: `archive-${d}`, description: `Assinatura MV Cloud Archive, ${d} dias de gravação na nuvem`, sourceIds: [MERAKI_SOURCES.subscriptionSkus.id] })),
  ...hardware.map<SkuRecord>((h) => ({ ...base, sku: h.skus[0], aliases: [h.model], category: "HARDWARE", kind: "hardware", model: h.model, description: `Câmera Meraki ${h.model}: ${h.description}`, sourceIds: h.lifecycle?.sourceIds ?? [MERAKI_SOURCES.eol.id] })),
];

const features = [
  { id: "video", name: "Gravação local, busca de vídeo, exportação e alertas de movimento", tiers: ["ent"], sourceIds: ["meraki-mv-subscription"] },
  { id: "analytics", name: "Análises de pessoas e veículos na câmera", tiers: ["ent"], sourceIds: ["meraki-mv-subscription"] },
  { id: "mv-sense", name: "MV Sense (API de visão computacional)", tiers: ["ent"], description: "Licença à parte, por câmera. Organizações com câmeras Gen 2 ou mais novas têm 10 licenças gratuitas.", sourceIds: ["meraki-mv-faq"] },
  { id: "cloud-archive", name: "Cloud Archive (cópia do vídeo na nuvem)", tiers: ["ent"], description: "Licença à parte, por câmera, de 7 a 365 dias.", sourceIds: ["meraki-mv-faq"] },
];

export const ciscoMerakiMv: FamilyPack = {
  id: "cisco-meraki-mv",
  vendor: "cisco",
  vendorName: "Cisco",
  name: "Cisco Meraki MV",
  technology: "Câmeras de segurança inteligentes",
  category: "iot",
  line: MERAKI_LINE,
  metric: "PER_DEVICE",
  unit: { singular: "câmera", plural: "câmeras" },
  coterm: true,
  tiers: [{ id: "ent", name: "Enterprise / Essentials", rank: 1 }],
  features,
  hardware,
  skus,
  parseSku: (sku) => {
    const s = sku.toUpperCase();
    const sen = /^LIC-MV-SENS?-(\d{1,2}YR?)$/.exec(s);
    if (sen) {
      const termMonths = termFrom(sen[1]);
      return { ...base, sku, category: "LICENSE", kind: "addon", serviceKey: "sense", termMonths, description: `MV Sense por câmera, ${termLabel(termMonths ?? 0)}`, status: "draft", sourceIds: ["meraki-mv-resellers", "meraki-mv-faq"] };
    }
    const ca = /^LIC-MV-CA(7|30|90|180|365)-(\d{1,2}YR?)$/.exec(s);
    if (ca) {
      const termMonths = termFrom(ca[2]);
      return { ...base, sku, category: "LICENSE", kind: "addon", serviceKey: `archive-${ca[1]}`, termMonths, description: `MV Cloud Archive ${ca[1]} dias por câmera, ${termLabel(termMonths ?? 0)}`, status: "draft", sourceIds: ["meraki-mv-resellers", "meraki-mv-faq"] };
    }
    return null;
  },
  renewalSku: ({ tierId, termMonths }) => (tierId === "ent" && TERMS.includes(termMonths / 12) ? `LIC-MV-${termMonths / 12}YR` : null),
  supportedTerms: [12, 36, 60],
  questions: unitQuestions({
    unitSingular: "câmera",
    unitPlural: "câmeras",
    features,
    sparesHelp: "No co-term só contam as câmeras adicionadas a uma rede.",
  }),
  rules: [
    { id: "MV-01", name: "Licença por câmera, igual para todos os modelos", description: "Toda câmera MV precisa de licença. A licença de câmera vale para qualquer modelo, exceto as multicâmeras MV44X e MV84X, que usam MULTCAM.", sourceIds: ["meraki-mv-subscription"] },
    { id: "MV-02", name: "MV Sense e Cloud Archive não co-terminam", description: "MV Sense e Cloud Archive são licenças por câmera que não entram no co-term e exigem a licença de câmera ativa. Cada organização com câmeras Gen 2 ou mais novas tem 10 licenças MV Sense gratuitas.", sourceIds: ["meraki-mv-faq"] },
    { id: "MV-03", name: "Gen 2 fora de venda", description: "As câmeras MV Gen 2 saíram de venda em 31/12/2025 e perdem suporte em 31/12/2030.", sourceIds: [MERAKI_SOURCES.eol.id] },
  ],
  hints: {
    lifecycle: "MV Gen 2 sai de suporte em 31/12/2030 e MV21/MV71 já estão fora de suporte. Os substitutos Gen 3 têm 4K e mais armazenamento.",
    refresh: "Na troca para Gen 3 a licença de câmera continua valendo: só o hardware muda.",
  },
  sources,
  status: "validated",
  validatedAt: MERAKI_VALIDATED,
  validatedBy: "Pacote VITA Lens (fontes oficiais Meraki)",
  notes: ["SKUs de MV Sense e Cloud Archive por prazo reconhecidos por padrão e marcados como rascunho até conferir no CCW."],
};
