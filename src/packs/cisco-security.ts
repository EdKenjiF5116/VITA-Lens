import type { Source } from "@/domain/types";
import { PORTFOLIO_DATE as D, defineFamily, feat, inLine, life, rec, tier, to } from "./kit";

const src = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, accessedAt: D, official: true, note });
/** Fonte oficial indicada, ainda não conferida item a item. */
const ref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, official: true, note });

const S = {
  iseLic: src("cisco-ise-licensing", "Cisco ISE Licensing Guide", "https://www.cisco.com/c/en/us/products/collateral/security/identity-services-engine/ise-licensing-guide-og.html", "Assinatura por endpoint ativo em Essentials, Advantage e Premier, aninhados. SKUs ISE-E-LIC, ISE-A-LIC e ISE-P-LIC sob ISE-SEC-SUB."),
  iseMig: src("cisco-ise-migration", "Cisco ISE Licensing Guide (migração Base/Plus/Apex)", "https://www.cisco.com/c/en/us/products/collateral/security/identity-services-engine/migration-guide-c07-744240.html"),
  iseEol: src("eol-ise-bpa", "End-of-Sale das licenças ISE Base, Plus e Apex", "https://www.cisco.com/c/en/us/products/collateral/security/identity-services-engine/identity-services-engine-base-plus-apex-license-pids-eol.html", "L-ISE-APX passa para ISE-P-LIC (Premier)."),
  iseDoc: src("cisco-ise-licenses-doc", "Cisco ISE licenses (consumo por recurso)", "https://cisco.com/c/en/us/td/docs/security/ise/articles/licenses-ise-article.html", "A partir do ISE 3.5, SGT atribuído ao endpoint consome Advantage."),
  sa: src("cisco-secure-access-og", "Cisco Secure Access Ordering Guide", "https://www.cisco.com/c/en/us/products/collateral/security/secure-access/secure-access-sub-og.html", "Níveis Essentials, Advantage e DNS Defense. SIA e SPA com contagens de usuários próprias."),
  saAag: src("cisco-secure-access-aag", "Cisco Secure Access At-a-Glance", "https://www.cisco.com/c/en/us/products/collateral/security/secure-access/secure-access-cloud-security-sse-aag.html", "Essentials: SWG, ZTNA, CASB, firewall L3/L4, RBI limitado. Advantage: firewall L7, IPS, DLP e RBI completo."),
  umbrella: ref("cisco-umbrella", "Cisco Umbrella packages", "https://umbrella.cisco.com", "DNS Security Essentials/Advantage e SIG Essentials/Advantage, por usuário."),
  endpoint: ref("cisco-secure-endpoint", "Cisco Secure Endpoint", "https://www.cisco.com/go/secure-endpoint", "Essentials, Advantage e Premier, por endpoint."),
  email: ref("cisco-secure-email", "Cisco Secure Email", "https://www.cisco.com/go/secure-email", "Secure Email Threat Defense e Secure Email Gateway, por usuário (mailbox)."),
  client: ref("cisco-secure-client", "Cisco Secure Client (AnyConnect) ordering", "https://www.cisco.com/go/secure-client", "Licenças Advantage (antigo Plus), Premier (antigo Apex) e VPN Only, por usuário."),
  xdr: ref("cisco-xdr", "Cisco XDR", "https://www.cisco.com/go/xdr", "Essentials, Advantage e Premier."),
};

/* Documentos oficiais do Cisco XDR conferidos na rotina de catálogo de 16/12/2026. */
const XDR_CHK = "2026-12-16";
const XR = {
  eol: { ...src("eol-xdr-regional-uplift", "End-of-Sale and End-of-Life Announcement for the Cisco Regional uplift pricing for XDR Essentials, Advantage, and Premier PIDs & XDR Add ons (EOL15661, emendado)", "https://www.cisco.com/c/en/us/products/collateral/security/xdr/xdr-essentials-addons-eol.html", "Anúncio em 14/05/2025, último pedido e última renovação em 04/08/2025, fim de suporte em 31/08/2030. PIDs regionais -AP e -EU migram para XDR-ESS, XDR-ADV e XDR-PRE; add-ons XDR-DATARET e XDR-ING migram para XDR-DR e XDR-AING."), accessedAt: XDR_CHK },
  aag: { ...src("cisco-xdr-aag", "Cisco XDR At-a-Glance (atualizado em 24/08/2024)", "https://www.cisco.com/c/en/us/products/collateral/security/xdr/xdr-aag.html", "Essentials (portfólio Cisco), Advantage (integrações de terceiros) e Premier (Advantage como serviço MXDR, com Talos IR). Retenção de 90 dias em todos os níveis. Não cita a métrica de licença."), accessedAt: XDR_CHK },
};
const XDR_EDITION: Record<string, string> = { ess: "XDR-ESS", adv: "XDR-ADV", prem: "XDR-PRE" };
const xdrRegional = (["ess", "adv", "prem"] as const).flatMap((t) =>
  (["AP", "EU"] as const).map((r) =>
    rec("cisco", "cisco-xdr", `${XDR_EDITION[t]}-${r}`, {
      category: "SUBSCRIPTION",
      kind: "base",
      tierId: t,
      description: `XDR ${{ ess: "Essentials", adv: "Advantage", prem: "Premier" }[t]} com preço regional ${r === "AP" ? "APJC" : "EMEA"} (fim de venda em 04/08/2025)`,
      legacy: { replacedBy: XDR_EDITION[t], note: "Aviso EOL15661: último pedido e última renovação em 04/08/2025, suporte até 31/08/2030. Migração indicada para o PID sem sufixo regional." },
      status: "validated",
      sourceIds: [XR.eol.id],
    }),
  ),
);

/* Avisos dos appliances SNS conferidos em cisco.com na rotina de catálogo de 18/12/2026. */
const R18 = "2026-12-18";
const SNS = {
  eol36: { ...src("eol-sns-3600", "End-of-Sale and End-of-Life Announcement for the Cisco Secure Network Server 3615, 3655 and 3695 (EOL14998, emendado)", "https://www.cisco.com/c/en/us/products/collateral/security/identity-services-engine/secure-network-server-3615-3655-3695-eol.html", "Anúncio em 16/02/2023, último pedido em 17/08/2023, última renovação em 12/11/2027, fim das correções de vulnerabilidade e fim de suporte em 31/08/2028. SNS-3615-K9 vai para SNS-3715-K9, SNS-3655-K9 para SNS-3755-K9 e SNS-3695-K9 para SNS-3795-K9."), accessedAt: R18 },
  eol37: { ...src("eol-sns-3700", "End-of-Sale and End-of-Life Announcement for the Cisco Secure Network Server 3715, 3755 and 3795 (EOL15685, emendado)", "https://www.cisco.com/c/en/us/products/collateral/security/identity-services-engine/secure-network-server-3715-3755-3795-eol.html", "Anúncio em 01/07/2025, último pedido em 30/12/2025, última entrega em 30/03/2026, última renovação em 27/03/2030, fim das correções de vulnerabilidade e fim de suporte em 31/12/2030. SNS-3715-K9 vai para SNS-3815-K9, SNS-3755-K9 para SNS-3855-K9 e SNS-3795-K9 para SNS-3895-K9."), accessedAt: R18 },
};
const SNS36 = [SNS.eol36.id];
const SNS37 = [SNS.eol37.id];
const sns36 = life(SNS36, { ann: "2023-02-16", eos: "2023-08-17", lr: "2027-11-12", eost: "2028-08-31", note: "Aviso EOL14998. Fim das correções de vulnerabilidade em 31/08/2028." });
const sns37 = life(SNS37, { ann: "2025-07-01", eos: "2025-12-30", lr: "2030-03-27", eost: "2030-12-31", note: "Aviso EOL15685. Última entrega em 30/03/2026; fim das correções de vulnerabilidade em 31/12/2030." });
/** O aviso EOL14998 indica a geração 3700, que também saiu de venda (EOL15685): a recomendação fica na geração 3800. */
const sns36To = (m38: string, m37: string) => [
  to(m38, `${m38}-K9`, `O substituto do aviso EOL14998 (${m37}) também saiu de venda; o aviso EOL15685 indica o ${m38}.`),
  to(m37, `${m37}-K9`, "Substituto indicado no aviso EOL14998, também fora de venda desde 30/12/2025 (EOL15685).", "validated"),
];
const sns37To = (m38: string) => [to(m38, `${m38}-K9`, "Migração indicada no aviso EOL15685.", "validated")];

const LINE_ISE = "cisco-ise";

/* ======================= ISE ======================= */

const ISE = [S.iseLic.id];
const ISE_TIER: Record<string, string> = { BSE: "ess", PLS: "adv", APX: "prem" };
const ISE_NEW: Record<string, string> = { ess: "ISE-E-LIC", adv: "ISE-A-LIC", prem: "ISE-P-LIC" };

export const ciscoIse = defineFamily({
  vendor: "cisco",
  vendorName: "Cisco",
  id: "cisco-ise",
  name: "Cisco ISE (licenças)",
  technology: "Controle de acesso à rede (NAC), por endpoint ativo",
  category: "security",
  line: LINE_ISE,
  metric: "PER_ENDPOINT",
  unit: { singular: "endpoint ativo", plural: "endpoints ativos" },
  tiers: [tier("ess", "ISE Essentials", 1), tier("adv", "ISE Advantage", 2), tier("prem", "ISE Premier", 3)],
  features: [
    feat("auth", "Autenticação 802.1X, MAB, guest básico e visibilidade de usuários e dispositivos", ["ess", "adv", "prem"], ISE),
    feat("profiling", "Profiling de dispositivos e políticas por atributo dinâmico", ["adv", "prem"], [S.iseLic.id, S.iseDoc.id]),
    feat("trustsec", "TrustSec/SGT e segmentação por grupo", ["adv", "prem"], [S.iseLic.id, S.iseDoc.id], { needsService: true }),
    feat("byod", "BYOD com provisionamento e certificado", ["adv", "prem"], ISE),
    feat("pxgrid", "pxGrid e integrações de contexto, Threat Centric NAC", ["adv", "prem"], ISE),
    feat("posture", "Postura (compliance de endpoint) e integração com MDM/EMM", ["prem"], ISE),
  ],
  skus: [
    rec("cisco", "cisco-ise", "ISE-SEC-SUB", { category: "SUBSCRIPTION", kind: "wrapper", description: "Assinatura Cisco ISE (guarda-chuva do pedido)", status: "validated", sourceIds: ISE }),
    rec("cisco", "cisco-ise", "ISE-E-LIC", { category: "SUBSCRIPTION", kind: "base", tierId: "ess", description: "ISE Essentials por endpoint ativo", status: "validated", sourceIds: ISE }),
    rec("cisco", "cisco-ise", "ISE-A-LIC", { category: "SUBSCRIPTION", kind: "base", tierId: "adv", description: "ISE Advantage por endpoint ativo", status: "validated", sourceIds: ISE }),
    rec("cisco", "cisco-ise", "ISE-P-LIC", { category: "SUBSCRIPTION", kind: "base", tierId: "prem", description: "ISE Premier por endpoint ativo", status: "validated", sourceIds: ISE }),
    rec("cisco", "cisco-ise", "SVS-ISE-SUP-B", { category: "SUPPORT", kind: "support", description: "Suporte básico do ISE", status: "validated", sourceIds: [S.iseMig.id] }),
    rec("cisco", "cisco-ise", "L-ISE-TACACS-ND=", { category: "LICENSE", kind: "addon", description: "Device Admin (TACACS+) por nó PSN, perpétua", sourceIds: ISE }),
  ],
  parseSku: (sku) => {
    const m = /^L-ISE-(BSE|PLS|APX)-(\d)Y-S\d{1,2}$/.exec(sku);
    if (!m) return null;
    const tierId = ISE_TIER[m[1]];
    return { vendor: "cisco", familyId: "cisco-ise", sku, category: "SUBSCRIPTION", kind: "base", tierId, termMonths: Number(m[2]) * 12, description: `ISE ${{ BSE: "Base", PLS: "Plus", APX: "Apex" }[m[1]]} (modelo antigo), ${m[2]} ano(s)`, legacy: { replacedBy: ISE_NEW[tierId], note: "Licença do modelo antigo. Converter para o nível novo no CSSM na renovação." }, status: "validated", sourceIds: [S.iseEol.id] };
  },
  renewalSku: ({ tierId }) => ISE_NEW[tierId] ?? null,
  rules: [
    { id: "ISE-01", name: "Níveis aninhados", description: "Premier inclui Advantage, que inclui Essentials. O nível certo é o mais alto recurso em uso, contado por endpoint ativo.", sourceIds: ISE },
    { id: "ISE-02", name: "Base, Plus e Apex foram substituídos", description: "Base vira Essentials, Plus vira Advantage e Apex vira Premier. A conversão é feita no CSSM.", sourceIds: [S.iseEol.id, S.iseMig.id] },
    { id: "ISE-03", name: "Consumo por recurso", description: "Profiling por atributo dinâmico e SGT consomem Advantage no ISE 3.5. Postura consome Premier.", sourceIds: [S.iseDoc.id] },
  ],
  hints: { downgrade: "Antes de descer de Premier para Advantage, conferir se postura ou MDM estão em uso. O ISE 3.5 mostra o consumo por nível." },
  sources: [S.iseLic, S.iseMig, S.iseEol, S.iseDoc],
  status: "validated",
  sparesHelp: "Não se aplica a endpoints. Deixe em branco.",
});

/* Página de suporte da série ISE conferida na rotina de catálogo de 21/12/2026. */
const ISE_SERIES = {
  ...src("cisco-ise-series-support", "Cisco Identity Services Engine (página de suporte da série)", "https://www.cisco.com/c/en/us/support/security/identity-services-engine/series.html", "Série disponível para pedido. Lista o SNS 3700 como EOL e o SNS 3800 como série atual (data sheet de 09/04/2026). Avisos de 2025 e 2026: SNS 3715/3755/3795 (18/07/2025), ISE-PIC (06/05/2025) e ISE 3.1 e 3.2 (23/02/2026). Nenhum aviso de fim de venda para o SNS 3815, 3855 ou 3895."),
  accessedAt: "2026-12-21",
};
const SNS38 = inLine([...ISE, ISE_SERIES.id], "Em linha: a página de suporte do ISE não traz aviso de fim de venda para a geração 3800 (dez/2026).");

export const ciscoIseAppliance = defineFamily({
  vendor: "cisco",
  vendorName: "Cisco",
  id: "cisco-ise-appliance",
  name: "Cisco ISE (appliances SNS)",
  technology: "Secure Network Server para nós do ISE",
  category: "security",
  line: LINE_ISE,
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "appliance", plural: "appliances" },
  coverageLabel: "Contrato de suporte",
  tiers: [tier("hw", "Hardware com suporte", 1)],
  features: [feat("node", "Nó ISE (PAN, MnT ou PSN)", ["hw"], ISE)],
  hardware: [
    { model: "SNS-3615", skus: ["SNS-3615-K9"], description: "SNS 3615 (pequeno)", lifecycle: sns36, successors: sns36To("SNS-3815", "SNS-3715") },
    { model: "SNS-3655", skus: ["SNS-3655-K9"], description: "SNS 3655 (médio)", lifecycle: sns36, successors: sns36To("SNS-3855", "SNS-3755") },
    { model: "SNS-3695", skus: ["SNS-3695-K9"], description: "SNS 3695 (grande)", lifecycle: sns36, successors: sns36To("SNS-3895", "SNS-3795") },
    { model: "SNS-3715", skus: ["SNS-3715-K9"], description: "SNS 3715 (pequeno)", lifecycle: sns37, successors: sns37To("SNS-3815") },
    { model: "SNS-3755", skus: ["SNS-3755-K9"], description: "SNS 3755 (médio)", lifecycle: sns37, successors: sns37To("SNS-3855") },
    { model: "SNS-3795", skus: ["SNS-3795-K9"], description: "SNS 3795 (grande)", lifecycle: sns37, successors: sns37To("SNS-3895") },
    { model: "SNS-3815", skus: ["SNS-3815-K9"], description: "SNS 3815 (pequeno)", lifecycle: SNS38 },
    { model: "SNS-3855", skus: ["SNS-3855-K9"], description: "SNS 3855 (médio)", lifecycle: SNS38 },
    { model: "SNS-3895", skus: ["SNS-3895-K9"], description: "SNS 3895 (grande)", lifecycle: SNS38 },
  ],
  rules: [{ id: "SNS-01", name: "Appliance não traz licença", description: "O SNS é só o hardware. As licenças de endpoint (Essentials, Advantage, Premier) são contadas à parte.", sourceIds: ISE }],
  hints: { refresh: "Na troca de SNS conferir a versão do ISE suportada pelo hardware novo e a capacidade de sessões por PSN." },
  sources: [S.iseLic, SNS.eol36, SNS.eol37, ISE_SERIES],
  status: "draft",
});

/* ======================= Secure Access (SSE) ======================= */

const SA = [S.sa.id, S.saAag.id];

/* Aviso de fim de venda dos PIDs antigos do Secure Access conferido em cisco.com na rotina de catálogo de 21/12/2026. */
const SA_EOL = {
  ...src("eol-secure-access-old-pids", "End-of-Sale and End-of-Life Announcement for the Cisco Secure Access Old License PIDs (EOL15839, emendado em 29/07/2026)", "https://www.cisco.com/c/en/us/products/collateral/security/security-cloud/secure-access-old-license-pids-eol.html", "Anúncio em 18/02/2026; último pedido em 18/04/2026. A emenda de 29/07/2026 estende alteração e renovação das assinaturas existentes até 30/04/2031, que é também o fim de suporte. Migração: SA-SIA-ESS-K9 e SA-SIA-NR-ESS-K9 vão para SA-SIA-ESS; SA-SPA-NR-ESS-K9 vai para SA-SPA-ESS-K9; o guarda-chuva SEC-ACCESS-NR-SUB vai para SECURE-ACCESS-SUB."),
  accessedAt: "2026-12-21",
};
const SA_EOL_NOTE = "Aviso EOL15839: último pedido em 18/04/2026; alteração e renovação da assinatura existente até 30/04/2031, fim de suporte em 30/04/2031. Migrar para o PID indicado no aviso.";
const saLegacy = (sku: string, description: string, replacedBy: string) =>
  rec("cisco", "cisco-secure-access", sku, {
    category: "SUBSCRIPTION",
    kind: "base",
    tierId: "ess",
    description: `${description} (PID antigo, fim de venda em 18/04/2026)`,
    legacy: { replacedBy, note: SA_EOL_NOTE },
    status: "validated",
    sourceIds: [SA_EOL.id],
  });

export const ciscoSecureAccess = defineFamily({
  vendor: "cisco",
  vendorName: "Cisco",
  id: "cisco-secure-access",
  name: "Cisco Secure Access (SSE)",
  technology: "Security Service Edge: SWG, ZTNA, CASB, firewall em nuvem e DNS",
  category: "security",
  metric: "PER_USER",
  unit: { singular: "usuário", plural: "usuários" },
  tiers: [tier("dns-ess", "DNS Defense Essentials", 1), tier("dns-adv", "DNS Defense Advantage", 2), tier("ess", "Secure Access Essentials", 3), tier("adv", "Secure Access Advantage", 4)],
  addons: [tier("dlp", "Data Loss Prevention (add-on do Essentials)", 1)],
  features: [
    feat("dns", "Segurança na camada DNS", ["dns-ess", "dns-adv", "ess", "adv"], SA),
    feat("swg", "Secure Web Gateway, CASB e firewall L3/L4 (Secure Internet Access)", ["ess", "adv"], SA),
    feat("ztna", "ZTNA e VPN como serviço com postura (Secure Private Access)", ["ess", "adv"], SA, { needsService: true }),
    feat("fw-l7", "Firewall L7 e IPS em nuvem", ["adv"], SA),
    feat("dlp", "DLP em linha e RBI completo", ["adv"], SA),
  ],
  skus: [
    rec("cisco", "cisco-secure-access", "SA-DLP", { category: "SUBSCRIPTION", kind: "addon", entitlements: ["dlp"], description: "Secure Access Data Loss Prevention (add-on)", status: "validated", sourceIds: [S.sa.id] }),
    saLegacy("SA-SIA-ESS-K9", "Cisco Secure Internet Access Essentials", "SA-SIA-ESS"),
    saLegacy("SA-SIA-NR-ESS-K9", "Cisco Secure Internet Access Essentials (NR)", "SA-SIA-ESS"),
    saLegacy("SA-SPA-NR-ESS-K9", "Cisco Secure Private Access Essentials (NR)", "SA-SPA-ESS-K9"),
    rec("cisco", "cisco-secure-access", "SEC-ACCESS-NR-SUB", {
      category: "SUBSCRIPTION",
      kind: "wrapper",
      description: "Cisco Secure Access Subscription NR (guarda-chuva antigo, fim de venda em 18/04/2026)",
      legacy: { replacedBy: "SECURE-ACCESS-SUB", note: SA_EOL_NOTE },
      status: "validated",
      sourceIds: [SA_EOL.id],
    }),
  ],
  rules: [
    { id: "SA-01", name: "SIA e SPA contados à parte", description: "Secure Internet Access e Secure Private Access têm contagens de usuários independentes, ambos em Essentials ou Advantage.", sourceIds: SA },
    { id: "SA-02", name: "Mudança de assinatura", description: "Cliente que já tem Secure Access faz pedido de alteração da assinatura, não um pedido novo.", sourceIds: [S.sa.id] },
    { id: "SA-03", name: "Substituição de ISE e VPN", description: "O SPA com postura cobre acesso remoto a aplicações privadas. Não substitui o 802.1X do ISE na rede local.", sourceIds: SA },
    { id: "SA-04", name: "PIDs antigos fora de venda", description: "Pelo aviso EOL15839, os PIDs antigos SA-SIA-ESS-K9, SA-SIA-NR-ESS-K9, SA-SPA-NR-ESS-K9 e o guarda-chuva SEC-ACCESS-NR-SUB saíram de venda em 18/04/2026. A emenda de 29/07/2026 permite alterar e renovar as assinaturas existentes até 30/04/2031, quando termina o suporte. Na renovação, usar os PIDs de migração: SA-SIA-ESS, SA-SPA-ESS-K9 e SECURE-ACCESS-SUB.", sourceIds: [SA_EOL.id] },
  ],
  hints: { upgrade: "Firewall L7, IPS e DLP em linha só existem no Advantage.", lifecycle: "Assinaturas com os PIDs antigos SA-SIA-ESS-K9, SA-SIA-NR-ESS-K9, SA-SPA-NR-ESS-K9 ou SEC-ACCESS-NR-SUB devem ser renovadas pelos PIDs de migração do aviso EOL15839." },
  sources: [S.sa, S.saAag, SA_EOL],
  status: "draft",
  registeredHelp: "Usuários no dashboard do Secure Access (SIA e SPA podem ter números diferentes).",
  notes: ["Os códigos de SKU por caso de uso variam no Cisco Commerce. O pacote reconhece o add-on SA-DLP; os demais entram como item Cisco para revisão."],
});

/* Avisos e guias conferidos em cisco.com na rotina de catálogo de 28/12/2026. */
const R28 = "2026-12-28";
const s28 = (id: string, title: string, url: string, note?: string): Source => ({ ...src(id, title, url, note), accessedAt: R28 });
const C28 = {
  umbLegacy: s28("eol-umbrella-legacy-offers", "End-of-Sale and End-of-Life Announcement for Some Legacy Offers of Cisco Umbrella (EOL15688)", "https://www.cisco.com/c/en/us/products/collateral/security/security-cloud/legacy-umbrella-offers-eol.html", "Anúncio em 18/06/2025; último pedido e última alteração ou renovação em 30/09/2025; fim das versões de manutenção em 30/09/2026; fim de suporte em 30/09/2030. UMBRELLA-SUB, UMBRELLA-ENT-SUB, UMBRELLA-MR-SUB e UMBRELLA-1Y/3Y-FX-SUB migram para UMB-SEC-SUB; UMB-PROFESSIONAL, UMB-ROAM e UMB-BRAN-* para UMB-DNS-ESS-K9; UMB-INSIGHTS-K9 e UMB-PLATFORM-K9 para UMB-DNS-ADV-K9; UMB-SIG-ADDON para UMB-SIG-ESS-K9; UMB-INV-API-T1/T2/T3 para UMB-INV-API-S/M/L. UMB-APP-DISC e UMB-L3L4-CDFW sem substituto."),
  umbReservedIp: s28("eol-umbrella-reserved-ip", "End-of-Sale and End-of-Life Announcement for the Cisco Umbrella Reserved IP (EOL15507)", "https://www.cisco.com/c/en/us/products/collateral/security/security-cloud/umbrella-reserved-ip-eol.html", "Anúncio em 03/10/2024; último pedido e última alteração ou renovação em 03/01/2025; fim de suporte em 31/01/2028. UMB-RESERVED-IP migra para UMB-RESERVED-IP-R (Umbrella Reserved IP, Regional)."),
  secCloudList: s28("cisco-security-cloud-eos-list", "Cisco Security Cloud: End-of-Life and End-of-Sale Notices", "https://www.cisco.com/c/en/us/products/security/security-cloud/eos-eol-notice-listing.html", "Avisos: Umbrella SIG and DNS (02/09/2026), Secure Access Old License PIDs (29/07/2026), Some Legacy Offers of Cisco Umbrella (18/06/2025) e Umbrella Reserved IP (03/10/2024). Nenhum aviso de novembro ou dezembro de 2026 (cópia de 27/10/2026)."),
  pc3000: s28("eol-secure-endpoint-private-cloud-3000", "End-of-Sale and End-of-Life Announcement for the Cisco Secure Endpoint Private Cloud Appliance - 3000 Model (EOL15077)", "https://www.cisco.com/c/en/us/products/collateral/security/amp-for-endpoints/sec-endpoint-cloud-appliance-3000-mod-eol.html", "Anúncio em 15/05/2023; último pedido em 30/10/2023; última entrega em 28/01/2024; última renovação de contrato de serviço em 25/01/2028; fim de suporte em 31/10/2028. AMPPC3000-K9 migra para SEPC4000-K9 e o software AMPPC-SW-K9 para SEPC-SW-K9."),
  mailboxDef: s28("eol-secure-cloud-mailbox-defense", "End-of-Sale and End-of-Life Announcement for the Cisco Secure Cloud Mailbox Defense SKUs (EOL15301, emendado)", "https://www.cisco.com/c/en/us/products/collateral/security/email-security-appliance/sec-cloud-mailbox-def-eol.html", "Anúncio em 03/04/2024; último pedido e última alteração ou renovação em 02/10/2024; fim de suporte em 31/10/2027. PIDs CES-IMD-LIC, CMD-ESS-LIC, CMD-SEC-SUB e I-CES-IMD-LIC. O produto segue à venda com o nome Email Threat Defense: na renovação, CMD-SEC-SUB vira o bundle ETD-SEC-SUB (Email Threat Defense Essentials)."),
  emailBundles: s28("eol-email-bundles-email-sec-sub", "End-of-Sale and End-of-Life Announcement for the Cisco Email Product Bundles Under EMAIL-SEC-SUB and L-CES-SUB (EOL14510, emendado)", "https://www.cisco.com/c/en/us/products/collateral/security/email-security-appliance/secure-email-subscriptions-eol.html", "Anúncio em 28/09/2021; último pedido e última renovação em 28/03/2022; fim das versões de manutenção em 28/03/2023; fim de suporte em 31/03/2027. Afeta os guarda-chuvas EMAIL-SEC-SUB e L-CES-SUB e bundles como CES-ESSENTL-BNDL, CES-PREMIUM-BNDL, ESA-ESI-LIC e ESA-ESP-LIC. Migração para CSEMAIL-SEC-SUB (bundles Secure Email Essentials, Advantage ou Premier)."),
  phishing: s28("eol-secure-email-phishing-defense", "End-of-Sale and End-of-Life Announcement for the Cisco Secure Email Phishing Defense (TnC & SaaS Subscription) (EOL14864, emendado em 13/03/2025)", "https://www.cisco.com/c/en/us/products/collateral/security/email-security-appliance/agari-phishing-domain-protection-eol.html", "Anúncio em 14/09/2022; último pedido e última alteração ou renovação em 14/12/2022; fim de suporte em 31/12/2027. PIDs das famílias CES-APPC, ESA-APP, ESA-APPC, CSEMAIL-APPC e L-CES/L-ESA-APP*. Substituto indicado: ETD-ESS-LIC (Email Threat Defense Essential License)."),
  clientOg: s28("cisco-secure-client-og", "Cisco Secure Client Ordering Guide (atualizado em 08/09/2026)", "https://www.cisco.com/c/en/us/products/collateral/security/anyconnect-secure-mobility-client/secure-client-og.html", "Advantage (antigo Plus) e Premier (antigo Apex) por usuários únicos, mínimo de 25, assinatura de 12 a 60 meses (padrão 36): L-AC-PLS-LIC= e L-AC-APX-LIC=, com faixas L-AC-PLS/APX-1Y/3Y/5Y-S1 a -S9, -10 e -11. Advantage também perpétua (L-AC-PLS-P-G, com SWSS à parte). VPN Only só perpétua, por conexões simultâneas por headend (L-AC-VPNO-25=, -50=, -100=), sem transferência nem convivência com Advantage ou Premier. Lido em cópia de 26/10/2026; seções 6 e 7 só em resumo."),
};

/* ======================= Umbrella ======================= */

/* Aviso de fim de venda do Umbrella conferido em cisco.com na rotina de catálogo de 19/12/2026. */
const UMB_EOL = {
  ...src("eol-umbrella-sig-dns", "End-of-Sale and End-of-Life Announcement for the Cisco Umbrella SIG and DNS (EOL15975)", "https://www.cisco.com/c/en/us/products/collateral/security/security-cloud/umbrella-sig-dns-eol.html", "Anúncio em 01/09/2026; último pedido e fim das versões de manutenção em 31/01/2027; última renovação ou alteração em 31/01/2028; fim de suporte em 31/01/2029. Migração para o Cisco Secure Access: UMB-DNSESS-K9 vai para SA-DNSESS-K9, UMB-DNSADV-K9 para SA-DNSADV-K9, UMB-SIGESS-K9 para SA-SIAESS, UMB-SIGADV-K9 para SA-SIAADV-K9 e o guarda-chuva UMB-SECSUB para SECUREACCESSSUB. No Security EA 2.0, E2SF-UDNS-ESS, E2SF-UDNS-R-ADV, E2SF-USIG-ESSRK9 e E2SF-USIG-ADVK9 migram para E3S-SADNSESS, E3S-SADNSA, E3S-SASIA-E e E3S-SASIA-ADV."),
  accessedAt: "2026-12-19",
};
const UMB = [S.umbrella.id];
const UMB_EOL_NOTE = "Aviso EOL15975: último pedido em 31/01/2027, última renovação ou alteração em 31/01/2028, suporte até 31/01/2029. Migração indicada para o Cisco Secure Access.";
const umbLegacy = (sku: string, tierId: string, description: string, replacedBy: string) =>
  rec("cisco", "cisco-umbrella", sku, {
    category: "SUBSCRIPTION",
    kind: "base",
    tierId,
    description: `${description} (fim de venda em 31/01/2027)`,
    legacy: { replacedBy, note: UMB_EOL_NOTE },
    status: "validated",
    sourceIds: [UMB_EOL.id],
  });

/** PIDs antigos do aviso EOL15688 (e EOL15507). O substituto indicado também sai de venda em 31/01/2027 (EOL15975). */
const UMB_15688_NOTE = "Aviso EOL15688: último pedido e última renovação em 30/09/2025, suporte até 30/09/2030. O PID indicado como substituto também sai de venda em 31/01/2027 (EOL15975): renovar já pensando no Cisco Secure Access.";
const umbOld = [
  ...(["UMBRELLA-SUB", "UMBRELLA-ENT-SUB", "UMBRELLA-MR-SUB"] as const).map((sku) =>
    rec("cisco", "cisco-umbrella", sku, { category: "SUBSCRIPTION", kind: "wrapper", description: "Umbrella Cloud Security Subscription antiga (fim de venda em 30/09/2025)", legacy: { replacedBy: "UMB-SEC-SUB", note: UMB_15688_NOTE }, status: "validated", sourceIds: [C28.umbLegacy.id] }),
  ),
  ...([
    ["UMB-PROFESSIONAL", "dns-ess", "Umbrella Professional", "UMB-DNS-ESS-K9"],
    ["UMB-INSIGHTS-K9", "dns-adv", "Umbrella Insights", "UMB-DNS-ADV-K9"],
    ["UMB-PLATFORM-K9", "dns-adv", "Umbrella Platform", "UMB-DNS-ADV-K9"],
  ] as const).map(([sku, tierId, d, replacedBy]) =>
    rec("cisco", "cisco-umbrella", sku, { category: "SUBSCRIPTION", kind: "base", tierId, description: `${d} (pacote antigo, fim de venda em 30/09/2025)`, legacy: { replacedBy, note: UMB_15688_NOTE }, status: "validated", sourceIds: [C28.umbLegacy.id] }),
  ),
  rec("cisco", "cisco-umbrella", "UMB-SIG-ADDON", { category: "SUBSCRIPTION", kind: "addon", description: "Umbrella Secure Internet Gateway Add-on (fim de venda em 30/09/2025)", legacy: { replacedBy: "UMB-SIG-ESS-K9", note: UMB_15688_NOTE }, status: "validated", sourceIds: [C28.umbLegacy.id] }),
  rec("cisco", "cisco-umbrella", "UMB-RESERVED-IP", { category: "SUBSCRIPTION", kind: "addon", description: "Umbrella Reserved IP (fim de venda em 03/01/2025)", legacy: { replacedBy: "UMB-RESERVED-IP-R", note: "Aviso EOL15507: último pedido e última renovação em 03/01/2025, suporte até 31/01/2028. Substituto: Umbrella Reserved IP, Regional." }, status: "validated", sourceIds: [C28.umbReservedIp.id] }),
];

export const ciscoUmbrella = defineFamily({
  vendor: "cisco",
  vendorName: "Cisco",
  id: "cisco-umbrella",
  name: "Cisco Umbrella",
  technology: "Segurança DNS e Secure Internet Gateway",
  category: "security",
  metric: "PER_USER",
  unit: { singular: "usuário", plural: "usuários" },
  tiers: [tier("dns-ess", "DNS Security Essentials", 1), tier("dns-adv", "DNS Security Advantage", 2), tier("sig-ess", "SIG Essentials", 3), tier("sig-adv", "SIG Advantage", 4)],
  features: [
    feat("dns", "Bloqueio de domínios maliciosos na camada DNS", ["dns-ess", "dns-adv", "sig-ess", "sig-adv"], UMB),
    feat("proxy", "Proxy seletivo e inspeção de arquivos", ["dns-adv", "sig-ess", "sig-adv"], UMB),
    feat("swg", "Secure Web Gateway completo, CASB e firewall em nuvem", ["sig-ess", "sig-adv"], UMB),
    feat("l7-dlp", "Firewall L7, IPS e DLP", ["sig-adv"], UMB),
  ],
  skus: [
    umbLegacy("UMB-DNSESS-K9", "dns-ess", "Umbrella DNS Security Essentials", "SA-DNSESS-K9"),
    umbLegacy("UMB-DNSADV-K9", "dns-adv", "Umbrella DNS Security Advantage", "SA-DNSADV-K9"),
    umbLegacy("UMB-SIGESS-K9", "sig-ess", "Umbrella Secure Internet Gateway Essentials", "SA-SIAESS"),
    umbLegacy("UMB-SIGADV-K9", "sig-adv", "Umbrella Secure Internet Gateway Advantage", "SA-SIAADV-K9"),
    umbLegacy("E2SF-UDNS-ESS", "dns-ess", "Security EA 2.0 Umbrella DNS Essentials", "E3S-SADNSESS"),
    umbLegacy("E2SF-UDNS-R-ADV", "dns-adv", "Security EA 2.0 Umbrella DNS Advantage", "E3S-SADNSA"),
    umbLegacy("E2SF-USIG-ESSRK9", "sig-ess", "Security EA 2.0 Umbrella SIG Essentials", "E3S-SASIA-E"),
    umbLegacy("E2SF-USIG-ADVK9", "sig-adv", "Security EA 2.0 Umbrella SIG Advantage", "E3S-SASIA-ADV"),
    rec("cisco", "cisco-umbrella", "UMB-SECSUB", {
      category: "SUBSCRIPTION",
      kind: "wrapper",
      description: "Cisco Umbrella Security Subscription (guarda-chuva, fim de venda em 31/01/2027)",
      legacy: { replacedBy: "SECUREACCESSSUB", note: UMB_EOL_NOTE },
      status: "validated",
      sourceIds: [UMB_EOL.id],
    }),
    ...umbOld,
  ],
  parseSku: (sku) => {
    const m = /^UMB-(DNS|SIG)-(ESS|ADV)\b/.exec(sku);
    if (!m) return null;
    const tierId = `${m[1].toLowerCase()}-${m[2].toLowerCase()}`;
    return { vendor: "cisco", familyId: "cisco-umbrella", sku, category: "SUBSCRIPTION", kind: "base", tierId, description: `Umbrella ${m[1]} ${m[2] === "ESS" ? "Essentials" : "Advantage"}`, status: "draft", sourceIds: UMB };
  },
  rules: [
    { id: "UMB-01", name: "Caminho para o Secure Access", description: "A Cisco posiciona o Secure Access como evolução do Umbrella SIG. Na renovação vale comparar os dois.", sourceIds: [S.sa.id] },
    { id: "UMB-02", name: "Umbrella SIG e DNS saem de venda", description: "Pelo aviso EOL15975, o Umbrella DNS Security e o Umbrella SIG (Essentials e Advantage, incluindo multi-org e add-ons) saem de venda em 31/01/2027. Renovações e alterações de assinaturas existentes são aceitas até 31/01/2028 e o suporte termina em 31/01/2029. A migração indicada é o Cisco Secure Access, nível por nível (DNS Essentials, DNS Advantage, Internet Access Essentials e Advantage).", sourceIds: [UMB_EOL.id] },
    { id: "UMB-03", name: "Pacotes antigos do Umbrella fora de venda", description: "Pelo aviso EOL15688, pacotes antigos do Umbrella (UMBRELLA-SUB, UMBRELLA-ENT-SUB, UMBRELLA-MR-SUB, Professional, Insights, Platform, Roaming, Branch, SIG Add-on e Investigate Tier 1 a 3, mais as versões para provedores) saíram de venda e de renovação em 30/09/2025, com suporte até 30/09/2030. Professional, Roaming e Branch migram para DNS Security Essentials; Insights e Platform para DNS Security Advantage; o SIG Add-on para SIG Essentials. App Discovery (UMB-APP-DISC) e L3/L4 Cloud Firewall (UMB-L3L4-CDFW) não têm substituto. Como os substitutos saem de venda em 31/01/2027 (EOL15975), a renovação deve ir direto para o Secure Access.", sourceIds: [C28.umbLegacy.id, UMB_EOL.id] },
    { id: "UMB-04", name: "Reserved IP trocado pelo Regional", description: "O Umbrella Reserved IP (UMB-RESERVED-IP) saiu de venda e de renovação em 03/01/2025 (aviso EOL15507), com suporte até 31/01/2028. O substituto é o UMB-RESERVED-IP-R (Reserved IP, Regional).", sourceIds: [C28.umbReservedIp.id] },
  ],
  hints: {
    upgrade: "Clientes com SIG e necessidade de ZTNA costumam migrar para o Secure Access.",
    refresh: "O Umbrella sai de venda em 31/01/2027 (aviso EOL15975): planejar a migração para o Secure Access antes do fim das renovações, em 31/01/2028.",
  },
  sources: [S.umbrella, S.sa, UMB_EOL, C28.umbLegacy, C28.umbReservedIp, C28.secCloudList],
  status: "draft",
});

/* ======================= Secure Endpoint, Email, Client, XDR ======================= */

/* Avisos e listas conferidos em cisco.com na rotina de catálogo de 25/12/2026. */
const R25 = "2026-12-25";
const s25 = (id: string, title: string, url: string, note?: string): Source => ({ ...src(id, title, url, note), accessedAt: R25 });
const SE25 = {
  cloudSub: s25("eol-secure-endpoint-cloud-sub", "End-of-Sale and End-of-Life Announcement for the Cisco Secure Endpoint Cloud subscription PID (EOL15691, emendado em 06/08/2026)", "https://www.cisco.com/c/en/us/products/collateral/security/amp-for-endpoints/secure-endpoint-cloud-subscription-pid-eol.html", "Anúncio em 25/06/2025; último pedido e última alteração ou renovação em 25/09/2025; última renovação de contrato de serviço em 24/12/2025; fim de suporte em 30/09/2030. AMP4E-CL-SUB migra para AMP4E-SEC-SUB (nuvem pública, com os PIDs de nível) ou SEPVTCL-SEC-SUB com SE-PVTCL (nuvem privada)."),
  pvtM6: s25("eol-secure-endpoint-private-cloud-m6", "End-of-Sale and End-of-Life Announcement for the Cisco Secure Endpoint Private Cloud M6 (EOL15678)", "https://www.cisco.com/c/en/us/products/collateral/security/fireamp-private-cloud-virtual-appliance/secure-endpoint-private-cloud-m6-eol.html", "Anúncio em 18/08/2025; último pedido em 18/12/2025; última entrega em 18/03/2026; fim das versões de manutenção em 18/12/2026; última renovação de contrato em 18/03/2030; fim de suporte em 31/12/2030. SEPC4000-K9 (Private Cloud Appliance 4000) migra para FP-AMP-CLOUD-SW (appliance virtual, com pequenas diferenças de recursos)."),
  list: s25("cisco-secure-endpoint-eos-list", "Cisco Secure Endpoint: End-of-Life and End-of-Sale Notices", "https://www.cisco.com/c/en/us/products/security/amp-for-endpoints/eos-eol-notice-listing.html", "Aviso mais recente: Secure Endpoint Cloud subscription PID (atualizado em 06/08/2026). Nenhum aviso para os níveis Essentials, Advantage ou Premier."),
  emailPremier: s25("eol-secure-email-premier-mailbox", "End-of-Sale and End-of-Life Announcement for the Cisco Secure Email Premier (EOL15761, emendado em 14/10/2025)", "https://www.cisco.com/c/en/us/products/collateral/security/email-security-appliance/secure-email-premier-eol.html", "Anúncio em 15/09/2025; último pedido, última alteração e última renovação em 04/11/2025; fim de suporte em 30/11/2030. PIDs CES-PRE-LIC, CES-PRE-ULT-LIC, CES-PRE-IMD-LIC, CES-PRE-IMD-UL-LIC, ESA-PRE-LIC, ESA-PRE-ULT-LIC, H-ESA-PRE-LIC, H-ESA-PRE-ULT-LIC e I-EMAIL-TDC-LIC. Premier é Advantage com Secure Awareness (SA-SLT); Premier Ultimate é Advantage com SA-ULT. Sem substituto: bundle Advantage com ETD-SEC-SUB à parte."),
  emailList: s25("cisco-secure-email-eos-list-mailbox", "Cisco Secure Email Gateway: End-of-Life and End-of-Sale Notices", "https://www.cisco.com/c/en/us/products/security/email-security-appliance/eos-eol-notice-listing.html", "Nenhum aviso de 2026. Os de 2025 são Secure Email Premier e Secure Awareness (14/10/2025), Intelligent MultiScan (04/09/2025) e Phishing Defense (13/03/2025)."),
  clientList: s25("cisco-secure-client-eos-list", "Cisco Secure Client (including AnyConnect): End-of-Life and End-of-Sale Notices", "https://www.cisco.com/c/en/us/products/security/anyconnect-secure-mobility-client/eos-eol-notice-listing.html", "Nenhum aviso de 2025 ou 2026. O mais recente é o do Umbrella Roaming Client (01/04/2024); o AnyConnect 4.x tem aviso de 30/05/2023. Nenhum aviso para as licenças Advantage, Premier ou VPN Only."),
};

const tiers3 = (p: string) => [tier("ess", `${p} Essentials`, 1), tier("adv", `${p} Advantage`, 2), tier("prem", `${p} Premier`, 3)];

export const ciscoSecureEndpoint = defineFamily({
  vendor: "cisco",
  vendorName: "Cisco",
  id: "cisco-secure-endpoint",
  name: "Cisco Secure Endpoint",
  technology: "EDR/EPP (antigo AMP for Endpoints)",
  category: "security",
  metric: "PER_ENDPOINT",
  unit: { singular: "endpoint", plural: "endpoints" },
  tiers: tiers3("Secure Endpoint"),
  features: [
    feat("epp", "Prevenção de malware, análise de arquivos e retrospectiva", ["ess", "adv", "prem"], [S.endpoint.id]),
    feat("edr", "EDR, Orbital (consultas ao endpoint) e XDR integrado", ["adv", "prem"], [S.endpoint.id]),
    feat("hunting", "Threat hunting gerenciado pela Talos", ["prem"], [S.endpoint.id]),
  ],
  hardware: [
    {
      model: "SEPC4000",
      skus: ["SEPC4000-K9"],
      description: "Secure Endpoint Private Cloud Appliance 4000 (UCS M6)",
      lifecycle: life([SE25.pvtM6.id], { ann: "2025-08-18", eos: "2025-12-18", lr: "2030-03-18", eost: "2030-12-31", note: "Aviso EOL15678. Última entrega em 18/03/2026; fim das versões de manutenção e de novos contratos de serviço em 18/12/2026." }),
      successors: [to("FP-AMP-CLOUD-SW", "FP-AMP-CLOUD-SW", "Appliance virtual do Private Cloud, migração indicada no aviso EOL15678 (com pequenas diferenças de recursos).", "validated")],
    },
    {
      model: "AMPPC3000",
      skus: ["AMPPC3000-K9"],
      description: "Secure Endpoint (AMP) Private Cloud Appliance 3000 (geração anterior)",
      lifecycle: life([C28.pc3000.id], { ann: "2023-05-15", eos: "2023-10-30", lr: "2028-01-25", eost: "2028-10-31", note: "Aviso EOL15077. Última entrega em 28/01/2024." }),
      successors: [to("SEPC4000", "SEPC4000-K9", "Migração indicada no aviso EOL15077. O SEPC4000 também saiu de venda (EOL15678); o caminho atual é o appliance virtual FP-AMP-CLOUD-SW.", "validated")],
    },
  ],
  skus: [
    rec("cisco", "cisco-secure-endpoint", "AMP4E-CL-SUB", {
      category: "SUBSCRIPTION",
      kind: "wrapper",
      description: "Secure Endpoint Cloud subscription (guarda-chuva antigo, fim de venda em 25/09/2025)",
      legacy: { replacedBy: "AMP4E-SEC-SUB", note: "Aviso EOL15691: último pedido e última alteração em 25/09/2025, fim de suporte em 30/09/2030. Nuvem pública migra para AMP4E-SEC-SUB; nuvem privada para SEPVTCL-SEC-SUB com SE-PVTCL." },
      status: "validated",
      sourceIds: [SE25.cloudSub.id],
    }),
  ],
  rules: [
    { id: "SEP-01", name: "Por endpoint protegido", description: "Licença por endpoint com o conector instalado (estações e servidores).", sourceIds: [S.endpoint.id] },
    { id: "SEP-02", name: "Guarda-chuva AMP4E-CL-SUB fora de venda", description: "Pelo aviso EOL15691, o guarda-chuva AMP4E-CL-SUB saiu de venda e de alteração em 25/09/2025 (suporte até 30/09/2030). Renovar pela assinatura AMP4E-SEC-SUB (nuvem pública) ou SEPVTCL-SEC-SUB com SE-PVTCL (nuvem privada).", sourceIds: [SE25.cloudSub.id] },
    { id: "SEP-03", name: "Private Cloud físico fora de venda", description: "O Private Cloud Appliance 4000 (SEPC4000-K9) saiu de venda em 18/12/2025 (aviso EOL15678), com última renovação de contrato em 18/03/2030 e fim de suporte em 31/12/2030. A migração indicada é o appliance virtual FP-AMP-CLOUD-SW.", sourceIds: [SE25.pvtM6.id] },
    { id: "SEP-04", name: "Private Cloud 3000 em fim de vida", description: "O Private Cloud Appliance 3000 (AMPPC3000-K9) saiu de venda em 30/10/2023 (aviso EOL15077), com última renovação de contrato em 25/01/2028 e fim de suporte em 31/10/2028. O aviso indica o SEPC4000-K9, que também já saiu de venda: na troca, cotar o appliance virtual FP-AMP-CLOUD-SW.", sourceIds: [C28.pc3000.id, SE25.pvtM6.id] },
  ],
  hints: { lifecycle: "Contrato no guarda-chuva AMP4E-CL-SUB não renova: migrar para AMP4E-SEC-SUB (ou SEPVTCL-SEC-SUB no Private Cloud)." },
  sources: [S.endpoint, SE25.cloudSub, SE25.pvtM6, SE25.list, C28.pc3000],
  status: "draft",
  sparesHelp: "Endpoints desativados liberam a licença ao sair do console.",
});

export const ciscoSecureEmail = defineFamily({
  vendor: "cisco",
  vendorName: "Cisco",
  id: "cisco-secure-email",
  name: "Cisco Secure Email",
  technology: "Email Threat Defense (nuvem) e Secure Email Gateway",
  category: "security",
  metric: "PER_USER",
  unit: { singular: "caixa de correio", plural: "caixas de correio" },
  tiers: tiers3("Secure Email"),
  features: [
    feat("gateway", "Antispam, antivírus e políticas de conteúdo", ["ess", "adv", "prem"], [S.email.id]),
    feat("amp", "Análise de anexos e URLs (sandbox)", ["adv", "prem"], [S.email.id]),
    feat("dlp-enc", "DLP e criptografia de e-mail", ["prem"], [S.email.id]),
  ],
  rules: [
    { id: "SEM-01", name: "Por caixa de correio", description: "Licenciado por usuário com caixa de correio protegida.", sourceIds: [S.email.id] },
    { id: "SEM-02", name: "Secure Email Premier fora de venda", description: "O nível Premier (ESA-PRE-LIC, CES-PRE-LIC, H-ESA-PRE-LIC, as variantes Ultimate e o I-EMAIL-TDC-LIC) saiu de venda, de alteração e de renovação em 04/11/2025 (aviso EOL15761), com suporte até 30/11/2030. Não há substituto: a Cisco indica o bundle Advantage com Email Threat Defense contratado à parte (ETD-SEC-SUB).", sourceIds: [SE25.emailPremier.id] },
    { id: "SEM-03", name: "Cloud Mailbox Defense virou Email Threat Defense", description: "Os PIDs do Cloud Mailbox Defense (CMD-SEC-SUB, CMD-ESS-LIC, CES-IMD-LIC e I-CES-IMD-LIC) saíram de venda e de renovação em 02/10/2024 (aviso EOL15301), com suporte até 31/10/2027. O produto continua à venda como Email Threat Defense: na renovação, pedir o bundle ETD-SEC-SUB (Email Threat Defense Essentials).", sourceIds: [C28.mailboxDef.id] },
    { id: "SEM-04", name: "Bundles antigos EMAIL-SEC-SUB e L-CES-SUB", description: "Os bundles sob os guarda-chuvas EMAIL-SEC-SUB e L-CES-SUB (CES-ESSENTL-BNDL, CES-PREMIUM-BNDL, ESA-ESI-LIC, ESA-ESP-LIC e outros) saíram de venda e de renovação em 28/03/2022 (aviso EOL14510) e o suporte termina em 31/03/2027. A migração é o guarda-chuva CSEMAIL-SEC-SUB, com os bundles Essentials, Advantage ou Premier (o Premier também já saiu de venda, regra SEM-02).", sourceIds: [C28.emailBundles.id] },
    { id: "SEM-05", name: "Phishing Defense sem renovação", description: "O Secure Email Phishing Defense (PIDs CES-APPC, ESA-APP, ESA-APPC, CSEMAIL-APPC e variantes L-*) saiu de venda e de renovação em 14/12/2022 (aviso EOL14864), com suporte até 31/12/2027. O substituto indicado para todos os PIDs é o ETD-ESS-LIC (Email Threat Defense Essential License).", sourceIds: [C28.phishing.id] },
  ],
  skus: [
    rec("cisco", "cisco-secure-email", "CMD-SEC-SUB", { category: "SUBSCRIPTION", kind: "wrapper", description: "Cloud Mailbox Defense (guarda-chuva antigo, fim de venda em 02/10/2024)", legacy: { replacedBy: "ETD-SEC-SUB", note: "Aviso EOL15301: último pedido e última renovação em 02/10/2024, suporte até 31/10/2027. Renovar pelo bundle ETD-SEC-SUB (Email Threat Defense Essentials)." }, status: "validated", sourceIds: [C28.mailboxDef.id] }),
    ...(["EMAIL-SEC-SUB", "L-CES-SUB"] as const).map((sku) =>
      rec("cisco", "cisco-secure-email", sku, { category: "SUBSCRIPTION", kind: "wrapper", description: "Guarda-chuva antigo dos bundles de e-mail (fim de venda em 28/03/2022)", legacy: { replacedBy: "CSEMAIL-SEC-SUB", note: "Aviso EOL14510: último pedido e última renovação em 28/03/2022, suporte até 31/03/2027. Migração para CSEMAIL-SEC-SUB (Secure Email Essentials, Advantage ou Premier)." }, status: "validated", sourceIds: [C28.emailBundles.id] }),
    ),
  ],
  hints: { downgrade: "Premier não renova desde 04/11/2025: cotar Advantage e, se o cliente usa o Threat Defense, Email Threat Defense à parte (ETD-SEC-SUB).", lifecycle: "Contratos com CMD-SEC-SUB, EMAIL-SEC-SUB ou L-CES-SUB não renovam mais: migrar para ETD-SEC-SUB (Mailbox Defense) ou CSEMAIL-SEC-SUB (bundles)." },
  sources: [S.email, SE25.emailPremier, SE25.emailList, C28.mailboxDef, C28.emailBundles, C28.phishing],
  status: "draft",
  registeredHelp: "Caixas de correio no tenant (Microsoft 365 ou Google).",
  notes: ["Appliances físicos do Secure Email Gateway ficam fora deste pacote por enquanto.", "O aviso EOL15761 descreve o Premier como Advantage com Secure Awareness (SA-SLT) e o Premier Ultimate como Advantage com SA-ULT; os recursos por nível deste pacote ainda não foram conferidos no guia de pedidos."],
});

const AC_TIER: Record<string, string> = { VPNO: "vpn", PLS: "adv", APX: "prem" };
export const ciscoSecureClient = defineFamily({
  vendor: "cisco",
  vendorName: "Cisco",
  id: "cisco-secure-client",
  name: "Cisco Secure Client (AnyConnect)",
  technology: "Cliente VPN e de acesso seguro",
  category: "security",
  metric: "PER_USER",
  unit: { singular: "usuário", plural: "usuários" },
  tiers: [tier("vpn", "VPN Only", 1), tier("adv", "Secure Client Advantage (Plus)", 2), tier("prem", "Secure Client Premier (Apex)", 3)],
  features: [
    feat("vpn", "VPN de acesso remoto (SSL/IPsec)", ["vpn", "adv", "prem"], [S.client.id]),
    feat("per-app", "VPN por aplicação, Umbrella roaming e cloud web security", ["adv", "prem"], [S.client.id]),
    feat("posture", "Postura (HostScan), clientless e suite B", ["prem"], [S.client.id]),
  ],
  parseSku: (sku) => {
    const vpno = /^L-AC-VPNO-(\d+)=?$/.exec(sku);
    if (vpno) return { vendor: "cisco", familyId: "cisco-secure-client", sku, category: "LICENSE", kind: "base", tierId: "vpn", description: `Secure Client VPN Only, perpétua, ${vpno[1]} conexões simultâneas por headend`, status: "draft", sourceIds: [C28.clientOg.id] };
    const m = /^L-AC-(PLS|APX|VPNO)-(?:(\d)Y-(?:S\d{1,2}|1[01])|LIC=?)$/.exec(sku);
    if (!m) return null;
    const tierId = AC_TIER[m[1]];
    return { vendor: "cisco", familyId: "cisco-secure-client", sku, category: "LICENSE", kind: "base", tierId, termMonths: m[2] ? Number(m[2]) * 12 : undefined, description: `Secure Client ${{ vpn: "VPN Only", adv: "Advantage (Plus)", prem: "Premier (Apex)" }[tierId]}${m[2] ? `, ${m[2]} ano(s)` : ", perpétua"}`, status: "draft", sourceIds: [S.client.id] };
  },
  rules: [
    { id: "SCL-01", name: "Por usuário único", description: "Licenças de prazo contam usuários únicos autorizados, não sessões simultâneas.", sourceIds: [S.client.id, C28.clientOg.id] },
    { id: "SCL-02", name: "Mínimo de 25 usuários e prazo de 12 a 60 meses", description: "Advantage e Premier são vendidos por usuários únicos, com mínimo de 25 e sem máximo, em assinatura de 12 a 60 meses (padrão de 36). Os dois níveis podem ser combinados no mesmo pool de licenças. Só o Advantage tem versão perpétua (L-AC-PLS-P-G), que exige Software Support (SWSS) à parte.", sourceIds: [C28.clientOg.id] },
    { id: "SCL-03", name: "VPN Only por conexão e por headend", description: "O VPN Only é só perpétuo e conta conexões simultâneas por headend ASA (L-AC-VPNO-25=, -50=, -100= e maiores), com SWSS à parte. Não pode ser transferido, compartilhado nem combinado com Advantage ou Premier: quem precisa de Umbrella Roaming, postura do ISE, Network Visibility ou NAM tem de migrar para Advantage ou Premier por usuário.", sourceIds: [C28.clientOg.id] },
  ],
  hints: { downgrade: "Sem postura e sem clientless, Premier (Apex) pode descer para Advantage (Plus).", upgrade: "VPN Only não convive com Advantage ou Premier: a troca é da base inteira, contada por usuários únicos (mínimo de 25)." },
  sources: [S.client, SE25.clientList, C28.clientOg],
  status: "draft",
});

export const ciscoXdr = defineFamily({
  vendor: "cisco",
  vendorName: "Cisco",
  id: "cisco-xdr",
  name: "Cisco XDR",
  technology: "Detecção e resposta estendidas",
  category: "security",
  metric: "PER_USER",
  unit: { singular: "usuário", plural: "usuários" },
  tiers: tiers3("XDR"),
  features: [
    feat("correlation", "Correlação de incidentes entre produtos Cisco", ["ess", "adv", "prem"], [S.xdr.id, XR.aag.id]),
    feat("third-party", "Integrações com fontes de terceiros e automação", ["adv", "prem"], [S.xdr.id, XR.aag.id]),
    feat("mxdr", "Serviço gerenciado (MXDR) e threat hunting", ["prem"], [S.xdr.id, XR.aag.id]),
  ],
  skus: [
    ...(["ess", "adv", "prem"] as const).map((t) => rec("cisco", "cisco-xdr", XDR_EDITION[t], { category: "SUBSCRIPTION", kind: "base", tierId: t, description: `Cisco XDR ${{ ess: "Essentials", adv: "Advantage", prem: "Premier" }[t]}`, sourceIds: [XR.eol.id] })),
    ...xdrRegional,
  ],
  rules: [
    { id: "XDR-01", name: "Por usuário da organização", description: "Licenciado pelo número de usuários (knowledge workers) da organização. A visão geral oficial não cita a métrica: conferir no pedido.", sourceIds: [S.xdr.id, XR.aag.id] },
    { id: "XDR-02", name: "PIDs regionais fora de venda", description: "Os PIDs com preço regional (sufixos -AP e -EU) e os add-ons XDR-DATARET-180/365 e XDR-ING-1GB saíram de venda em 04/08/2025, com suporte até 31/08/2030. Na renovação, usar XDR-ESS, XDR-ADV ou XDR-PRE e os add-ons XDR-DR e XDR-AING.", sourceIds: [XR.eol.id] },
  ],
  sources: [S.xdr, XR.eol, XR.aag],
  status: "draft",
});
