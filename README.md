# VITA Lens

Plataforma web para análise de renovações de hardware, licenças, assinaturas e suporte em ambientes de infraestrutura e segurança, para várias marcas.

O pré-vendas entrega a situação atual do cliente (SKUs, part numbers, contratos, equipamentos e como ele usa a solução). O VITA Lens organiza, confere e explica o que deve ser renovado, ajustado, substituído ou mais bem aproveitado. Toda conclusão vem com regra aplicada, evidência, fonte e nível de confiança, e passa pela revisão de um especialista antes de virar proposta.

> Protótipo funcional. Os clientes e análises carregados na primeira execução são fictícios.

## O que o protótipo faz

O fluxo de uma análise tem sete etapas:

1. **Importação**: planilha Excel ou CSV com mapeamento de colunas e prévia, texto colado de e-mail ou PDF, item manual e coleta pela API do fabricante (conector Meraki, com modo de demonstração).
2. **Itens**: cada linha recebe um estado (reconhecida, parcial, duplicada, inconsistente, não reconhecida). Nada é descartado: o usuário corrige o SKU, ignora ou deixa para revisão manual.
3. **Utilização**: perguntas que mudam conforme o produto (por access point, por usuário, por firewall). Cada resposta guarda origem (declarada, documentada, coletada, validada) e evidência.
4. **Resultados**: o motor de regras responde se a quantidade está adequada, se o nível da licença corresponde ao uso, se há equipamento fora de suporte ou renovação além do fim de suporte, se faltam dependências e quais recursos incluídos não são usados. Também lista o que falta perguntar ao cliente.
5. **Cenários**: renovação equivalente, otimizada, com refresh e expansão, com SKUs de renovação, quantidades, prazos e preço (lista pública ou informado).
6. **Revisão**: o especialista aceita, ajusta ou rejeita cada recomendação. Rejeitadas saem dos cenários; downgrades só entram depois de aceitos.
7. **Relatório**: resumo executivo, ambiente, inconsistências, recomendações com a decisão do revisor, cenários, pendências e fontes. Imprime em PDF e exporta CSV e JSON.

O painel abre com a régua de vencimentos: os próximos 12 meses, cada análise no dia em que o contrato vence, a janela de 90 dias para a proposta e a cor do achado mais grave ainda sem revisão. O catálogo mostra cada fabricante por área e linha de produto, com filtro por área, e a criação da análise tem busca no portfólio.

## Fabricantes

O núcleo é o mesmo para todas as marcas. O conhecimento de cada uma fica em pacotes (`src/packs`), um por família de produto. O catálogo é organizado por fabricante e por área do portfólio: **Networking, Segurança, Data Center, Colaboração, IoT e câmeras, Observabilidade e Serviços**.

**Linhas de produto.** Famílias que o cliente compra como uma plataforma ficam juntas numa linha e são marcadas como um item só na criação da análise. Ao declarar a linha, o motor avalia as famílias dela que aparecem na lista importada; sem itens, avalia as principais (por exemplo, MR, MS e MX no Meraki).

| Linha | Famílias |
| --- | --- |
| Cisco Meraki | MR, MX/Z, MS e Catalyst-M, MV, MT, MG, Systems Manager |
| Cisco Catalyst (campus) | Catalyst switching (9200 a 9600, 2960-X/XR, 3650, 3850), Catalyst wireless (C9100, Aironet 1800/2800/3800), controladoras (9800 e AireOS), appliances do Catalyst Center |
| Cisco Secure Firewall | Firepower, Secure Firewall e ASA-X; Management Center (FMC 1000 a 4800 e FMCv) |
| Cisco UCS | Servidores C, B e X-Series com Intersight, Fabric Interconnects (6200 a 6536) e HyperFlex |
| Cisco ISE | Licenças por endpoint (Essentials, Advantage, Premier, conversão de Base/Plus/Apex) e appliances SNS |
| Cisco Collaboration | Webex (Flex 3.0), Contact Center, dispositivos de sala e telefones, TelePresence (SX, MX, DX, EX, IX, codecs C) e on-premises (Business Edition/CUCM, Expressway, Meeting Server, MCU) |
| Fortinet Secure LAN Edge | FortiSwitch, FortiAP e FortiExtender |
| Palo Alto Prisma SASE | Prisma Access e Prisma SD-WAN (ION) |
| HPE Aruba Networking Central | APs, switches CX/ArubaOS-Switch e gateways |
| Juniper Mist | APs Mist e switches EX |

Portfólio por fabricante (137 famílias):

| Fabricante | Networking | Segurança | Data Center | Colaboração, IoT, Observabilidade e Serviços |
| --- | --- | --- | --- | --- |
| Cisco | Meraki, Catalyst, Catalyst Center, roteamento e Catalyst SD-WAN, roteamento de operadora (ASR 9000, NCS, 8000) | Secure Firewall e FMC, Duo, ISE, Secure Access, Umbrella, Secure Endpoint, Secure Email, Secure Client, XDR, Secure Network Analytics, Secure Workload, Malware Analytics, appliances de e-mail e web | Nexus, UCS e Intersight, Fabric Interconnects, HyperFlex, APIC e Nexus Dashboard, MDS | Webex, TelePresence, on-premises, dispositivos; Industrial IoT e Spaces; ThousandEyes, Splunk, AppDynamics; Smart Net e Solution Support |
| Fortinet | FortiSwitch, FortiAP, FortiExtender | FortiGate, FortiManager/FortiAnalyzer, FortiClient, FortiEDR, FortiSASE, FortiNAC, FortiAuthenticator, FortiMail, FortiWeb, FortiSandbox, FortiProxy, FortiNDR, FortiDDoS, FortiSOAR, FortiPAM, FortiFlex | FortiADC | FortiVoice, FortiCamera, FortiSIEM |
| Palo Alto Networks | Prisma SD-WAN | NGFW, Panorama, Software NGFW, Prisma Access, Cortex XDR, XSIAM, XSOAR, Cortex Cloud, SaaS Security | | IoT Security, Strata Cloud Manager |
| HPE Aruba Networking | Central (APs), switches CX/ArubaOS-Switch, gateways, EdgeConnect, Instant On | ClearPass, SSE | CX data center | UXI |
| Check Point | | Quantum, Maestro, Smart-1, CloudGuard Network e WAF, Harmony Endpoint/Email/SASE/Mobile/Browse, Infinity XDR | | IoT Protect |
| Sophos | Switch e Wireless, SD-RED | Firewall, Endpoint e MDR, Email, ZTNA, Mobile, NDR, Phish Threat, Cloud Native Security | | |
| WatchGuard | Secure Wi-Fi | Firebox, Firebox V/Cloud, AuthPoint, Endpoint, FireCloud, ThreatSync+ | | |
| Huawei | WLAN, switches de campus, roteadores AR, iMaster NCE | HiSecEngine USG | CloudEngine, OceanStor | |
| Juniper Networks | EX, Mist, MX/ACX, Session Smart Router | SRX, Secure Edge | QFX, Apstra | |
| Extreme Networks | Switches e APs com ExtremeCloud IQ, SD-WAN | ExtremeControl | Fabric Engine (VSP e 7000) | |

As famílias que já existiam (Meraki, Secure Firewall, Duo, Catalyst switching e wireless, controladoras, ISE e as de firewall dos demais fabricantes) estão conferidas em fontes oficiais. As famílias novas dos outros fabricantes entram como **rascunho**: níveis e modelos vêm das páginas oficiais, mas datas de fim de vida e SKUs de licença ainda precisam ser carregados. Sem data, o modelo aparece como "ciclo de vida não confirmado" e vira pendência; o motor não inventa datas.

Ruckus e Dell são reconhecidos pelo formato do part number e vão para revisão manual até ganharem um pacote.

O teste `tests/catalog.test.ts` confere todo pacote: fontes citadas existem, SKUs não colidem entre pacotes, datas de ciclo de vida estão em ordem e o SKU de renovação sugerido é reconhecido pelo próprio catálogo.

"Validado" quer dizer que os dados foram conferidos em fontes oficiais do fabricante (listadas em cada pacote, com a data de consulta). "Rascunho" quer dizer que parte dos dados veio de fontes não oficiais ou ainda não foi conferida. O motor usa a situação do catálogo para limitar a confiança das conclusões e nunca inventa datas de ciclo de vida: sem fonte, o modelo aparece como "ciclo de vida não confirmado" e vira pendência.

## Como rodar

Requisitos: Node.js 20.9 ou mais recente.

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Na primeira execução o VITA Lens cria o banco e carrega três análises de demonstração.

O banco padrão é um PostgreSQL embutido (PGlite) salvo em `.data/pglite`, sem instalar nada. Se o projeto estiver numa pasta sincronizada (OneDrive, Dropbox, iCloud), o banco vai para `~/.vita-lens/pglite`, porque a sincronização trava os arquivos do PGlite. Para escolher a pasta, defina `PGLITE_DIR`. Para usar um PostgreSQL de verdade, defina `DATABASE_URL` (veja `.env.example`).

Outros comandos:

```bash
npm test          # testes do motor de regras e de segurança (vitest)
npm run build     # build de produção
npm start         # servidor de produção
npm run db:reset  # apaga o banco local; a próxima execução recria os dados de demonstração
```

### Publicar fora da máquina local

O protótipo ainda não tem login. Antes de abrir o VITA Lens na rede ou na internet, defina uma senha:

```bash
VITA_LENS_PASSWORD='uma-senha-forte' npm start
```

Com a variável definida, todas as telas, ações e exportações pedem usuário e senha (usuário `vita`, ou o valor de `VITA_LENS_USER`). Use sempre HTTPS na frente do servidor, porque a senha e a chave da Meraki trafegam no corpo e nos cabeçalhos das requisições.

Arquivos para testar a importação estão em `samples/` (um CSV com várias marcas e uma planilha Excel com o cabeçalho na linha 3).

## Arquitetura

```
src/
  domain/types.ts      modelo de domínio (itens, respostas, achados, cenários, pacotes)
  packs/               um arquivo por família de produtos + registro e detecção de fabricante
  engine/              motor determinístico
    match.ts           normalização e reconhecimento de SKU
    rules/             quantidade, nível, ciclo de vida, cobertura, dependências e adoção
    scenarios.ts       cenários equivalente, otimizado, refresh e expansão
    extract.ts         extração de SKUs de texto livre
    run.ts             orquestração e resumo
  connectors/meraki.ts coleta pela Meraki Dashboard API (evidência "coletada")
  db/                  Drizzle ORM, esquema, migrações e dados de demonstração
  app/                 telas (Next.js App Router) e server actions
tests/                 testes do motor com os casos do documento de produto
drizzle/               migrações SQL
```

Stack: Next.js 16, React 19, TypeScript, Tailwind CSS 4, Drizzle ORM com PostgreSQL (PGlite embutido ou servidor), Vitest.

### Princípios

- O motor de regras calcula. A base validada fundamenta. O especialista aprova.
- Cada conclusão é rastreável: regra, evidência, fonte e confiança.
- A confiança vem da evidência mais fraca usada e da situação do catálogo, não de um modelo de IA.
- "Não foi possível determinar" é uma resposta válida e vira pendência para o cliente.
- O sistema não promete identificar a licença correta automaticamente. Ele recomenda cenários com base nas informações fornecidas, nas regras cadastradas e nas fontes disponíveis.

## Como adicionar um fabricante

1. Crie `src/packs/<fabricante>-<familia>.ts` com `defineFamily` (de `src/packs/kit.ts`): área do portfólio (`category`), linha de produto se houver (`line`), níveis ou assinaturas, recursos por nível, modelos com ciclo de vida e sucessores, SKUs (lista e, se fizer sentido, um `parseSku` pelo padrão do part number), função `renewalSku`, regras específicas e fontes com data de consulta. As perguntas de utilização saem da métrica de licenciamento.
2. Registre o pacote em `src/packs/index.ts`. Se for uma linha nova, inclua em `LINES`.
3. Escreva testes em `tests/` com um caso real da família.

O motor, as telas e o relatório passam a reconhecer a família sem outras mudanças.

## Rotinas diárias

Duas tarefas agendadas mantêm o projeto atualizado, cada uma com o passo a passo em `docs/`:

- **Catálogo** (`docs/rotina-catalogo.md`): confere na internet um lote de famílias por dia, em fontes oficiais, e atualiza datas de fim de vida, sucessores, modelos e licenciamento. `npm run catalog:audit` mostra o lote do dia e as lacunas do catálogo. Histórico em `docs/registro-catalogo.md`.
- **Segurança** (`docs/rotina-seguranca.md`): `npm audit`, avisos de segurança do Next.js e das dependências, revisão dos commits do dia e testes de segurança (`npm run security:check`). Histórico em `docs/registro-seguranca.md`.

As duas abrem um PR com o resumo, as fontes e o resultado de lint, testes e build; o merge fica com o dono do repositório.

## Segurança

- Ações do servidor validam o que recebem (status, origem da evidência, decisão de revisão, prazo, linhas importadas), porque são endpoints HTTP e aceitam qualquer valor, não só o que as telas enviam.
- Itens só são alterados dentro da análise a que pertencem.
- A exportação CSV neutraliza células que começam com `=`, `+`, `-` ou `@`, para que uma planilha do cliente não execute fórmulas no Excel de quem abre o relatório.
- O conector Meraki aceita só ID de organização numérico, envia a chave apenas para hosts `*.meraki.com` em HTTPS (inclusive na paginação) e não grava a chave.
- Respostas saem com cabeçalhos contra clickjacking e sniffing de conteúdo (`frame-ancestors 'none'`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`).
- Uploads limitados a 8 MB e importações a 5.000 linhas por vez.
- Testes em `tests/security.test.ts`.

## Limitações do protótipo

- Sem login com perfis e sem separação entre empresas. A senha única por `VITA_LENS_PASSWORD` é só uma barreira para demonstrações.
- Preços: só o Duo tem preço de lista público no catálogo. Os demais preços são informados na tela de cenários. Não há margem, desconto ou cotação automática.
- Conector Meraki em beta: testado com respostas simuladas no formato da API. Validar com uma organização real (chave somente leitura).
- Sucessores de hardware marcados como "sugestão" precisam de validação técnica.
- Ainda sem IA. Ela entra depois, para extrair dados de documentos, sugerir perguntas e redigir textos, sem decidir licenciamento.

## Próximos passos

- Conectores para outros portais (Fortinet, Palo Alto, Aruba Central, CX Cloud da Cisco).
- Conferir os pacotes em rascunho com as fontes oficiais (Fortinet no portal de suporte, SKUs de Sophos e Check Point no catálogo do fabricante).
- Carregar datas de fim de vida e SKUs de licença das famílias em rascunho (FortiSwitch, FortiAP, Prisma, Aruba CX, Huawei, Juniper, Extreme e demais).
- Contratos Smart Net por equipamento: ligar cada linha `CON-` ao modelo de hardware coberto.
- Contar assinaturas por classe (Meraki por assinatura) contra o parque de cada classe.
- Autenticação, perfis (pré-vendas, revisor, gestor) e trilha de auditoria completa.
- Medir em oportunidades reais: tempo manual contra tempo na plataforma, percentual de SKUs reconhecidos e recomendações aceitas e rejeitadas.

## Fontes usadas nos pacotes

Cada pacote lista as próprias fontes, com a data de consulta, na tela de catálogo. As principais:

- Cisco Meraki: MR License Guide, MX/Z Security and SD-WAN Licensing, Co-Termination Licensing, Subscription Licensing SKUs, datasheets MS130/MS150/MS390/C9300-M, avisos de fim de venda (MS120, MS225, MV Gen 2, linha MT, MERAKI-SUB) e End-of-Life Products and Dates.
- Cisco Secure Firewall: Threat Defense Compatibility Guide (fim de vida por plataforma), License PIDs e Network Security Ordering Guide.
- Fortinet: NGFW/Perimeter Firewalls Ordering Guide (códigos de modelo e bundles).
- Check Point: Support Life Cycle Policy e datasheets Quantum.
- Sophos: avisos de fim de vida da linha XG e dos XGS Gen.1 e política de hardware.
- Cisco: Networking Subscription Data Sheet e Duo Ordering Guide.
- Cisco Catalyst e roteamento: Catalyst 9300/9500 Ordering Guides, licenças Catalyst 9000, Cisco Wireless Ordering Guide (DNA por AP), DNA Software for SD-WAN and Routing Ordering Guide e avisos de fim de vida (2960-X/XR, 3650, 3850, Aironet 1800/2800/3800, WLC 3504/5520/8540 e AireOS, ISR 4000).
- Cisco Data Center: DCN Licensing Ordering Guide, Nexus Licensing Options Guide, Intersight Licensing e avisos de fim de vida do UCS M4/M5 e B200 M5/M6.
- Cisco Segurança: ISE Licensing Guide (e fim de venda de Base/Plus/Apex), Secure Access Ordering Guide e At-a-Glance.
- Palo Alto Networks: Hardware End-of-Life Dates.
- WatchGuard: End of Life Policy (com a migração para T125 a T185 e M295 a M695) e Security Services.
- HPE Aruba Networking: AP Foundation and Advanced License.
