import type { Source } from "@/domain/types";
import { defineFamily, feat, hw, hwParser, firstOf, inLine, life, noDates, tier, to } from "./kit";

const ref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Sophos", url, official: true, note });

const S = {
  endpoint: ref("sophos-endpoint", "Sophos Endpoint (Intercept X) e MDR", "https://www.sophos.com/en-us/products/endpoint-antivirus", "Intercept X Essentials, Advanced, Advanced with XDR e MDR, por usuário."),
  mdr: ref("sophos-mdr", "Sophos MDR", "https://www.sophos.com/en-us/products/managed-detection-and-response", "MDR Essentials e MDR Complete."),
  email: ref("sophos-email", "Sophos Email", "https://www.sophos.com/en-us/products/sophos-email", "Proteção de e-mail em nuvem, por usuário."),
  switch: ref("sophos-switch", "Sophos Switch", "https://www.sophos.com/en-us/products/sophos-switch", "Switches gerenciados pelo Sophos Central."),
  wifi: ref("sophos-wireless", "Sophos Wireless", "https://www.sophos.com/en-us/products/sophos-wireless", "APs AP6 gerenciados pelo Sophos Central. Linha APX em fim de vida."),
  eol: ref("sophos-lifecycle", "Sophos Product Lifecycle", "https://www.sophos.com/en-us/support/product-lifecycle"),
  apMigration: { ...ref("sophos-ap-migration", "Access point migration: Migration center", "https://docs.sophos.com/support/migration/en-us/accesspoints/accesspoints/", "A linha APX chega ao fim de vida em 31/12/2027. APX 120 e 320 migram para AP6 420; APX 530 para AP6 420E ou AP6 840; APX 740 para AP6 840 ou AP6 840E; APX 320X para AP6 420X."), accessedAt: "2026-12-13" },
  wifiSpecs: { ...ref("sophos-wifi-tech-specs", "Sophos Wireless: especificações técnicas", "https://www.sophos.com/en-gb/products/secure-wifi/tech-specs", "Chama a linha APX de \"end-of-sale APX Series\", sem data de fim de venda."), accessedAt: "2026-12-13" },
};

const V = { vendor: "sophos" as const, vendorName: "Sophos" };
const DRAFT_NOTE = "Pacote em rascunho: níveis conferidos nas páginas do fabricante; SKUs de licença a carregar.";

export const sophosEndpoint = defineFamily({
  ...V,
  id: "sophos-endpoint",
  name: "Sophos Endpoint (Intercept X) e MDR",
  technology: "EPP, EDR/XDR e detecção e resposta gerenciadas",
  category: "security",
  metric: "PER_USER",
  unit: { singular: "usuário", plural: "usuários" },
  tiers: [tier("ess", "Intercept X Essentials", 1), tier("adv", "Intercept X Advanced", 2), tier("xdr", "Intercept X Advanced with XDR", 3), tier("mdr-ess", "MDR Essentials", 4), tier("mdr-comp", "MDR Complete", 5)],
  features: [
    feat("epp", "Antimalware, anti-ransomware (CryptoGuard) e anti-exploit", ["ess", "adv", "xdr", "mdr-ess", "mdr-comp"], [S.endpoint.id]),
    feat("control", "Controle de aplicações, periféricos, web e DLP", ["adv", "xdr", "mdr-ess", "mdr-comp"], [S.endpoint.id]),
    feat("xdr", "XDR com Data Lake, consultas e investigação", ["xdr", "mdr-ess", "mdr-comp"], [S.endpoint.id]),
    feat("mdr", "Monitoramento 24x7 pelo time da Sophos", ["mdr-ess", "mdr-comp"], [S.mdr.id]),
    feat("ir", "Resposta completa a incidentes inclusa", ["mdr-comp"], [S.mdr.id]),
  ],
  rules: [
    { id: "SEP-01", name: "Por usuário", description: "Endpoint é licenciado por usuário (até um conjunto de dispositivos por usuário). Servidores têm licença própria.", sourceIds: [S.endpoint.id] },
  ],
  hints: { downgrade: "Sem uso de XDR e sem MDR, Advanced with XDR pode descer para Intercept X Advanced." },
  sources: [S.endpoint, S.mdr],
  status: "draft",
  registeredHelp: "Usuários no Sophos Central.",
  notes: [DRAFT_NOTE, "Licenças de servidor (Intercept X for Server) ficam fora desta contagem."],
});

export const sophosEmail = defineFamily({
  ...V,
  id: "sophos-email",
  name: "Sophos Email",
  technology: "Segurança de e-mail em nuvem",
  category: "security",
  metric: "PER_USER",
  unit: { singular: "caixa de correio", plural: "caixas de correio" },
  tiers: [tier("std", "Email Standard", 1), tier("adv", "Email Advanced", 2)],
  features: [
    feat("filter", "Antispam, antivírus e políticas", ["std", "adv"], [S.email.id]),
    feat("sandbox-dlp", "Sandbox, proteção de links, DLP e criptografia", ["adv"], [S.email.id]),
  ],
  rules: [{ id: "SEM-01", name: "Por caixa de correio", description: "Licença por caixa de correio protegida.", sourceIds: [S.email.id] }],
  sources: [S.email],
  status: "draft",
  notes: [DRAFT_NOTE],
});

const NOW_SW = inLine([S.switch.id]);
const NOW_AP = inLine([S.wifi.id]);
const APX = life([S.apMigration.id, S.wifiSpecs.id], { eost: "2027-12-31", note: "Fim de vida da linha APX em 31/12/2027. Linha já fora de venda, sem data de fim de venda publicada." });
const apx = (model: string, note?: string) => to(model, model, note ?? "Migração indicada pela Sophos no Migration Center.", "validated");
export const sophosSwitchWifi = defineFamily({
  ...V,
  id: "sophos-switch-wifi",
  name: "Sophos Switch e Wireless",
  technology: "Switches e access points gerenciados pelo Sophos Central",
  category: "networking",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "equipamento", plural: "equipamentos" },
  coverageLabel: "Suporte por equipamento",
  tiers: [tier("hw", "Equipamento com suporte", 1)],
  features: [feat("central", "Gerência pelo Sophos Central e integração com o firewall", ["hw"], [S.switch.id, S.wifi.id])],
  hardware: [
    hw("CS101-8", "Sophos Switch CS101 8 portas", NOW_SW),
    hw("CS110-24", "Sophos Switch CS110 24 portas", NOW_SW),
    hw("CS110-48", "Sophos Switch CS110 48 portas", NOW_SW),
    hw("CS210-24", "Sophos Switch CS210 24 portas", NOW_SW),
    hw("CS210-48", "Sophos Switch CS210 48 portas", NOW_SW),
    hw("AP6-420", "Sophos AP6 420 (Wi-Fi 6)", NOW_AP),
    hw("AP6-840", "Sophos AP6 840 (Wi-Fi 6)", NOW_AP),
    hw("AP6-420E", "Sophos AP6 420E (Wi-Fi 6E)", NOW_AP),
    hw("APX120", "Sophos APX 120", APX, { successors: [apx("AP6-420")] }),
    hw("APX320", "Sophos APX 320", APX, { successors: [apx("AP6-420")] }),
    hw("APX530", "Sophos APX 530", APX, { successors: [apx("AP6-840", "Migração indicada pela Sophos: AP6 420E ou AP6 840.")] }),
    hw("APX740", "Sophos APX 740", APX, { successors: [apx("AP6-840", "Migração indicada pela Sophos: AP6 840 ou AP6 840E.")] }),
  ],
  parseSku: firstOf(
    hwParser("sophos", "sophos-switch-wifi", /^CS(1\d{2}|2\d{2})-(\d{1,2})/, (m) => `CS${m[1]}-${m[2]}`, "Sophos Switch", [S.switch.id]),
    hwParser("sophos", "sophos-switch-wifi", /^APX ?(\d{3})/, (m) => `APX${m[1]}`, "Sophos", [S.wifi.id]),
  ),
  rules: [{ id: "SSW-01", name: "Gerência sem licença extra", description: "Switches e APs Sophos são gerenciados pelo Sophos Central; o contrato cobre suporte e troca de hardware.", sourceIds: [S.switch.id, S.wifi.id] }],
  hints: { refresh: "APX migra para AP6. Conferir a cobertura e o PoE disponível nos switches." },
  sources: [S.switch, S.wifi, S.eol, S.apMigration, S.wifiSpecs],
  status: "draft",
  notes: [DRAFT_NOTE, "Fim de venda dos switches CS101, CS110 e CS210 não encontrado em fonte oficial (dez/2026)."],
});
