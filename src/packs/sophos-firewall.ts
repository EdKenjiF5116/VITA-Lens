import type { FamilyPack, HardwareModel, Lifecycle, SkuRecord, Source, Successor } from "@/domain/types";
import { attachedQuestions } from "./common";

const ACCESSED = "2026-12-07";

const sources: Source[] = [
  {
    id: "sophos-xg-eol",
    title: "XG Series Hardware End of Life (EOL) Frequently Asked Questions",
    publisher: "Sophos",
    url: "https://community.sophos.com/sophos-xg-firewall/b/blog/posts/xg-series-hardware-end-of-life-eol-frequently-asked-questions",
    accessedAt: ACCESSED,
    official: true,
    note: "XG Series: fim de venda 31/03/2022, última renovação de 1 ano 31/03/2024, fim de vida 31/03/2025.",
  },
  {
    id: "sophos-xgs-gen1-eos",
    title: "End-of-Sale Announcement: Sophos XGS Gen.1 Desktop Appliances",
    publisher: "Sophos Partner News",
    url: "https://www.sophos.com/en-us/partner-news/end-of-sale-announcement-sophos-xgs-gen-1-desktop-appliances",
    accessedAt: "2026-12-13",
    official: true,
    note: "Fim de venda global da Gen.1 desktop enquanto houver estoque; fase pós-venda a partir de 30/09/2025, última renovação de 1 ano em 30/09/2029, fim de vida em 30/09/2030. Publicado antes em partnernews.sophos.com/en-us/?p=9081.",
  },
  {
    id: "sophos-hw-policy",
    title: "Sophos Network Security Hardware (política de fim de vida)",
    publisher: "Sophos",
    url: "https://doc.sophos.com/support/help/en-us/lifecycle/hardware/",
    accessedAt: "2026-12-13",
    official: true,
    note: "XGS: suporte por pelo menos 5 anos depois do fim de venda. Última extensão 12 meses antes do fim de vida.",
  },
  {
    id: "sophos-ai-era-launch",
    title: "Securing the AI-era Network: launch of new Sophos Firewall software, hardware and licensing",
    publisher: "Sophos Community (blog oficial)",
    url: "https://community.sophos.com/sophos-xg-firewall/b/blog/posts/securing-the-ai-era-network-launch-new-sophos-firewall-software-hardware-and-licensing",
    accessedAt: "2026-12-13",
    official: true,
    note: "04/11/2026: XGS 2380, 3380, 4580 e 5580 (1U) com SFOS v23, sem substituição um para um dos modelos atuais e sem anúncio de ciclo de vida para eles. Nova licença Xstream Plus (só a prazo, fora do MSP Flex).",
  },
  {
    id: "sophos-how-to-buy",
    title: "Sophos Firewall: How to buy",
    publisher: "Sophos",
    url: "https://www.sophos.com/en-us/products/next-gen-firewall/how-to-buy",
    accessedAt: "2026-12-13",
    official: true,
    note: "Lista Base License, Xstream Protection e Xstream Plus. Standard Protection não aparece na página em 13/12/2026.",
  },
  {
    id: "sophos-retirement-calendar",
    title: "Network products retirement calendar: EOS and EOL dates",
    publisher: "Sophos",
    url: "https://docs.sophos.com/nsg/product-retirement-calendar/index.html",
    accessedAt: "2026-12-23",
    official: true,
    note: "Página atualizada em 04/12/2026. XGS Gen.1 desktop: fim de venda em 31/01/2025 (XGS 87), 01/03/2025 (XGS 107) e 14/04/2025 (demais), última renovação em 30/09/2029, fim de vida em 30/09/2030. XGS 88 a 138w, 2100 a 8500 e 2380 a 5580: disponíveis, sem datas declaradas. XG: fim de venda em 30/09/2021, última renovação de 1 ano em 31/03/2024, fim de vida em 31/03/2025.",
  },
  {
    id: "sophos-skus-resellers",
    title: "Listagens de revendas com SKUs SP210012ZZRCAA / XS210012ZZRCAA",
    publisher: "Revendas (firewalls.com, broadbandbuyer.com)",
    url: "https://www.firewalls.com/sophos-xgs-2100-standard-protection-bundle-1-year-renewal.html",
    accessedAt: ACCESSED,
    official: false,
    note: "Formato <pacote><modelo 4 díg.><meses>ZZ<N novo|R renovação><C comercial|E educação>AA. Conteúdo dos pacotes na mesma listagem.",
  },
];

const features = [
  { id: "base", name: "Firewall, SD-WAN, VPN de acesso remoto e site a site (Base License)", tiers: ["base", "sp", "xs"], sourceIds: ["sophos-skus-resellers"] },
  { id: "network-protection", name: "Network Protection: IPS, ATP, Security Heartbeat e SD-RED", tiers: ["sp", "xs"], sourceIds: ["sophos-skus-resellers"] },
  { id: "web-protection", name: "Web Protection: filtro web e controle de aplicações", tiers: ["sp", "xs"], sourceIds: ["sophos-skus-resellers"] },
  { id: "enhanced-support", name: "Enhanced Support 24x7 e troca antecipada de hardware", tiers: ["sp", "xs"], sourceIds: ["sophos-skus-resellers"] },
  { id: "zero-day", name: "Zero-Day Protection (machine learning e sandbox)", tiers: ["xs"], sourceIds: ["sophos-skus-resellers"] },
  { id: "central-orchestration", name: "Central Orchestration (orquestração de SD-WAN VPN e relatórios de 30 dias)", tiers: ["xs"], sourceIds: ["sophos-skus-resellers"] },
  { id: "dns-ndr", name: "DNS Protection e NDR Essentials", tiers: ["xs"], description: "Só no pacote Xstream.", sourceIds: ["sophos-skus-resellers"] },
];

const XG_EOL: Lifecycle = { endOfSaleAt: "2022-03-31", lastRenewalAt: "2024-03-31", endOfSupportAt: "2025-03-31", sourceIds: ["sophos-xg-eol", "sophos-retirement-calendar"], status: "validated", note: "O calendário de aposentadoria da Sophos (atualizado em 04/12/2026) traz fim de venda em 30/09/2021; o FAQ de fim de vida da linha XG traz 31/03/2022. Última renovação e fim de vida iguais nas duas fontes." };
/** XGS Gen.1 desktop: data de fim de venda por modelo no calendário de aposentadoria (página atualizada em 04/12/2026). */
const gen1 = (eos: string): Lifecycle => ({ endOfSaleAt: eos, lastRenewalAt: "2029-09-30", endOfSupportAt: "2030-09-30", sourceIds: ["sophos-retirement-calendar", "sophos-xgs-gen1-eos"], status: "validated", note: "Fim de venda do modelo no calendário de aposentadoria da Sophos. O anúncio de fim de venda da Gen.1 marca a fase pós-venda a partir de 30/09/2025." });
const GEN1 = gen1("2025-04-14");
const ACTIVE: Lifecycle = { sourceIds: ["sophos-hw-policy", "sophos-ai-era-launch", "sophos-retirement-calendar"], status: "validated", note: "Sem anúncio de fim de venda: a Sophos confirmou em 04/11/2026 que não há anúncio de ciclo de vida para os modelos atuais." };
const NEW_1U: Lifecycle = { sourceIds: ["sophos-ai-era-launch", "sophos-retirement-calendar"], status: "validated", note: "Lançado em 04/11/2026 com SFOS v23. Não substitui um para um os modelos atuais." };
const to = (model: string, official = true): Successor => ({ model, sku: model.replace(" ", ""), note: official ? "Caminho de migração indicado pela Sophos." : "Sugestão do pacote pelo modelo equivalente.", status: official ? "validated" : "draft" });

const LIST: [string, string, Lifecycle, Successor[]?][] = [
  // XGS atuais
  ...(["XGS 88", "XGS 88w", "XGS 108", "XGS 108w", "XGS 118", "XGS 118w", "XGS 128", "XGS 128w", "XGS 138", "XGS 138w"].map((m) => [m, `Sophos ${m} (desktop, Gen.2)`, ACTIVE] as [string, string, Lifecycle])),
  ...(["XGS 2100", "XGS 2300", "XGS 3100", "XGS 3300", "XGS 4300", "XGS 4500", "XGS 5500", "XGS 6500", "XGS 7500", "XGS 8500"].map((m) => [m, `Sophos ${m} (rack)`, ACTIVE] as [string, string, Lifecycle])),
  // XGS 1U lançados em 04/11/2026
  ...(["XGS 2380", "XGS 3380", "XGS 4580", "XGS 5580"].map((m) => [m, `Sophos ${m} (rack 1U, 2026)`, NEW_1U] as [string, string, Lifecycle])),
  // XGS Gen.1 desktop
  ["XGS 87", "Sophos XGS 87 (desktop, Gen.1)", gen1("2025-01-31"), [to("XGS 88")]],
  ["XGS 87w", "Sophos XGS 87w (desktop, Gen.1)", GEN1, [to("XGS 88w")]],
  ["XGS 107", "Sophos XGS 107 (desktop, Gen.1)", gen1("2025-03-01"), [to("XGS 108")]],
  ["XGS 107w", "Sophos XGS 107w (desktop, Gen.1)", GEN1, [to("XGS 108w")]],
  ["XGS 116", "Sophos XGS 116 (desktop, Gen.1)", GEN1, [to("XGS 118")]],
  ["XGS 116w", "Sophos XGS 116w (desktop, Gen.1)", GEN1, [to("XGS 118w")]],
  ["XGS 126", "Sophos XGS 126 (desktop, Gen.1)", GEN1, [to("XGS 128")]],
  ["XGS 126w", "Sophos XGS 126w (desktop, Gen.1)", GEN1, [to("XGS 128w")]],
  ["XGS 136", "Sophos XGS 136 (desktop, Gen.1)", GEN1, [to("XGS 138")]],
  ["XGS 136w", "Sophos XGS 136w (desktop, Gen.1)", GEN1, [to("XGS 128w")]],
  // XG (fora de suporte desde 31/03/2025)
  ...([
    ["XG 86", "XGS 88"], ["XG 86w", "XGS 88w"], ["XG 106", "XGS 108"], ["XG 106w", "XGS 108w"], ["XG 115", "XGS 118"], ["XG 115w", "XGS 118w"],
    ["XG 125", "XGS 128"], ["XG 125w", "XGS 128w"], ["XG 135", "XGS 138"], ["XG 135w", "XGS 138w"], ["XG 210", "XGS 2100"], ["XG 230", "XGS 2300"],
    ["XG 310", "XGS 3100"], ["XG 330", "XGS 3300"], ["XG 430", "XGS 4300"], ["XG 450", "XGS 4500"], ["XG 550", "XGS 5500"], ["XG 650", "XGS 6500"], ["XG 750", "XGS 7500"],
  ].map(([m, s]) => [m, `Sophos ${m} (XG Series)`, XG_EOL, [to(s, m.endsWith("10") || m.endsWith("30") || m.endsWith("50"))]] as [string, string, Lifecycle, Successor[]])),
];

/** Código de modelo dentro do SKU de licença: "XGS 2100" -> "2100"; "XGS 87" -> "0087". */
const codeOf = (model: string) => model.replace(/^XGS? /, "").replace(/w$/i, "W").padStart(4, "0");
const hardware: HardwareModel[] = LIST.map(([model, description, lifecycle, successors]) => ({ model, skus: [model.replace(" ", "")], description, lifecycle, successors }));
const BY_CODE = new Map(hardware.filter((h) => h.model.startsWith("XGS")).map((h) => [codeOf(h.model), h.model]));

const base = { vendor: "sophos" as const, familyId: "sophos-firewall" };
const PACK: Record<string, { tierId?: string; name: string; kind: "bundle" | "addon"; key?: string }> = {
  SP: { tierId: "sp", name: "Standard Protection", kind: "bundle" },
  XS: { tierId: "xs", name: "Xstream Protection", kind: "bundle" },
  ES: { name: "Email Protection", kind: "addon", key: "email" },
  SS: { name: "Web Server Protection", kind: "addon", key: "waf" },
};

export const sophosFirewall: FamilyPack = {
  id: "sophos-firewall",
  vendor: "sophos",
  vendorName: "Sophos",
  name: "Sophos Firewall (XGS e XG)",
  technology: "Firewall (NGFW)",
  category: "security",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "firewall", plural: "firewalls" },
  coverageLabel: "Pacote de proteção por firewall",
  tiers: [
    { id: "base", name: "Base License", rank: 1, description: "Vem com o hardware XGS." },
    { id: "sp", name: "Standard Protection", rank: 2 },
    { id: "xs", name: "Xstream Protection", rank: 3 },
  ],
  features,
  hardware,
  skus: hardware.map<SkuRecord>((h) => ({ ...base, sku: h.skus[0], aliases: [h.model], category: "HARDWARE", kind: "hardware", model: h.model, description: h.description, status: "validated", sourceIds: h.lifecycle?.sourceIds ?? ["sophos-hw-policy"] })),
  parseSku: (sku) => {
    const m = /^(SP|XS|ES|SS)(\d{3}[0-9W])(\d{2})ZZ([NR])([CE])AA$/.exec(sku);
    if (!m) return null;
    const [, code, mcode, months, nr, seg] = m;
    const p = PACK[code];
    const model = BY_CODE.get(mcode);
    const termMonths = Number(months);
    return {
      ...base,
      sku,
      category: "SECURITY_SERVICE",
      kind: p.kind,
      tierId: p.tierId,
      serviceKey: p.key ?? "protection",
      model,
      termMonths,
      renewal: nr === "R",
      description: `${p.name}, ${model ?? `modelo ${mcode} não cadastrado`}, ${termMonths} meses${nr === "R" ? ", renovação" : ""}${seg === "E" ? ", educação" : ""}`,
      status: "draft",
      sourceIds: ["sophos-skus-resellers"],
    };
  },
  renewalSku: ({ tierId, termMonths, model }) => {
    if (!model?.startsWith("XGS") || !["sp", "xs"].includes(tierId) || ![12, 24, 36].includes(termMonths)) return null;
    return `${tierId === "sp" ? "SP" : "XS"}${codeOf(model)}${String(termMonths).padStart(2, "0")}ZZRCAA`;
  },
  supportedTerms: [12, 24, 36],
  questions: attachedQuestions({ features, haHelp: "Na Sophos o HA ativo-passivo pode usar licença de HA para a unidade auxiliar. Informe quantas são secundárias." }),
  rules: [
    { id: "SOPHOS-01", name: "Licença por modelo", description: "Assinaturas são por modelo: a chave de um XGS 128 não funciona em um XGS 138.", sourceIds: ["sophos-skus-resellers"] },
    { id: "SOPHOS-02", name: "Assinatura não passa do fim de vida", description: "Na linha XG e nos XGS Gen.1, renovações não podem ultrapassar a data de fim de vida. A última renovação de 1 ano acontece 12 meses antes.", sourceIds: ["sophos-xg-eol", "sophos-hw-policy"] },
  ],
  hints: {
    lifecycle: "XG Series fora de suporte desde 31/03/2025. XGS Gen.1 desktop perde suporte em 30/09/2030.",
    refresh: "A Sophos indica o XGS equivalente (XG 210 para XGS 2100; XGS 87 para XGS 88).",
  },
  sources,
  status: "draft",
  validatedAt: ACCESSED,
  validatedBy: "Pacote VITA Lens (ciclo de vida oficial, SKUs de revendas)",
  notes: [
    "Ciclo de vida e caminhos de migração oficiais. Formato de SKU e conteúdo dos pacotes vistos em revendas: rascunho até conferir na lista de preços.",
    "Códigos de modelo de 3 dígitos (XGS 87, 108...) no SKU são inferidos como 0087, 0108.",
    "Licenciamento em mudança (anúncio de 04/11/2026): nova licença Xstream Plus (Xstream Protection, Workspace Protection, Enhanced Plus Support e retenção de relatórios no Fusion). Standard Protection não aparece mais na página de compra. O nível Xstream Plus ainda não está no pacote: falta o formato de SKU oficial.",
  ],
};
