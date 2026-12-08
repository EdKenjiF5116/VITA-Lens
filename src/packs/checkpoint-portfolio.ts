import type { Source } from "@/domain/types";
import { defineFamily, feat, hw, inLine, noDates, tier, to } from "./kit";

const ref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Check Point", url, official: true, note });

const S = {
  endpoint: ref("cp-harmony-endpoint", "Check Point Harmony Endpoint", "https://www.checkpoint.com/harmony/endpoint/", "Basic, Advanced e Complete, por usuário ou endpoint."),
  email: ref("cp-harmony-email", "Check Point Harmony Email & Collaboration", "https://www.checkpoint.com/harmony/email-security/", "Proteção de e-mail e apps de colaboração em nuvem, por usuário."),
  sase: ref("cp-harmony-sase", "Check Point Harmony SASE", "https://www.checkpoint.com/harmony/sase/", "Acesso seguro à internet e a aplicações privadas, por usuário."),
  smart1: ref("cp-smart1", "Check Point Smart-1 Management", "https://www.checkpoint.com/quantum/smart-1-security-management/", "Appliances de gerência e Smart-1 Cloud, por gateway gerenciado."),
  cloudguard: ref("cp-cloudguard-network", "Check Point CloudGuard Network Security", "https://www.checkpoint.com/cloudguard/network-security/", "Gateways virtuais em nuvem pública e privada, por vCore."),
  support: ref("cp-support-lifecycle", "Check Point Support Life Cycle Policy", "https://www.checkpoint.com/support-services/support-life-cycle-policy/"),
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
  tiers: [tier("basic", "Harmony Endpoint Basic", 1), tier("adv", "Harmony Endpoint Advanced", 2), tier("comp", "Harmony Endpoint Complete", 3)],
  features: [
    feat("epp", "Antimalware, anti-ransomware e EDR", ["basic", "adv", "comp"], [S.endpoint.id]),
    feat("threat-extraction", "Threat Emulation e Threat Extraction (sandbox e CDR)", ["adv", "comp"], [S.endpoint.id]),
    feat("data", "Criptografia de disco, controle de mídia e acesso remoto", ["comp"], [S.endpoint.id]),
  ],
  rules: [{ id: "HEP-01", name: "Por endpoint", description: "Licença por endpoint protegido, no nível contratado.", sourceIds: [S.endpoint.id] }],
  sources: [S.endpoint],
  status: "draft",
  notes: [DRAFT_NOTE],
});

export const checkpointHarmonyEmail = defineFamily({
  ...V,
  id: "checkpoint-harmony-email",
  name: "Check Point Harmony Email & Collaboration",
  technology: "Segurança de e-mail e colaboração em nuvem",
  category: "security",
  metric: "PER_USER",
  unit: { singular: "usuário", plural: "usuários" },
  tiers: [tier("basic", "Email Protect Basic", 1), tier("adv", "Email & Collaboration Advanced", 2)],
  features: [
    feat("anti-phishing", "Anti-phishing, antimalware e proteção de contas", ["basic", "adv"], [S.email.id]),
    feat("collab-dlp", "Proteção de OneDrive, SharePoint, Teams e Slack, DLP e criptografia", ["adv"], [S.email.id]),
  ],
  rules: [{ id: "HEM-01", name: "Por usuário protegido", description: "Licença por caixa de correio ou usuário do tenant.", sourceIds: [S.email.id] }],
  sources: [S.email],
  status: "draft",
  notes: [DRAFT_NOTE, "Nomes dos níveis a confirmar na tabela de preços vigente."],
});

export const checkpointHarmonySase = defineFamily({
  ...V,
  id: "checkpoint-harmony-sase",
  name: "Check Point Harmony SASE",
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
  sources: [S.sase],
  status: "draft",
  notes: [DRAFT_NOTE, "Nomes dos níveis a confirmar no guia de pedidos vigente."],
});

const MGMT_NOW = inLine([S.smart1.id]);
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
    hw("SMART-1-600-S", "Smart-1 600-S", MGMT_NOW, { skus: ["SMART-1-600-S", "SMART-1 600-S"] }),
    hw("SMART-1-600-M", "Smart-1 600-M", MGMT_NOW, { skus: ["SMART-1-600-M", "SMART-1 600-M"] }),
    hw("SMART-1-6000-L", "Smart-1 6000-L", MGMT_NOW, { skus: ["SMART-1-6000-L", "SMART-1 6000-L"] }),
    hw("SMART-1-6000-XL", "Smart-1 6000-XL", MGMT_NOW, { skus: ["SMART-1-6000-XL", "SMART-1 6000-XL"] }),
    hw("SMART-1-5050", "Smart-1 5050 (geração anterior)", noDates([S.support.id]), { skus: ["SMART-1-5050", "SMART-1 5050"], successors: [to("SMART-1-6000-L")] }),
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
