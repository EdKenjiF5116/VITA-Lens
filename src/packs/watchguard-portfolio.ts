import type { Source } from "@/domain/types";
import { defineFamily, feat, hw, hwParser, inLine, life, tier, to } from "./kit";

const ref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "WatchGuard", url, official: true, note });

const S = {
  authpoint: ref("wg-authpoint", "WatchGuard AuthPoint", "https://www.watchguard.com/wgrd-products/authpoint", "MFA por usuário; Total Identity Security inclui monitoramento de credenciais vazadas."),
  endpoint: ref("wg-endpoint", "WatchGuard Endpoint Security", "https://www.watchguard.com/wgrd-products/endpoint-security", "EPP, EDR, EPDR e Advanced EPDR, por endpoint."),
  wifi: ref("wg-wifi", "WatchGuard Secure Wi-Fi", "https://www.watchguard.com/wgrd-products/secure-wifi", "APs gerenciados pela WatchGuard Cloud, com licença por AP."),
  wifiEol: { ...ref("wg-wifi-eol", "WatchGuard End of Life Policy (tabela de access points)", "https://www.watchguard.com/wgrd-trust-center/end-of-life-policy", "Access points: AP120 (fim de venda 01/12/2019, fim de vida 31/12/2022, migração AP130), AP320 (01/10/2018, 01/10/2021, AP330), AP322 (01/12/2019, 01/12/2022, AP332CR), AP420 (01/11/2021, 31/12/2026, AP432). AP130, AP330, AP332CR e AP432 aparecem só como caminho de migração; o AP430CR não aparece."), accessedAt: "2026-12-23" },
};

const V = { vendor: "watchguard" as const, vendorName: "WatchGuard" };
const DRAFT_NOTE = "Pacote em rascunho: níveis conferidos nas páginas do fabricante; SKUs de licença a carregar.";

export const watchguardAuthpoint = defineFamily({
  ...V,
  id: "watchguard-authpoint",
  name: "WatchGuard AuthPoint",
  technology: "MFA e identidade",
  category: "security",
  metric: "PER_USER",
  unit: { singular: "usuário", plural: "usuários" },
  tiers: [tier("mfa", "AuthPoint MFA", 1), tier("tis", "AuthPoint Total Identity Security", 2)],
  features: [
    feat("mfa", "MFA por push, QR code e OTP, SSO e integração com Firebox", ["mfa", "tis"], [S.authpoint.id]),
    feat("dark-web", "Monitoramento de credenciais vazadas e gerenciador de senhas corporativo", ["tis"], [S.authpoint.id]),
  ],
  rules: [{ id: "WGAP-01", name: "Por usuário", description: "Licença por usuário cadastrado no AuthPoint, independente do número de tokens.", sourceIds: [S.authpoint.id] }],
  sources: [S.authpoint],
  status: "draft",
  notes: [DRAFT_NOTE],
});

export const watchguardEndpoint = defineFamily({
  ...V,
  id: "watchguard-endpoint",
  name: "WatchGuard Endpoint Security",
  technology: "EPP, EDR e EPDR (antiga Panda)",
  category: "security",
  metric: "PER_ENDPOINT",
  unit: { singular: "endpoint", plural: "endpoints" },
  tiers: [tier("epp", "WatchGuard EPP", 1), tier("edr", "WatchGuard EDR", 2), tier("epdr", "WatchGuard EPDR", 3), tier("aepdr", "WatchGuard Advanced EPDR", 4)],
  features: [
    feat("av", "Antivírus, firewall pessoal e controle de dispositivos", ["epp", "epdr", "aepdr"], [S.endpoint.id]),
    feat("zero-trust", "Zero-Trust Application Service e Threat Hunting Service", ["edr", "epdr", "aepdr"], [S.endpoint.id]),
    feat("ioa", "Indicadores de ataque avançados e resposta automatizada", ["aepdr"], [S.endpoint.id]),
  ],
  rules: [{ id: "WGEP-01", name: "Por endpoint", description: "Licença por estação ou servidor protegido.", sourceIds: [S.endpoint.id] }],
  hints: { downgrade: "Sem uso de threat hunting e zero-trust, EPDR pode descer para EPP." },
  sources: [S.endpoint],
  status: "draft",
  notes: [DRAFT_NOTE],
});

const AP_NOW = inLine([S.wifi.id, "wg-wifi-eol"], "Em linha: não aparece como produto na tabela de fim de vida da WatchGuard (dez/2026).");
const apEol = (eos: string, eost: string) => life([S.wifiEol.id], { eos, eost, note: "Datas e caminho de migração da política de fim de vida da WatchGuard." });
const wgTo = (model: string) => to(model, model, "Caminho de migração indicado na política de fim de vida da WatchGuard.", "validated");
export const watchguardWifi = defineFamily({
  ...V,
  id: "watchguard-wifi",
  name: "WatchGuard Secure Wi-Fi",
  technology: "Access points gerenciados pela WatchGuard Cloud",
  category: "networking",
  metric: "PER_AP",
  unit: { singular: "access point", plural: "access points" },
  tiers: [tier("std", "Standard Wi-Fi", 1), tier("usp", "USP Wi-Fi Management", 2)],
  features: [
    feat("cloud", "Gerência pela WatchGuard Cloud, SSIDs e portal de visitantes", ["std", "usp"], [S.wifi.id]),
    feat("wips", "WIPS e relatórios avançados", ["usp"], [S.wifi.id]),
  ],
  hardware: [
    hw("AP130", "AP130 (Wi-Fi 6, 2x2)", AP_NOW),
    hw("AP330", "AP330 (Wi-Fi 6)", AP_NOW),
    hw("AP332CR", "AP332CR (Wi-Fi 6, externo)", AP_NOW),
    hw("AP430CR", "AP430CR (Wi-Fi 6, externo)", AP_NOW),
    hw("AP432", "AP432 (Wi-Fi 6)", AP_NOW),
    hw("AP120", "AP120 (Wi-Fi 5)", apEol("2019-12-01", "2022-12-31"), { successors: [wgTo("AP130")] }),
    hw("AP320", "AP320 (Wi-Fi 5)", apEol("2018-10-01", "2021-10-01"), { successors: [wgTo("AP330")] }),
    hw("AP322", "AP322 (Wi-Fi 5, externo)", apEol("2019-12-01", "2022-12-01"), { successors: [wgTo("AP332CR")] }),
    hw("AP420", "AP420 (Wi-Fi 5)", apEol("2021-11-01", "2026-12-31"), { successors: [wgTo("AP432")] }),
  ],
  parseSku: hwParser("watchguard", "watchguard-wifi", /^WG?AP(\d{3}(?:CR)?)\b/, (m) => `AP${m[1]}`, "WatchGuard", [S.wifi.id]),
  rules: [{ id: "WGW-01", name: "Licença por AP", description: "Cada AP na WatchGuard Cloud precisa de licença Standard ou USP Wi-Fi Management.", sourceIds: [S.wifi.id] }],
  sources: [S.wifi, S.wifiEol],
  status: "draft",
  notes: [DRAFT_NOTE, "APs reconhecidos pelo nome do modelo (AP130, AP330...)."],
});
