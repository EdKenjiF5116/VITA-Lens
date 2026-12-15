# Registro da rotina de segurança

Entradas mais recentes no topo. O procedimento está em `docs/rotina-seguranca.md`.

## 2026-12-15

- Rotina da manhã (07:17 UTC):
  - `npm audit --omit=dev` na main (next 16.4.6): 2 altas e 5 moderadas. A alta era a `unzipper` (GHSA-2756-j7rr-9464), já corrigida no PR #5. O dono fez o merge do PR #5 e, depois dele, sobraram só as 5 moderadas do `glob`.
  - Next.js: a release de segurança anunciada para 15/12 (8 altas, 1 média e 1 baixa na linha 16.5.x) ainda não tinha saído.
  - Node.js: a release de segurança de 09/12 corrige 17 CVEs, 4 delas altas, todas afetando a 22.x. A versão corrigida é a 22.24.0; o servidor precisa estar nela ou em versão mais nova.
  - ExcelJS 4.4.0: há CVEs de nov/2026 sem correção oficial, e as fontes se contradizem (o Snyk revogou os avisos de agosto). O app só lê planilhas em memória. Fica para revisão.
- Checagem da noite (21:30 UTC): o Next.js 16.5.2 saiu às 18:55 UTC, na data e na linha anunciadas. O `next` foi atualizado de 16.5.1 para 16.5.2 (patch).
  - Até esta checagem, os avisos detalhados (GHSA) ainda não estavam no `npm audit`, e o post do blog não pôde ser lido. A próxima rotina deve confirmar que a 16.5.2 é a versão corrigida.
  - Depois da atualização: `npm audit --omit=dev` com 5 moderadas e `npm audit` com 9 moderadas, as mesmas de antes. Lint, 642 testes (15 de segurança) e build passaram. O servidor de produção subiu com os cabeçalhos de segurança no lugar.
  - O merge automático foi autorizado pelo dono em 15/12/2026 para atualizações patch e minor.

## 2026-12-12

- `npm audit --omit=dev`: 2 altas e 5 moderadas antes da correção.
  - Alta: `unzipper` até 0.12.4 (Zip Slip, GHSA-2756-j7rr-9464), via `exceljs`. Corrigido com `overrides` para `unzipper@0.12.5`. O VITA Lens só lê planilhas em memória (não extrai arquivos em disco), mas a dependência foi corrigida mesmo assim. Teste novo em `tests/security.test.ts` confirma que a leitura de `.xlsx` continua funcionando.
  - Moderadas restantes: `glob` até 14.0.5 (GHSA-c6wh-w8c3-cv3g) via `archiver`/`archiver-utils`, usados pelo `exceljs` só para gerar arquivos. O VITA Lens não chama a função de glob do archiver. A correção exige versão maior do `glob` ou do `exceljs`; fica para revisão.
- Next.js atualizado de 16.4.6 para 16.5.1. O time do Next.js anunciou uma release de segurança para 15/12/2026 (8 altas, 1 média, 1 baixa) na linha 16.5.x; a rotina de 15 ou 16/12 deve aplicar o patch.
- Lint, 623 testes, build e testes ponta a ponta no navegador passaram.
