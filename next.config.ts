import type { NextConfig } from "next";

// Cabeçalhos de segurança para todas as respostas.
const securityHeaders = [
  // Impede que o app seja carregado dentro de iframes de outros sites (clickjacking).
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

const nextConfig: NextConfig = {
  // PGlite (Postgres embutido em WASM) precisa rodar fora do bundle do servidor.
  serverExternalPackages: ["@electric-sql/pglite", "exceljs"],
  // Não gerar AGENTS.md automaticamente no repositório.
  agentRules: false,
  poweredByHeader: false,
  experimental: {
    serverActions: { bodySizeLimit: "10mb" },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
