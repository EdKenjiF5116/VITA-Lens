# Registro da rotina de segurança

Entradas mais recentes no topo. O procedimento está em `docs/rotina-seguranca.md`.

## 2026-12-12

- `npm audit --omit=dev`: 2 altas e 5 moderadas antes da correção.
  - Alta: `unzipper` até 0.12.4 (Zip Slip, GHSA-2756-j7rr-9464), via `exceljs`. Corrigido com `overrides` para `unzipper@0.12.5`. O VITA Lens só lê planilhas em memória (não extrai arquivos em disco), mas a dependência foi corrigida mesmo assim. Teste novo em `tests/security.test.ts` confirma que a leitura de `.xlsx` continua funcionando.
  - Moderadas restantes: `glob` até 14.0.5 (GHSA-c6wh-w8c3-cv3g) via `archiver`/`archiver-utils`, usados pelo `exceljs` só para gerar arquivos. O VITA Lens não chama a função de glob do archiver. A correção exige versão maior do `glob` ou do `exceljs`; fica para revisão.
- Next.js atualizado de 16.4.6 para 16.5.1. O time do Next.js anunciou uma release de segurança para 15/12/2026 (8 altas, 1 média, 1 baixa) na linha 16.5.x; a rotina de 15 ou 16/12 deve aplicar o patch.
- Lint, 623 testes, build e testes ponta a ponta no navegador passaram.
