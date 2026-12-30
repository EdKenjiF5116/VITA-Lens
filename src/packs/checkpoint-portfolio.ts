import type { Source } from "@/domain/types";
import { defineFamily, feat, hw, inLine, life, noDates, tier, to } from "./kit";

const ref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Check Point", url, official: true, note });

const S = {
  endpoint: ref("cp-harmony-endpoint", "Check Point Harmony Endpoint", "https://www.checkpoint.com/harmony/endpoint/", "Basic, Advanced e Complete, por usuário ou endpoint."),
  email: ref("cp-harmony-email", "Check Point Harmony Email & Collaboration", "https://www.checkpoint.com/harmony/email-security/", "Proteção de e-mail e apps de colaboração em nuvem, por usuário."),
  emailProtectEol: { ...ref("cp-harmony-email-protect-retirement", "Important update for MSPs: changes to your Avanan Protect package (Check Point Email Security, product updates)", "https://emailsecurity.checkpoint.com/product-updates/important-update-for-msps-changes-to-your-avanan-protect-package", "Pacote Protect aposentado: fim de vendas novas em 15/10/2025 e desativação dos SKUs com migração automática para o Advanced Protect equivalente (Email Only ou Email & Collaboration) em 01/12/2025. SKUs descontinuados: Harmony Email and Collaboration Protect (Infinity), Harmony Email Only Protect (Infinity), Email and Collaboration Protect (Avanan) e Email Protect (Avanan). Escolher Email Only desativa a proteção de colaboração (Teams, Slack, Dropbox)."), accessedAt: "2026-12-27" },
  saseManaged: { ...ref("cp-managed-harmony-sase", "Managed Harmony SASE (solution brief, Infinity Global Services)", "https://sc1.checkpoint.com/uc/igs/datasheets/Managed_Harmony_SASE_SB.pdf", "Cópia de 29/12/2026, sem data no documento. Serviço gerenciado pela Infinity Global Services sobre o Harmony SASE Internet Access e Private Access, em pacotes Essentials, Premium e Complete. Cloud Edge Gateway: 1 unidade a cada 100 usuários em todos os pacotes; banda do gateway de 500 Mbps (Essentials) e 1.000 Mbps (Premium e Complete); há quantidade mínima de pedido. Unidade de licença do produto não informada."), accessedAt: "2026-12-30" },
  sase: { ...ref("cp-harmony-sase", "Check Point SASE Platform (antigo Harmony SASE)", "https://www.checkpoint.com/harmony/sase/", "A página foi renomeada para Check Point SASE (formerly Harmony SASE). Componentes: Private Access, Internet Access, SaaS Security e SD-WAN; a página não mostra nomes de planos (dez/2026)."), accessedAt: "2026-12-15" },
  smart1: ref("cp-smart1", "Check Point Smart-1 Management", "https://www.checkpoint.com/quantum/smart-1-security-management/", "Appliances de gerência e Smart-1 Cloud, por gateway gerenciado."),
  cloudguard: ref("cp-cloudguard-network", "Check Point CloudGuard Network Security", "https://www.checkpoint.com/cloudguard/network-security/", "Gateways virtuais em nuvem pública e privada, por vCore."),
  support: { ...ref("cp-support-lifecycle", "Check Point Support Life Cycle Policy", "https://www.checkpoint.com/support-services/support-life-cycle-policy/", "Tabela SMART-1 Appliances: datas só com mês e ano; o pacote usa o primeiro dia do mês. Em 15/12/2026 todas as linhas da tabela (600/700, 6000/7000, 5050/5150, 625, 525, 405 e 410) foram lidas literalmente."), accessedAt: "2026-12-15" },
  epPackages: { ...ref("cp-harmony-endpoint-packages", "Harmony Endpoint Packages (PDF)", "https://sc1.checkpoint.com/uc/pdf/Har_EP_Pricing_Packages.pdf", "Tabela de pacotes com cinco colunas: Data Protection, Basic, Advanced, Complete e Elite. Elite é o único com Posture Management, DLP & GenAI Security e Endpoint XDR."), accessedAt: "2026-12-15" },
  emailPlans: { ...ref("cp-harmony-email-plans", "Email Security Plans (Harmony Email & Collaboration)", "https://www.checkpoint.com/harmony/email-security/plans-and-packages/", "Pacotes Email Only e Email & Collaboration, cada um com Advanced Protect e Complete Protect (Complete = Advanced + DLP)."), accessedAt: "2026-12-15" },
};

const V = { vendor: "checkpoint" as const, vendorName: "Check Point" };
const DRAFT_NOTE = "Pacote em rascunho: níveis conferidos nas páginas do fabricante; SKUs de licença a carregar.";

export const checkpointHarmonyEndpoint = defineFamily({
  ...V,
  id: "checkpoint-harmony-endpoint",
  name: "Check Point Harmony Endpoint",
  technology: "EPP/EDR",
  category: "security",
  metric: "PER_ENDPOINT",
  unit: { singular: "endpoint", plural: "endpoints" },
  tiers: [tier("basic", "Harmony Endpoint Basic", 1), tier("adv", "Harmony Endpoint Advanced", 2), tier("comp", "Harmony Endpoint Complete", 3), tier("elite", "Harmony Endpoint Elite", 4)],
  features: [
    feat("epp", "Antimalware, anti-ransomware e EDR", ["basic", "adv", "comp", "elite"], [S.endpoint.id, S.epPackages.id]),
    feat("threat-extraction", "Threat Emulation e Threat Extraction (sandbox e CDR)", ["adv", "comp", "elite"], [S.endpoint.id, S.epPackages.id]),
    feat("data", "Criptografia de disco, controle de mídia e acesso remoto", ["comp", "elite"], [S.endpoint.id, S.epPackages.id]),
    feat("elite", "Posture Management, DLP & GenAI Security e Endpoint XDR", ["elite"], [S.epPackages.id]),
  ],
  rules: [{ id: "HEP-01", name: "Por endpoint", description: "Licença por endpoint protegido, no nível contratado. Há ainda o pacote Data Protection (criptografia de disco e de mídia, sem prevenção de ameaças), fora da escada de níveis.", sourceIds: [S.endpoint.id, S.epPackages.id] }],
  sources: [S.endpoint, S.epPackages],
  status: "draft",
  notes: [DRAFT_NOTE, "Nível Elite incluído em 15/12/2026 a partir da tabela oficial de pacotes. Posture Management, DLP e Infinity XDR for Endpoint também são vendidos como add-on."],
});

export const checkpointHarmonyEmail = defineFamily({
  ...V,
  id: "checkpoint-harmony-email",
  name: "Check Point Harmony Email & Collaboration",
  technology: "Segurança de e-mail e colaboração em nuvem",
  category: "security",
  metric: "PER_USER",
  unit: { singular: "usuário", plural: "usuários" },
  tiers: [tier("adv", "Advanced Protect", 1), tier("comp", "Complete Protect", 2)],
  addons: [tier("archiving", "Archiving", 1), tier("iraas", "Incident Response as a Service (IRaaS)", 2), tier("dmarc", "DMARC Management", 3), tier("training", "AI Phishing Training", 4)],
  features: [
    feat("anti-phishing", "Anti-phishing, antimalware, proteção de URL, sandbox, CDR e proteção contra sequestro de contas", ["adv", "comp"], [S.emailPlans.id]),
    feat("dlp", "Data Loss Prevention (DLP)", ["comp"], [S.emailPlans.id]),
  ],
  rules: [
    { id: "HEM-01", name: "Por usuário protegido", description: "Licença por usuário, no pacote Email Only (Microsoft 365 e Gmail) ou Email & Collaboration (também OneDrive, SharePoint, Teams, Slack, Box, Dropbox e ShareFile). Cada pacote tem os níveis Advanced Protect e Complete Protect.", sourceIds: [S.email.id, S.emailPlans.id] },
    { id: "HEM-02", name: "Pacote Protect aposentado", description: "O pacote Protect (sem proteção contra dia zero, sandbox e extração de ameaças) saiu de venda em 15/10/2025, e as licenças restantes migraram automaticamente para o Advanced Protect equivalente em 01/12/2025. Contrato antigo com SKU Protect (Harmony Email and Collaboration Protect, Harmony Email Only Protect, Email and Collaboration Protect ou Email Protect) renova como Advanced Protect.", sourceIds: [S.emailProtectEol.id] },
  ],
  hints: { upgrade: "Quem ainda tem o pacote Protect no contrato renova como Advanced Protect (Email Only ou Email & Collaboration). Ao escolher Email Only, a proteção de Teams, Slack e Dropbox é desativada." },
  sources: [S.email, S.emailPlans, S.emailProtectEol],
  status: "draft",
  notes: [DRAFT_NOTE, "Níveis corrigidos em 15/12/2026 pela página oficial de planos: Advanced Protect e Complete Protect (antes Email Protect Basic e Email & Collaboration Advanced, nomes que não constam da página).", "Página de planos relida em 27/12/2026 (cópia de 23/12/2026): mesmos níveis e complementos; a página não diz a unidade de licença."],
});

export const checkpointHarmonySase = defineFamily({
  ...V,
  id: "checkpoint-harmony-sase",
  name: "Check Point SASE (antigo Harmony SASE)",
  technology: "SASE: acesso à internet e ZTNA",
  category: "security",
  metric: "PER_USER",
  unit: { singular: "usuário", plural: "usuários" },
  tiers: [tier("ess", "Essentials", 1), tier("prem", "Premium", 2), tier("ent", "Enterprise", 3)],
  features: [
    feat("ztna", "ZTNA e acesso a aplicações privadas", ["ess", "prem", "ent"], [S.sase.id]),
    feat("swg", "Secure Web Gateway e firewall como serviço", ["prem", "ent"], [S.sase.id]),
    feat("dedicated", "Gateways dedicados, SLA ampliado e recursos corporativos", ["ent"], [S.sase.id]),
  ],
  rules: [{ id: "HSASE-01", name: "Por usuário", description: "Licença por usuário, com gateways adicionais à parte.", sourceIds: [S.sase.id] }],
  sources: [S.sase, S.saseManaged],
  status: "draft",
  notes: [DRAFT_NOTE, "Nomes dos níveis a confirmar no guia de pedidos vigente: a página oficial (consultada em 15/12/2026) não lista planos, e a página de preços não carregou.", "O solution brief do Managed Harmony SASE (serviço gerenciado, lido em 30/12/2026) usa os pacotes Essentials, Premium e Complete. O pacote mantém Essentials, Premium e Enterprise até conferir se os níveis do produto seguem os mesmos nomes.", "O produto foi renomeado para Check Point SASE (formerly Harmony SASE)."],
});

/* Linhas lidas literalmente na tabela SMART-1 Appliances (14 e 15/12/2026; mês e ano, dia ajustado para o primeiro do mês). */
const SM1_ACTIVE = life([S.support.id], { note: "Status Active, disponível desde mai/2025, sem fim de venda publicado (dez/2026).", status: "validated" });
const SM1_EOL = (eos: string, eost: string, text: string) => life([S.support.id], { eos, eost, note: `${text} Datas com mês e ano; dia ajustado para o primeiro do mês.` });
const SM1_TO = (model: string) => to(model, model, "Sucessor indicado na política de ciclo de vida da Check Point.", "validated");
export const checkpointSmart1 = defineFamily({
  ...V,
  id: "checkpoint-smart1",
  name: "Check Point Smart-1 (gerência)",
  technology: "Gerência centralizada de gateways Quantum",
  category: "security",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "appliance", plural: "appliances" },
  coverageLabel: "Suporte e licença de gerência",
  tiers: [tier("mgmt", "Security Management", 1), tier("mgmt-log", "Management + SmartEvent", 2)],
  features: [
    feat("policy", "Políticas unificadas, logs e monitoramento", ["mgmt", "mgmt-log"], [S.smart1.id]),
    feat("smartevent", "SmartEvent (correlação de eventos)", ["mgmt-log"], [S.smart1.id]),
  ],
  hardware: [
    hw("SMART-1-600-S", "Smart-1 600-S", life([S.support.id], { eos: "2026-07-01", eost: "2032-01-01", note: "Fim de venda em jul/2026 e fim de suporte em jan/2032 (fim do suporte de engenharia em jan/2030). Datas com mês e ano; dia ajustado para o primeiro do mês." }), { skus: ["SMART-1-600-S", "SMART-1 600-S"], successors: [to("SMART-1-700-S", "SMART-1-700-S", "Sucessor indicado na política de ciclo de vida da Check Point.", "validated")] }),
    hw("SMART-1-600-M", "Smart-1 600-M", life([S.support.id], { eos: "2025-09-01", eost: "2032-01-01", note: "Fim de venda em set/2025 e fim de suporte em jan/2032 (fim do suporte de engenharia em jan/2030). Datas com mês e ano; dia ajustado para o primeiro do mês." }), { skus: ["SMART-1-600-M", "SMART-1 600-M"], successors: [to("SMART-1-700-M", "SMART-1-700-M", "Sucessor indicado na política de ciclo de vida da Check Point.", "validated")] }),
    hw("SMART-1-6000-L", "Smart-1 6000-L", SM1_EOL("2026-07-01", "2032-01-01", "Fim de venda em jul/2026 e fim de suporte em jan/2032 (fim do suporte de engenharia em jan/2030)."), { skus: ["SMART-1-6000-L", "SMART-1 6000-L"], successors: [SM1_TO("SMART-1-7000-L")] }),
    hw("SMART-1-6000-XL", "Smart-1 6000-XL", SM1_EOL("2026-07-01", "2032-01-01", "Fim de venda em jul/2026 e fim de suporte em jan/2032 (fim do suporte de engenharia em jan/2030)."), { skus: ["SMART-1-6000-XL", "SMART-1 6000-XL"], successors: [SM1_TO("SMART-1-7000-XL")] }),
    hw("SMART-1-5050", "Smart-1 5050 (geração anterior)", SM1_EOL("2021-09-01", "2026-09-01", "Fim de venda em set/2021 e fim de suporte em set/2026, já encerrado (fim do suporte de engenharia em set/2024)."), { skus: ["SMART-1-5050", "SMART-1 5050"], successors: [SM1_TO("SMART-1-6000-L")] }),
    hw("SMART-1-5150", "Smart-1 5150 (geração anterior)", SM1_EOL("2021-09-01", "2026-09-01", "Fim de venda em set/2021 e fim de suporte em set/2026, já encerrado (fim do suporte de engenharia em set/2024)."), { skus: ["SMART-1-5150", "SMART-1 5150"], successors: [SM1_TO("SMART-1-6000-XL")] }),
    hw("SMART-1-625", "Smart-1 625 (geração anterior)", SM1_EOL("2021-09-01", "2026-09-01", "Fim de venda em set/2021 e fim de suporte em set/2026, já encerrado (fim do suporte de engenharia em set/2024)."), { skus: ["SMART-1-625", "SMART-1 625"], successors: [SM1_TO("SMART-1-600-M")] }),
    hw("SMART-1-525", "Smart-1 525 (geração anterior)", SM1_EOL("2019-11-01", "2024-09-01", "Fim de venda em nov/2019 e fim de suporte em set/2024, já encerrado (fim do suporte de engenharia em set/2022)."), { skus: ["SMART-1-525", "SMART-1 525"], successors: [SM1_TO("SMART-1-625")] }),
    hw("SMART-1-405", "Smart-1 405 (geração anterior)", SM1_EOL("2021-09-01", "2026-09-01", "Fim de venda em set/2021 e fim de suporte em set/2026, já encerrado (fim do suporte de engenharia em set/2024)."), { skus: ["SMART-1-405", "SMART-1 405"], successors: [SM1_TO("SMART-1-600-S")] }),
    hw("SMART-1-410", "Smart-1 410 (geração anterior)", SM1_EOL("2021-09-01", "2026-09-01", "Fim de venda em set/2021 e fim de suporte em set/2026, já encerrado (fim do suporte de engenharia em set/2024)."), { skus: ["SMART-1-410", "SMART-1 410"], successors: [SM1_TO("SMART-1-600-S")] }),
    hw("SMART-1-700-S", "Smart-1 700-S", SM1_ACTIVE, { skus: ["SMART-1-700-S", "SMART-1 700-S"] }),
    hw("SMART-1-700-M", "Smart-1 700-M", SM1_ACTIVE, { skus: ["SMART-1-700-M", "SMART-1 700-M"] }),
    hw("SMART-1-7000-L", "Smart-1 7000-L", SM1_ACTIVE, { skus: ["SMART-1-7000-L", "SMART-1 7000-L"] }),
    hw("SMART-1-7000-XL", "Smart-1 7000-XL", SM1_ACTIVE, { skus: ["SMART-1-7000-XL", "SMART-1 7000-XL"] }),
    hw("SMART-1-7000-UL", "Smart-1 7000-UL", SM1_ACTIVE, { skus: ["SMART-1-7000-UL", "SMART-1 7000-UL"] }),
  ],
  rules: [{ id: "SM1-01", name: "Gateways gerenciados", description: "A licença de gerência define quantos gateways o servidor gerencia. Smart-1 Cloud é a alternativa em SaaS.", sourceIds: [S.smart1.id] }],
  sources: [S.smart1, S.support],
  status: "draft",
  notes: [DRAFT_NOTE],
});

export const checkpointCloudguard = defineFamily({
  ...V,
  id: "checkpoint-cloudguard",
  name: "Check Point CloudGuard Network",
  technology: "Firewall virtual para nuvem pública e privada",
  category: "security",
  metric: "PER_CORE",
  unit: { singular: "vCore", plural: "vCores" },
  tiers: [tier("ngtp", "NGTP (prevenção de ameaças)", 1), tier("ngtx", "NGTX / SandBlast (com sandbox)", 2)],
  features: [
    feat("fw-ips", "Firewall, IPS, antivírus, anti-bot e controle de aplicações", ["ngtp", "ngtx"], [S.cloudguard.id]),
    feat("sandblast", "Threat Emulation e Threat Extraction (zero-day)", ["ngtx"], [S.cloudguard.id]),
  ],
  rules: [{ id: "CGN-01", name: "Por vCore", description: "BYOL licenciado por vCores do gateway virtual; PAYG cobrado pelo marketplace.", sourceIds: [S.cloudguard.id] }],
  sources: [S.cloudguard],
  status: "draft",
  activeHelp: "Total de vCores em uso nos gateways CloudGuard.",
  notes: [DRAFT_NOTE],
});
