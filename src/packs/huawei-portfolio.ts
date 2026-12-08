import type { Source } from "@/domain/types";
import { defineFamily, feat, hw, hwParser, firstOf, inLine, noDates, tier, to } from "./kit";

const ref = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Huawei", url, official: true, note });

const S = {
  campus: ref("huawei-campus-switch", "Huawei CloudEngine S Series Campus Switches", "https://e.huawei.com/en/products/switches/campus-switches", "Switches S5700/S6700 e CloudEngine S, com licenças N1 (Foundation e Advanced) por equipamento."),
  dc: ref("huawei-dc-switch", "Huawei CloudEngine Data Center Switches", "https://e.huawei.com/en/products/switches/data-center-switches"),
  fw: ref("huawei-hisecengine", "Huawei HiSecEngine USG Firewalls", "https://e.huawei.com/en/products/security/firewall", "Firewalls USG6000E/F com assinaturas de IPS, antivírus e URL."),
  eol: ref("huawei-eol", "Huawei Enterprise End-of-Life Notices", "https://support.huawei.com/enterprise/en/bulletins-product", "Avisos de EOM (fim de venda) e EOS (fim de suporte)."),
};

const V = { vendor: "huawei" as const, vendorName: "Huawei" };
const DRAFT_NOTE = "Pacote em rascunho: modelos reconhecidos pelo nome; datas de EOM/EOS e códigos BOM de licença a carregar.";
const NOW_C = inLine([S.campus.id]);
const OLD_C = noDates([S.eol.id], "Geração anterior com aviso de fim de venda (EOM). Conferir o boletim de fim de vida.");

export const huaweiCampusSwitch = defineFamily({
  ...V,
  id: "huawei-campus-switch",
  name: "Huawei switches de campus (S e CloudEngine S)",
  technology: "Switches de acesso, agregação e core de campus",
  category: "networking",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "switch", plural: "switches" },
  coverageLabel: "Licença N1 por switch",
  tiers: [tier("found", "N1 Foundation", 1), tier("adv", "N1 Advanced", 2)],
  features: [
    feat("mgmt", "Gerência pelo iMaster NCE-Campus, ZTP e monitoramento", ["found", "adv"], [S.campus.id]),
    feat("virtualization", "Virtualização de rede (VXLAN), políticas por grupo e free mobility", ["adv"], [S.campus.id], { needsService: true }),
    feat("analytics", "CampusInsight e análise de experiência", ["adv"], [S.campus.id]),
  ],
  hardware: [
    hw("S5735-L24P4S-A1", "S5735-L 24 portas PoE+", NOW_C),
    hw("S5735-L48P4S-A1", "S5735-L 48 portas PoE+", NOW_C),
    hw("S5735-S24P4X", "S5735-S 24 portas PoE+", NOW_C),
    hw("S5735-S48P4X", "S5735-S 48 portas PoE+", NOW_C),
    hw("S5732-H48UM2CC", "S5732-H 48 portas multi-gig", NOW_C),
    hw("S6730-H24X6C", "S6730-H agregação 10G", NOW_C),
    hw("S7703", "S7700 chassi core", NOW_C),
    hw("S5720-28X-PWR-LI-AC", "S5720-LI 24 portas PoE+", OLD_C, { successors: [to("S5735-L24P4S-A1")] }),
    hw("S5720-52X-PWR-LI-AC", "S5720-LI 48 portas PoE+", OLD_C, { successors: [to("S5735-L48P4S-A1")] }),
    hw("S5700-28C-HI", "S5700-HI 24 portas", OLD_C, { successors: [to("S5735-S24P4X")] }),
    hw("S5700-52C-PWR-SI", "S5700-SI 48 portas PoE", OLD_C, { successors: [to("S5735-S48P4X")] }),
  ],
  parseSku: hwParser("huawei", "huawei-campus-switch", /^(S5[0-9]{3}|S6[0-9]{3}|S7[0-9]{3}|S12[0-9]{3})-[A-Z0-9-]+$/, (m) => m[0], "Switch Huawei", [S.campus.id]),
  rules: [
    { id: "HSW-01", name: "N1 por switch", description: "No modelo N1 cada switch tem licença Foundation ou Advanced, com software e suporte no mesmo contrato.", sourceIds: [S.campus.id] },
  ],
  hints: { refresh: "S5700/S5720 de gerações antigas migram para S5735/S5732. Conferir PoE e uplinks." },
  sources: [S.campus, S.eol],
  status: "draft",
  notes: [DRAFT_NOTE, "Licenças N1 (N1-...) continuam reconhecidas pelo pacote de wireless Huawei."],
});

const NOW_DC = inLine([S.dc.id]);
export const huaweiCloudengine = defineFamily({
  ...V,
  id: "huawei-cloudengine-dc",
  name: "Huawei CloudEngine (data center)",
  technology: "Switches de data center CE6800, CE8800 e CE16800",
  category: "datacenter",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "switch", plural: "switches" },
  coverageLabel: "Licença e suporte por switch",
  tiers: [tier("basic", "Software básico", 1), tier("adv", "Pacote avançado (iMaster NCE-Fabric)", 2)],
  features: [
    feat("fabric", "L2/L3, VXLAN EVPN e M-LAG", ["basic", "adv"], [S.dc.id]),
    feat("automation", "Automação e verificação de rede pelo iMaster NCE-Fabric", ["adv"], [S.dc.id], { needsService: true }),
  ],
  hardware: [
    hw("CE6881-48S6CQ", "CE6881 48x 10G", NOW_DC),
    hw("CE6863-48S6CQ", "CE6863 48x 25G", NOW_DC),
    hw("CE8850-64CQ-EI", "CE8850 64x 100G", NOW_DC),
    hw("CE16804", "CE16800 chassi 4 slots", NOW_DC),
    hw("CE6850-48S4Q-EI", "CE6850 48x 10G (geração anterior)", noDates([S.eol.id]), { successors: [to("CE6881-48S6CQ")] }),
  ],
  parseSku: hwParser("huawei", "huawei-cloudengine-dc", /^CE\d{4,5}(-[A-Z0-9]+)*$/, (m) => m[0], "CloudEngine", [S.dc.id]),
  rules: [{ id: "HCE-01", name: "Licença por switch", description: "Recursos avançados e a gerência pelo iMaster NCE-Fabric são licenciados por equipamento.", sourceIds: [S.dc.id] }],
  sources: [S.dc, S.eol],
  status: "draft",
  notes: [DRAFT_NOTE],
});

const NOW_FW = inLine([S.fw.id]);
export const huaweiFirewall = defineFamily({
  ...V,
  id: "huawei-usg-firewall",
  name: "Huawei HiSecEngine USG",
  technology: "Firewall (NGFW)",
  category: "security",
  metric: "HARDWARE_ATTACHED",
  unit: { singular: "firewall", plural: "firewalls" },
  coverageLabel: "Assinatura de ameaças por firewall",
  haHelp: "Firewalls em hot standby contam como unidades separadas.",
  tiers: [tier("base", "Hardware com suporte", 1), tier("tp", "Threat Protection (IPS, antivírus, URL)", 2)],
  features: [
    feat("fw", "Firewall, NAT, VPN IPsec/SSL e controle de aplicações", ["base", "tp"], [S.fw.id]),
    feat("threat", "IPS, antivírus e filtro de URL com atualização de assinaturas", ["tp"], [S.fw.id]),
  ],
  hardware: [
    hw("USG6510E", "USG6510E (filial)", NOW_FW),
    hw("USG6525E", "USG6525E", NOW_FW),
    hw("USG6555E", "USG6555E", NOW_FW),
    hw("USG6585E", "USG6585E", NOW_FW),
    hw("USG6615E", "USG6615E", NOW_FW),
    hw("USG6655E", "USG6655E", NOW_FW),
    hw("USG6530F", "USG6530F", NOW_FW),
    hw("USG6580F", "USG6580F", NOW_FW),
    hw("USG6330", "USG6330 (geração anterior)", noDates([S.eol.id]), { successors: [to("USG6525E")] }),
    hw("USG6550", "USG6550 (geração anterior)", noDates([S.eol.id]), { successors: [to("USG6585E")] }),
  ],
  parseSku: firstOf(hwParser("huawei", "huawei-usg-firewall", /^(USG\d{4}[A-Z]?)(-[A-Z0-9]+)*$/, (m) => m[1], "Firewall Huawei", [S.fw.id])),
  rules: [{ id: "HFW-01", name: "Assinaturas por firewall", description: "IPS, antivírus e URL são assinaturas por equipamento, com prazo próprio.", sourceIds: [S.fw.id] }],
  sources: [S.fw, S.eol],
  status: "draft",
  notes: [DRAFT_NOTE],
});
