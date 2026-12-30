import type { Source } from "@/domain/types";
import { defineFamily, feat, hw, hwParser, inLine, life, tier, to } from "./kit";

const ref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "WatchGuard", url, official: true, note });

const S = {
  authpoint: ref("wg-authpoint", "WatchGuard AuthPoint", "https://www.watchguard.com/wgrd-products/authpoint", "MFA por usuário; Total Identity Security inclui monitoramento de credenciais vazadas."),
  endpoint: ref("wg-endpoint", "WatchGuard Endpoint Security", "https://www.watchguard.com/wgrd-products/endpoint-security", "EPP, EDR, EPDR e Advanced EPDR, por endpoint."),
  authpointTis: { ...ref("wg-authpoint-tis-changes", "Important Changes to AuthPoint Total Identity Security (WatchGuard Blog, 13/09/2024)", "https://www.watchguard.com/wgrd-blog/important-changes-authpoint-total-identity-security", "O Password Manager (cofres corporativo e pessoal, apps e extensões) sai do Total Identity Security em 25/09/2024, com suporte até 24/09/2025. O Dark Web Scan deixa de ser gratuito e de fazer parte do AuthPoint, com suporte até 31/03/2025. A WatchGuard planeja um novo serviço de monitoramento de credenciais na dark web, sem data."), accessedAt: "2026-12-26" },
  authpointRenewal: { ...ref("wg-authpoint-renewals", "AuthPoint: Renewals and Upgrades (Help Center)", "https://www.watchguard.com/help/docs/help-center/en-US/Content/en-US/authpoint/licensing/authpoint_modify-license.html", "Licenças por prazo AuthPoint Multi-Factor Authentication e AuthPoint Total Identity Security. Upgrade de MFA para Total Identity Security: comprar a licença Total Identity Security, que substitui a MFA. Na ativação, Add Users soma usuários e Extend License redefine a quantidade e recalcula o vencimento (renovar com menos usuários perto do vencimento). Licenças são co-terminadas e vencem às 00:00 UTC."), accessedAt: "2026-12-26" },
  endpointTiers: { ...ref("wg-endpoint-tiers", "WatchGuard Endpoint Security (página do produto, tabela de comparação)", "https://www.watchguard.com/wgrd-products/endpoint-security", "Cópia de 25/12/2026. A página compara os níveis Basic, Prime, 360 e Elite, sem usar os nomes EPP, EDR, EPDR ou Advanced EPDR. Basic: redução de superfície de ataque, malware e ransomware, detecção comportamental. Prime soma anti-exploit, isolamento e resposta, alertas MITRE ATT&CK, remediação ThreatSync XDR e compatibilidade com MDR. 360 soma Zero-Trust Application Service e contenção de movimento lateral. Elite soma ferramentas avançadas de investigação. Unidade de licença não informada nessa página."), accessedAt: "2026-12-26" },
  legacyOs: { ...ref("wg-endpoint-legacy-os", "Endpoint Security Support for Legacy OS Extended Again: Now Through June 30, 2026 (WatchGuard Blog, 17/06/2025)", "https://www.watchguard.com/wgrd-blog/endpoint-security-support-legacy-os-extended-again-now-through-june-30-2026", "Suporte a Windows XP, Vista, Server 2003 e Server 2008 (2008 R2 segue suportado) e macOS Yosemite a Mojave até 30/06/2026. Depois disso as licenças desses dispositivos são removidas automaticamente e não podem ser reatribuídas; a proteção para."), accessedAt: "2026-12-26" },
  eolPolicy: { ...ref("wg-eol-policy-endpoint", "WatchGuard End of Life Policy (tabelas de endpoint, AuthPoint e FireCloud)", "https://www.watchguard.com/wgrd-trust-center/end-of-life-policy", "Endpoint: macOS Yosemite a Mojave, Windows Vista e XP com fim de vida em 30/06/2026; Windows Server 2003 e 2008 em 30/06/2027 (diverge do blog de 17/06/2025, que dá 30/06/2026). AuthPoint: só os produtos Datablink (fim de vida em 31/01/2022, migração para AuthPoint). Sem linhas para FireboxV, Firebox Cloud ou ThreatSync."), accessedAt: "2026-12-26" },
  wifi: ref("wg-wifi", "WatchGuard Secure Wi-Fi", "https://www.watchguard.com/wgrd-products/secure-wifi", "APs gerenciados pela WatchGuard Cloud, com licença por AP."),
  wifiEol3012: { ...ref("wg-wifi-eol-3012", "WatchGuard End of Life Policy (tabela de access points, relida em 30/12/2026)", "https://www.watchguard.com/wgrd-trust-center/end-of-life-policy", "Cópia de 29/12/2026. Linhas novas em relação à leitura de 23/12/2026: AP125 (fim de venda 01/03/2022, fim de vida 31/12/2026, migração AP130), AP225W (01/05/2022, 31/12/2026, AP230W), AP325 (01/07/2022, 31/12/2026, AP330), AP327X (01/05/2022, 31/12/2026, AP332CR) e AP230W (fim de venda 31/12/2026, fim de vida 30/06/2032, migração AP130). AP120, AP320, AP322 e AP420 sem mudança. AP130, AP330, AP332CR e AP432 sem linha própria; AP430CR e AP340 não aparecem."), accessedAt: "2026-12-30" },
  wifi5Blog: { ...ref("wg-wifi5-eol-blog", "WiFi 5: End of Life for Legacy WatchGuard Wi-Fi Access Points (WatchGuard Blog, 19/11/2026)", "https://www.watchguard.com/wgrd-blog/wifi-5-end-life-legacy-watchguard-wi-fi-access-points", "AP125, AP225W, AP325, AP327X e AP420 chegam ao fim de vida em 31/12/2026. Substitutos recomendados: AP125 e AP225W para AP130; AP325 para AP330 ou AP340; AP327X para AP332CR; AP420 para AP432. O portal de gerência Wi-Fi Cloud será desligado em janeiro de 2027; a remoção do Gateway Wireless Controller está prevista para o Fireware v2027.1, com meta no fim do 1º trimestre de 2027."), accessedAt: "2026-12-30" },
  apLicenses: { ...ref("wg-ap-license-expiration", "About Access Point Licenses and Expiration (Help Center)", "https://www.watchguard.com/help/docs/help-center/en-US/Content/en-US/my_products/access_point_license_expiration.html", "APs gerenciados pela WatchGuard Cloud: WatchGuard Standard Wi-Fi Management e WatchGuard USP Wi-Fi Management (o Standard não tem relatórios de 30 dias, syslog, SNMP, VPN para o Firebox, integração com ThreatSync nem PPSK). Gateway Wireless Controller (Wi-Fi 5 gerenciado pelo Firebox): Basic Wi-Fi. Wi-Fi Cloud (Wi-Fi 5): Secure Wi-Fi ou Total Wi-Fi. Com a licença vencida, o AP da WatchGuard Cloud segue passando tráfego com a última configuração, sem mudanças de configuração, firmware, VPN de AP, captive portal ou suporte. AP em fim de vida segue passando tráfego, mas não conecta mais à WatchGuard Cloud."), accessedAt: "2026-12-30" },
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
    feat("dark-web", "Recursos do Total Identity Security (o gerenciador de senhas e o Dark Web Scan foram retirados em 2024: conferir o conteúdo atual do nível)", ["tis"], [S.authpoint.id, S.authpointTis.id]),
  ],
  rules: [
    { id: "WGAP-01", name: "Por usuário", description: "Licença por usuário cadastrado no AuthPoint, independente do número de tokens.", sourceIds: [S.authpoint.id] },
    { id: "WGAP-02", name: "Total Identity Security mudou", description: "O Password Manager saiu do Total Identity Security em 25/09/2024 (suporte até 24/09/2025) e o Dark Web Scan deixou de fazer parte do AuthPoint (suporte até 31/03/2025). Cliente que pagava Total Identity Security por esses recursos pode descer para AuthPoint MFA.", sourceIds: [S.authpointTis.id] },
    { id: "WGAP-03", name: "Renovação e co-termo", description: "Licenças AuthPoint são co-terminadas. Para renovar com menos usuários, compre a licença menor e use Extend License perto do vencimento; o upgrade de MFA para Total Identity Security substitui a licença MFA.", sourceIds: [S.authpointRenewal.id] },
  ],
  hints: { downgrade: "Sem uso de recursos além do MFA, Total Identity Security pode descer para AuthPoint MFA (o gerenciador de senhas e o Dark Web Scan já saíram do nível)." },
  sources: [S.authpoint, S.authpointTis, S.authpointRenewal, S.eolPolicy],
  status: "draft",
  notes: [DRAFT_NOTE, "A página do produto AuthPoint não pôde ser lida em 26/12/2026; o conteúdo atual do Total Identity Security não foi conferido."],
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
  rules: [
    { id: "WGEP-01", name: "Por endpoint", description: "Licença por estação ou servidor protegido.", sourceIds: [S.endpoint.id] },
    { id: "WGEP-02", name: "Nomes atuais dos níveis", description: "A página do WatchGuard Endpoint Security compara os níveis Basic, Prime, 360 e Elite, sem os nomes EPP, EDR, EPDR e Advanced EPDR. Conferir com a WatchGuard o nível de renovação equivalente.", sourceIds: [S.endpointTiers.id] },
    { id: "WGEP-03", name: "Sistemas legados sem suporte", description: "Desde 30/06/2026, as licenças em Windows XP, Vista, Server 2003, Server 2008 (não R2) e macOS Yosemite a Mojave são removidas automaticamente e não podem ser reatribuídas. Não contar esses dispositivos na renovação.", sourceIds: [S.legacyOs.id, S.eolPolicy.id] },
  ],
  hints: { downgrade: "Sem uso de threat hunting e zero-trust, EPDR pode descer para EPP." },
  sources: [S.endpoint, S.endpointTiers, S.legacyOs, S.eolPolicy],
  status: "draft",
  notes: [DRAFT_NOTE, "Os níveis deste pacote usam os nomes antigos (EPP, EDR, EPDR, Advanced EPDR). A WatchGuard mostra hoje Basic, Prime, 360 e Elite; remapear quando a correspondência e os SKUs forem conferidos na lista de produtos.", "A política de fim de vida dá 30/06/2027 para Windows Server 2003 e 2008, e o blog de 17/06/2025 dá 30/06/2026. A regra usa a data do blog, a mais restritiva."],
});

const AP_NOW = inLine([S.wifi.id, "wg-wifi-eol"], "Em linha: não aparece como produto na tabela de fim de vida da WatchGuard (dez/2026).");
const apEol = (eos: string, eost: string) => life([S.wifiEol.id], { eos, eost, note: "Datas e caminho de migração da política de fim de vida da WatchGuard." });
const wifi5Eol = (eos: string, extra = "") => life([S.wifiEol3012.id, S.wifi5Blog.id], { eos, eost: "2026-12-31", note: `Fim de venda pela política de fim de vida da WatchGuard; fim de vida em 31/12/2026 confirmado no blog de 19/11/2026.${extra}` });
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
    feat("usp-extras", "Relatórios de 30 dias, syslog, SNMP, VPN para o Firebox, integração com ThreatSync e PPSK", ["usp"], [S.apLicenses.id]),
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
    hw("AP340", "AP340", inLine([S.wifi5Blog.id, S.wifiEol3012.id], "Em linha: indicado no blog da WatchGuard de 19/11/2026 como substituto do AP325, ao lado do AP330; não aparece na tabela de fim de vida (dez/2026).")),
    hw("AP125", "AP125 (Wi-Fi 5)", wifi5Eol("2022-03-01"), { successors: [wgTo("AP130")] }),
    hw("AP225W", "AP225W (Wi-Fi 5, parede)", wifi5Eol("2022-05-01", " A tabela de fim de vida indica o AP230W, que também sai de venda em 31/12/2026; o blog de 19/11/2026 recomenda o AP130."), { successors: [to("AP130", "AP130", "Substituto recomendado no blog da WatchGuard de 19/11/2026.", "validated")] }),
    hw("AP325", "AP325 (Wi-Fi 5)", wifi5Eol("2022-07-01", " O blog de 19/11/2026 também indica o AP340."), { successors: [wgTo("AP330"), to("AP340", "AP340", "Alternativa indicada no blog da WatchGuard de 19/11/2026.", "validated")] }),
    hw("AP327X", "AP327X (Wi-Fi 5, externo)", wifi5Eol("2022-05-01"), { successors: [wgTo("AP332CR")] }),
    hw("AP230W", "AP230W (parede)", life([S.wifiEol3012.id], { eos: "2026-12-31", eost: "2032-06-30", note: "Fim de venda em 31/12/2026 e fim de vida em 30/06/2032 pela política de fim de vida da WatchGuard (cópia de 29/12/2026)." }), { successors: [wgTo("AP130")] }),
  ],
  parseSku: hwParser("watchguard", "watchguard-wifi", /^WG?AP(\d{3}(?:CR|W|X)?)\b/, (m) => `AP${m[1]}`, "WatchGuard", [S.wifi.id]),
  rules: [
    { id: "WGW-01", name: "Licença por AP", description: "Cada AP na WatchGuard Cloud precisa de licença Standard ou USP Wi-Fi Management.", sourceIds: [S.wifi.id, S.apLicenses.id] },
    { id: "WGW-02", name: "Fim de vida dos APs Wi-Fi 5", description: "AP125, AP225W, AP325, AP327X e AP420 chegam ao fim de vida em 31/12/2026 (substitutos AP130, AP130, AP330 ou AP340, AP332CR e AP432). O AP230W sai de venda em 31/12/2026, com fim de vida em 30/06/2032. O portal Wi-Fi Cloud será desligado em janeiro de 2027 e o Gateway Wireless Controller sai no Fireware v2027.1 (meta: fim do 1º trimestre de 2027). Não renovar licença de AP em fim de vida: ele segue passando tráfego, mas não conecta mais à WatchGuard Cloud.", sourceIds: [S.wifi5Blog.id, S.wifiEol3012.id, S.apLicenses.id] },
    { id: "WGW-03", name: "Licenças legadas de Wi-Fi 5", description: "APs Wi-Fi 5 usam Basic Wi-Fi (Gateway Wireless Controller no Firebox) ou Secure Wi-Fi e Total Wi-Fi (Wi-Fi Cloud). Na troca para APs Wi-Fi 6 da WatchGuard Cloud, a renovação vira Standard ou USP Wi-Fi Management.", sourceIds: [S.apLicenses.id, S.wifi5Blog.id] },
  ],
  hints: { lifecycle: "APs Wi-Fi 5 (AP125, AP225W, AP325, AP327X, AP420) em fim de vida em 31/12/2026: cotar a troca pelo substituto em vez de renovar." },
  sources: [S.wifi, S.wifiEol, S.wifiEol3012, S.wifi5Blog, S.apLicenses],
  status: "draft",
  notes: [DRAFT_NOTE, "APs reconhecidos pelo nome do modelo (AP130, AP330...)."],
});
