import { describe, expect, it } from "vitest";
import { collectMeraki, isMerakiUrl, isValidOrgId } from "@/connectors/meraki";
import { csvCell, isDecision, isOrigin, isSafeKey, isStatus, parseTermMonths, sanitizeItems, MAX_IMPORT_ROWS } from "@/lib/validate";
import { basicAuthOk } from "@/lib/basic-auth";

const KEY = "0123456789abcdef0123456789abcdef01234567";

describe("exportação CSV", () => {
  it("neutraliza fórmulas vindas de planilhas do cliente", () => {
    expect(csvCell('=HYPERLINK("http://x","y")')).toBe(`"'=HYPERLINK(""http://x"",""y"")"`);
    expect(csvCell("+cmd")).toBe("'+cmd");
    expect(csvCell("-2+3")).toBe("'-2+3");
    expect(csvCell("@SUM(A1)")).toBe("'@SUM(A1)");
    expect(csvCell("\tx")).toBe("'\tx");
  });
  it("mantém números negativos e textos comuns", () => {
    expect(csvCell(-5)).toBe("-5");
    expect(csvCell("MR36-HW")).toBe("MR36-HW");
    expect(csvCell(null)).toBe("");
  });
  it("coloca entre aspas textos com separador, aspas ou quebra de linha", () => {
    expect(csvCell("a;b")).toBe('"a;b"');
    expect(csvCell("a\r\nb")).toBe('"a\r\nb"');
  });
});

describe("validação das server actions", () => {
  it("aceita só origens, decisões e status conhecidos", () => {
    expect(isOrigin("collected")).toBe(true);
    expect(isOrigin("hacked")).toBe(false);
    expect(isDecision("rejected")).toBe(true);
    expect(isDecision("clear")).toBe(true);
    expect(isDecision("xyz")).toBe(false);
    expect(isStatus("NEEDS_REVIEW")).toBe(true);
    expect(isStatus("<img src=x>")).toBe(false);
    expect(isStatus("toString")).toBe(false);
  });
  it("valida o prazo em meses", () => {
    expect(parseTermMonths(null)).toBe(36);
    expect(parseTermMonths("12")).toBe(12);
    expect(() => parseTermMonths("abc")).toThrow();
    expect(() => parseTermMonths("-99999")).toThrow();
    expect(() => parseTermMonths("1.5")).toThrow();
  });
  it("bloqueia chaves que mexem no protótipo do objeto", () => {
    expect(isSafeKey("MR36-HW")).toBe(true);
    expect(isSafeKey("__proto__")).toBe(false);
    expect(isSafeKey("constructor")).toBe(false);
  });
  it("normaliza linhas importadas e descarta lixo", () => {
    const rows = sanitizeItems([
      { rawSku: " MR36-HW ", quantity: 10, source: "excel", endDate: "2027-01-19", extra: "ignorado" },
      { rawSku: 123, quantity: "5", source: "excel" },
      { rawSku: "", quantity: 1 },
      null,
      "texto",
      { rawSku: "LIC-ENT-3YR", quantity: NaN, endDate: "30/03/2027", unitPrice: Infinity },
    ]);
    expect(rows).toHaveLength(3);
    expect(rows[0]).toMatchObject({ rawSku: "MR36-HW", quantity: 10, endDate: "2027-01-19", source: "excel" });
    expect(rows[0]).not.toHaveProperty("extra");
    expect(rows[1]).toMatchObject({ rawSku: "123", quantity: 0 });
    expect(rows[2]).toMatchObject({ quantity: 0, endDate: null, unitPrice: null, source: "import" });
  });
  it("limita o tamanho da importação", () => {
    expect(() => sanitizeItems("x")).toThrow();
    expect(() => sanitizeItems(Array.from({ length: MAX_IMPORT_ROWS + 1 }, () => ({ rawSku: "A", quantity: 1 })))).toThrow();
  });
});

describe("conector Meraki", () => {
  it("só envia a chave para hosts da Meraki em HTTPS", () => {
    expect(isMerakiUrl("https://api.meraki.com/api/v1/organizations")).toBe(true);
    expect(isMerakiUrl("https://n123.meraki.com/api/v1/organizations")).toBe(true);
    expect(isMerakiUrl("http://api.meraki.com/api/v1")).toBe(false);
    expect(isMerakiUrl("https://evil.example/?meraki.com")).toBe(false);
    expect(isMerakiUrl("https://meraki.com.evil.example/")).toBe(false);
    expect(isMerakiUrl("https://evilmeraki.com/")).toBe(false);
  });
  it("recusa ID de organização que não é numérico", async () => {
    expect(isValidOrgId("549236")).toBe(true);
    expect(isValidOrgId("../../admins")).toBe(false);
    await expect(collectMeraki({ apiKey: KEY, orgId: "1/../../x", fetchImpl: fetch })).rejects.toThrow(/organização/);
    await expect(collectMeraki({ apiKey: "x", orgId: "1", fetchImpl: fetch })).rejects.toThrow(/Chave/);
  });
  it("não segue paginação para fora da Meraki", async () => {
    const calls: string[] = [];
    const fetchImpl = (async (url: string) => {
      calls.push(url);
      const path = new URL(url).pathname;
      if (path.endsWith("/organizations/1")) return Response.json({ id: "1", name: "Org" });
      if (path.endsWith("/inventory/devices"))
        return new Response("[]", { headers: { "content-type": "application/json", link: '<https://evil.example/steal>; rel=next' } });
      return new Response("{}", { status: 404 });
    }) as typeof fetch;
    await expect(collectMeraki({ apiKey: KEY, orgId: "1", fetchImpl })).rejects.toThrow(/fora da Meraki/);
    expect(calls.some((u) => u.includes("evil.example"))).toBe(false);
  });
});

describe("acesso por senha (opcional)", () => {
  const header = (u: string, p: string) => `Basic ${Buffer.from(`${u}:${p}`).toString("base64")}`;
  it("libera tudo quando não há senha configurada", () => {
    expect(basicAuthOk(null, { user: undefined, password: undefined })).toBe(true);
  });
  it("exige usuário e senha corretos quando configurado", () => {
    const cfg = { user: "vita", password: "s3nh@:forte" };
    expect(basicAuthOk(null, cfg)).toBe(false);
    expect(basicAuthOk(header("vita", "errada"), cfg)).toBe(false);
    expect(basicAuthOk(header("outro", "s3nh@:forte"), cfg)).toBe(false);
    expect(basicAuthOk("Bearer abc", cfg)).toBe(false);
    expect(basicAuthOk(header("vita", "s3nh@:forte"), cfg)).toBe(true);
  });
});

describe("banco embutido: pasta padrão", () => {
  it("evita pastas sincronizadas e respeita PGLITE_DIR", async () => {
    const { pgliteDir } = await import("@/db/index");
    expect(pgliteDir({ PGLITE_DIR: "/dados/vl" }, "/proj", "/home/u")).toBe("/dados/vl");
    expect(pgliteDir({}, "C:/Users/ed/OneDrive - Vivo/VITA-Lens", "/home/u")).toContain(".vita-lens");
    expect(pgliteDir({}, "/proj", "/home/u")).toBe("/proj/.data/pglite");
  });
});

describe("leitura de planilhas .xlsx", () => {
  it("ExcelJS continua lendo arquivos com o unzipper corrigido (GHSA-2756-j7rr-9464)", async () => {
    const ExcelJS = (await import("exceljs")).default;
    const out = new ExcelJS.Workbook();
    const ws = out.addWorksheet("Itens");
    ws.addRow(["SKU", "Quantidade"]);
    ws.addRow(["MR44-HW", 10]);
    const buf = await out.xlsx.writeBuffer();
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load(buf as ArrayBuffer);
    const rows: unknown[][] = [];
    wb.getWorksheet("Itens")!.eachRow((r) => rows.push((r.values as unknown[]).slice(1)));
    expect(rows).toEqual([["SKU", "Quantidade"], ["MR44-HW", 10]]);
  });
});

/** Compara versões "x.y.z" (sem pré-release). */
function atLeast(version: string, min: string): boolean {
  const a = version.split(".").map(Number);
  const b = min.split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    if ((a[i] ?? 0) !== (b[i] ?? 0)) return (a[i] ?? 0) > (b[i] ?? 0);
  }
  return true;
}

describe("dependências com correção de segurança", () => {
  it("PapaParse está na 5.7.1 ou mais nova (CVE-2026-127056, DoS por entrada entre aspas sem delimitador)", async () => {
    const { createRequire } = await import("node:module");
    const req = createRequire(import.meta.url);
    const { version } = req("papaparse/package.json") as { version: string };
    expect(atLeast(version, "5.7.1")).toBe(true);
  });

  it("PapaParse continua lendo CSV com detecção automática de separador", async () => {
    const Papa = (await import("papaparse")).default;
    const parsed = Papa.parse<string[]>('SKU;Quantidade\nMR44-HW;10\n"MS120-8; rev B";2\n', { skipEmptyLines: true, delimiter: "" });
    expect(parsed.data).toEqual([["SKU", "Quantidade"], ["MR44-HW", "10"], ["MS120-8; rev B", "2"]]);
  });

  it("PapaParse termina rápido com campo entre aspas sem separador (entrada do ataque)", async () => {
    const Papa = (await import("papaparse")).default;
    const text = '"' + "a".repeat(200_000);
    const t0 = performance.now();
    Papa.parse<string[]>(text, { skipEmptyLines: true, delimiter: "" });
    expect(performance.now() - t0).toBeLessThan(5_000);
  });

  it("PapaParse está na 5.7.2 ou mais nova (tempo quadrático com aspas malformadas seguidas de espaços)", async () => {
    const { createRequire } = await import("node:module");
    const req = createRequire(import.meta.url);
    const { version } = req("papaparse/package.json") as { version: string };
    expect(atLeast(version, "5.7.2")).toBe(true);
  });

  it("PapaParse termina rápido com aspas malformadas seguidas de muitos espaços (corrigido na 5.7.2)", async () => {
    const Papa = (await import("papaparse")).default;
    // Na 5.7.1, cada aspa interna fazia trim() até o fim dos espaços: ~20 s com esta entrada (~240 KB).
    // Na 5.7.2 leva cerca de 50 ms. O upload aceita até 8 MB.
    const text = '"' + 'a"b'.repeat(40_000) + " ".repeat(120_000) + "\n";
    const t0 = performance.now();
    Papa.parse<string[]>(text, { skipEmptyLines: true, delimiter: "" });
    expect(performance.now() - t0).toBeLessThan(1_500);
  });

  it("Vite (usado pelo Vitest) está na 8.3.7 ou mais nova (GHSA-p4f5-76q4-ffq7)", async () => {
    const { createRequire } = await import("node:module");
    const req = createRequire(import.meta.url);
    const { version } = req("vite/package.json") as { version: string };
    expect(atLeast(version, "8.3.7")).toBe(true);
  });
});
