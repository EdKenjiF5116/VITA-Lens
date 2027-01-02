import { describe, expect, it } from "vitest";
import type { AnalysisInput, AnalysisItem, Answer } from "@/domain/types";
import { CATEGORIES, LINES, PACKS, catalogTree, expandSelection, getPack, isSelection, lineFamilies, selectedFromDeclared, selectionName } from "@/packs";
import { resolveItems } from "@/engine/match";
import { runAnalysis } from "@/engine/run";

/**
 * Portfólio por área e linhas de produto: Cisco completo (Catalyst, Nexus, UCS,
 * ISE, Secure Access, Webex, serviços) e demais fabricantes.
 */

const TODAY = "2026-12-08";
let seq = 0;
const item = (rawSku: string, quantity: number, extra: Partial<AnalysisItem> = {}): AnalysisItem => ({ id: `p${++seq}`, rawSku, quantity, source: "manual", ...extra });
const ans = (familyId: string, questionKey: string, value: string, extra: Partial<Answer> = {}): Answer => ({ familyId, questionKey, value, origin: "declared", ...extra });
const input = (items: AnalysisItem[], answers: Answer[] = [], extra: Partial<AnalysisInput> = {}): AnalysisInput => ({ id: "p1", renewalDate: "2027-02-01", termMonths: 36, declaredFamilies: [], items, answers, reviews: {}, prices: {}, today: TODAY, ...extra });

describe("catálogo por área e linha", () => {
  it("toda família tem área conhecida e toda linha tem famílias", () => {
    const cats = new Set(CATEGORIES.map((c) => c.id));
    for (const p of PACKS) expect(cats.has(p.category), p.id).toBe(true);
    for (const l of LINES) {
      const fams = lineFamilies(l.id).map((p) => p.id);
      expect(fams.length, l.id).toBeGreaterThan(0);
      for (const c of l.core) expect(fams, `${l.id} core ${c}`).toContain(c);
      for (const f of lineFamilies(l.id)) expect(f.vendor, f.id).toBe(l.vendor);
    }
  });

  it("Meraki é um item só na área de Networking da Cisco", () => {
    const cisco = catalogTree().find((g) => g.vendor === "cisco")!;
    const networking = cisco.categories.find((c) => c.category === "networking")!;
    const meraki = networking.entries.filter((e) => e.name.includes("Meraki"));
    expect(meraki).toHaveLength(1);
    expect(meraki[0].kind).toBe("line");
    expect(meraki[0].families.map((f) => f.id).sort()).toEqual(["cisco-meraki-mg", "cisco-meraki-mr", "cisco-meraki-ms", "cisco-meraki-mt", "cisco-meraki-mv", "cisco-meraki-mx", "cisco-meraki-sm"]);
    // nenhuma família Meraki aparece solta em outra área
    const loose = cisco.categories.flatMap((c) => c.entries).filter((e) => e.kind === "family" && e.id.startsWith("cisco-meraki"));
    expect(loose).toEqual([]);
  });

  it("Cisco cobre todas as áreas do portfólio", () => {
    const cisco = catalogTree().find((g) => g.vendor === "cisco")!;
    expect(cisco.categories.map((c) => c.category)).toEqual(["networking", "security", "datacenter", "collaboration", "iot", "observability", "services"]);
    expect(cisco.familyCount).toBeGreaterThanOrEqual(45);
  });

  it("todos os fabricantes conhecidos têm pacote", () => {
    const vendors = new Set(PACKS.map((p) => p.vendor));
    for (const v of ["cisco", "fortinet", "paloalto", "hpe-aruba", "huawei", "watchguard", "checkpoint", "sophos", "juniper", "extreme"]) expect(vendors.has(v as never), v).toBe(true);
  });

  it("seleção de linha: famílias com itens, ou as principais quando não há itens", () => {
    expect(isSelection("line:cisco-meraki")).toBe(true);
    expect(isSelection("line:nada")).toBe(false);
    expect(selectionName("line:cisco-meraki")).toBe("Cisco Meraki");
    expect(expandSelection(["line:cisco-meraki"]).sort()).toEqual(["cisco-meraki-mr", "cisco-meraki-ms", "cisco-meraki-mx"]);
    expect(expandSelection(["line:cisco-meraki"], new Set(["cisco-meraki-mv"]))).toEqual(["cisco-meraki-mv"]);
    expect(expandSelection(["fortinet-fortigate", "line:cisco-ise"]).sort()).toEqual(["cisco-ise", "fortinet-fortigate"]);
    // análises antigas que declaravam a família continuam marcando a linha
    expect(selectedFromDeclared(["cisco-meraki-mr"]).has("line:cisco-meraki")).toBe(true);
  });

  it("análise com a linha declarada e sem itens avalia só as famílias principais", () => {
    const r = runAnalysis(input([], [], { declaredFamilies: ["line:cisco-meraki"] }));
    expect(r.families.map((f) => f.familyId).sort()).toEqual(["cisco-meraki-mr", "cisco-meraki-ms", "cisco-meraki-mx"]);
  });
});

describe("Cisco: reconhecimento do portfólio", () => {
  it("Catalyst, wireless, controladoras, roteamento, Nexus, UCS, segurança, colaboração e serviços", () => {
    const rows = resolveItems(
      [
        "C9300-48P-E",
        "C9300-DNA-A-48-3Y",
        "C9200L-DNA-E-24-5Y",
        "WS-C2960X-48FPS-L",
        "WS-C3850-24P-S",
        "C9300-48UXM-M",
        "AIR-AP2802I-E-K9",
        "AIR-DNA-E-5Y",
        "AIR-CT5520-K9",
        "ISR4331/K9",
        "N9K-C93180YC-FX3",
        "UCSC-C240-M5SX",
        "ISE-P-LIC",
        "L-ISE-APX-3Y-S5",
        "SNS-3655-K9",
        "L-AC-PLS-3Y-S3",
        "CON-SNTP-C93004PE",
        "CP-8845-K9",
        "CS-BAR-K9",
      ].map((s) => item(s, 1)),
    );
    const map = Object.fromEntries(rows.map((r) => [r.effectiveSku, `${r.familyId}|${r.model ?? ""}|${r.record?.tierId ?? ""}`]));
    expect(map["C9300-48P-E"]).toBe("cisco-catalyst-switching|C9300-48|");
    expect(map["C9300-DNA-A-48-3Y"]).toBe("cisco-catalyst-switching|C9300-48|adv");
    expect(map["C9200L-DNA-E-24-5Y"]).toBe("cisco-catalyst-switching|C9200L-24|ess");
    expect(map["WS-C2960X-48FPS-L"]).toBe("cisco-catalyst-switching|C2960X-48|");
    expect(map["WS-C3850-24P-S"]).toBe("cisco-catalyst-switching|C3850-COBRE|");
    expect(map["C9300-48UXM-M"]).toBe("cisco-meraki-ms|C9300-48|");
    expect(map["AIR-AP2802I-E-K9"]).toBe("cisco-catalyst-wireless|AP2800|");
    expect(map["AIR-DNA-E-5Y"]).toBe("cisco-catalyst-wireless||ess");
    expect(map["AIR-CT5520-K9"]).toBe("cisco-wlc|AIR-CT5520|");
    expect(map["ISR4331/K9"]).toBe("cisco-routing-sdwan|ISR4331|");
    expect(map["N9K-C93180YC-FX3"]).toBe("cisco-nexus-dcn|N9K-C93180YC-FX3|");
    expect(map["UCSC-C240-M5SX"]).toBe("cisco-ucs-intersight|C240-M5|");
    expect(map["ISE-P-LIC"]).toBe("cisco-ise||prem");
    expect(map["L-ISE-APX-3Y-S5"]).toBe("cisco-ise||prem");
    expect(map["SNS-3655-K9"]).toBe("cisco-ise-appliance|SNS-3655|");
    expect(map["L-AC-PLS-3Y-S3"]).toBe("cisco-secure-client||adv");
    expect(map["CON-SNTP-C93004PE"]).toBe("cisco-services||sntp");
    expect(map["CP-8845-K9"]).toBe("cisco-collab-devices|CP-8845|");
    expect(map["CS-BAR-K9"]).toBe("cisco-collab-devices|ROOM-BAR|");
    expect(rows.find((r) => r.effectiveSku === "L-ISE-APX-3Y-S5")?.record?.legacy?.replacedBy).toBe("ISE-P-LIC");
  });

  it("Catalyst 3850 fora de suporte: conclusão de ciclo de vida e sucessor Catalyst 9300", () => {
    const r = runAnalysis(input([item("WS-C3850-24P-S", 10)]));
    const f = r.families.find((x) => x.familyId === "cisco-catalyst-switching")!;
    const life = f.findings.find((x) => x.key === "cisco-catalyst-switching:LIFE:C3850-COBRE")!;
    expect(life.verdict).toBe("END_OF_SUPPORT");
    expect(life.severity).toBe("critical");
    expect(getPack("cisco-catalyst-switching")!.hardware.find((h) => h.model === "C3850-COBRE")!.successors![0].model).toBe("C9300-48");
  });

  it("Catalyst 9300 com DNA Advantage: assinatura por switch e SKU de renovação", () => {
    const r = runAnalysis(
      input([item("C9300-48P-A", 4), item("C9300-DNA-A-48-3Y", 4, { endDate: "2027-02-01" })], [ans("cisco-catalyst-switching", "units.active", "4", { model: "C9300-48" })]),
    );
    const f = r.families.find((x) => x.familyId === "cisco-catalyst-switching")!;
    expect(f.findings.find((x) => x.key === "cisco-catalyst-switching:QTY-02:C9300-48")?.verdict).toBe("ADEQUATE");
    expect(getPack("cisco-catalyst-switching")!.renewalSku({ tierId: "adv", termMonths: 60, model: "C9300-48" })).toBe("C9300-DNA-A-48-5Y");
  });

  it("ISE Apex antigo: renovação sugerida no nível Premier", () => {
    expect(getPack("cisco-ise")!.renewalSku({ tierId: "prem", termMonths: 36 })).toBe("ISE-P-LIC");
  });
});

describe("demais fabricantes", () => {
  it("reconhece hardware e licenças por padrão", () => {
    const rows = resolveItems(
      ["FS-148F-FPOE", "FAP-231G-E", "FMG-400G", "PAN-ION-3200", "JL675A", "J9772A", "S5735-L48P4S-A1", "USG6585E-AC", "AP330", "CS110-24FP", "SRX345-SYS-JB", "EX2300-48P", "AP43-WW", "SUB-MAN-3Y", "5320-48P-8XE", "XIQ-PIL-S-C-3Y"].map((s) => item(s, 1)),
    );
    const map = Object.fromEntries(rows.map((r) => [r.effectiveSku, `${r.familyId}|${r.model ?? ""}`]));
    expect(map["FS-148F-FPOE"]).toBe("fortinet-fortiswitch|FS-148F");
    expect(map["FAP-231G-E"]).toBe("fortinet-fortiap|FAP-231G");
    expect(map["FMG-400G"]).toBe("fortinet-management|FMG-400G");
    expect(map["PAN-ION-3200"]).toBe("paloalto-prisma-sdwan|ION-3200");
    expect(map["JL675A"]).toBe("hpe-aruba-switching|CX6100-48");
    expect(map["J9772A"]).toBe("hpe-aruba-switching|2530-48");
    expect(map["S5735-L48P4S-A1"]).toBe("huawei-campus-switch|S5735-L48P4S-A1");
    expect(map["USG6585E-AC"]).toBe("huawei-usg-firewall|USG6585E");
    expect(map["AP330"]).toBe("watchguard-wifi|AP330");
    expect(map["CS110-24FP"]).toBe("sophos-switch-wifi|CS110-24");
    expect(map["SRX345-SYS-JB"]).toBe("juniper-srx|SRX345");
    expect(map["EX2300-48P"]).toBe("juniper-ex|EX2300-48");
    expect(map["AP43-WW"]).toBe("juniper-mist-ap|AP43");
    expect(map["SUB-MAN-3Y"]).toBe("juniper-mist-ap|");
    expect(map["5320-48P-8XE"]).toBe("extreme-xiq|5320-48");
    expect(map["XIQ-PIL-S-C-3Y"]).toBe("extreme-xiq|");
    expect(rows.every((r) => r.status === "recognized" || r.status === "partial")).toBe(true);
  });

  it("Extreme: licenças XIQ contra dispositivos em uso", () => {
    const r = runAnalysis(input([item("5320-48P-8XE", 6), item("AP4000-1-WW", 20), item("XIQ-PIL-S-C-3Y", 30)], [ans("extreme-xiq", "units.active", "26")]));
    const q = r.families.find((x) => x.familyId === "extreme-xiq")!.findings.find((x) => x.key === "extreme-xiq:QTY-01")!;
    expect(q.verdict).toBe("POSSIBLE_SURPLUS");
  });
});

describe("nomes curtos no catálogo", () => {
  it("tira o prefixo em comum com a linha ou o fabricante", async () => {
    const { familyShortName } = await import("@/packs");
    expect(familyShortName(getPack("cisco-meraki-mr")!, "Cisco Meraki")).toBe("MR");
    expect(familyShortName(getPack("cisco-ise")!, "Cisco ISE")).toBe("Licenças");
    expect(familyShortName(getPack("paloalto-prisma-access")!, "Palo Alto Prisma SASE")).toBe("Access");
    expect(familyShortName(getPack("paloalto-ngfw")!, "Palo Alto Networks")).toBe("NGFW");
    expect(familyShortName(getPack("cisco-catalyst-switching")!, "Cisco Catalyst (campus)")).toBe("Switching");
  });
});

describe("portfólio estendido", () => {
  it("reconhece FMC, TelePresence, UCS completo, HyperFlex e demais fabricantes", () => {
    const rows = resolveItems(
      ["FMC2600-K9", "FMC1700-K9", "FS-VMW-10-SW-K9", "CTS-SX20-PHD4X-K9", "CTS-MX300-K9", "UCS-FI-6248UP", "UCS-FI-6332-16UP", "HX240C-M5SX", "HX-C220-M5SX", "DS-C9148S-48PK9", "DN2-HW-APL", "IE-3300-8T2S-E", "FEX-211F", "FSA-1000F", "GW-9004", "MX204", "QFX5120-48Y", "AR6280", "SD-RED20"].map((s) => item(s, 1)),
    );
    const map = Object.fromEntries(rows.map((r) => [r.effectiveSku, `${r.familyId}|${r.model ?? ""}`]));
    expect(map["FMC2600-K9"]).toBe("cisco-fmc|FMC2600");
    expect(map["FMC1700-K9"]).toBe("cisco-fmc|FMC1700");
    expect(map["FS-VMW-10-SW-K9"]).toBe("cisco-fmc|FMCV-CLASSIC");
    expect(map["CTS-SX20-PHD4X-K9"]).toBe("cisco-telepresence|SX20");
    expect(map["CTS-MX300-K9"]).toBe("cisco-telepresence|MX300-G2");
    expect(map["UCS-FI-6248UP"]).toBe("cisco-ucs-fabric|FI-6248UP");
    expect(map["UCS-FI-6332-16UP"]).toBe("cisco-ucs-fabric|FI-6332-16UP");
    expect(map["HX240C-M5SX"]).toBe("cisco-hyperflex|HX240C-M5");
    expect(map["HX-C220-M5SX"]).toBe("cisco-hyperflex|HX-COMPUTE-M5");
    expect(map["DS-C9148S-48PK9"]).toBe("cisco-mds|MDS-9148S");
    expect(map["DN2-HW-APL"]).toBe("cisco-catalyst-center|DN2-HW-APL");
    expect(map["IE-3300-8T2S-E"]).toBe("cisco-industrial-iot|IE-3300");
    expect(map["FEX-211F"]).toBe("fortinet-fortiextender|FEX-211F");
    expect(map["FSA-1000F"]).toBe("fortinet-fortisandbox|FSA-1000F");
    expect(map["GW-9004"]).toBe("hpe-aruba-gateways|GW-9004");
    expect(map["MX204"]).toBe("juniper-mx|MX204");
    expect(map["QFX5120-48Y"]).toBe("juniper-qfx|QFX5120-48Y");
    expect(map["AR6280"]).toBe("huawei-ar-router|AR6280");
    expect(map["SD-RED20"]).toBe("sophos-sd-red|SD-RED20");
  });

  it("FMC 1700 sai de venda em 20/12/2026 e migra para o FMC 1800", () => {
    const h = getPack("cisco-fmc")!.hardware.find((x) => x.model === "FMC1700")!;
    expect(h.lifecycle?.endOfSaleAt).toBe("2026-12-20");
    expect(h.successors![0].sku).toBe("FMC1800-K9");
    const r = runAnalysis(input([item("FMC1600-K9", 2)]));
    const life = r.families.find((x) => x.familyId === "cisco-fmc")!.findings.find((x) => x.key === "cisco-fmc:LIFE:FMC1600")!;
    // Rotina de 01/01/2027: com o fim de suporte do EOL15179 (30/11/2028), o veredito passou a ser exato.
    expect(life.verdict).toBe("RENEWAL_RESTRICTED");
    expect(getPack("cisco-fmc")!.hardware.find((x) => x.model === "FMC1600")!.lifecycle).toMatchObject({ endOfSaleAt: "2023-11-30", endOfSupportAt: "2028-11-30" });
  });

  it("linhas Cisco Secure Firewall e Cisco UCS agrupam as famílias", () => {
    expect(lineFamilies("cisco-secure-firewall").map((p) => p.id).sort()).toEqual(["cisco-fmc", "cisco-secure-firewall"]);
    expect(lineFamilies("cisco-ucs").map((p) => p.id).sort()).toEqual(["cisco-hyperflex", "cisco-ucs-fabric", "cisco-ucs-intersight"]);
    expect(PACKS.length).toBeGreaterThanOrEqual(135);
  });
});

describe("rotina de catálogo de 13/12/2026", () => {
  const model = (familyId: string, m: string) => {
    const h = getPack(familyId)!.hardware.find((x) => x.model === m);
    expect(h, `${familyId} ${m}`).toBeDefined();
    return h!;
  };

  it("Cisco: telefones 7841/7861 e Desk com fim de venda anunciado e sucessor oficial", () => {
    const p7841 = model("cisco-collab-devices", "CP-7841");
    expect(p7841.lifecycle?.announcedAt).toBe("2026-10-23");
    expect(p7841.lifecycle?.endOfSaleAt).toBe("2027-01-23");
    expect(p7841.lifecycle?.endOfSupportAt).toBe("2032-01-31");
    expect(p7841.successors![0]).toMatchObject({ model: "CP-9841", status: "validated" });
    const desk = model("cisco-collab-devices", "DESK");
    expect(desk.lifecycle?.endOfSaleAt).toBe("2027-05-03");
    expect(desk.successors![0]).toMatchObject({ sku: "CS-DESKP-C-K9", status: "validated" });
    expect(model("cisco-collab-devices", "ROOM-KIT").successors![0].sku).toBe("CS-BARPRO-K9");
    expect(model("cisco-collab-devices", "CP-8865").successors![0].sku).toBe("CP-8875-K9");
  });

  it("Cisco: UCS M6 e appliances de e-mail e web com datas oficiais", () => {
    const c225 = model("cisco-ucs-intersight", "C225-M6");
    expect(c225.lifecycle).toMatchObject({ endOfSaleAt: "2026-06-18", lastRenewalAt: "2030-09-13", endOfSupportAt: "2031-06-30", status: "validated" });
    expect(c225.successors![0]).toMatchObject({ sku: "UCSC-C225-M8S", status: "validated" });
    expect(model("cisco-ucs-intersight", "C220-M6").lifecycle?.endOfSaleAt).toBe("2025-09-29");
    expect(model("cisco-ucs-intersight", "C125-M5").lifecycle?.endOfSupportAt).toBe("2030-02-28");
    const s696 = model("cisco-content-security-appliances", "S696");
    expect(s696.lifecycle?.endOfSaleAt).toBe("2026-06-17");
    expect(s696.successors![0].sku).toBe("WSA-S698-K9");
    expect(model("cisco-content-security-appliances", "C395").lifecycle?.endOfSupportAt).toBe("2028-10-31");
    expect(model("cisco-content-security-appliances", "C395").successors).toBeUndefined();
  });

  it("Cisco: Business Edition M6 e Expressway CE1200 fora de venda", () => {
    expect(model("cisco-collab-infra", "BE6000-M6").lifecycle?.endOfSaleAt).toBe("2025-09-29");
    expect(model("cisco-collab-infra", "BE6000-M6").successors![0].sku).toBe("BE6K-M7-K9");
    expect(model("cisco-collab-infra", "EXPWY-CE1200").successors![0].sku).toBe("EXPWY-1300-K9");
  });

  it("Check Point: 6700, 6900, 7000 e 28000 saem de venda em out/2026", () => {
    for (const [m, s] of [["6700", "9400"], ["6900", "9700"], ["7000", "9800"], ["28000", "29100"]]) {
      const h = model("checkpoint-quantum", m);
      expect(h.lifecycle?.endOfSaleAt, m).toBe("2026-10-01");
      expect(h.lifecycle?.endOfSupportAt, m).toBe("2031-10-01");
      expect(h.successors![0].model, m).toBe(s);
    }
    expect(model("checkpoint-quantum", "23500").successors![0].model).toBe("19200");
  });

  it("Prisma SD-WAN: ION 1000, 2000, 3000 e 9000 com datas e sucessores oficiais", () => {
    expect(model("paloalto-prisma-sdwan", "ION-2000").lifecycle).toMatchObject({ endOfSaleAt: "2024-02-01", endOfSupportAt: "2029-02-01" });
    expect(model("paloalto-prisma-sdwan", "ION-2000").successors![0]).toMatchObject({ model: "ION-1200-S", status: "validated" });
    expect(model("paloalto-prisma-sdwan", "ION-9000").lifecycle?.endOfSupportAt).toBe("2029-08-01");
    expect(model("paloalto-prisma-sdwan", "ION-7000").lifecycle?.endOfSupportAt).toBe("2027-02-01");
  });

  it("Aruba: datas oficiais dos APs 305, 315 e 325 e do switch 3810M", () => {
    expect(model("hpe-aruba-central-ap", "AP-315").lifecycle).toMatchObject({ endOfSaleAt: "2021-12-30", endOfSupportAt: "2026-12-30" });
    expect(model("hpe-aruba-central-ap", "AP-325").lifecycle?.endOfSupportAt).toBe("2026-10-31");
    expect(model("hpe-aruba-central-ap", "AP-305").successors![0]).toMatchObject({ model: "AP-505", status: "validated" });
    expect(model("hpe-aruba-switching", "3810M-48").lifecycle).toMatchObject({ endOfSaleAt: "2025-01-31", endOfSupportAt: "2030-01-31" });
    expect(model("hpe-aruba-switching", "2530-8").successors![0].sku).toBe("R8N89A");
  });

  it("Sophos: APX com fim de vida em 31/12/2027 e XGS 1U novos", () => {
    const apx = model("sophos-switch-wifi", "APX320");
    expect(apx.lifecycle?.endOfSupportAt).toBe("2027-12-31");
    expect(apx.successors![0]).toMatchObject({ model: "AP6-420", status: "validated" });
    expect(model("sophos-firewall", "XGS 4580").lifecycle?.endOfSaleAt).toBeUndefined();
    expect(model("sophos-firewall", "XGS 87").lifecycle?.lastRenewalAt).toBe("2029-09-30");
  });

  it("Fortinet: FG-1100E confirmado e modelos G novos no catálogo", () => {
    expect(model("fortinet-fortigate", "FG-1100E").lifecycle).toMatchObject({ endOfSaleAt: "2026-09-13", lastRenewalAt: "2030-09-13", endOfSupportAt: "2031-09-13", status: "validated" });
    for (const m of ["FG-1200G", "FG-3000G", "FG-3500G", "FG-3800G"]) model("fortinet-fortigate", m);
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = ["eol-cp-7841-7861", "eol-ucs-c225-c245-m6", "eol-web-x96", "pan-eos-announcements", "aruba-eos-310", "sophos-ap-migration", "fortinet-community-1100e"];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2026-12-13");
  });
});

describe("rotina de catálogo de 14/12/2026", () => {
  const model = (familyId: string, m: string) => {
    const h = getPack(familyId)!.hardware.find((x) => x.model === m);
    expect(h, `${familyId} ${m}`).toBeDefined();
    return h!;
  };

  it("Cisco: appliances DN3 do Catalyst Center saem de venda em 31/12/2026 e migram para DN4", () => {
    for (const [m, s] of [["DN3-HW-APL", "DN4-HW-APL"], ["DN3-HW-APL-L", "DN4-HW-APL-L"], ["DN3-HW-APL-XL", "DN4-HW-APL-XL"]]) {
      const h = model("cisco-catalyst-center", m);
      expect(h.lifecycle, m).toMatchObject({ announcedAt: "2026-07-02", endOfSaleAt: "2026-12-31", lastRenewalAt: "2031-03-28", endOfSupportAt: "2031-12-31", status: "validated" });
      expect(h.successors![0], m).toMatchObject({ model: s, status: "validated" });
      model("cisco-catalyst-center", s);
    }
    expect(model("cisco-catalyst-center", "DN2-HW-APL").lifecycle).toMatchObject({ endOfSaleAt: "2024-03-30", endOfSupportAt: "2029-03-31" });
  });

  it("Cisco: APIC M4/L4 e Nexus Dashboard L4 fora de venda, com migração para G5", () => {
    const m4 = model("cisco-dc-controllers", "APIC-M4");
    expect(m4.lifecycle).toMatchObject({ endOfSaleAt: "2026-06-18", endOfSupportAt: "2031-06-30" });
    expect(m4.successors![0]).toMatchObject({ model: "APIC-SERVER-G5", status: "validated" });
    expect(model("cisco-dc-controllers", "ND-NODE-L4").successors![0].model).toBe("ND-NODE-G5S");
    expect(model("cisco-dc-controllers", "APIC-M3").lifecycle?.endOfSupportAt).toBe("2028-10-31");
    expect(model("cisco-dc-controllers", "SE-NODE-G2").successors![0]).toMatchObject({ model: "ND-NODE-L4", status: "validated" });
  });

  it("Cisco: MDS 16G com datas oficiais; 9396S migra para 9396T", () => {
    expect(model("cisco-mds", "MDS-9148S").lifecycle).toMatchObject({ endOfSaleAt: "2023-08-15", endOfSupportAt: "2028-08-31" });
    expect(model("cisco-mds", "MDS-9250I").successors![0]).toMatchObject({ model: "MDS-9220I", status: "validated" });
    const s = model("cisco-mds", "MDS-9396S");
    expect(s.lifecycle?.endOfSupportAt).toBe("2027-06-30");
    expect(s.successors![0]).toMatchObject({ model: "MDS-9396T", sku: "DS-C9396T-48EK9", status: "validated" });
  });

  it("Cisco: IE 2000, IE 4000 e IR829 com avisos e substitutos oficiais", () => {
    expect(model("cisco-industrial-iot", "IE-2000").successors![0]).toMatchObject({ model: "IE-3100", status: "validated" });
    expect(model("cisco-industrial-iot", "IE-4000").successors![0]).toMatchObject({ sku: "IE-3505-8T3S-E", status: "validated" });
    expect(model("cisco-industrial-iot", "IE-4000").lifecycle?.endOfSupportAt).toBe("2029-07-31");
    expect(model("cisco-industrial-iot", "IR829").lifecycle?.endOfSupportAt).toBe("2028-02-29");
    expect(model("cisco-industrial-iot", "IR829GW-LTE-GA").lifecycle?.endOfSupportAt).toBe("2026-07-31");
  });

  it("Check Point: Smart-1 600-S e 600-M fora de venda, com sucessores 700-S e 700-M", () => {
    expect(model("checkpoint-smart1", "SMART-1-600-S").lifecycle).toMatchObject({ endOfSaleAt: "2026-07-01", endOfSupportAt: "2032-01-01", status: "validated" });
    expect(model("checkpoint-smart1", "SMART-1-600-M").successors![0]).toMatchObject({ model: "SMART-1-700-M", status: "validated" });
    expect(model("checkpoint-smart1", "SMART-1-7000-UL").lifecycle?.endOfSaleAt).toBeUndefined();
    expect(model("checkpoint-smart1", "SMART-1-6000-L").successors![0].model).toBe("SMART-1-7000-L");
  });
});

describe("rotina de catálogo de 15/12/2026", () => {
  const model = (familyId: string, m: string) => {
    const h = getPack(familyId)!.hardware.find((x) => x.model === m);
    expect(h, `${familyId} ${m}`).toBeDefined();
    return h!;
  };

  it("Check Point: Smart-1 6000-L e 6000-XL saem de venda em jul/2026, com sucessores 7000-L e 7000-XL", () => {
    for (const [m, s] of [["SMART-1-6000-L", "SMART-1-7000-L"], ["SMART-1-6000-XL", "SMART-1-7000-XL"]]) {
      const h = model("checkpoint-smart1", m);
      expect(h.lifecycle, m).toMatchObject({ endOfSaleAt: "2026-07-01", endOfSupportAt: "2032-01-01", status: "validated" });
      expect(h.successors![0], m).toMatchObject({ model: s, status: "validated" });
    }
    for (const m of ["SMART-1-5050", "SMART-1-5150", "SMART-1-625", "SMART-1-405", "SMART-1-410"]) {
      expect(model("checkpoint-smart1", m).lifecycle, m).toMatchObject({ endOfSaleAt: "2021-09-01", endOfSupportAt: "2026-09-01" });
    }
    expect(model("checkpoint-smart1", "SMART-1-5150").successors![0]).toMatchObject({ model: "SMART-1-6000-XL", status: "validated" });
  });

  it("Check Point: Maestro MHO-170 fora de suporte desde jul/2026 e MHO-200 no catálogo", () => {
    const mho170 = model("checkpoint-maestro", "MHO-170");
    expect(mho170.lifecycle).toMatchObject({ endOfSaleAt: "2021-07-01", endOfSupportAt: "2026-07-01" });
    expect(mho170.successors![0]).toMatchObject({ model: "MHO-175", status: "validated" });
    expect(model("checkpoint-maestro", "MHO-200").lifecycle?.endOfSaleAt).toBeUndefined();
    expect(model("checkpoint-maestro", "MHO-140").lifecycle?.status).toBe("validated");
  });

  it("Check Point: Harmony Endpoint ganha o nível Elite e Email usa Advanced/Complete Protect", () => {
    const ep = getPack("checkpoint-harmony-endpoint")!;
    expect(ep.tiers.map((t) => t.name)).toContain("Harmony Endpoint Elite");
    expect(ep.features.find((f) => f.id === "elite")?.tiers).toEqual(["elite"]);
    const email = getPack("checkpoint-harmony-email")!;
    expect(email.tiers.map((t) => t.name)).toEqual(["Advanced Protect", "Complete Protect"]);
    expect(email.features.find((f) => f.id === "dlp")?.tiers).toEqual(["comp"]);
    expect(getPack("checkpoint-harmony-sase")!.name).toContain("Check Point SASE");
  });

  it("Cisco: ASR 9001, ASR 9901 e 8201 com avisos de fim de venda e migração oficial", () => {
    expect(model("cisco-sp-routing", "ASR-9001").lifecycle).toMatchObject({ endOfSaleAt: "2022-02-11", lastRenewalAt: "2026-05-09", endOfSupportAt: "2027-02-28", status: "validated" });
    const a9901 = model("cisco-sp-routing", "ASR-9901");
    expect(a9901.lifecycle).toMatchObject({ announcedAt: "2024-03-15", endOfSaleAt: "2024-06-15", endOfSupportAt: "2029-06-15" });
    expect(a9901.successors![0]).toMatchObject({ model: "ASR-9902", status: "validated" });
    const c8201 = model("cisco-sp-routing", "8201");
    expect(c8201.lifecycle).toMatchObject({ endOfSaleAt: "2025-01-30", lastRenewalAt: "2029-04-30", endOfSupportAt: "2030-01-31" });
    expect(c8201.successors![0]).toMatchObject({ model: "8201-32FH", status: "validated" });
    expect(c8201.skus).not.toContain("8201-32FH");
    expect(model("cisco-sp-routing", "8201-32FH").lifecycle?.endOfSaleAt).toBeUndefined();
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = ["eol-asr-9001", "eol-asr-9901", "eol-8k-1st-gen", "cp-support-lifecycle", "cp-support-lifecycle-scalable", "cp-harmony-email-plans", "cp-harmony-endpoint-packages", "cisco-appdynamics", "fortinet-lifecycle-services"];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2026-12-15");
  });
});

describe("rotina de catálogo de 16/12/2026", () => {
  const model = (familyId: string, m: string) => {
    const h = getPack(familyId)!.hardware.find((x) => x.model === m);
    expect(h, `${familyId} ${m}`).toBeDefined();
    return h!;
  };

  it("Cisco XDR: PIDs regionais -AP e -EU fora de venda desde 04/08/2025, com substituto oficial", () => {
    const rows = resolveItems([item("XDR-ADV-EU", 100), item("XDR-PRE-AP", 50)]);
    expect(rows[0].record).toMatchObject({ familyId: "cisco-xdr", tierId: "adv", status: "validated", legacy: { replacedBy: "XDR-ADV" } });
    expect(rows[1].record?.legacy?.replacedBy).toBe("XDR-PRE");
    expect(resolveItems([item("XDR-ESS", 10)])[0].record).toMatchObject({ familyId: "cisco-xdr", tierId: "ess" });
    expect(getPack("cisco-xdr")!.rules.find((r) => r.id === "XDR-02")?.description).toContain("31/08/2030");
  });

  it("Webex: oferta A-WX-NAMED-USER fora de suporte desde 30/11/2025 migra para o Flex 3.0", () => {
    const rec = resolveItems([item("A-WX-NAMED-USER", 1)])[0].record;
    expect(rec).toMatchObject({ familyId: "cisco-webex", status: "validated", legacy: { replacedBy: "A-FLEX-3" } });
    const rules = getPack("cisco-webex")!.rules.map((r) => r.id);
    expect(rules).toEqual(expect.arrayContaining(["WX-01", "WX-03", "WX-04"]));
  });

  it("Webex Contact Center: canais digitais só no Premium e supervisor sempre Premium", () => {
    const cc = getPack("cisco-webex-cc")!;
    expect(cc.features.find((f) => f.id === "digital")?.tiers).toEqual(["prem"]);
    expect(cc.rules.find((r) => r.id === "WXCC-02")?.name).toContain("Premium");
  });

  it("ThousandEyes: só Essentials e Advantage, com Internet Insights como pacote à parte", () => {
    const te = getPack("cisco-thousandeyes")!;
    expect(te.tiers.map((t) => t.id)).toEqual(["ess", "adv"]);
    expect(te.addons?.map((a) => a.id)).toEqual(["insights"]);
    expect(resolveItems([item("TE-USERS-ES", 100)])[0].record).toMatchObject({ familyId: "cisco-thousandeyes", tierId: "ess" });
    expect(resolveItems([item("TE-INSIGHTS", 1)])[0].record?.entitlements).toEqual(["insights"]);
  });

  it("FortiADC: modelos G e 320F do guia atual; 120F e 1200F fora do guia, sem data inventada", () => {
    for (const m of ["FAD-320F", "FAD-1000G", "FAD-2000G", "FAD-4000G", "FAD-5000G"]) expect(model("fortinet-fortiadc", m).lifecycle?.endOfSaleAt, m).toBeUndefined();
    for (const m of ["FAD-120F", "FAD-1200F"]) {
      const lc = model("fortinet-fortiadc", m).lifecycle!;
      expect(lc.endOfSaleAt, m).toBeUndefined();
      expect(lc.status, m).toBe("draft");
      expect(lc.note, m).toContain("Não consta do guia de pedidos");
    }
  });

  it("FortiMail 3000F/3000FH e FortiDDoS 3000G entram no catálogo; 1500F-LR é SKU do 1500F", () => {
    expect(model("fortinet-fortimail", "FML-3000F").lifecycle?.endOfSaleAt).toBeUndefined();
    expect(model("fortinet-fortimail", "FML-3000FH").skus).toEqual(["FML-3000FH"]);
    expect(model("fortinet-fortiddos", "FDD-3000G").lifecycle?.endOfSaleAt).toBeUndefined();
    expect(model("fortinet-fortiddos", "FDD-1500F").skus).toContain("FDD-1500F-LR");
    expect(resolveItems([item("FDD-1500F-LR", 1)])[0].record?.model).toBe("FDD-1500F");
  });

  it("Extreme: NAC por end-system e avisos de fim de venda registrados sem datas efetivas", () => {
    expect(resolveItems([item("XIQ-NAC-S-10K-EW", 1)])[0].record).toMatchObject({ familyId: "extreme-control", tierId: "nac", termMonths: 12 });
    expect(getPack("extreme-control")!.notes?.join(" ")).toContain("07/10/2026");
    const sdwan = getPack("extreme-sdwan")!;
    expect(sdwan.notes?.join(" ")).toContain("12/05/2026");
    expect(sdwan.hints?.refresh).toContain("fim de venda");
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = [
      "cisco-flex3-ds", "eol-webex-named-user", "cisco-flex3-cc-ds", "cisco-thousandeyes-og", "eol-xdr-regional-uplift", "cisco-xdr-aag",
      "fortinet-forticlient-og", "fortinet-fortiedr-og", "fortinet-fortiendpoint-og", "fortinet-fortiauthenticator-og", "fortinet-fortitoken-og", "fortinet-fortimail-og",
      "fortinet-fortiadc-og", "fortinet-fortiadc-ds", "fortinet-fortiddos-og", "fortinet-forticam-og", "fortinet-fortiflex-og",
      "extreme-eos-list", "extreme-xiq-licensing-25-13", "extreme-sdwan-rn-26-1",
    ];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2026-12-16");
  });
});

describe("rotina de catálogo de 17/12/2026", () => {
  const model = (familyId: string, m: string) => {
    const hw = getPack(familyId)!.hardware.find((h) => h.model === m);
    expect(hw, `${familyId} ${m}`).toBeTruthy();
    return hw!;
  };

  it("VM-Series de capacidade fixa: fim de venda em 31/07/2021 e fim de vida em 31/07/2024, sem sucessor inventado", () => {
    for (const m of ["VM-50", "VM-100", "VM-200", "VM-300", "VM-500", "VM-700", "VM-1000-HV"]) {
      const h = model("paloalto-software-ngfw", m);
      expect(h.lifecycle).toMatchObject({ endOfSaleAt: "2021-07-31", endOfSupportAt: "2024-07-31", status: "validated" });
      expect(h.successors, m).toBeUndefined();
    }
    expect(resolveItems([item("VM-300", 2)])[0].record).toMatchObject({ familyId: "paloalto-software-ngfw", model: "VM-300" });
    expect(getPack("paloalto-software-ngfw")!.hints?.refresh).toContain("Software NGFW Credits");
  });

  it("Cortex XSIAM tem os níveis NG-SIEM, Enterprise e Premium", () => {
    const x = getPack("paloalto-cortex-xsiam")!;
    expect(x.tiers.map((t) => t.id)).toEqual(["ngsiem", "ent", "prem"]);
    expect(x.features.find((f) => f.id === "agents")?.tiers).toEqual(["ent", "prem"]);
  });

  it("Cortex XSOAR: edição Threat Intel Management e AgentiX como próxima geração", () => {
    const x = getPack("paloalto-cortex-xsoar")!;
    expect(x.tiers.map((t) => t.id)).toEqual(["starter", "tim-ed", "ent"]);
    expect(x.hints?.refresh).toContain("AgentiX");
  });

  it("Cortex Cloud mede workloads protegidos e Device Security X é por dispositivo", () => {
    expect(getPack("paloalto-cortex-cloud")!.unit.singular).toBe("workload protegido");
    expect(getPack("paloalto-iot-security")!.addons?.map((a) => a.id)).toEqual(["x"]);
  });

  it("Apstra Data Center Director: SKUs S-APSTRA por nível e prazo, com renovação reconhecida", () => {
    const p = getPack("juniper-apstra")!;
    expect(p.supportedTerms).toEqual([12, 36, 60, 84]);
    expect(p.renewalSku({ tierId: "adv", termMonths: 36 })).toBe("S-APSTRA-A-3");
    expect(resolveItems([item("S-APSTRA-P-7", 40)])[0].record).toMatchObject({ familyId: "juniper-apstra", tierId: "prem", termMonths: 84 });
    expect(resolveItems([item("S-APSTRA-FLOW-1", 1)])[0].record?.entitlements).toEqual(["flow"]);
  });

  it("Session Smart Router: modelos novos e licença por banda reconhecida pelo padrão do SKU", () => {
    for (const m of ["SSR400", "SSR440", "SSR1400", "SSR1500"]) expect(model("juniper-ssr", m).lifecycle?.endOfSaleAt, m).toBeUndefined();
    expect(resolveItems([item("S-SSN-P1-100M-3", 2)])[0].record).toMatchObject({ familyId: "juniper-ssr", tierId: "prem", termMonths: 36 });
    expect(resolveItems([item("S-WAN-A2-500M-1", 1)])[0].record).toMatchObject({ familyId: "juniper-ssr", tierId: "adv", termMonths: 12 });
    expect(getPack("juniper-ssr")!.parseSku?.("S-WAN-S-100M-1")).toBeNull();
  });

  it("UXI: série F fora de suporte desde 31/07/2026 com substituto do aviso; sensores Wi-Fi 7 em linha", () => {
    const f = model("hpe-aruba-uxi", "UXI-F");
    expect(f.lifecycle).toMatchObject({ announcedAt: "2021-02-05", endOfSaleAt: "2021-07-31", endOfSupportAt: "2026-07-31", status: "validated" });
    expect(f.successors?.[0]).toMatchObject({ model: "UXI-G", sku: "R3R67A", status: "validated" });
    expect(resolveItems([item("Q9X68A", 3)])[0].record).toMatchObject({ familyId: "hpe-aruba-uxi", model: "UXI-F" });
    expect(model("hpe-aruba-uxi", "UXI-G6").lifecycle).toMatchObject({ status: "draft", endOfSaleAt: undefined });
    expect(resolveItems([item("S4W53A", 1)])[0].record?.model).toBe("UXI-WIFI7");
    expect(resolveItems([item("R4W98AAE", 10)])[0].record).toMatchObject({ familyId: "hpe-aruba-uxi", tierId: "uxi", termMonths: 36 });
  });

  it("HPE Aruba SSE: níveis Foundation, Foundation Plus, Advanced e Advanced Plus", () => {
    expect(getPack("hpe-aruba-sse")!.tiers.map((t) => t.name)).toEqual(["SSE Foundation (ZTNA)", "SSE Foundation (SWG)", "SSE Foundation Plus", "SSE Advanced", "SSE Advanced Plus"]);
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = [
      "pan-xsiam-license-tiers", "pan-xsiam-license-allocation", "pan-xsoar-licenses", "pan-agentix-press-2025", "pan-agentix-licenses", "pan-eol-summary-software",
      "pan-cortex-cloud-license-plans", "pan-cortex-cloud-press-2025", "pan-device-security-licenses", "pan-device-security-launch", "pan-saas-security-license-types", "pan-enterprise-dlp-licenses",
      "pan-prisma-access-license", "pan-cortex-xdr-license-plans", "pan-cortex-xdr-3x-license-plans", "pan-cortex-xdr-one-blog", "pan-eol-summary", "pan-vm-series-licensing", "pan-software-ngfw-credits", "pan-cn-series-license",
      "hpe-apstra-dcd-licenses", "juniper-apstra-61-usage", "hpe-mist-supported-hardware", "hpe-mist-subscription-types", "juniper-secure-edge-csd",
      "hpe-aruba-sse-quickspecs", "hpe-aruba-uxi-quickspecs", "hpe-aruba-uxi-eos-f-series", "huawei-network-analysis",
    ];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2026-12-17");
  });
});

describe("rotina de catálogo de 18/12/2026", () => {
  const model = (familyId: string, m: string) => {
    const h = getPack(familyId)?.hardware?.find((x) => x.model === m);
    if (!h) throw new Error(`${familyId}/${m} não encontrado`);
    return h;
  };

  it("ISE: SNS 3600 (EOL14998) e SNS 3700 (EOL15685) com datas oficiais e migração para a geração 3800", () => {
    expect(model("cisco-ise-appliance", "SNS-3655").lifecycle).toMatchObject({ announcedAt: "2023-02-16", endOfSaleAt: "2023-08-17", lastRenewalAt: "2027-11-12", endOfSupportAt: "2028-08-31", status: "validated" });
    const s36 = model("cisco-ise-appliance", "SNS-3615").successors!;
    expect(s36[0]).toMatchObject({ model: "SNS-3815", sku: "SNS-3815-K9" });
    expect(s36[1]).toMatchObject({ model: "SNS-3715", sku: "SNS-3715-K9", status: "validated" });
    expect(model("cisco-ise-appliance", "SNS-3795").lifecycle).toMatchObject({ announcedAt: "2025-07-01", endOfSaleAt: "2025-12-30", lastRenewalAt: "2030-03-27", endOfSupportAt: "2030-12-31", status: "validated" });
    expect(model("cisco-ise-appliance", "SNS-3755").successors![0]).toMatchObject({ model: "SNS-3855", sku: "SNS-3855-K9", status: "validated" });
    expect(model("cisco-ise-appliance", "SNS-3815").lifecycle?.endOfSaleAt).toBeUndefined();
  });

  it("Nexus: EX, 3172PQ e 7009 com avisos oficiais; 5672UP segue sem data", () => {
    expect(model("cisco-nexus-dcn", "N9K-C93180YC-EX").lifecycle).toMatchObject({ endOfSaleAt: "2022-08-09", lastRenewalAt: "2026-11-07", endOfSupportAt: "2027-08-31", status: "validated" });
    expect(model("cisco-nexus-dcn", "N9K-C93108TC-EX").successors![0]).toMatchObject({ model: "N9K-C93108TC-FX3P", status: "validated" });
    expect(model("cisco-nexus-dcn", "N3K-C3172PQ").lifecycle).toMatchObject({ endOfSaleAt: "2022-02-25", endOfSupportAt: "2027-02-28" });
    expect(model("cisco-nexus-dcn", "N7K-C7009").lifecycle).toMatchObject({ endOfSaleAt: "2022-02-28", lastRenewalAt: "2026-05-29", endOfSupportAt: "2027-02-28" });
    expect(model("cisco-nexus-dcn", "N7K-C7009").successors![0]).toMatchObject({ model: "N9K-C9508", status: "validated" });
    expect(model("cisco-nexus-dcn", "N9K-C9508").lifecycle).toMatchObject({ status: "draft", endOfSaleAt: undefined });
    expect(model("cisco-nexus-dcn", "N5K-C5672UP").lifecycle?.endOfSaleAt).toBeUndefined();
  });

  it("Sophos: fim de venda do CS210-24FP e da linha APX pelo calendário de retirada", () => {
    expect(model("sophos-switch-wifi", "CS210-24").lifecycle).toMatchObject({ endOfSaleAt: "2026-09-22", lastRenewalAt: "2030-12-22", endOfSupportAt: "2031-12-22" });
    expect(resolveItems([item("CS210-24FP", 2)])[0].record?.model).toBe("CS210-24");
    expect(model("sophos-switch-wifi", "CS210-48").lifecycle?.endOfSaleAt).toBeUndefined();
    expect(model("sophos-switch-wifi", "APX740").lifecycle).toMatchObject({ endOfSaleAt: "2024-03-31", endOfSupportAt: "2027-12-31" });
    expect(model("sophos-switch-wifi", "APX530").successors![0]).toMatchObject({ model: "AP6-420E", status: "validated" });
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = ["eol-sns-3600", "eol-sns-3700", "eol-n9k-93180yc-93108tc-ex", "eol-n3k-3172pq", "eol-n7k-c7009", "eol-n9500-fm-fans-sups", "sophos-nsg-retirement-calendar", "eol-cms1000-m5", "eol-cms1000-m5v2", "eol-cms2000-m5v2", "eol-ie-dna-licenses"];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2026-12-18");
    expect(getPack("paloalto-prisma-sdwan")!.sources.find((s) => s.id === "pan-eol")?.accessedAt).toBe("2026-12-18");
  });
});

describe("rotina de catálogo de 19/12/2026", () => {
  const model = (familyId: string, m: string) => {
    const h = getPack(familyId)?.hardware?.find((x) => x.model === m);
    if (!h) throw new Error(`${familyId}/${m} não encontrado`);
    return h;
  };
  const rule = (familyId: string, id: string) => getPack(familyId)?.rules.find((r) => r.id === id);

  it("Umbrella: aviso EOL15975 marca DNS e SIG como legado, com migração para o Secure Access", () => {
    const pack = getPack("cisco-umbrella")!;
    const expected: Record<string, [string, string]> = {
      "UMB-DNSESS-K9": ["dns-ess", "SA-DNSESS-K9"],
      "UMB-DNSADV-K9": ["dns-adv", "SA-DNSADV-K9"],
      "UMB-SIGESS-K9": ["sig-ess", "SA-SIAESS"],
      "UMB-SIGADV-K9": ["sig-adv", "SA-SIAADV-K9"],
    };
    for (const [sku, [tierId, replacedBy]] of Object.entries(expected)) {
      const r = pack.skus?.find((s) => s.sku === sku);
      expect(r, sku).toMatchObject({ tierId, status: "validated", legacy: { replacedBy } });
      expect(r!.legacy!.note).toContain("31/01/2027");
    }
    expect(resolveItems([item("UMB-SIGADV-K9", 500)])[0].record?.legacy?.replacedBy).toBe("SA-SIAADV-K9");
    expect(resolveItems([item("UMB-SECSUB", 1)])[0].record).toMatchObject({ kind: "wrapper", legacy: { replacedBy: "SECUREACCESSSUB" } });
    expect(rule("cisco-umbrella", "UMB-02")?.description).toContain("31/01/2028");
  });

  it("Webex: Flex 2.0 (A-FLEX) e A-FLEX-CC fora de venda; WFO sem substituto", () => {
    expect(rule("cisco-webex", "WX-05")?.description).toContain("01/08/2026");
    const cc = resolveItems([item("A-FLEX-CC", 1)])[0].record;
    expect(cc).toMatchObject({ familyId: "cisco-webex-cc", status: "validated", legacy: { replacedBy: "A-FLEX-3-CC" } });
    expect(rule("cisco-webex-cc", "WXCC-05")?.description).toContain("25/07/2026");
  });

  it("Secure Email Premier saiu de venda (EOL15761) e a família avisa na renovação", () => {
    const pack = getPack("cisco-content-security-appliances")!;
    expect(pack.rules.some((r) => r.description.includes("04/11/2025") && r.description.includes("ETD-SEC-SUB"))).toBe(true);
    expect(pack.sources.find((s) => s.id === "eol-secure-email-premier")?.accessedAt).toBe("2026-12-19");
  });

  it("MDS: bundles do 9132T com licença tradicional fora de venda; hardware base segue em linha", () => {
    expect(model("cisco-mds", "MDS-9132T-TRAD").lifecycle).toMatchObject({ announcedAt: "2024-10-04", endOfSaleAt: "2025-10-04", status: "validated" });
    expect(model("cisco-mds", "MDS-9132T-TRAD").successors).toBeUndefined();
    expect(resolveItems([item("DS-C9132T-24PESK9", 2)])[0].record?.model).toBe("MDS-9132T-TRAD");
    expect(model("cisco-mds", "MDS-9132T").lifecycle?.endOfSaleAt).toBeUndefined();
  });

  it("Nexus 5672UP: fim de suporte pela página da série, sem data de fim de venda própria", () => {
    expect(model("cisco-nexus-dcn", "N5K-C5672UP").lifecycle).toMatchObject({ endOfSupportAt: "2026-08-31", endOfSaleAt: undefined, status: "validated" });
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = ["eol-umbrella-sig-dns", "eol-flex-v2-a-flex", "eol-flex-v2-a-flex-cc", "eol-webex-wfo", "cisco-flex-eos-list", "eol-secure-email-premier", "cisco-esa-eos-list", "eol-mds-9132t-bundles", "eol-mds-traditional-licenses", "cisco-mds-9100-eos-list", "cisco-nexus-5000-series-support"];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2026-12-19");
  });
});

describe("rotina de catálogo de 20/12/2026", () => {
  const rule = (familyId: string, id: string) => getPack(familyId)?.rules.find((r) => r.id === id);
  const ruleWith = (familyId: string, text: string) => getPack(familyId)?.rules.find((r) => r.description.includes(text));

  it("FortiAuthenticator Cloud saiu de pedido em 30/09/2026 e migra para o FortiIdentity Cloud", () => {
    const r = rule("fortinet-fortiauthenticator", "FAC-04");
    expect(r?.description).toContain("30/09/2026");
    expect(r?.description).toContain("30/09/2027");
    expect(r?.description).toContain("FC1-10-IDCLD-445-02-DD");
    expect(r?.sourceIds).toEqual(["fortinet-fac-cloud-eoo"]);
  });

  it("XSIAM Enterprise Plus fora de venda em 30/04/2025, sem virar nível do pacote", () => {
    const x = getPack("paloalto-cortex-xsiam")!;
    expect(ruleWith("paloalto-cortex-xsiam", "PAN-XSIAM-BASE-ENT-PLUS")?.description).toContain("30/04/2025");
    expect(x.tiers.map((t) => t.id)).toEqual(["ngsiem", "ent", "prem"]);
  });

  it("IoT Security: SKUs à la carte do PA-Series fora de venda em 01/11/2025, renovação como Device Security", () => {
    const p = getPack("paloalto-iot-security")!;
    const r = ruleWith("paloalto-iot-security", "PAN-PA-XX-DEVICE-SEC");
    expect(r?.description).toContain("01/11/2025");
    expect(r?.description).toContain("PAN-PRISMA-ACCESS-IOT");
    expect(p.hints?.refresh).toContain("Device Security");
    expect(p.skus ?? []).toHaveLength(0);
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = ["fortinet-fac-cloud-eoo", "pan-eos-announcements-software"];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2026-12-20");
  });
});

describe("rotina de catálogo de 21/12/2026", () => {
  const model = (familyId: string, m: string) => {
    const h = getPack(familyId)?.hardware?.find((x) => x.model === m);
    if (!h) throw new Error(`${familyId}/${m} não encontrado`);
    return h;
  };
  const rule = (familyId: string, id: string) => getPack(familyId)?.rules.find((r) => r.id === id);

  it("Catalyst 9100 Wi-Fi 6 internos: aviso EOL15855 com fim de venda por modelo e substitutos Cisco Wireless 917x", () => {
    const common = { announcedAt: "2026-03-30", lastRenewalAt: "2031-03-31", endOfSupportAt: "2031-12-31", status: "validated" };
    expect(model("cisco-catalyst-wireless", "C9105").lifecycle).toMatchObject({ ...common, endOfSaleAt: "2026-12-31" });
    expect(model("cisco-catalyst-wireless", "C9115").lifecycle).toMatchObject({ ...common, endOfSaleAt: "2026-12-31" });
    expect(model("cisco-catalyst-wireless", "C9120").lifecycle).toMatchObject({ ...common, endOfSaleAt: "2026-07-31" });
    expect(model("cisco-catalyst-wireless", "C9130").lifecycle).toMatchObject({ ...common, endOfSaleAt: "2026-11-23" });
    expect(model("cisco-catalyst-wireless", "C9120").successors!.map((s) => s.model)).toEqual(["CW9176I", "CW9174E"]);
    expect(model("cisco-catalyst-wireless", "C9130").successors!.map((s) => s.model)).toEqual(["CW9178I", "CW9174E", "CW9179F"]);
    expect(model("cisco-catalyst-wireless", "C9115").successors![0]).toMatchObject({ model: "CW9174I", status: "validated" });
    for (const m of ["C9124", "C9136"]) expect(model("cisco-catalyst-wireless", m).lifecycle?.endOfSaleAt, m).toBeUndefined();
    // Rotina de 01/01/2027: o C9117 tem aviso próprio (EOL13598), fora do EOL15855.
    expect(model("cisco-catalyst-wireless", "C9117").lifecycle).toMatchObject({ endOfSaleAt: "2021-04-30", endOfSupportAt: "2026-04-30" });
    expect(model("cisco-catalyst-wireless", "C9117").lifecycle?.sourceIds).not.toContain("eol-wifi6-indoor-aps");
    expect(resolveItems([item("C9130AXI-B", 10)])[0].record).toMatchObject({ familyId: "cisco-catalyst-wireless", model: "C9130" });
    expect(rule("cisco-catalyst-wireless", "CWL-03")?.description).toContain("31/03/2031");
  });

  it("Secure Access: PIDs antigos do EOL15839 viram legado com os PIDs de migração", () => {
    const expected: Record<string, string> = { "SA-SIA-ESS-K9": "SA-SIA-ESS", "SA-SIA-NR-ESS-K9": "SA-SIA-ESS", "SA-SPA-NR-ESS-K9": "SA-SPA-ESS-K9", "SEC-ACCESS-NR-SUB": "SECURE-ACCESS-SUB" };
    for (const [sku, replacedBy] of Object.entries(expected)) {
      const r = resolveItems([item(sku, 100)])[0].record;
      expect(r, sku).toMatchObject({ familyId: "cisco-secure-access", status: "validated", legacy: { replacedBy } });
      expect(r!.legacy!.note).toContain("30/04/2031");
    }
    expect(rule("cisco-secure-access", "SA-04")?.description).toContain("18/04/2026");
    expect(resolveItems([item("SA-DLP", 100)])[0].record?.legacy).toBeUndefined();
  });

  it("Secure Firewall: Firepower 4100 (EOL15698) e 9300 (EOL15770) fora de venda, sem substituto inventado", () => {
    for (const m of ["FPR4112", "FPR4115", "FPR4125", "FPR4145"]) {
      const h = model("cisco-secure-firewall", m);
      expect(h.lifecycle, m).toMatchObject({ announcedAt: "2025-07-08", endOfSaleAt: "2026-01-06", lastRenewalAt: "2030-04-03", endOfSupportAt: "2031-01-31", status: "validated" });
      expect(h.successors, m).toBeUndefined();
    }
    expect(model("cisco-secure-firewall", "FPR9300").lifecycle).toMatchObject({ announcedAt: "2025-09-30", endOfSaleAt: "2026-03-31", lastRenewalAt: "2030-06-26", endOfSupportAt: "2031-03-31" });
    expect(resolveItems([item("FPR-C9300-AC", 1)])[0].record).toMatchObject({ familyId: "cisco-secure-firewall", model: "FPR9300" });
    expect(resolveItems([item("FPR4115-NGFW-K9", 2)])[0].record?.model).toBe("FPR4115");
    for (const m of ["FPR1120", "FPR3110", "FPR4215", "CSF1210CE"]) expect(model("cisco-secure-firewall", m).lifecycle?.endOfSaleAt, m).toBeUndefined();
    expect(rule("cisco-secure-firewall", "CSF-04")?.sourceIds).toEqual(["csf-4100-eol", "csf-4100-5y-eol", "csf-9300-eol"]);
  });

  it("Nexus: geração FX (EOL15110) e chassi 9516 (EOL15936) entram com datas oficiais; 9508 segue em linha", () => {
    expect(model("cisco-nexus-dcn", "N9K-C93180YC-FX").lifecycle).toMatchObject({ announcedAt: "2023-08-01", endOfSaleAt: "2024-07-31", lastRenewalAt: "2028-10-29", endOfSupportAt: "2029-07-31", status: "validated" });
    expect(model("cisco-nexus-dcn", "N9K-C93108TC-FX").successors![0]).toMatchObject({ model: "N9K-C93108TC-FX3P", status: "validated" });
    expect(resolveItems([item("N9K-C93180YC-FX", 4)])[0].record?.model).toBe("N9K-C93180YC-FX");
    expect(model("cisco-nexus-dcn", "N9K-C9516").lifecycle).toMatchObject({ announcedAt: "2026-07-31", endOfSaleAt: "2027-01-29", lastRenewalAt: "2031-04-26", endOfSupportAt: "2032-01-31" });
    expect(model("cisco-nexus-dcn", "N9K-C9516").successors).toBeUndefined();
    expect(model("cisco-nexus-dcn", "N9K-C9508").lifecycle?.endOfSaleAt).toBeUndefined();
    expect(model("cisco-nexus-dcn", "N9K-C93180YC-FX3").lifecycle?.endOfSaleAt).toBeUndefined();
  });

  it("Palo Alto: CN-Series fora de venda, Colo Connect 100G, CSSP e datas de anúncio do PA-400 e PA-5450", () => {
    expect(rule("paloalto-software-ngfw", "VMS-04")?.description).toContain("01/11/2029");
    expect(rule("paloalto-software-ngfw", "VMS-04")?.description).toContain("AIRS");
    expect(rule("paloalto-software-ngfw", "VMS-05")?.description).toContain("01/10/2026");
    expect(rule("paloalto-prisma-access", "PRA-03")?.description).toContain("PAN-PRISMA-ACCESS-COLO-CONNECT-10G");
    expect(rule("paloalto-prisma-access", "PRA-04")?.description).toContain("31/05/2028");
    expect(model("paloalto-ngfw", "PA-440").lifecycle).toMatchObject({ announcedAt: "2026-09-22", endOfSaleAt: "2027-03-22", endOfSupportAt: "2032-03-21" });
    expect(model("paloalto-ngfw", "PA-5450").lifecycle).toMatchObject({ announcedAt: "2026-05-22", endOfSaleAt: "2026-11-22" });
    expect(model("paloalto-ngfw", "PA-820").lifecycle?.announcedAt).toBeUndefined();
  });

  it("ISE: SNS 3800 segue em linha pela página da série; AppDynamics sem extensão de licença perpétua", () => {
    expect(model("cisco-ise-appliance", "SNS-3855").lifecycle).toMatchObject({ status: "draft", endOfSaleAt: undefined });
    expect(model("cisco-ise-appliance", "SNS-3855").lifecycle?.sourceIds).toContain("cisco-ise-series-support");
    expect(getPack("cisco-appdynamics")!.rules.some((r) => r.description.includes("31/08/2023"))).toBe(true);
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = [
      "eol-wifi6-indoor-aps", "eol-secure-access-old-pids", "csf-4100-eol", "csf-4100-5y-eol", "csf-9300-eol",
      "eol-n9k-93180yc-93108tc-fx", "eol-n9500-16-slot-chassis", "cisco-nexus-9000-eos-list", "cisco-ise-series-support",
      "pan-eos-announcements-hw", "pan-eos-announcements-2026", "pan-eol-summary-prisma-plugins", "splunk-appdynamics-eol-notices",
      "meraki-eol-2026", "wg-eol",
    ];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2026-12-21");
    expect(getPack("paloalto-ngfw")!.sources.find((s) => s.id === "pan-eol")?.accessedAt).toBe("2026-12-21");
  });
});

describe("rotina de catálogo de 23/12/2026", () => {
  const model = (familyId: string, m: string) => {
    const h = getPack(familyId)?.hardware?.find((x) => x.model === m);
    if (!h) throw new Error(`${familyId}/${m} não encontrado`);
    return h;
  };

  it("Sophos: XGS Gen.1 com o fim de venda de cada modelo no calendário de aposentadoria", () => {
    expect(model("sophos-firewall", "XGS 87").lifecycle).toMatchObject({ endOfSaleAt: "2025-01-31", lastRenewalAt: "2029-09-30", endOfSupportAt: "2030-09-30", status: "validated" });
    expect(model("sophos-firewall", "XGS 107").lifecycle?.endOfSaleAt).toBe("2025-03-01");
    for (const m of ["XGS 87w", "XGS 107w", "XGS 116", "XGS 126w", "XGS 136w"]) expect(model("sophos-firewall", m).lifecycle?.endOfSaleAt, m).toBe("2025-04-14");
    expect(model("sophos-firewall", "XGS 2100").lifecycle?.endOfSaleAt).toBeUndefined();
    expect(model("sophos-firewall", "XGS 5580").lifecycle?.sourceIds).toContain("sophos-retirement-calendar");
    expect(model("sophos-firewall", "XG 210").lifecycle).toMatchObject({ lastRenewalAt: "2024-03-31", endOfSupportAt: "2025-03-31" });
  });

  it("WatchGuard Wi-Fi: APs Wi-Fi 5 com datas e migração da política de fim de vida", () => {
    expect(model("watchguard-wifi", "AP120").lifecycle).toMatchObject({ endOfSaleAt: "2019-12-01", endOfSupportAt: "2022-12-31", status: "validated" });
    expect(model("watchguard-wifi", "AP320").lifecycle).toMatchObject({ endOfSaleAt: "2018-10-01", endOfSupportAt: "2021-10-01" });
    expect(model("watchguard-wifi", "AP322").lifecycle).toMatchObject({ endOfSaleAt: "2019-12-01", endOfSupportAt: "2022-12-01" });
    expect(model("watchguard-wifi", "AP420").lifecycle).toMatchObject({ endOfSaleAt: "2021-11-01", endOfSupportAt: "2026-12-31" });
    expect(model("watchguard-wifi", "AP420").successors![0]).toMatchObject({ model: "AP432", status: "validated" });
    expect(model("watchguard-wifi", "AP130").lifecycle?.endOfSaleAt).toBeUndefined();
  });

  it("Cisco TelePresence: MX200 G2 com as datas do EOL12129 e migração para Room Bar Pro", () => {
    expect(model("cisco-telepresence", "MX200-G2").lifecycle).toMatchObject({ announcedAt: "2017-11-01", endOfSaleAt: "2018-05-02", lastRenewalAt: "2022-07-28", endOfSupportAt: "2023-05-31", status: "validated" });
    expect(model("cisco-telepresence", "MX200-G2").successors![0]).toMatchObject({ model: "ROOM-BAR-PRO", sku: "CS-BARPRO-K9", status: "validated" });
  });

  it("Aruba: gateway 7005 com o aviso de fim de venda dos 7005/7008 e substituto 9004", () => {
    expect(model("hpe-aruba-gateways", "GW-7005").lifecycle).toMatchObject({ announcedAt: "2022-04-20", endOfSaleAt: "2022-10-31", endOfSupportAt: "2027-10-31", status: "validated" });
    expect(model("hpe-aruba-gateways", "GW-7005").successors![0]).toMatchObject({ model: "GW-9004", status: "validated" });
    expect(resolveItems([item("JW633A", 1)])[0].record?.model).toBe("GW-7005");
    expect(model("hpe-aruba-gateways", "GW-7010").lifecycle?.endOfSaleAt).toBeUndefined();
  });

  it("Check Point: meses de notificação dos avisos de 2026", () => {
    expect(model("checkpoint-quantum", "3600").lifecycle).toMatchObject({ announcedAt: "2026-04-01", endOfSaleAt: "2027-02-01", endOfSupportAt: "2032-02-01" });
    expect(model("checkpoint-quantum", "6200").lifecycle).toMatchObject({ announcedAt: "2026-01-01", endOfSaleAt: "2026-10-01", endOfSupportAt: "2031-10-01" });
    expect(model("checkpoint-quantum", "16000").lifecycle?.announcedAt).toBeUndefined();
    expect(model("checkpoint-quantum", "9100").lifecycle?.endOfSaleAt).toBeUndefined();
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = ["sophos-retirement-calendar", "wg-wifi-eol", "eol-mx200g2", "aruba-eos-7005-7008", "cp-lifecycle", "cisco-ip-phone-8800-series", "extreme-eos-bulletins"];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2026-12-23");
  });
});

describe("rotina de catálogo de 24/12/2026", () => {
  const model = (familyId: string, m: string) => {
    const h = getPack(familyId)?.hardware?.find((x) => x.model === m);
    if (!h) throw new Error(`${familyId}/${m} não encontrado`);
    return h;
  };

  it("Sophos SD-RED: RED 15, RED 15w e RED 50 com as datas do calendário de retirada e migração validada", () => {
    for (const m of ["RED15", "RED15W", "RED50"]) {
      expect(model("sophos-sd-red", m).lifecycle, m).toMatchObject({ endOfSaleAt: "2020-08-31", endOfSupportAt: "2023-08-31", status: "validated" });
      expect(model("sophos-sd-red", m).lifecycle?.sourceIds, m).toContain("sophos-red-retirement-calendar");
    }
    expect(model("sophos-sd-red", "RED15").successors![0]).toMatchObject({ model: "SD-RED20", status: "validated" });
    expect(model("sophos-sd-red", "RED15W").successors![0]).toMatchObject({ model: "SD-RED20", status: "validated" });
    expect(model("sophos-sd-red", "RED50").successors![0]).toMatchObject({ model: "SD-RED60", status: "validated" });
    expect(model("sophos-sd-red", "SD-RED20").lifecycle?.endOfSaleAt).toBeUndefined();
    expect(model("sophos-sd-red", "SD-RED60").lifecycle?.endOfSaleAt).toBeUndefined();
  });

  it("Sophos Endpoint: regra com os nomes atuais dos níveis e o fim de venda do Intercept X Essentials", () => {
    const rule = getPack("sophos-endpoint")?.rules.find((r) => r.id === "SEP-02");
    expect(rule?.description).toContain("Sophos EDR");
    expect(rule?.description).toContain("Intercept X Essentials saiu de venda");
    expect(rule?.sourceIds).toEqual(["sophos-endpoint-how-to-buy", "sophos-partner-news-2025-10-portfolio"]);
    expect(getPack("sophos-endpoint")?.tiers.map((t) => t.id)).toEqual(["ess", "adv", "xdr", "mdr-ess", "mdr-comp"]);
  });

  it("Cisco UCS: avisos EOL15959 e EOL15930 como fonte, sem mudar as datas dos servidores M7", () => {
    const ids = getPack("cisco-ucs-intersight")?.sources.map((s) => s.id) ?? [];
    expect(ids).toContain("eol-ucs-compute-azure-local-bundles");
    expect(ids).toContain("eol-ucs-ucsx-hci-accessories-15930");
    expect(model("cisco-ucs-intersight", "C220-M7").lifecycle?.endOfSaleAt).toBeUndefined();
    expect(model("cisco-ucs-intersight", "C240-M7").lifecycle?.endOfSaleAt).toBeUndefined();
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = ["sophos-red", "sophos-red-retirement-calendar", "sophos-endpoint-how-to-buy", "sophos-partner-news-2025-10-portfolio", "eol-ucs-compute-azure-local-bundles", "eol-ucs-ucsx-hci-accessories-15930"];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2026-12-24");
  });
});

describe("rotina de catálogo de 25/12/2026", () => {
  const model = (familyId: string, m: string) => {
    const h = getPack(familyId)?.hardware?.find((x) => x.model === m);
    if (!h) throw new Error(`${familyId}/${m} não encontrado`);
    return h;
  };
  const sku = (familyId: string, s: string) => getPack(familyId)?.skus.find((r) => r.sku === s);

  it("Meraki Systems Manager: fim de venda em 03/06/2026 e fim de suporte em 03/06/2029", () => {
    const pack = getPack("cisco-meraki-sm")!;
    const rule = pack.rules.find((r) => r.name === "Systems Manager fora de venda");
    expect(rule?.description).toContain("03/06/2026");
    expect(rule?.description).toContain("03/06/2029");
    expect(rule?.description).toContain("Ivanti Neurons for MDM");
    expect(pack.hints?.lifecycle).toContain("fora de venda");
    expect(sku("cisco-meraki-sm", "LIC-SME-1YR")).toMatchObject({ tierId: "sm", termMonths: 12 });
    expect(pack.parseSku?.("LIC-SME-3YR")).toMatchObject({ familyId: "cisco-meraki-sm", termMonths: 36 });
  });

  it("Secure Network Analytics: appliances M6 fora de venda em 18/12/2026 e M5 com datas do EOL15022", () => {
    for (const m of ["FS1300", "FS3300", "FS4300", "FC4300", "SMC2300", "DN6300", "TB2300"]) {
      expect(model("cisco-secure-network-analytics", m).lifecycle, m).toMatchObject({ announcedAt: "2026-07-30", endOfSaleAt: "2026-12-18", lastRenewalAt: "2031-03-15", endOfSupportAt: "2031-12-31", status: "validated" });
      expect(model("cisco-secure-network-analytics", m).successors![0].status, m).toBe("validated");
    }
    expect(model("cisco-secure-network-analytics", "FC4300").successors![0]).toMatchObject({ model: "FC4400", sku: "ST-FC4400-K9" });
    expect(model("cisco-secure-network-analytics", "FS1210").lifecycle).toMatchObject({ endOfSaleAt: "2023-10-09", endOfSupportAt: "2028-10-31" });
    expect(model("cisco-secure-network-analytics", "UDP2210").successors![0].model).toBe("TB2300");
    expect(model("cisco-secure-network-analytics", "FC5210").successors).toBeUndefined();
    expect(model("cisco-secure-network-analytics", "FS1400").lifecycle?.endOfSaleAt).toBeUndefined();
    expect(sku("cisco-secure-network-analytics", "ST-EP-LIC")?.legacy?.replacedBy).toBe("ST-FR-LIC");
    expect(sku("cisco-secure-network-analytics", "SEC-LOG-OP-3Y")?.legacy?.replacedBy).toBe("ST-FR-LIC");
  });

  it("Secure Workload: clusters M6 fora de venda em 01/06/2026, migração para o Software Appliance", () => {
    for (const m of ["TA-CL-39U-M6", "TA-CL-8U-M6"]) {
      expect(model("cisco-secure-workload", m).lifecycle, m).toMatchObject({ announcedAt: "2025-12-01", endOfSaleAt: "2026-06-01", lastRenewalAt: "2030-08-27", endOfSupportAt: "2031-05-31" });
      expect(model("cisco-secure-workload", m).successors![0], m).toMatchObject({ sku: "CSW-ONPREM-K9", status: "validated" });
    }
    expect(model("cisco-secure-workload", "TA-CL-39U-M5").lifecycle).toMatchObject({ endOfSaleAt: "2024-02-13", endOfSupportAt: "2029-02-28" });
  });

  it("Secure Malware Analytics: appliance M6 fora de venda em 31/03/2026, substituto TG-M7", () => {
    expect(model("cisco-malware-analytics", "TG-M6").lifecycle).toMatchObject({ announcedAt: "2025-07-01", endOfSaleAt: "2026-03-31", lastRenewalAt: "2030-03-31", endOfSupportAt: "2031-03-31" });
    expect(model("cisco-malware-analytics", "TG-M6").successors![0]).toMatchObject({ sku: "TG-M7-K9", status: "validated" });
    expect(model("cisco-malware-analytics", "TG-M5").lifecycle).toMatchObject({ endOfSaleAt: "2023-10-30", endOfSupportAt: "2028-10-31" });
    expect(model("cisco-malware-analytics", "TG-M7").lifecycle?.endOfSaleAt).toBeUndefined();
  });

  it("Secure Endpoint: AMP4E-CL-SUB e Private Cloud 4000 fora de venda", () => {
    expect(sku("cisco-secure-endpoint", "AMP4E-CL-SUB")?.legacy?.replacedBy).toBe("AMP4E-SEC-SUB");
    expect(model("cisco-secure-endpoint", "SEPC4000").lifecycle).toMatchObject({ endOfSaleAt: "2025-12-18", lastRenewalAt: "2030-03-18", endOfSupportAt: "2030-12-31" });
    expect(model("cisco-secure-endpoint", "SEPC4000").successors![0]).toMatchObject({ model: "FP-AMP-CLOUD-SW", status: "validated" });
  });

  it("Secure Email (caixas de correio) e Spaces: regras de PIDs fora de venda", () => {
    expect(getPack("cisco-secure-email")?.rules.find((r) => r.id === "SEM-02")?.description).toContain("04/11/2025");
    const spaces = getPack("cisco-spaces")!.rules.find((r) => r.name === "PIDs DNA Spaces trocados");
    expect(spaces?.description).toContain("13/03/2025");
    expect(spaces?.description).toContain("SPACES-ACT");
  });

  it("FortiNAC, FortiNDR e FortiPAM: modelos do guia de pedidos atual", () => {
    expect(model("fortinet-fortinac", "FNC-CA-700C").successors![0]).toMatchObject({ model: "FNC-CA-700F", status: "validated" });
    expect(model("fortinet-fortinac", "FNC-C-2000C").successors![0].model).toBe("FNC-CA-700F");
    expect(model("fortinet-fortinac", "FNC-CA-500C").lifecycle?.endOfSaleAt).toBeUndefined();
    expect(sku("fortinet-fortinac", "LIC-FNAC-PRO-10K")?.tierId).toBe("pro");
    for (const m of ["FNR-1000F", "FNR-2500G", "FNR-3600G", "FNR-3500F"]) model("fortinet-fortindr", m);
    expect(model("fortinet-fortindr", "FNR-3500F").lifecycle?.note).toContain("Não consta do guia");
    for (const m of ["FPA-400G", "FPA-1000G", "FPA-1100G", "FPA-3000G"]) model("fortinet-fortipam", m);
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = [
      "eol-sna-ucs-m6-appliances", "eol-sna-ucs-m5-appliances", "eol-sna-sal-op-license", "eol-sna-endpoint-license",
      "eol-secure-workload-m6", "eol-secure-workload-m5", "cisco-secure-workload-eos-list",
      "eol-malware-analytics-m6", "eol-malware-analytics-m5", "cisco-malware-analytics-eos-list",
      "meraki-sm-end-of-sale-faq", "meraki-sm-licensing", "eol-spaces-select-pids", "eol-spaces-promo-pids",
      "eol-secure-endpoint-cloud-sub", "eol-secure-endpoint-private-cloud-m6", "cisco-secure-endpoint-eos-list", "cisco-secure-client-eos-list",
      "eol-secure-email-premier-mailbox", "cisco-secure-email-eos-list-mailbox", "splunk-pricing", "splunk-pricing-models",
      "fortinet-fortinac-og", "fortinet-fortindr-og", "fortinet-fortipam-og",
      "cp-harmony-mobile-brief", "cp-harmony-mobile-licensing", "cp-xdr-xpr-page",
    ];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2026-12-25");
  });
});

describe("rotina de catálogo de 26/12/2026", () => {
  const model = (familyId: string, m: string) => {
    const h = getPack(familyId)?.hardware?.find((x) => x.model === m);
    if (!h) throw new Error(`${familyId}/${m} não encontrado`);
    return h;
  };
  const rule = (familyId: string, name: string) => getPack(familyId)?.rules.find((r) => r.name === name);

  it("ISR 1111 e ISR1100: fim de venda em 28/07/2026, substitutos dos EOL15719 e EOL15648", () => {
    for (const m of ["C1111-4P", "C1111-8P", "ISR1100-4G", "ISR1100-6G", "ISR1100X-4G", "ISR1100X-6G"]) {
      expect(model("cisco-routing-sdwan", m).lifecycle, m).toMatchObject({ announcedAt: "2025-07-28", endOfSaleAt: "2026-07-28", lastRenewalAt: "2030-10-26", endOfSupportAt: "2031-07-31", status: "validated" });
    }
    expect(model("cisco-routing-sdwan", "C1111-4P").successors![0]).toMatchObject({ model: "C1121-4P", status: "validated" });
    expect(model("cisco-routing-sdwan", "C1111-8P").successors![0]).toMatchObject({ model: "C1121-8P", status: "validated" });
    expect(model("cisco-routing-sdwan", "ISR1100-6G").successors![0].model).toBe("C8200-1N-4T");
    expect(model("cisco-routing-sdwan", "C1121-8P").lifecycle?.endOfSaleAt).toBeUndefined();
  });

  it("C1161-8P: fim de venda em 31/01/2027 sem produto de migração (EOL15945)", () => {
    const h = model("cisco-routing-sdwan", "C1161-8P");
    expect(h.lifecycle).toMatchObject({ announcedAt: "2026-07-29", endOfSaleAt: "2027-01-31", lastRenewalAt: "2031-04-30", endOfSupportAt: "2032-01-31" });
    expect(h.successors).toBeUndefined();
    expect(getPack("cisco-routing-sdwan")?.hints?.lifecycle).toContain("31/01/2027");
  });

  it("ASR 1000: X e HX fora de venda, com substitutos Catalyst 8500 quando o aviso indica", () => {
    expect(model("cisco-routing-sdwan", "ASR1001-X").lifecycle).toMatchObject({ endOfSaleAt: "2022-08-01", lastRenewalAt: "2026-10-27", endOfSupportAt: "2027-07-31" });
    expect(model("cisco-routing-sdwan", "ASR1001-X").successors!.map((s) => s.model)).toEqual(["C8500L-8S4X"]);
    expect(model("cisco-routing-sdwan", "ASR1002-X").successors!.map((s) => s.model)).toEqual(["C8500-12X", "C8500L-8S4X"]);
    expect(model("cisco-routing-sdwan", "ASR1002-HX").lifecycle).toMatchObject({ endOfSaleAt: "2025-03-31", endOfSupportAt: "2030-03-31" });
    expect(model("cisco-routing-sdwan", "ASR1002-HX").successors!.map((s) => s.model)).toEqual(["C8500-12X", "C8500-12X4QC"]);
    expect(model("cisco-routing-sdwan", "ASR1001-HX").lifecycle).toMatchObject({ endOfSaleAt: "2025-07-31", endOfSupportAt: "2030-07-31" });
    expect(model("cisco-routing-sdwan", "ASR1001-HX").successors).toBeUndefined();
  });

  it("Sophos ZTNA avulso fora de venda em 01/05/2026, trocado pelo Workspace Protection", () => {
    const r = rule("sophos-ztna", "ZTNA avulso fora de venda");
    expect(r?.description).toContain("01/05/2026");
    expect(r?.description).toContain("Sophos Workspace Protection");
    expect(getPack("sophos-ztna")?.hints?.lifecycle).toContain("Workspace Protection");
  });

  it("Sophos Email inclui Phish Threat desde 10/12/2025", () => {
    expect(rule("sophos-email", "Phish Threat incluso")?.description).toContain("10/12/2025");
    expect(rule("sophos-phish-threat", "Incluso no Sophos Email")?.description).toContain("avulso continua à venda");
    expect(rule("sophos-ndr", "NDR avulso")?.description).toContain("sem exigir MDR ou XDR");
  });

  it("WatchGuard: mudanças no AuthPoint TIS, FireCloud Total Access e sistemas legados no Endpoint", () => {
    expect(rule("watchguard-authpoint", "Total Identity Security mudou")?.description).toContain("25/09/2024");
    expect(getPack("watchguard-firecloud")?.tiers.find((t) => t.id === "total")?.name).toBe("FireCloud Total Access");
    expect(rule("watchguard-firecloud", "Connection Manager em fim de vida")?.description).toContain("01/03/2027");
    expect(rule("watchguard-endpoint", "Sistemas legados sem suporte")?.description).toContain("30/06/2026");
    expect(rule("watchguard-endpoint", "Nomes atuais dos níveis")?.description).toContain("Basic, Prime, 360 e Elite");
  });
});

describe("rotina de catálogo de 27/12/2026", () => {
  const model = (familyId: string, m: string) => {
    const h = getPack(familyId)?.hardware?.find((x) => x.model === m);
    if (!h) throw new Error(`${familyId}/${m} não encontrado`);
    return h;
  };
  const rule = (familyId: string, name: string) => getPack(familyId)?.rules.find((r) => r.name === name);

  it("Panorama M-200 e M-600: fim de venda em 15/02/2024, fim de vida em 15/02/2029, substitutos M-300 e M-700", () => {
    for (const m of ["PAN-M-200", "PAN-M-600"]) {
      expect(model("paloalto-panorama", m).lifecycle, m).toMatchObject({ endOfSaleAt: "2024-02-15", endOfSupportAt: "2029-02-15", status: "validated" });
    }
    expect(model("paloalto-panorama", "PAN-M-200").successors![0]).toMatchObject({ model: "PAN-M-300", status: "validated" });
    expect(model("paloalto-panorama", "PAN-M-600").successors![0]).toMatchObject({ model: "PAN-M-700", status: "validated" });
    expect(model("paloalto-panorama", "PAN-M-500").lifecycle).toMatchObject({ endOfSaleAt: "2020-02-29", endOfSupportAt: "2025-02-28" });
    expect(model("paloalto-panorama", "PAN-M-100").lifecycle).toMatchObject({ endOfSaleAt: "2018-10-31", endOfSupportAt: "2023-10-31" });
    expect(model("paloalto-panorama", "PAN-M-300").lifecycle?.endOfSaleAt).toBeUndefined();
    expect(rule("paloalto-panorama", "M-200 e M-600 fora de venda")?.description).toContain("PAN-OS suportado é o 11.2");
    expect(resolveItems([item("PAN-M-500", 1)])[0].record?.model).toBe("PAN-M-500");
  });

  it("satélites NCS 5001 e ASR9K-v2: fim de venda em 31/08/2027 (EOL15588)", () => {
    for (const m of ["A9KV-V2", "NCS-5001-SAT"]) {
      expect(model("cisco-sp-routing", m).lifecycle, m).toMatchObject({ announcedAt: "2026-09-18", endOfSaleAt: "2027-08-31", lastRenewalAt: "2031-11-30", endOfSupportAt: "2032-08-31", status: "validated" });
    }
    expect(model("cisco-sp-routing", "A9KV-V2").successors![0]).toMatchObject({ model: "8011-4G24Y4H-I-SAT", status: "validated" });
    expect(model("cisco-sp-routing", "NCS-5001-SAT").successors![0]).toMatchObject({ model: "801132Y8L2H2FH-SAT", status: "validated" });
    expect(resolveItems([item("A9KV-V2-DC-E", 1)])[0].record?.model).toBe("A9KV-V2");
    expect(resolveItems([item("NCS-5001-SAT1G-BUN", 2)])[0].record?.model).toBe("NCS-5001-SAT");
    expect(model("cisco-sp-routing", "ASR-9902").lifecycle?.endOfSaleAt).toBeUndefined();
  });

  it("Cisco: Secure Awareness, AsyncOS 13.8 do SMA e licenças MDS antigas", () => {
    expect(rule("cisco-content-security-appliances", "Secure Awareness fora de venda")?.description).toContain("30/11/2030");
    expect(rule("cisco-content-security-appliances", "AsyncOS 13.8 do Email and Web Manager sem suporte")?.description).toContain("SF-SMA-16.0-K9");
    expect(rule("cisco-mds", "Assinatura MDS SA + DCNM encerrada")?.description).toContain("31/08/2025");
    expect(rule("cisco-mds", "NX-OS 8.x em fim de vida")?.description).toContain("30/04/2027");
  });

  it("Sophos Endpoint: Intercept X Essentials sem renovação desde 07/01/2026 e nomes novos", () => {
    expect(rule("sophos-endpoint", "Intercept X Essentials sem renovação")?.description).toContain("07/01/2026");
    expect(rule("sophos-endpoint", "Nomes novos das licenças")?.description).toContain("Sophos Endpoint – User");
    expect(getPack("sophos-endpoint")?.hints?.lifecycle).toContain("CIXA");
  });

  it("Check Point: pacote Protect do Harmony Email aposentado e versões mínimas do IoT Protect", () => {
    const r = rule("checkpoint-harmony-email", "Pacote Protect aposentado");
    expect(r?.description).toContain("15/10/2025");
    expect(r?.description).toContain("01/12/2025");
    expect(rule("checkpoint-iot-protect", "Versão mínima do gateway")?.description).toContain("R81.20");
  });

  it("FortiMail 900G no catálogo sem apagar o 900F", () => {
    expect(model("fortinet-fortimail", "FML-900G").lifecycle?.endOfSaleAt).toBeUndefined();
    model("fortinet-fortimail", "FML-900F");
    expect(resolveItems([item("FML-900G", 1)])[0].record?.model).toBe("FML-900G");
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = [
      "pan-hw-eol-panorama", "eol-ncs5001-asr9kv2-satellite", "eol-secure-awareness", "eol-sma-asyncos-13-8", "eol-mds-subscription", "eol-mds-nx-os-8x",
      "sophos-partner-news-endpoint-refresh", "cp-harmony-email-protect-retirement", "cp-iot-protect-admin-intro", "fortinet-fortimail", "fortinet-fortimail-hardware-docs",
    ];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2026-12-27");
  });
});
describe("rotina de catálogo de 28/12/2026", () => {
  const model = (familyId: string, m: string) => {
    const h = getPack(familyId)?.hardware?.find((x) => x.model === m);
    if (!h) throw new Error(`${familyId}/${m} não encontrado`);
    return h;
  };
  const rule = (familyId: string, name: string) => getPack(familyId)?.rules.find((r) => r.name === name);
  const rec = (sku: string) => resolveItems([item(sku, 1)])[0].record;

  it("Umbrella: pacotes antigos do EOL15688 e Reserved IP do EOL15507 com substitutos", () => {
    expect(rec("UMBRELLA-SUB")).toMatchObject({ familyId: "cisco-umbrella", legacy: { replacedBy: "UMB-SEC-SUB" }, status: "validated" });
    expect(rec("UMB-PROFESSIONAL")).toMatchObject({ tierId: "dns-ess", legacy: { replacedBy: "UMB-DNS-ESS-K9" } });
    expect(rec("UMB-INSIGHTS-K9")).toMatchObject({ tierId: "dns-adv", legacy: { replacedBy: "UMB-DNS-ADV-K9" } });
    expect(rec("UMB-RESERVED-IP")?.legacy?.replacedBy).toBe("UMB-RESERVED-IP-R");
    expect(rule("cisco-umbrella", "Pacotes antigos do Umbrella fora de venda")?.description).toContain("30/09/2030");
  });

  it("Secure Endpoint: Private Cloud 3000 fora de venda desde 30/10/2023, substituto SEPC4000", () => {
    expect(model("cisco-secure-endpoint", "AMPPC3000").lifecycle).toMatchObject({ announcedAt: "2023-05-15", endOfSaleAt: "2023-10-30", lastRenewalAt: "2028-01-25", endOfSupportAt: "2028-10-31", status: "validated" });
    expect(model("cisco-secure-endpoint", "AMPPC3000").successors![0]).toMatchObject({ model: "SEPC4000", status: "validated" });
    expect(rec("AMPPC3000-K9")?.model).toBe("AMPPC3000");
    model("cisco-secure-endpoint", "SEPC4000");
  });

  it("Secure Email: Mailbox Defense, bundles antigos e Phishing Defense", () => {
    expect(rec("CMD-SEC-SUB")).toMatchObject({ familyId: "cisco-secure-email", legacy: { replacedBy: "ETD-SEC-SUB" } });
    expect(rec("EMAIL-SEC-SUB")?.legacy?.replacedBy).toBe("CSEMAIL-SEC-SUB");
    expect(rec("L-CES-SUB")?.legacy?.replacedBy).toBe("CSEMAIL-SEC-SUB");
    expect(rule("cisco-secure-email", "Phishing Defense sem renovação")?.description).toContain("ETD-ESS-LIC");
  });

  it("Secure Client: faixas -10/-11, VPN Only perpétuo e regras do guia de pedidos", () => {
    expect(rec("L-AC-APX-5Y-11")).toMatchObject({ familyId: "cisco-secure-client", tierId: "prem", termMonths: 60 });
    expect(rec("L-AC-VPNO-50=")).toMatchObject({ familyId: "cisco-secure-client", tierId: "vpn" });
    expect(rec("L-AC-PLS-3Y-S3")).toMatchObject({ tierId: "adv", termMonths: 36 });
    expect(rule("cisco-secure-client", "Mínimo de 25 usuários e prazo de 12 a 60 meses")).toBeDefined();
  });

  it("Webex: Training/Support Center, Calling SP e Flex 3.0 Education; WCCE e Spaces Connector", () => {
    expect(rec("A-FLEX-3-EDU")?.legacy?.replacedBy).toBe("A-FLEX-3");
    expect(rec("A-WORK-SPCALL-U")).toMatchObject({ familyId: "cisco-webex", legacy: { replacedBy: "A-WORK-CALL-U" } });
    expect(rule("cisco-webex", "Training Center e Support Center encerrados")?.description).toContain("31/03/2026");
    expect(rule("cisco-webex-cc", "Add-ons do Webex Contact Center Enterprise encerrados")?.description).toContain("31/01/2026");
    expect(rule("cisco-spaces", "Connector 2.x sem suporte")?.description).toContain("Connector 3");
  });

  it("Serviços e ThousandEyes: Solution Support fora de venda e ciclo dos Enterprise Agents", () => {
    const r = rule("cisco-services", "Solution Support e serviços legados fora de venda");
    expect(r?.description).toContain("25/07/2026");
    expect(r?.description).toContain("Cisco Support - Standard");
    expect(rule("cisco-thousandeyes", "Sistema operacional dos Enterprise Agents")?.description).toContain("30/04/2027");
    expect(rule("cisco-thousandeyes", "Serviço AS-F ThousandEyes IICV fora de venda")?.description).toContain("20/04/2026");
  });

  it("FortiAuthenticator Cloud sem MFA incluso desde 01/12/2025", () => {
    expect(getPack("fortinet-fortiauthenticator")?.rules.find((r) => r.id === "FAC-05")?.description).toContain("01/12/2025");
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = [
      "eol-umbrella-legacy-offers", "eol-umbrella-reserved-ip", "cisco-security-cloud-eos-list", "eol-secure-endpoint-private-cloud-3000",
      "eol-secure-cloud-mailbox-defense", "eol-email-bundles-email-sec-sub", "eol-secure-email-phishing-defense", "cisco-secure-client-og",
      "eol-spaces-connector-2x", "cisco-spaces-series-support", "eol-webex-calling-sp-offer", "cisco-webex-calling-eos-list",
      "eol-webex-training-center", "eol-webex-support-center", "eol-flex3-education-offer", "eol-wcce-addons-select-skus", "cisco-flex-eos-list-2812",
      "thousandeyes-enterprise-agent-lifecycle", "eol-as-f-thousandeyes-iicv", "eol-cisco-legacy-service-offers", "cisco-services-eos-list",
      "fortinet-fac-cloud-licensing-update",
    ];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2026-12-28");
  });
});

describe("rotina de catálogo de 29/12/2026", () => {
  const rule = (familyId: string, name: string) => getPack(familyId)?.rules.find((r) => r.name === name);

  it("Cortex XSIAM: QRadar SaaS fora de vida, com migração para o XSIAM", () => {
    const r = rule("paloalto-cortex-xsiam", "QRadar SaaS fora de vida");
    expect(r?.description).toContain("14/04/2026");
    expect(r?.description).toContain("31/08/2026");
    expect(r?.sourceIds).toContain("pan-eos-qradar-saas");
  });

  it("Cortex Cloud: unidades do workload protegido e transbordo só de Posture para Runtime", () => {
    expect(rule("paloalto-cortex-cloud", "Workload protegido")?.description).toContain("4 usuários SaaS");
    expect(rule("paloalto-cortex-cloud", "Add-ons e transbordo")?.description).toContain("só de Posture para Runtime");
  });

  it("FortiClient e FortiEDR: migração para o FortiEndpoint e SKUs dos bundles", () => {
    const fct = getPack("fortinet-forticlient")!.rules.find((r) => r.id === "FCT-04");
    expect(fct?.description).toContain("só em nuvem");
    expect(fct?.description).toContain("co-term");
    const edr = getPack("fortinet-fortiedr")!.rules.find((r) => r.id === "FEDR-04");
    expect(edr?.description).toContain("FEDR1-350");
    expect(edr?.description).toContain("FEDR1-597");
  });

  it("FortiCamera e FortiFlex: SKUs do guia de pedidos", () => {
    expect(rule("fortinet-forticamera", "Câmeras de nuvem com SKU próprio")?.description).toContain("FC1-10-FCCLD-518-01-DD");
    expect(rule("fortinet-fortiflex", "SKUs dos programas")?.description).toContain("FC-10-ELAVS-221-02-12");
  });

  it("HPE Aruba SSE: SKU configurável S0H30AAS e Customer Success Package", () => {
    const r = rule("hpe-aruba-sse", "SKU configurável e suporte");
    expect(r?.description).toContain("S0H30AAS");
    expect(r?.description).toContain("Premier");
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = ["pan-eos-qradar-saas", "pan-cortex-cloud-license-plans-2912", "fortinet-fortiendpoint-ai-blog", "fortinet-fortiedr", "fortinet-fortiflex", "juniper-secure-edge"];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2026-12-29");
  });
});

describe("rotina de catálogo de 30/12/2026", () => {
  const model = (familyId: string, m: string) => {
    const h = getPack(familyId)?.hardware?.find((x) => x.model === m);
    if (!h) throw new Error(`${familyId}/${m} não encontrado`);
    return h;
  };
  const rule = (familyId: string, name: string) => getPack(familyId)?.rules.find((r) => r.name === name);

  it("WatchGuard Wi-Fi: APs Wi-Fi 5 com fim de vida em 31/12/2026 e substitutos validados", () => {
    expect(model("watchguard-wifi", "AP125").lifecycle).toMatchObject({ endOfSaleAt: "2022-03-01", endOfSupportAt: "2026-12-31", status: "validated" });
    expect(model("watchguard-wifi", "AP225W").lifecycle).toMatchObject({ endOfSaleAt: "2022-05-01", endOfSupportAt: "2026-12-31" });
    expect(model("watchguard-wifi", "AP325").lifecycle).toMatchObject({ endOfSaleAt: "2022-07-01", endOfSupportAt: "2026-12-31" });
    expect(model("watchguard-wifi", "AP327X").lifecycle).toMatchObject({ endOfSaleAt: "2022-05-01", endOfSupportAt: "2026-12-31" });
    expect(model("watchguard-wifi", "AP125").successors![0]).toMatchObject({ model: "AP130", status: "validated" });
    expect(model("watchguard-wifi", "AP225W").successors![0]).toMatchObject({ model: "AP130", status: "validated" });
    expect(model("watchguard-wifi", "AP325").successors!.map((s) => s.model)).toEqual(["AP330", "AP340"]);
    expect(model("watchguard-wifi", "AP327X").successors![0]).toMatchObject({ model: "AP332CR", status: "validated" });
    expect(model("watchguard-wifi", "AP340").lifecycle?.endOfSaleAt).toBeUndefined();
  });

  it("WatchGuard Wi-Fi: AP230W sai de venda em 31/12/2026", () => {
    expect(model("watchguard-wifi", "AP230W").lifecycle).toMatchObject({ endOfSaleAt: "2026-12-31", endOfSupportAt: "2032-06-30", status: "validated" });
    expect(model("watchguard-wifi", "AP230W").successors![0]).toMatchObject({ model: "AP130", status: "validated" });
    expect(rule("watchguard-wifi", "Fim de vida dos APs Wi-Fi 5")?.description).toContain("Fireware v2027.1");
    expect(rule("watchguard-wifi", "Licenças legadas de Wi-Fi 5")?.description).toContain("Basic Wi-Fi");
  });

  it("WatchGuard Wi-Fi: reconhece modelos com sufixo W e X", () => {
    const rows = resolveItems(["AP225W", "AP327X", "AP230W", "AP332CR"].map((s) => item(s, 1)));
    const map = Object.fromEntries(rows.map((r) => [r.effectiveSku, `${r.familyId}|${r.model ?? ""}`]));
    expect(map["AP225W"]).toBe("watchguard-wifi|AP225W");
    expect(map["AP327X"]).toBe("watchguard-wifi|AP327X");
    expect(map["AP230W"]).toBe("watchguard-wifi|AP230W");
    expect(map["AP332CR"]).toBe("watchguard-wifi|AP332CR");
  });

  it("Cisco Nexus: N9K-C92348GC-X pelo EOL15575 e NX-OS 9.3(16) fora de venda", () => {
    expect(model("cisco-nexus-dcn", "N9K-C92348GC-X").lifecycle).toMatchObject({ announcedAt: "2025-03-03", endOfSaleAt: "2025-09-01", lastRenewalAt: "2029-11-27", endOfSupportAt: "2030-08-31", status: "validated" });
    expect(model("cisco-nexus-dcn", "N9K-C92348GC-X").successors![0]).toMatchObject({ model: "N9K-C92348GC-FX3", status: "validated" });
    expect(model("cisco-nexus-dcn", "N9K-C92348GC-FX3").lifecycle?.endOfSaleAt).toBeUndefined();
    expect(rule("cisco-nexus-dcn", "NX-OS 9.3(16) fora de venda")?.description).toContain("31/12/2027");
  });

  it("Check Point SASE: pacotes do serviço gerenciado registrados sem trocar os níveis", () => {
    const p = getPack("checkpoint-harmony-sase")!;
    expect(p.tiers.map((t) => t.name)).toEqual(["Essentials", "Premium", "Enterprise"]);
    expect(p.notes?.some((n) => n.includes("Complete"))).toBe(true);
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = ["wg-wifi-eol-3012", "wg-wifi5-eol-blog", "wg-ap-license-expiration", "eol-n9k-c92348gc-x", "eol-nxos-9-3-16", "cisco-nexus-9000-series-support", "cisco-nexus-92348gc-x-model", "cp-managed-harmony-sase", "sophos-product-lifecycle-content"];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2026-12-30");
  });
});

describe("rotina de catálogo de 31/12/2026", () => {
  const model = (familyId: string, name: string) => getPack(familyId)!.hardware!.find((h) => h.model === name)!;

  it("Palo Alto: série PA-5500 completa e demais modelos da quinta geração, sem part number inventado", () => {
    const pack = getPack("paloalto-ngfw")!;
    for (const m of ["PA-5510", "PA-5520", "PA-5530", "PA-5540", "PA-5550", "PA-5560", "PA-5570", "PA-5580"]) {
      const h = model("paloalto-ngfw", m);
      expect(h, m).toBeDefined();
      expect(h.skus, m).toEqual([]);
      expect(h.lifecycle?.endOfSaleAt, m).toBeUndefined();
      expect(h.lifecycle?.sourceIds, m).toContain("pan-pa5500-hw-reference");
    }
    expect(model("paloalto-ngfw", "PA-5510").description).toContain("12.2.4");
    expect(model("paloalto-ngfw", "PA-5580").description).toContain("12.1.2");
    for (const m of ["PA-1510-POE", "PA-1520-POE", "PA-1530-POE", "PA-52R-5G", "PA-54R-POE", "PA-54R-POE-D-5G", "PA-56R-POE-5G"]) {
      expect(model("paloalto-ngfw", m)?.lifecycle?.sourceIds, m).toEqual(["pan-5thgen-hw-blog"]);
    }
    expect(pack.skus.some((s) => /^PAN-PA-55\d0$/.test(s.sku))).toBe(false);
    expect(pack.rules.find((r) => r.id === "PAN-05")?.description).toContain("PA-5510");
  });

  it("Palo Alto: PA-5450 segue fora de venda com a série PA-5500 indicada, sem modelo exato validado", () => {
    expect(model("paloalto-ngfw", "PA-5450").lifecycle).toMatchObject({ endOfSaleAt: "2026-11-22", endOfSupportAt: "2031-11-21" });
    const s = model("paloalto-ngfw", "PA-5450").successors![0];
    expect(s.status).toBe("draft");
    expect(s.note).toContain("PA-5500");
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = ["pan-pa5500-hw-reference", "pan-5thgen-hw-blog"];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2026-12-31");
  });
});

describe("rotina de catálogo de 01/01/2027", () => {
  const model = (familyId: string, name: string) => {
    const h = getPack(familyId)?.hardware?.find((x) => x.model === name);
    if (!h) throw new Error(`${familyId}/${name} não encontrado`);
    return h;
  };
  const rule = (familyId: string, id: string) => getPack(familyId)?.rules.find((r) => r.id === id);

  it("Catalyst 9800-L: fim de venda anunciado em 18/12/2026 (EOL15987), migração para CW9800L", () => {
    expect(model("cisco-wlc", "C9800-L").lifecycle).toMatchObject({ announcedAt: "2026-12-18", endOfSaleAt: "2027-06-30", lastRenewalAt: "2031-09-30", endOfSupportAt: "2032-06-30", status: "validated", sourceIds: ["eol-c9800-l"] });
    expect(model("cisco-wlc", "C9800-L").successors).toEqual([expect.objectContaining({ model: "CW9800L", sku: "CW9800L", status: "validated" })]);
  });

  it("Catalyst 9800-40 e 9800-80: fora de venda desde 31/12/2025 (EOL15034), substitutos CW9800M e CW9800H1/H2", () => {
    const common = { announcedAt: "2025-01-09", endOfSaleAt: "2025-12-31", lastRenewalAt: "2030-03-31", endOfSupportAt: "2030-12-31", status: "validated" };
    expect(model("cisco-wlc", "C9800-40").lifecycle).toMatchObject(common);
    expect(model("cisco-wlc", "C9800-80").lifecycle).toMatchObject(common);
    expect(model("cisco-wlc", "C9800-40").successors!.map((s) => s.sku)).toEqual(["CW9800M"]);
    expect(model("cisco-wlc", "C9800-80").successors!.map((s) => s.sku)).toEqual(["CW9800H1", "CW9800H2"]);
    expect(model("cisco-wlc", "C9800-CL").lifecycle?.endOfSaleAt).toBeUndefined();
    for (const m of ["CW9800L", "CW9800M", "CW9800H1", "CW9800H2"]) {
      expect(resolveItems([item(m, 1)])[0].record, m).toMatchObject({ familyId: "cisco-wlc", model: m });
      expect(model("cisco-wlc", m).lifecycle?.endOfSaleAt, m).toBeUndefined();
    }
    expect(rule("cisco-wlc", "WLC-02")?.description).toContain("17.14.1");
  });

  it("C9800-40 numa renovação de 5 anos passa do fim de suporte", () => {
    const r = runAnalysis(input([item("C9800-40-K9", 2)], [], { termMonths: 60 }));
    const f = r.families.find((x) => x.familyId === "cisco-wlc")!.findings.find((x) => x.key === "cisco-wlc:LIFE:C9800-40")!;
    expect(f.verdict).toBe("RENEWAL_RESTRICTED");
  });

  it("Catalyst 9117: aviso EOL13598, fora de suporte desde 30/04/2026, substituto C9130AXI", () => {
    expect(model("cisco-catalyst-wireless", "C9117").lifecycle).toMatchObject({ announcedAt: "2020-10-30", endOfSaleAt: "2021-04-30", lastRenewalAt: "2025-07-26", endOfSupportAt: "2026-04-30", status: "validated", sourceIds: ["eol-c9117"] });
    expect(model("cisco-catalyst-wireless", "C9117").successors![0]).toMatchObject({ model: "C9130", sku: "C9130AXI-E", status: "validated" });
    const r = runAnalysis(input([item("C9117AXI-E", 10)]));
    const f = r.families.find((x) => x.familyId === "cisco-catalyst-wireless")!.findings.find((x) => x.key === "cisco-catalyst-wireless:LIFE:C9117")!;
    expect(f.verdict).toBe("END_OF_SUPPORT");
  });

  it("Catalyst 1000: série inteira fora de venda (EOL15390), suporte até 30/04/2030, substitutos C1300", () => {
    expect(model("cisco-catalyst-switching", "C1000").lifecycle).toMatchObject({ announcedAt: "2024-04-30", endOfSaleAt: "2025-04-30", lastRenewalAt: "2029-07-29", endOfSupportAt: "2030-04-30", status: "validated" });
    expect(model("cisco-catalyst-switching", "C1000").successors!.map((s) => s.sku)).toEqual(["C1300-24T-4G", "C1300-48P-4G"]);
    expect(resolveItems([item("C1000-8T-2G-L", 1)])[0].record?.sourceIds).toEqual(["eol-c1000-series"]);
  });

  it("FMC: datas de fim de suporte dos avisos EOL13091, EOL15179, EOL15909 e EOL14868", () => {
    expect(model("cisco-fmc", "FMC1000").lifecycle).toMatchObject({ endOfSaleAt: "2019-07-12", lastRenewalAt: "2023-10-07", endOfSupportAt: "2024-07-31" });
    expect(model("cisco-fmc", "FMC2600").lifecycle).toMatchObject({ endOfSaleAt: "2023-11-30", lastRenewalAt: "2028-03-01", endOfSupportAt: "2028-11-30" });
    expect(model("cisco-fmc", "FMC4700").lifecycle).toMatchObject({ endOfSaleAt: "2026-12-20", lastRenewalAt: "2031-03-20", endOfSupportAt: "2031-12-31" });
    expect(model("cisco-fmc", "FMCV-CLASSIC").lifecycle).toMatchObject({ endOfSaleAt: "2023-04-19", endOfSupportAt: "2025-04-30", status: "validated" });
    for (const m of ["FMC1800", "FMC2800", "FMC4800"]) expect(model("cisco-fmc", m).lifecycle?.endOfSaleAt, m).toBeUndefined();
  });

  it("Fabric Interconnects: 6200 fora de suporte, 6332 até 31/10/2028, 6324 até 31/12/2030 com FI 9108 100G", () => {
    expect(model("cisco-ucs-fabric", "FI-6248UP").lifecycle).toMatchObject({ endOfSaleAt: "2019-05-31", endOfSupportAt: "2024-05-31", status: "validated" });
    expect(model("cisco-ucs-fabric", "FI-6296UP").successors![0]).toMatchObject({ sku: "UCS-FI-6454", status: "validated" });
    expect(model("cisco-ucs-fabric", "FI-6332-16UP").lifecycle).toMatchObject({ endOfSaleAt: "2023-10-30", lastRenewalAt: "2028-01-25", endOfSupportAt: "2028-10-31" });
    expect(model("cisco-ucs-fabric", "FI-6332").successors![0].sku).toBe("UCS-FI-6536-D-U");
    expect(model("cisco-ucs-fabric", "FI-6324").lifecycle).toMatchObject({ announcedAt: "2024-10-31", endOfSaleAt: "2025-01-30", lastRenewalAt: "2029-04-27", endOfSupportAt: "2030-12-31", status: "validated" });
    expect(model("cisco-ucs-fabric", "FI-6324").successors![0]).toMatchObject({ model: "FI-9108-100G", sku: "UCSX-S9108-100G", status: "validated" });
    expect(resolveItems([item("UCS-FI-M-6324", 2)])[0].record).toMatchObject({ familyId: "cisco-ucs-fabric", model: "FI-6324" });
  });

  it("HyperFlex: M5 com datas do EOL15062; HX220c e HX240c M6 pelo EOL15369, sem fim de suporte inventado", () => {
    const m5 = { announcedAt: "2023-05-01", endOfSaleAt: "2023-10-30", lastRenewalAt: "2028-01-25", endOfSupportAt: "2028-10-31", status: "validated" };
    expect(model("cisco-hyperflex", "HX220C-M5").lifecycle).toMatchObject(m5);
    expect(model("cisco-hyperflex", "HX240C-M5").lifecycle).toMatchObject(m5);
    expect(model("cisco-hyperflex", "HX-COMPUTE-M5").lifecycle).toMatchObject({ endOfSupportAt: "2028-10-31" });
    for (const m of ["HX220C-M6", "HX240C-M6"]) {
      const l = model("cisco-hyperflex", m).lifecycle!;
      expect(l, m).toMatchObject({ announcedAt: "2024-04-04", endOfSaleAt: "2024-04-04", sourceIds: ["eol-hx-m6-intel"] });
      expect(l.endOfSupportAt, m).toBeUndefined();
    }
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = ["eol-c9800-40-80", "eol-c9800-l", "c9800-eol-listing", "eol-c9117", "eol-c1000-series", "eol-c1000-select", "eol-fmc-1000", "eol-fmc-1600", "eol-fmc-1700", "eol-fmcv-classic", "eol-ucs-fi-6200", "eol-ucs-fi-6332", "eol-ucs-fi-6324", "ucs-6300-eol-listing", "eol-hx-m5", "eol-hx-compute-m5", "eol-hx-m6", "eol-hx-m6-intel", "duo-editions"];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2027-01-01");
  });
});

describe("rotina de catálogo de 02/01/2027", () => {
  const model = (familyId: string, name: string) => {
    const h = getPack(familyId)?.hardware?.find((x) => x.model === name);
    if (!h) throw new Error(`${familyId}/${name} não encontrado`);
    return h;
  };
  const lifeFinding = (sku: string, key: string) => {
    const r = runAnalysis(input([item(sku, 2)]));
    return r.families.find((x) => x.familyId === "cisco-telepresence")!.findings.find((x) => x.key === `cisco-telepresence:LIFE:${key}`)!;
  };

  it("MX300 G2: aviso EOL12128 completo, fim de suporte em 31/05/2023", () => {
    expect(model("cisco-telepresence", "MX300-G2").lifecycle).toMatchObject({ announcedAt: "2017-11-01", endOfSaleAt: "2018-05-02", lastRenewalAt: "2022-07-28", endOfSupportAt: "2023-05-31", status: "validated", sourceIds: ["eol-mx300g2"] });
    expect(model("cisco-telepresence", "MX300-G2").successors![0]).toMatchObject({ model: "BOARD-PRO-55-G2", sku: "CS-BRDP55-K9", status: "validated" });
    expect(lifeFinding("CTS-MX300-K9", "MX300-G2").verdict).toBe("END_OF_SUPPORT");
  });

  it("MX700 e MX800: aviso EOL12745, fim de suporte em 31/03/2024, substitutos do aviso", () => {
    for (const m of ["MX700", "MX800"]) {
      expect(model("cisco-telepresence", m).lifecycle, m).toMatchObject({ announcedAt: "2018-10-01", endOfSaleAt: "2019-04-01", lastRenewalAt: "2023-06-27", endOfSupportAt: "2024-03-31", status: "validated", sourceIds: ["eol-mx700d-mx800"] });
    }
    expect(model("cisco-telepresence", "MX700").successors![0]).toMatchObject({ sku: "CS-ROOM55D-K9", status: "validated" });
    expect(model("cisco-telepresence", "MX800").successors![0]).toMatchObject({ sku: "CS-ROOM70DG2-M-K9", status: "validated" });
    expect(resolveItems([item("CTS-MX700D-2CAM-K9", 1)])[0].record?.sourceIds).toEqual(["eol-mx700d-mx800"]);
    expect(lifeFinding("CS-MX800S-2CAM-K9", "MX800").verdict).toBe("END_OF_SUPPORT");
  });

  it("SX10 e SX80: avisos EOL12999 e EOL13000 com datas e substitutos", () => {
    expect(model("cisco-telepresence", "SX10").lifecycle).toMatchObject({ announcedAt: "2019-07-30", endOfSaleAt: "2020-01-28", lastRenewalAt: "2024-04-24", endOfSupportAt: "2025-01-31", status: "validated", sourceIds: ["eol-sx10"] });
    expect(model("cisco-telepresence", "SX10").successors![0]).toMatchObject({ model: "ROOM-KIT-MINI", sku: "CS-KIT-MINI-K9", status: "validated" });
    expect(model("cisco-telepresence", "SX80").lifecycle).toMatchObject({ announcedAt: "2019-04-30", endOfSaleAt: "2019-10-29", lastRenewalAt: "2024-01-24", endOfSupportAt: "2024-10-31", status: "validated", sourceIds: ["eol-sx80"] });
    expect(model("cisco-telepresence", "SX80").successors![0]).toMatchObject({ model: "ROOM-KIT-PRO", sku: "CS-KITPRO-K9", status: "validated" });
    expect(lifeFinding("CTS-SX10N-K9", "SX10").verdict).toBe("END_OF_SUPPORT");
    expect(model("cisco-telepresence", "SX20").lifecycle?.endOfSupportAt).toBeUndefined();
  });

  it("IX5000: aviso EOL13226, fim de suporte em 31/10/2024, sem substituto", () => {
    expect(model("cisco-telepresence", "IX5000").lifecycle).toMatchObject({ announcedAt: "2019-10-25", endOfSaleAt: "2019-10-25", lastRenewalAt: "2024-01-20", endOfSupportAt: "2024-10-31", status: "validated", sourceIds: ["eol-ix5000"] });
    expect(model("cisco-telepresence", "IX5000").successors ?? []).toEqual([]);
  });

  it("fontes conferidas hoje têm data de consulta", () => {
    const ids = ["eol-mx300g2", "eol-mx700d-mx800", "eol-sx10", "eol-sx80", "eol-ix5000"];
    const all = PACKS.flatMap((p) => p.sources);
    for (const id of ids) expect(all.find((s) => s.id === id)?.accessedAt, id).toBe("2027-01-02");
    expect(getPack("cisco-telepresence")!.sources.map((s) => s.id)).toEqual(expect.arrayContaining(ids));
  });
});
