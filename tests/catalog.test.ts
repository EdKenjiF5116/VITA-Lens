import { describe, expect, it } from "vitest";
import type { AnalysisInput, AnalysisItem, Answer } from "@/domain/types";
import { PACKS, findSource, lookupSku, normalizeSku } from "@/packs";
import { runAnalysis } from "@/engine/run";
import { resolveItems } from "@/engine/match";

/**
 * Consistência do catálogo inteiro. Vale para todo pacote novo:
 * fontes citadas existem, SKUs não colidem entre pacotes e o SKU de
 * renovação que o pacote sugere é reconhecido pelo próprio catálogo.
 */

const recognize = (sku: string) => lookupSku(sku) ?? PACKS.map((p) => p.parseSku?.(sku)).find(Boolean) ?? undefined;

describe("catálogo: consistência de todos os pacotes", () => {
  it("ids de pacote únicos", () => {
    const ids = PACKS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const pack of PACKS) {
    describe(pack.name, () => {
      it("fontes citadas existem", () => {
        const cited = new Set<string>();
        for (const s of pack.skus) s.sourceIds.forEach((x) => cited.add(x));
        for (const f of pack.features) f.sourceIds.forEach((x) => cited.add(x));
        for (const r of pack.rules) r.sourceIds.forEach((x) => cited.add(x));
        for (const h of pack.hardware) h.lifecycle?.sourceIds.forEach((x) => cited.add(x));
        const missing = [...cited].filter((id) => !findSource(id));
        expect(missing).toEqual([]);
      });

      it("modelos de hardware únicos e com SKU no catálogo", () => {
        const models = pack.hardware.map((h) => h.model);
        expect(new Set(models).size).toBe(models.length);
        for (const h of pack.hardware) for (const sku of h.skus) expect(lookupSku(sku)?.familyId, `${sku}`).toBe(pack.id);
      });

      it("datas de ciclo de vida em ordem", () => {
        for (const h of pack.hardware) {
          const l = h.lifecycle;
          if (!l) continue;
          if (l.announcedAt && l.endOfSaleAt) expect(l.announcedAt <= l.endOfSaleAt, h.model).toBe(true);
          if (l.endOfSaleAt && l.endOfSupportAt) expect(l.endOfSaleAt <= l.endOfSupportAt, h.model).toBe(true);
        }
      });

      it("SKU de renovação sugerido é reconhecido como licença da mesma família", () => {
        const models: (string | undefined)[] = pack.metric === "HARDWARE_ATTACHED" ? pack.hardware.map((h) => h.model) : [undefined];
        for (const tier of pack.tiers) {
          for (const term of pack.supportedTerms) {
            for (const model of models) {
              const sku = pack.renewalSku({ tierId: tier.id, termMonths: term, model });
              if (!sku) continue;
              const rec = recognize(sku);
              expect(rec, `${pack.id} ${model ?? ""} ${tier.id} ${term}: ${sku}`).toBeTruthy();
              expect(rec!.familyId, sku).toBe(pack.id);
              if (model) expect(rec!.model, sku).toBe(model);
            }
          }
        }
      });
    });
  }

  it("nenhum SKU do catálogo aparece em dois pacotes", () => {
    const owner = new Map<string, string>();
    const clash: string[] = [];
    for (const p of PACKS)
      for (const r of p.skus)
        for (const s of [r.sku, ...(r.aliases ?? [])]) {
          const k = normalizeSku(s);
          const prev = owner.get(k);
          if (prev && prev !== p.id) clash.push(`${k}: ${prev} x ${p.id}`);
          owner.set(k, p.id);
        }
    expect(clash).toEqual([]);
  });
});

/* ---------- Cenários Meraki ---------- */

const TODAY = "2026-12-07";
let seq = 0;
const item = (rawSku: string, quantity: number, extra: Partial<AnalysisItem> = {}): AnalysisItem => ({ id: `c${++seq}`, rawSku, quantity, source: "manual", ...extra });
const ans = (familyId: string, questionKey: string, value: unknown, extra: Partial<Answer> = {}): Answer => ({ familyId, questionKey, value: typeof value === "string" ? value : JSON.stringify(value), origin: "declared", ...extra });
const input = (items: AnalysisItem[], answers: Answer[] = [], extra: Partial<AnalysisInput> = {}): AnalysisInput => ({ id: "c1", renewalDate: "2027-02-01", termMonths: 36, declaredFamilies: [], items, answers, reviews: {}, prices: {}, today: TODAY, ...extra });
const fam = (r: ReturnType<typeof runAnalysis>, id: string) => r.families.find((f) => f.familyId === id)!;

describe("Meraki: reconhecimento de SKUs", () => {
  it("reconhece hardware e licenças de MX, Z, MS, MV, MT e MG", () => {
    const rows = resolveItems([
      item("MX68-HW", 1),
      item("LIC-MX68-SEC-1YR", 1),
      item("LIC-MX85-SDW-3Y", 1),
      item("Z4C-HW-WW", 1),
      item("LIC-Z4-SEC-3Y", 1),
      item("LIC-VMX-M-ENT-5Y", 1),
      item("MS225-48FP-HW", 1),
      item("LIC-MS225-48FP-5YR", 1),
      item("MS130-24P-HW", 1),
      item("LIC-MS130-24A-3Y", 1),
      item("C9300-48UXM-M", 1),
      item("LIC-C9300-48E-5Y", 1),
      item("MV72-HW", 1),
      item("LIC-MV-5YR", 1),
      item("LIC-MV-CA30-3Y", 1),
      item("MT10-HW", 1),
      item("LIC-MT-3Y", 1),
      item("MG21E-HW-WW", 1),
      item("LIC-MG21-ENT-3Y", 1),
    ]);
    const map = Object.fromEntries(rows.map((r) => [r.effectiveSku, `${r.familyId}|${r.model ?? ""}|${r.record?.tierId ?? ""}`]));
    expect(map["MX68-HW"]).toBe("cisco-meraki-mx|MX68|");
    expect(map["LIC-MX68-SEC-1YR"]).toBe("cisco-meraki-mx|MX68|sec");
    expect(map["LIC-MX85-SDW-3Y"]).toBe("cisco-meraki-mx|MX85|sdw");
    expect(map["Z4C-HW-WW"]).toBe("cisco-meraki-mx|Z4|");
    expect(map["LIC-Z4-SEC-3Y"]).toBe("cisco-meraki-mx|Z4|sec");
    expect(map["LIC-VMX-M-ENT-5Y"]).toBe("cisco-meraki-mx|VMX-M|ent");
    expect(map["LIC-MS225-48FP-5YR"]).toBe("cisco-meraki-ms|MS225-48FP|ent");
    expect(map["MS130-24P-HW"]).toBe("cisco-meraki-ms|MS130-24|");
    expect(map["LIC-MS130-24A-3Y"]).toBe("cisco-meraki-ms|MS130-24|adv");
    expect(map["C9300-48UXM-M"]).toBe("cisco-meraki-ms|C9300-48|");
    expect(map["LIC-C9300-48E-5Y"]).toBe("cisco-meraki-ms|C9300-48|ent");
    expect(map["LIC-MV-5YR"]).toBe("cisco-meraki-mv||ent");
    expect(map["LIC-MV-CA30-3Y"]).toBe("cisco-meraki-mv||");
    expect(map["LIC-MT-3Y"]).toBe("cisco-meraki-mt||ent");
    expect(map["MG21E-HW-WW"]).toBe("cisco-meraki-mg|MG21|");
    expect(map["LIC-MG21-ENT-3Y"]).toBe("cisco-meraki-mg|MG21|ent");
    expect(rows.every((r) => r.status === "recognized" || r.status === "partial")).toBe(true);
  });
});

describe("Meraki MX", () => {
  it("warm spare: par em HA usa uma licença, MX84 fora de suporte vai para MX85", () => {
    const r = runAnalysis(
      input(
        [item("MX84-HW", 2), item("LIC-MX84-SEC-3YR", 2, { endDate: "2027-02-01" })],
        [ans("cisco-meraki-mx", "units.active", "1", { model: "MX84" }), ans("cisco-meraki-mx", "units.ha_secondary", "1", { model: "MX84" })],
      ),
    );
    const f = fam(r, "cisco-meraki-mx");
    const qty = f.findings.find((x) => x.rule.id === "QTY-02")!;
    expect(qty.verdict).toBe("POSSIBLE_SURPLUS");
    expect(qty.effect).toMatchObject({ kind: "quantity", required: 1 });
    expect(f.findings.find((x) => x.key === "cisco-meraki-mx:LIFE:MX84")?.verdict).toBe("END_OF_SUPPORT");
    const ref = r.scenarios.find((s) => s.id === "refresh")!;
    expect(ref.lines.some((l) => l.sku === "MX85-HW")).toBe(true);
    expect(ref.lines.some((l) => l.sku === "LIC-MX85-SEC-3Y")).toBe(true);
  });

  it("edições diferentes de MX na mesma lista viram inconsistência", () => {
    const r = runAnalysis(input([item("MX68-HW", 2), item("LIC-MX68-ENT-3YR", 1), item("LIC-MX68-SEC-3YR", 1)]));
    expect(fam(r, "cisco-meraki-mx").findings.some((x) => x.rule.id === "MX-02")).toBe(true);
  });

  it("renova MX68 Advanced Security pelo SKU do modelo", () => {
    const r = runAnalysis(input([item("MX68-HW", 3), item("LIC-MX68-SEC-1YR", 3)], [ans("cisco-meraki-mx", "units.active", "3", { model: "MX68" })], { termMonths: 60 }));
    const eq = r.scenarios.find((s) => s.id === "equivalent")!;
    expect(eq.lines.map((l) => `${l.quantity} ${l.sku}`)).toContain("3 LIC-MX68-SEC-5Y");
  });
});

describe("Meraki MS", () => {
  it("MS120: renovação de 5 anos passa do fim de suporte e o refresh usa o sucessor oficial MS130", () => {
    const r = runAnalysis(input([item("MS120-24P-HW", 4), item("LIC-MS120-24P-3YR", 4)], [ans("cisco-meraki-ms", "units.active", "4", { model: "MS120-24P" })], { termMonths: 60 }));
    const f = fam(r, "cisco-meraki-ms");
    expect(f.findings.find((x) => x.rule.id === "QTY-02")?.verdict).toBe("ADEQUATE");
    const ref = r.scenarios.find((s) => s.id === "refresh")!;
    expect(ref.lines.some((l) => l.sku === "MS130-24P-HW" && l.quantity === 4)).toBe(true);
    expect(ref.lines.some((l) => l.sku === "LIC-MS130-24-5Y" && l.quantity === 4)).toBe(true);
  });

  it("Advanced não existe para MS clássico: renovação Advanced fica sem SKU", () => {
    const ms = PACKS.find((p) => p.id === "cisco-meraki-ms")!;
    expect(ms.renewalSku({ tierId: "adv", termMonths: 36, model: "MS225-24P" })).toBeNull();
    expect(ms.renewalSku({ tierId: "adv", termMonths: 36, model: "MS150-48" })).toBe("LIC-MS150-48A-3Y");
    expect(ms.renewalSku({ tierId: "adv", termMonths: 84, model: "MS130-24" })).toBeNull();
  });
});

describe("Meraki MT e MV", () => {
  it("MT: linha em fim de vida, só licença de 1 ano e licenças gratuitas", () => {
    const r = runAnalysis(input([item("MT10-HW", 10), item("LIC-MT-3Y", 10)]));
    const f = fam(r, "cisco-meraki-mt");
    expect(f.findings.some((x) => x.key === "cisco-meraki-mt:MT-01")).toBe(true);
    expect(f.findings.some((x) => x.key === "cisco-meraki-mt:MT-02")).toBe(true);
    expect(resolveItems([item("LIC-MT-3Y", 1)])[0].record?.legacy?.replacedBy).toBe("LIC-MT-1Y");
  });

  it("MV Gen 2: renovação de 5 anos passa do fim de suporte e o refresh usa a Gen 3", () => {
    const r = runAnalysis(input([item("MV72-HW", 6), item("LIC-MV-3YR", 6)], [ans("cisco-meraki-mv", "units.active", "6")], { termMonths: 60 }));
    const f = fam(r, "cisco-meraki-mv");
    const life = f.findings.filter((x) => x.dimension === "lifecycle");
    expect(life.length).toBeGreaterThan(0);
    const ref = r.scenarios.find((s) => s.id === "refresh")!;
    expect(ref.lines.some((l) => l.sku === "MV73M-HW")).toBe(true);
  });
});

describe("Outros fabricantes", () => {
  it("reconhece SKUs de Secure Firewall, Check Point, Sophos e FortiGate linha G", () => {
    const rows = resolveItems([
      item("FPR2130-NGFW-K9", 1),
      item("L-FPR2130T-TMC-3Y", 1),
      item("L-CSF1210CP-TMC-1Y", 1),
      item("CPAP-SG6200-PLUS-SNBT", 1),
      item("CPSB-NGTP-6200-PLUS-1Y", 1),
      item("XGS2100", 1),
      item("XS210012ZZRCAA", 1),
      item("FC-10-GT70G-809-02-36", 1),
      item("FC-10-F120G-950-02-12", 1),
      item("FC-10-0060F-112-02-12", 1),
    ]);
    const m = Object.fromEntries(rows.map((r) => [r.effectiveSku, `${r.familyId}|${r.model ?? ""}|${r.record?.tierId ?? r.record?.entitlements?.join("+") ?? r.record?.serviceKey ?? ""}`]));
    expect(m["FPR2130-NGFW-K9"]).toBe("cisco-secure-firewall|FPR2130|");
    expect(m["L-FPR2130T-TMC-3Y"]).toBe("cisco-secure-firewall|FPR2130|IPS+MAL+URL");
    expect(m["L-CSF1210CP-TMC-1Y"]).toBe("cisco-secure-firewall|CSF1210CP|IPS+MAL+URL");
    expect(m["CPAP-SG6200-PLUS-SNBT"]).toBe("checkpoint-quantum|6200-PLUS|");
    expect(m["CPSB-NGTP-6200-PLUS-1Y"]).toBe("checkpoint-quantum|6200-PLUS|ngtp");
    expect(m["XGS2100"]).toBe("sophos-firewall|XGS 2100|");
    expect(m["XS210012ZZRCAA"]).toBe("sophos-firewall|XGS 2100|xs");
    expect(m["FC-10-GT70G-809-02-36"]).toBe("fortinet-fortigate|FG-70G|ent");
    expect(m["FC-10-F120G-950-02-12"]).toBe("fortinet-fortigate|FG-120G|utp");
    expect(m["FC-10-0060F-112-02-12"]).toBe("fortinet-fortigate|FG-60F|web-filtering");
  });

  it("Firepower 2100: fim de venda, assinatura TMC e sucessor 3100", () => {
    const r = runAnalysis(input([item("FPR2130-NGFW-K9", 2), item("L-FPR2130T-TMC-3Y", 2)], [ans("cisco-secure-firewall", "units.active", "2", { model: "FPR2130" })], { termMonths: 60 }));
    const f = fam(r, "cisco-secure-firewall");
    expect(f.findings.find((x) => x.rule.id === "QTY-02")?.verdict).toBe("ADEQUATE");
    expect(f.findings.find((x) => x.key === "cisco-secure-firewall:LIFE:FPR2130")).toBeTruthy();
    const ref = r.scenarios.find((s) => s.id === "refresh")!;
    expect(ref.lines.some((l) => l.sku === "FPR3120-NGFW-K9")).toBe(true);
  });

  it("Check Point 6200: fim de venda em out/2026, sucessor oficial 9100 e renovação NGTP", () => {
    const r = runAnalysis(input([item("CPAP-SG6200-SNBT", 2), item("CPSB-NGTP-6200-1Y", 2)], [ans("checkpoint-quantum", "units.active", "2", { model: "6200" })], { termMonths: 60 }));
    const f = fam(r, "checkpoint-quantum");
    expect(f.findings.find((x) => x.rule.id === "QTY-02")?.verdict).toBe("ADEQUATE");
    const ref = r.scenarios.find((s) => s.id === "refresh")!;
    expect(ref.lines.some((l) => l.sku === "CPAP-SG9100-SNBT")).toBe(true);
    const eq = r.scenarios.find((s) => s.id === "equivalent")!;
    expect(eq.lines.map((l) => l.sku)).toContain("CPSB-NGTP-6200-5Y");
  });

  it("Sophos: XG 210 fora de suporte e XGS 87 com renovação além do fim de vida vai para XGS 88", () => {
    const old = runAnalysis(input([item("XG210", 1)], [ans("sophos-firewall", "units.active", "1", { model: "XG 210" })]));
    expect(fam(old, "sophos-firewall").findings.find((x) => x.key === "sophos-firewall:LIFE:XG 210")?.verdict).toBe("END_OF_SUPPORT");
    const r = runAnalysis(input([item("XGS87", 3), item("SP008712ZZRCAA", 3)], [ans("sophos-firewall", "units.active", "3", { model: "XGS 87" })], { termMonths: 60 }));
    const f = fam(r, "sophos-firewall");
    expect(f.findings.find((x) => x.rule.id === "QTY-02")?.verdict).toBe("ADEQUATE");
    const ref = r.scenarios.find((s) => s.id === "refresh")!;
    expect(ref.lines.some((l) => l.sku === "XGS88")).toBe(true);
    // Sophos vende 12, 24 e 36 meses na lista consultada: 60 meses fica como SKU a definir, com risco explícito.
    expect(ref.risks.some((x) => x.includes("XGS 88"))).toBe(true);
    const pack = PACKS.find((p) => p.id === "sophos-firewall")!;
    expect(pack.renewalSku({ tierId: "sp", termMonths: 36, model: "XGS 88" })).toBe("SP008836ZZRCAA");
  });
});
