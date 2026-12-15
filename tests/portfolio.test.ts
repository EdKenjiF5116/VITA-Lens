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
    expect(["END_OF_SALE", "END_OF_SUPPORT", "EOS_ANNOUNCED"]).toContain(life.verdict);
  });

  it("linhas Cisco Secure Firewall e Cisco UCS agrupam as famílias", () => {
    expect(lineFamilies("cisco-secure-firewall").map((p) => p.id).sort()).toEqual(["cisco-fmc", "cisco-secure-firewall"]);
    expect(lineFamilies("cisco-ucs").map((p) => p.id).sort()).toEqual(["cisco-hyperflex", "cisco-ucs-fabric", "cisco-ucs-intersight"]);
    expect(PACKS.length).toBeGreaterThanOrEqual(135);
  });
});
