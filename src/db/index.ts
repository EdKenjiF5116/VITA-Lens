import path from "node:path";
import fs from "node:fs";
import os from "node:os";
import { PGlite } from "@electric-sql/pglite";
import { drizzle as drizzlePglite, type PgliteDatabase } from "drizzle-orm/pglite";
import { migrate as migratePglite } from "drizzle-orm/pglite/migrator";
import * as schema from "./schema";
import { seedIfEmpty } from "./seed";

export type DB = PgliteDatabase<typeof schema>;

const g = globalThis as unknown as { __vitaLensDb?: Promise<DB> };
const migrationsFolder = path.join(process.cwd(), "drizzle");

/**
 * Pasta do banco embutido. Pastas sincronizadas (OneDrive, Dropbox, iCloud)
 * bloqueiam os arquivos do PGlite durante a sincronização e corrompem o banco,
 * então nesse caso o padrão passa a ser uma pasta do usuário fora da sincronização.
 */
export function pgliteDir(env: Record<string, string | undefined> = process.env, cwd = process.cwd(), home = os.homedir()): string {
  if (env.PGLITE_DIR) return env.PGLITE_DIR;
  if (/onedrive|dropbox|icloud|google drive/i.test(cwd)) return path.join(home, ".vita-lens", "pglite");
  return path.join(cwd, ".data", "pglite");
}

async function initPglite(): Promise<DB> {
  const dir = pgliteDir();
  fs.mkdirSync(dir, { recursive: true });
  try {
    const client = new PGlite(dir);
    const db = drizzlePglite(client, { schema });
    await migratePglite(db, { migrationsFolder });
    return db;
  } catch (e) {
    const msg =
      `Não foi possível abrir o banco embutido em "${dir}". ` +
      "Feche outros servidores do VITA Lens, apague essa pasta para recriar os dados de demonstração " +
      "ou aponte PGLITE_DIR para uma pasta local fora de OneDrive/Dropbox.";
    console.error(`[VITA Lens] ${msg}`, e);
    throw new Error(msg, { cause: e });
  }
}

async function initPostgres(url: string): Promise<DB> {
  const { Pool } = await import("pg");
  const { drizzle } = await import("drizzle-orm/node-postgres");
  const { migrate } = await import("drizzle-orm/node-postgres/migrator");
  const db = drizzle(new Pool({ connectionString: url }), { schema });
  await migrate(db, { migrationsFolder });
  // As duas implementações expõem a mesma API de consulta do Drizzle.
  return db as unknown as DB;
}

/**
 * Banco da aplicação. Sem DATABASE_URL, usa PostgreSQL embutido (PGlite)
 * salvo em .data/pglite, sem instalar nada. Com DATABASE_URL, usa um
 * PostgreSQL de verdade. Na primeira execução carrega os dados de demonstração.
 */
export function getDb(): Promise<DB> {
  if (!g.__vitaLensDb) {
    g.__vitaLensDb = (async () => {
      const url = process.env.DATABASE_URL;
      const db = url ? await initPostgres(url) : await initPglite();
      if (process.env.VITA_SKIP_SEED !== "1") await seedIfEmpty(db);
      return db;
    })().catch((e) => {
      g.__vitaLensDb = undefined;
      throw e;
    });
  }
  return g.__vitaLensDb;
}

export { schema };
