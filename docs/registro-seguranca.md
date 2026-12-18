# Registro da rotina de segurança

Entradas mais recentes no topo. O procedimento está em `docs/rotina-seguranca.md`.

## 2026-12-18

- Rotina da manhã (07:17 UTC), main em `16def6a` (next 16.5.2, papaparse 5.7.1):
  - `npm audit --omit=dev`: 5 moderadas (as do `glob` via `exceljs`, já registradas como sem correção sem versão maior). `npm audit`: 9 moderadas, nenhuma alta ou crítica. Nenhuma vulnerabilidade nova no `npm audit`.
  - Alta (produção, fora do `npm audit`): o `papaparse` 5.7.2 (publicado em 14/12/2026 pelo mesmo mantenedor da 5.7.1) traz, na seção "Security Fixes" do CHANGELOG, a correção de tempo quadrático com aspas malformadas seguidas de espaços (#1194, #1198) e com cabeçalhos duplicados (#1195). Ainda sem CVE ou GHSA. Reproduzido aqui: um CSV de ~240 KB leva ~20 s na 5.7.1 e ~50 ms na 5.7.2. O `parseFileAction` aceita CSV de até 8 MB, então era um DoS possível. O caso dos cabeçalhos duplicados não afeta o app (não usa `header: true`). Atualizado para `papaparse@5.7.2` (patch). O pacote 5.7.2 inclui por engano três arquivos de anotações do mantenedor (`ISSUES_OPEN.json`, `ISSUE_REVIEW_MASTER.md`, `PR_REVIEW_MASTER.md`); são só texto, sem scripts de instalação, e o código mudou apenas nas linhas da correção.
  - Testes novos em `tests/security.test.ts`: versão mínima 5.7.2 do PapaParse e entrada do ataque terminando em menos de 1,5 s.
  - Depois da correção: `npm audit --omit=dev` com 5 moderadas e `npm audit` com 9 moderadas, as mesmas já registradas. Lint, 669 testes (21 de segurança) e build passaram.
  - `npm run security:check` continua saindo com código 1 por causa das 5 moderadas já registradas; os testes de segurança passam rodados à parte.
  - Next.js: o post oficial de 15/12/2026 confirma a 16.5.2 como versão corrigida da linha 16.5 (5 altas e 3 médias). A 16.5.3 (17/12/2026) não tem aviso de segurança encontrado; não foi aplicada. O post também diz que bypass de Proxy (middleware) não é mais classificado como vulnerabilidade.
  - Node.js: a 26.15.1 (17/12/2026) corrige uma falha crítica no `JSON.parse` (CVE-2026-143945), segundo a HeroDevs, só na linha 26.x; as linhas 22 e 24 não são afetadas. Continua valendo a 22.24.0 ou mais nova no servidor (release de 09/12/2026).
  - React 19.3.1 e Next 16.5.2: nada novo além da CVE-2026-126187, já registrada como fora do alcance. Drizzle ORM 0.45.4 e PGlite 0.5.11: nada novo. ExcelJS 4.4.0: sem correção nova; as CVEs de 2026 seguem registradas como sem correção.
  - Commits das últimas 24 horas na main (PRs #12 e #13): a rotina de segurança de ontem e dados de catálogo (URLs da Cisco, Palo Alto e Sophos só como referência, não chamadas pelo servidor). Nenhuma server action, chamada externa, segredo ou mudança em `next.config.ts`. Nenhum PR aberto.

## 2026-12-17

- Rotina da manhã (07:20 UTC), main em `cdce51f` (next 16.5.2):
  - `npm audit --omit=dev`: 5 moderadas (as do `glob` via `exceljs`, já registradas como sem correção sem versão maior). `npm audit`: 9 moderadas e 1 crítica.
  - Crítica (só desenvolvimento): `vite` 8.3.5, trazido pelo `vitest`, afetado pela GHSA-p4f5-76q4-ffq7 / CVE-2026-140097 (RCE no servidor de desenvolvimento exposto na rede com `--host`; na lista KEV da CISA desde 11/12/2026). O VITA Lens não roda o servidor do Vite, só o Vitest, mas a dependência foi corrigida: `overrides` para `vite@8.3.7` (menor versão corrigida da linha 8.3; o `rolldown` subiu de 1.2.14 para 1.2.19).
  - Alta (produção, fora do `npm audit`): `papaparse` 5.7.0 afetado pela CVE-2026-127056 (OSV, publicada em 12/11/2026): DoS por tempo quadrático com CSV entre aspas sem delimitador, corrigido na 5.7.1. O `parseFileAction` passa o CSV enviado pelo usuário ao `Papa.parse`. Atualizado para `papaparse@5.7.1` (patch).
  - Efeito colateral no lockfile: `postcss` 8.5.31 → 8.5.35 e `source-map-js` 1.2.2 → 1.3.0 (exigidos pelo vite 8.3.7; patch e minor).
  - Testes novos em `tests/security.test.ts`: versão mínima do PapaParse e do Vite, leitura de CSV com detecção de separador e entrada do ataque terminando rápido.
  - Depois da correção: `npm audit --omit=dev` com 5 moderadas e `npm audit` com 9 moderadas, todas já registradas. Lint, 663 testes (19 de segurança) e build passaram.
  - `npm run security:check` sai com código 1 porque o `npm audit` falha com as 5 moderadas já registradas (o mesmo acontece na main); os testes de segurança passam rodados à parte. Fica para o dono decidir se o script deve usar `--audit-level=high`.
  - Next.js: a 16.5.2 é a versão corrigida da release de 15/12/2026 (5 altas e 3 médias na lista de avisos; nextjs.org e Netlify). A 16.5.3 saiu no npm hoje às 05:48 UTC, sem aviso de segurança encontrado; não foi aplicada.
  - Node.js: a release de 09/12/2026 corrige 17 CVEs; o servidor de produção precisa estar na 22.24.0 ou mais nova.
  - ExcelJS 4.4.0: CVE-2026-128346 (vazamento de arquivos temporários no `WorkbookReader` de streaming), sem correção. O app usa `wb.xlsx.load` em memória, não o leitor de streaming. Fica registrada como sem correção.
  - Drizzle ORM 0.45.4 está fora da CVE-2026-39356 (corrigida na 0.45.2). React 19.3.1 e Next 16.5.2 estão fora do aviso de RCE de Server Components (CVE-2026-126187). Nada novo para PGlite.
  - Commits das últimas 24 horas na main (PRs #10 e #11, rotina de catálogo): só dados de catálogo, documentação e testes. Nenhuma server action, chamada externa, segredo ou mudança em `next.config.ts`. Nenhum PR aberto.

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
