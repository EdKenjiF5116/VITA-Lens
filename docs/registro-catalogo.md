# Registro da rotina de catálogo

Entradas mais recentes no topo. Cada entrada traz a data, as famílias conferidas, o que mudou e as fontes. O procedimento está em `docs/rotina-catalogo.md`.

## 2026-12-13 (rotina diária)

- Famílias conferidas (lote do dia, 14): FortiGate, Check Point Quantum, Cisco dispositivos de colaboração, HPE Aruba switches, Sophos Firewall, Extreme com ExtremeCloud IQ, HPE Aruba Central (APs), Cisco Collaboration on-premises, FortiSwitch, Juniper EX, Cisco Secure Email e Secure Web, Cisco UCS e Intersight, Sophos Switch e Wireless, Prisma SD-WAN.
- Resultado: 1.100 modelos (eram 1.085), 388 sem data (eram 421), 141 fontes não conferidas (eram 143).
- Base: a branch saiu de `portfolio-completo` (PR #5), porque a `main` ainda não tem `catalog:audit` nem estes documentos.

### Fins de venda e datas novas (avisos oficiais)

- Cisco, colaboração:
  - Telefones 7841 e 7861: anúncio em 23/10/2026, último pedido em 23/01/2027, suporte até 31/01/2032. Sucessores: Desk Phone 9841 e 9851.
  - Telefone 7821: último pedido em 28/10/2026, suporte até 31/10/2031. Sucessor: 9841.
  - Desk: anúncio em 02/11/2026, último pedido em 03/05/2027, suporte até 31/05/2032.
  - Desk Mini: último pedido em 13/07/2026, suporte até 31/07/2031.
  - Desk Pro: último pedido em 16/03/2026, suporte até 31/03/2031.
  - Desk, Desk Mini e Desk Pro migram para o Desk Pro G2 (CS-DESKP-C-K9).
  - Room Kit Pro: último pedido em 19/05/2026, migra para o Room Kit G2 (CS-KPRO-Q-L-K9).
  - Board Pro 55/75 de 1ª geração: último pedido em 26/11/2024, migram para o Board Pro G2.
  - Datas e sucessores oficiais também para Room Kit (sucessor Room Bar Pro, não Room Bar), Room Kit Mini, Room Kit Plus, Room 55, Webex Board 55, DX80, 8845 e 8865 (o 8865 migra para o Video Phone 8875).
  - Modelos novos no catálogo: Desk Pro G2 e Video Phone 8875.
- Cisco, infraestrutura de colaboração:
  - BE6000 e BE7000 M5: último pedido em 02/03/2023. Os M6 em 29/09/2025, com migração para M7.
  - Expressway CE1200: último pedido em 30/10/2023, substituto CE1300.
  - Meeting Server 1000/2000: datas por geração na nota do modelo.
- Cisco, UCS:
  - C225 M6 e C245 M6: último pedido em 18/06/2026, suporte até 30/06/2031.
  - C220 M6 e C240 M6: último pedido em 29/09/2025, suporte até 30/09/2030.
  - C125 M5: último pedido em 03/02/2025, sem substituto.
  - B480 M5: último pedido em 30/05/2024, substituto X410c M7.
  - Última renovação e fim de suporte preenchidos para M4, M5 e B200 M6.
- Cisco, Secure Email e Secure Web:
  - x90: suporte até 30/09/2025 (C e M) e 30/06/2024 (S).
  - x95 de e-mail e gerência: último pedido em 31/10/2023, suporte até 31/10/2028, sem hardware substituto.
  - x95 web: último pedido em 19/03/2024, substitutos x96.
  - Modelos novos S196, S396 e S696, já com fim de venda em 17/06/2026 e substitutos S198/S398/S698 marcados como "upcoming" no aviso.
- Check Point (tabela Latest Announcements, conferida em texto literal):
  - 6700, 6900, 7000 e 28000 saem de venda em out/2026, com suporte até out/2031. Sucessores: 9400, 9700, 9800 e 29100.
  - Sucessores oficiais da linha 23000 corrigidos: 23500 vai para 19200 e 23800 para 29100.
- Palo Alto Prisma SD-WAN:
  - Datas oficiais de ION 1000, 2000, 3000, 7000 e 9000.
  - Sucessor do ION 2000 corrigido para ION 1200-S.
  - Modelos novos no catálogo: ION 1200-S e ION 3200H.
  - Variantes celulares do ION 1200 e do 1200-S saíram de venda em 01/09/2026.
- HPE Aruba:
  - AP-315 e AP-325 corrigidos pelos avisos oficiais: fim de suporte em 30/12/2026 e 31/10/2026. Antes estavam com datas de uma lista de revenda.
  - AP-305: suporte até 31/12/2026.
  - AP-303: datas do aviso do 303P, com conflito registrado na nota.
  - 3810M: fim de venda em 31/01/2025, suporte até 31/01/2030, migra para CX 6300M.
  - 2530: fim de venda em 2021, substitutos CX 6000.
  - CX 6200F de 1ª geração (SKUs A): fim de venda em 31/07/2024.
- Sophos:
  - Linha APX com fim de vida em 31/12/2027 e sucessores AP6 oficiais.
  - XGS 2380, 3380, 4580 e 5580 lançados em 04/11/2026.
- Fortinet:
  - FG-1100E confirmado pela equipe Fortinet: EOO em 13/09/2026, LSED em 13/09/2030, EOS em 13/09/2031.
  - Modelos G novos: FG-1200G, 3000G, 3500G e 3800G.
- Extreme: avisos de fim de venda do AP4000 (17/04/2026) e do AP460C (09/06/2026) registrados como anúncio, sem datas.
- Juniper: o EX4300 saiu do portfólio da HPE, sem aviso de fim de vida lido. EX5200 lançado em out/2026, registrado só em nota.

### Licenciamento (registrado em nota, níveis não alterados)

- Sophos: nova licença Xstream Plus. Standard Protection não aparece mais na página de compra.
- Fortinet: bundles com nomes novos, Enterprise AI Service (809) e NGFW Service (950), sem aviso com data de troca.
- Extreme: renomeado para Extreme Platform ONE Networking, com os níveis CoPilot, NAC e Standard Networking.
- Check Point: Firewall-as-a-Subscription lançado em 26/10/2026. Não entrou no pacote.

### Pendências

- Sem acesso nesta execução, porque o pedido de permissão de leitura expirou:
  - Fortinet Product Life Cycle (support.fortinet.com);
  - página de EOL da Juniper (support.juniper.net);
  - PDFs dos boletins da Extreme (sitecorecontenthub.cloud).
  - As datas de FortiGate F, FortiSwitch D, Juniper EX e dos boletins da Extreme continuam sem data.
- Check Point Spark (1530 a 2000): a seção Appliances Support não pôde ser lida em texto literal, então as datas ficaram de fora.
- Telefones CP-8811, 8841 e 8851: sem aviso de fim de venda. A Cisco ainda os lista como disponíveis.

### Fontes principais

- Cisco: avisos EOL em cisco.com (EOL12709, EOL15060, EOL15068, EOL15230, EOL15460, EOL15630, EOL15631, EOL15816, EOL12972, EOL15099, EOL15242, EOL15813, EOL15218, EOL15929 e os avisos de Room Kit, Room 55, Board 55S, Board Pro, Desk Pro, Desk Mini, DX80, 7821, 7841/7861, 8845, 8865, BE6000/BE7000, CE1200 e CMS). As URLs estão nas fontes de cada pacote.
- Check Point: https://www.checkpoint.com/support-services/support-life-cycle-policy/
- Palo Alto Networks:
  - https://www.paloaltonetworks.com/services/support/end-of-life-announcements/hardware-end-of-life-dates
  - https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-sale
  - https://docs.paloaltonetworks.com/compatibility-matrix/reference/prisma-sd-wan-compatibility-matrix
- HPE Aruba: avisos em asp-documents.arubanetworks.com (300, 310, 320, 303P, 2530, 3810 e 6200F).
- Sophos:
  - https://docs.sophos.com/support/migration/en-us/accesspoints/accesspoints/
  - https://community.sophos.com/sophos-xg-firewall/b/blog/posts/securing-the-ai-era-network-launch-new-sophos-firewall-software-hardware-and-licensing
- Fortinet:
  - press releases de 2025 e 2026;
  - https://www.fortinet.com/support/support-services/fortiguard-security-subscriptions/fortigate-security-bundles
  - https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiswitch.pdf
  - https://community.fortinet.com/support-forum-92/our-company-bought-fg1100e-in-2026-229781
- Extreme:
  - https://www.extremenetworks.com/support/end-of-sale-and-end-of-support-products
  - guia de licenciamento v25.13.0
- Juniper/HPE:
  - https://www.hpe.com/us/en/juniper-ex-series-switches.html
  - https://community.hpe.com/t5/networking/meet-the-hpe-networking-ex5200-switch-series-for-the-modern/ba-p/7273604

## 2026-12-12 (carga inicial do portfólio estendido)

- Situação de partida: 137 famílias (16 validadas), 1.085 modelos (421 sem data de fim de venda ou suporte), 143 fontes ainda não conferidas.
- Cisco, conferido em avisos oficiais:
  - FMC 1000, 2500 e 4500: último pedido em 12/07/2019.
  - FMC 1600, 2600 e 4600: anúncio em 01/10/2023, último pedido em 30/11/2023, substitutos 1700, 2700 e 4700.
  - FMC 1700, 2700 e 4700: anúncio em 30/06/2026, último pedido em 20/12/2026, migração para 1800, 2800 e 4800.
  - FMCv com licença clássica (FS-VMW/FS-KVM) substituído por SF-FMC-VMW/KVM (EOL14868).
  - TelePresence MX300 G2: último pedido em 02/05/2018. MX200 G2 com Room Kit e Board Pro 55 G2 como migração. SX10, SX20 e SX80 aposentados.
  - UCS FI 6248UP substituído pelo 6454 (EOL12960). FI 6332 e 6332-16UP: último pedido em 30/10/2023. Série 6300 com fim de suporte em 31/12/2030.
  - HyperFlex M4: último pedido em 14/02/2019. HX Compute M5: anúncio em 01/05/2023, último pedido em 30/10/2023, correções de segurança até 31/10/2028. HX M6: anúncio em 12/09/2023.
- Famílias novas em rascunho, à espera das próximas conferências: FortiExtender, FortiSandbox, FortiADC, FortiProxy, FortiNDR, FortiDDoS, FortiSIEM, FortiSOAR, FortiPAM, FortiVoice, FortiCamera, FortiFlex; Cortex XSIAM, XSOAR, Cortex Cloud, IoT Security, Strata Cloud Manager, SaaS Security; Aruba Gateways, CX data center, UXI, Instant On, SSE; Quantum Maestro, Harmony Mobile, Harmony Browse, Infinity XDR, CloudGuard WAF, IoT Protect; Sophos ZTNA, Mobile, NDR, Phish Threat, Cloud Native Security, SD-RED; FireCloud, ThreatSync+, Firebox V/Cloud; Huawei AR, OceanStor, iMaster NCE; Juniper QFX, Apstra, MX/ACX, Session Smart Router, Secure Edge; Extreme Fabric Engine, ExtremeControl, ExtremeCloud SD-WAN.
