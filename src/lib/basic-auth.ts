import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Proteção mínima por usuário e senha (HTTP Basic) para publicar o protótipo
 * fora da máquina local. Fica desligada enquanto VITA_LENS_PASSWORD não for
 * definida. Não substitui login com perfis, que continua nos próximos passos.
 */
export interface BasicAuthConfig {
  user: string | undefined;
  password: string | undefined;
}

export const basicAuthConfig = (): BasicAuthConfig => ({
  user: process.env.VITA_LENS_USER || "vita",
  password: process.env.VITA_LENS_PASSWORD || undefined,
});

// Compara resumos de mesmo tamanho para não vazar informação pelo tempo de resposta.
const same = (a: string, b: string) => timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

export function basicAuthOk(header: string | null, cfg: BasicAuthConfig): boolean {
  if (!cfg.password) return true;
  if (!header?.startsWith("Basic ")) return false;
  let decoded: string;
  try {
    decoded = Buffer.from(header.slice(6), "base64").toString("utf8");
  } catch {
    return false;
  }
  const i = decoded.indexOf(":");
  if (i < 0) return false;
  const userOk = same(decoded.slice(0, i), cfg.user ?? "");
  const passOk = same(decoded.slice(i + 1), cfg.password);
  return userOk && passOk;
}
