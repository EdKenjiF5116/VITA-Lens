# Registro da rotina de catálogo

Entradas mais recentes no topo. Cada entrada traz a data, as famílias conferidas, o que mudou e as fontes. O procedimento está em `docs/rotina-catalogo.md`.

## 2027-01-02 (rotina diária)

- Famílias do lote (14): Fortinet FortiGate, Check Point Quantum, Sophos Firewall, Fortinet FortiNAC, Cisco dispositivos de colaboração, HPE Aruba Networking Central (APs), Huawei switches de campus, Juniper SRX, Extreme Networks com ExtremeCloud IQ, Fortinet FortiManager e FortiAnalyzer, Fortinet FortiAP, Juniper Mist (APs), Cisco TelePresence e Huawei NetEngine AR.
- Resultado: 1.245 modelos (sem mudança), 399 sem data (eram 404), 132 fontes não conferidas (sem mudança). 5 fontes com `accessedAt` de 02/01/2027 (1 relida e 4 novas).
- Base: continuação da branch `rotina/catalogo-2027-01-01` (PR #28 ainda aberto, sem merge).
- Leitura de páginas: os avisos da Cisco vieram de cópias guardadas de outubro de 2026 (revisões de 16/06/2025; o do IX5000, de 05/11/2019). Não carregaram: tabela de datas dos APs Mist e página do SRX4200 (só o título, tabela por JavaScript), notificações de fim de vida da HPE (exigem JavaScript), boletins da Huawei (erro do cliente), calendário de aposentadoria da Sophos e PDFs dos boletins da Extreme (pedido de permissão sem resposta na execução automática). O aviso do EX90 e a lista de avisos da série MX devolveram a página genérica de produtos aposentados da Cisco.

### Mudanças (fontes oficiais)

- **Cisco TelePresence**: cinco modelos ganharam as datas completas dos avisos, todos já fora de suporte.
  - MX300 G2 (EOL12128, emendado): anúncio em 01/11/2017, último pedido em 02/05/2018, última renovação em 28/07/2022, **fim de suporte em 31/05/2023**. Substituto Board Pro 55 G2 (CS-BRDP55-K9) confirmado no aviso.
  - MX700 e MX800 (EOL12745, emendado, cobre MX700D, MX800S e MX800D): anúncio em 01/10/2018, último pedido em 01/04/2019, última renovação em 27/06/2023, **fim de suporte em 31/03/2024**. Substitutos do aviso, agora validados: MX700D para Room 55 Dual (CS-ROOM55D-K9); MX800D para CS-ROOM70DG2-M-K9 e MX800S para CS-ROOM70SG2-M-K9. O pacote sugeria Room Kit Pro. Room 55 Dual e Room 70 G2 também já saíram de venda.
  - SX10 (EOL12999, emendado): anúncio em 30/07/2019, último pedido em 28/01/2020, última renovação em 24/04/2024, **fim de suporte em 31/01/2025**. Substituto do aviso: Room Kit Mini (CS-KIT-MINI-K9), também fora de venda desde 18/06/2024. O pacote sugeria Room Bar.
  - SX80 (EOL13000, emendado): anúncio em 30/04/2019, último pedido em 29/10/2019, última renovação em 24/01/2024, **fim de suporte em 31/10/2024**. Substituto Room Kit Pro (CS-KITPRO-K9) validado para o pacote com câmera Quad; o codec avulso migra para CS-CODEC-PRO-K9.
  - IX5000 (EOL13226): anúncio, último pedido e última entrega em 25/10/2019, última renovação em 20/01/2024, **fim de suporte em 31/10/2024**. A Cisco não indica substituto.
  - Entraram os PIDs exatos dos avisos (CTS-MX700D-1CAM-K9, CTS-MX700D-2CAM-K9, CS-MX700D-2CAM-K9, CS-MX800D-2CAM-K9, CS-MX800S-2CAM-K9, CS-SX10N-MSRP-K9, CTS-SX10N-AU, CTS-SX80-IPQC-K9 e CTS-SX80-IP602C-K9). Regra "Linha TelePresence em fim de vida" atualizada com as datas. SX20, DX70, EX60, EX90 e codecs C seguem sem datas.
- Testes novos em `tests/portfolio.test.ts` (bloco "rotina de catálogo de 02/01/2027"). Nenhum teste existente foi alterado hoje.

### Sem mudança (conferido)

- Check Point Quantum: a tabela "Latest Announcements" (metadado de 29/09/2026) confirma as datas do pacote: 3600 e 3800 com fim de venda em fev/2027 e suporte até fev/2032; 6200 a 7000, 16200, 16600, 26000 e 28000 em out/2026 e out/2031; 16000 com suporte até mar/2027. Nenhuma linha nova. As datas de hardware da linha Spark vieram só em resumo, não no texto literal, e não foram aplicadas. A data de consulta da fonte (`cp-lifecycle`) está fixada em teste de 23/12/2026 e não foi trocada.
- Cisco dispositivos de colaboração (cópias de outubro de 2026): nenhum aviso novo para os modelos do pacote. Na série Room, Room Bar, Room Bar Pro, Room Kit EQ e Room Kit Pro G2 seguem disponíveis; na série Desk, Desk, Desk Mini e Desk Pro G2 aparecem disponíveis (o aviso do Desk Mini é de 14/04/2026 e o do Desk, EOL15929, é posterior à cópia); na série 8800 não há aviso para 8811, 8841, 8851 e 8861. A série Board não tem aviso para os Board Pro G2. A data de consulta de `cisco-ip-phone-8800-series` está fixada em teste e não foi trocada.
- HPE Aruba Central (APs): sem fonte oficial nova. No fórum da HPE, um gerente de produto da HPE (12/02/2026) disse que o AP-515 ainda não tem fim de venda anunciado; não é aviso oficial e não entrou no pacote.
- Fortinet FortiGate, FortiAP, FortiManager e FortiAnalyzer: o Product Life Cycle exige login e nenhum aviso oficial novo apareceu. A busca não trouxe modelo FortiGate novo depois do 1200G.
- Fortinet FortiNAC: as notas de versão não trazem datas de hardware para os modelos da geração CentOS.

### Pendências

- Extreme: o índice de boletins (leitura parcial) mostra atualizações de fim de venda do AP305C e do AP410C/i/e publicadas em 15/10/2026, o aviso do AP460C de 09/06/2026 e os do AP4000 de 17/04 e 04/08/2026. Os PDFs, com as datas, não puderam ser lidos. O índice também lista, em dezembro de 2026, avisos para AP510e, AP510CX, AP650X, AP360i e AP360e, modelos fora do pacote (leitura não literal: confirmar).
- Cisco TelePresence: EX90, EX60, DX70 e codecs C seguem sem datas; o aviso do EX90 não carregou.
- Juniper SRX e Mist, Huawei (switches e AR) e Sophos: nada pôde ser lido hoje.

### Fontes

- Cisco TelePresence: [EOL12128, MX300 G2](https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/telepresence-mx-series/eos-eol-notice-c51-739932.html), [EOL12745, MX700D, MX800S e MX800D](https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/telepresence-mx-series/eos-eol-notice-c51-741439.html), [EOL12999, SX10](https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/telepresence-sx10-quick-set/eos-eol-notice-c51-742666.html), [EOL13000, SX80](https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/telepresence-sx80-codec/eos-eol-notice-c51-742318.html), [EOL13226, IX5000](https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/telepresence-system-3000/eos-eol-notice-c51-743054.html), [lista de avisos da série SX](https://www.cisco.com/c/en/us/products/collaboration-endpoints/telepresence-quick-set-series/eos-eol-notice-listing.html)
- Cisco colaboração: [série Board](https://www.cisco.com/c/en/us/products/collaboration-endpoints/webex-board/eos-eol-notice-listing.html), [série Room](https://www.cisco.com/c/en/us/support/collaboration-endpoints/spark-room-kit-series/series.html), [série Desk](https://www.cisco.com/c/en/us/support/collaboration-endpoints/desktop-collaboration-experience-dx600-series/series.html), [série IP Phone 8800](https://www.cisco.com/c/en/us/support/collaboration-endpoints/unified-ip-phone-8800-series/series.html)
- [Check Point Support Life Cycle Policy](https://www.checkpoint.com/support-services/support-life-cycle-policy/)
- [Extreme Networks: End of Sale and End of Service Life](https://www.extremenetworks.com/support/end-of-sale-and-end-of-support-products)
- Fortinet: [FortiNAC-F 7.6.5, suporte de hardware](https://docs.fortinet.com/document/fortinac-f/7.6.5/release-notes/340147/hardware-support), [FortiNAC 9.2.7, fim de suporte](https://docs.fortinet.com/document/fortinac/9.2.7/release-notes/67951/end-of-support)
- HPE (fórum, não oficial): [Aruba AP-515 Lifecycle](https://community.networking.hpe.com/discussion/aruba-ap-515-lifecycle)

## 2027-01-01 (rotina diária)

- Famílias do lote (11): Cisco Meraki MS e Catalyst-M, Cisco Secure Firewall Management Center (FMC), Cisco HyperFlex, Cisco UCS Fabric Interconnects, Cisco Catalyst wireless (APs), Cisco Meraki MG, Cisco Catalyst switching, Cisco Duo, Cisco ISE (licenças), Cisco Meraki MT e Cisco controladoras wireless.
- Resultado: 1.245 modelos (eram 1.241), 404 sem data (eram 412), 132 fontes não conferidas (sem mudança). 19 fontes com `accessedAt` de 01/01/2027 (10 relidas e 9 novas).
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).
- Leitura de páginas: na primeira rodada, os avisos dos Fabric Interconnects, do HyperFlex M5 e M4, do FMC 1000 e o FAQ do HyperFlex foram recusados (pedido de permissão sem resposta na execução automática). Depois de buscas, funcionaram todos, menos o aviso do HyperFlex M4 e o FAQ, que não foram tentados de novo. A maioria das páginas veio de cópias guardadas de outubro de 2026; o aviso do 9800-L (PDF de 12/2026) e a página do Duo (31/12/2026) vieram atualizados. A página de fim de vida da Meraki foi lida só em parte (o trecho de MS, MG e MT veio inteiro).
- **Testes existentes alterados (2):** o teste de 21/12/2026 afirmava que o C9117 não tinha data de fim de venda, e o de 12/12/2026 aceitava para o FMC 1600 três vereditos que não incluíam o atual. As duas afirmações foram trocadas por valores exatos dos avisos (C9117 com fim de venda em 30/04/2021; FMC 1600 com `RENEWAL_RESTRICTED` e fim de suporte em 30/11/2028). Como isso muda testes existentes, o merge automático não foi feito e o PR fica para revisão do dono.

### Mudanças (fontes oficiais)

- **Cisco controladoras wireless**: **Catalyst 9800-L com fim de venda anunciado em 18/12/2026** (EOL15987): último pedido em 30/06/2027, última entrega em 30/09/2027, última renovação em 30/09/2031, fim de suporte em 30/06/2032, migração validada para CW9800L; a licença LIC-C9800L-PERF sai de venda sem substituto. **C9800-40 e C9800-80 fora de venda desde 31/12/2025** (EOL15034, emendado em 25/08/2026): anúncio em 09/01/2025, última renovação em 31/03/2030, fim de suporte em 31/12/2030; substitutos validados CW9800M (9800-40) e CW9800H1 ou CW9800H2 (9800-80). Entraram em linha CW9800L, CW9800M, CW9800H1 e CW9800H2 (PIDs exatos do aviso). C9800-CL segue em linha. Regra nova WLC-02 (CW9800 roda IOS XE a partir da 17.14.1) e dica de troca atualizada.
- **Cisco Catalyst wireless (APs)**: **C9117 tem aviso próprio** (EOL13598): anúncio em 30/10/2020, fim de venda em 30/04/2021, última renovação em 26/07/2025, **fim de suporte em 30/04/2026**; substituto validado C9130AXI (também fora de venda pelo EOL15855). Regra nova CWL-04. A lista de avisos do Catalyst 9100 só tem o EOL15855 e o EOL13598; C9124 e C9136 seguem sem aviso.
- **Cisco Catalyst switching**: **Catalyst 1000 inteiro fora de venda** (EOL15390, emendado): anúncio em 30/04/2024, fim de venda em 30/04/2025, última renovação em 29/07/2029, fim de suporte em 30/04/2030; substitutos validados C1300-24T-4G e C1300-48P-4G (C1000-24PP, C1000-48PP e C1000FE sem substituto). O EOL15537 (seis PIDs -IN) tem as mesmas datas de venda e suporte.
- **Cisco FMC**: datas completas dos avisos. FMC 1000/2500/4500 (EOL13091): última renovação em 07/10/2023, fim de suporte em 31/07/2024. FMC 1600/2600/4600 (EOL15179): última renovação em 01/03/2028, fim de suporte em 30/11/2028. FMC 1700/2700/4700 (EOL15909): última entrega em 20/03/2027, última renovação em 20/03/2031, fim de suporte em 31/12/2031. FMCv clássica (EOL14868): fim de venda em 19/04/2023, fim de suporte em 30/04/2025. A lista de avisos não tem nada novo para a série x800.
- **Cisco UCS Fabric Interconnects**: série 6200 (EOL12960) **fora de suporte desde 31/05/2024** (o pacote dizia "ainda suportada"); FI 6296UP passou a ter o substituto validado UCS-FI-6454 do aviso. FI 6332 e 6332-16UP (EOL15063): última renovação em 25/01/2028, fim de suporte em 31/10/2028; o SKU de migração passou a ser o exato do aviso, UCS-FI-6536-D-U. FI 6324 (EOL15533): anúncio em 31/10/2024, fim de venda em 30/01/2025, última renovação em 27/04/2029, fim de suporte em 31/12/2030, substituto validado UCSX-S9108-100G; PID UCS-FI-M-6324 incluído.
- **Cisco HyperFlex**: HX220c e HX240c M5 (EOL15062) com anúncio em 01/05/2023, fim de venda em 30/10/2023, última renovação em 25/01/2028 e fim de suporte em 31/10/2028; HX Compute M5 (EOL15064) com as mesmas datas de renovação e suporte. **Correção**: o aviso EOL15171 usado para os HX220c e HX240c M6 cobre só os M6 AMD (HX-C225, HX245C). Os M6 Intel estão no EOL15369: anúncio e fim de venda em 04/04/2024, última entrega em 04/07/2024, **sem data de fim de suporte** no aviso (ficou sem `endOfSupportAt`). O aviso não indica PID substituto.
- **Cisco Duo**: página de edições relida (Free, Essentials US$ 3, Advantage US$ 6 e Premier US$ 9 por usuário por mês), igual ao pacote; `accessedAt` atualizado.
- Testes novos em `tests/portfolio.test.ts` (bloco "rotina de catálogo de 01/01/2027").

### Sem mudança (conferido)

- Meraki MS, MG e MT: página de fim de vida (metadado de 05/11/2026) igual aos pacotes. MS450-12 fora de venda em 29/10/2026; MS210 e MS225 em 30/04/2026; MS390 em 08/03/2025 (MS390-48UX2 em 13/02/2025). Nenhuma linha para MS130, MS150, C9300-M, MG41 ou MG52. Linha MT inteira fora de venda em 10/11/2026, suporte até 30/11/2031, sem substituto. Nenhuma linha anunciada em novembro ou dezembro de 2026 no trecho lido. A data de consulta dessa fonte é compartilhada com outras famílias e fixada em teste de 21/12/2026; não foi trocada.
- Cisco ISE (licenças): a lista de avisos (cópia de 27/10/2026) só tem um aviso de 2026, das versões 3.1 e 3.2 do software; nada de licenças Essentials, Advantage ou Premier. O ISE-PIC (EOL15618) não está no catálogo.
- Duo Ordering Guide não foi relido.

### Pendências

- HyperFlex M4 (aviso EOL de 2019) segue sem data de fim de suporte: a página não foi lida.
- Controladoras AireOS (3504, 5520, 8540) seguem com substitutos em rascunho para C9800-L, C9800-40 e C9800-80, que agora estão fora de venda ou com fim de venda anunciado; vale trocar pela série CW9800 quando houver fonte que ligue os dois.

### Fontes

- Catalyst 9800: [EOL15034, C9800-40/-80](https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/catalyst-c9800-wireless-lan-controller-eol.html), [EOL15987, 9800-L (PDF)](https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/catalyst-9800-l-wireless-controller-eol.pdf), [lista de avisos do Catalyst 9800](https://www.cisco.com/c/en/us/products/wireless/catalyst-9800-series-wireless-controllers/eos-eol-notice-listing.html)
- Catalyst 9100 e 1000: [EOL13598, C9117](https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/eos-eol-notice-c51-744421.html), [lista de avisos do Catalyst 9100](https://www.cisco.com/c/en/us/products/wireless/catalyst-9100ax-access-points/eos-eol-notice-listing.html), [EOL15390, Catalyst 1000](https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-1000-series-switches/catalyst-1000-series-switches-eol.html), [EOL15537, Catalyst 1000 (Select Models)](https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-1000-series-switches/catalyst-1000-ser-switches-eol.html), [lista de avisos do Catalyst 1000](https://www.cisco.com/c/en/us/products/switches/catalyst-1000-series-switches/eos-eol-notice-listing.html)
- FMC: [EOL13091](https://www.cisco.com/c/en/us/products/collateral/security/firesight-management-center/eos-eol-notice-c51-742625.html), [EOL15179 (PDF)](https://www.cisco.com/c/en/us/products/collateral/security/firesight-management-center/secure-fmc-platforms-1600-2600-4600-eol.pdf), [EOL15909](https://www.cisco.com/c/en/us/products/collateral/security/firesight-management-center/fmc-x700-1700-2700-4700-eol.html), [EOL14868](https://www.cisco.com/c/en/us/products/collateral/security/firesight-management-center/secure-firewall-mgmt-center-virtual-classic-license-eol.html), [lista de avisos do FMC](https://www.cisco.com/c/en/us/products/security/firepower-management-center/eos-eol-notice-listing.html)
- UCS: [EOL12960, FI 6200](https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-b-series-blade-servers/eos-eol-notice-c51-742066.html), [EOL15063, FI 6332](https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-fabric-interconnect-f1-6332-16up-eol.html), [EOL15533, FI 6324](https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-6324-fabric-interconnect-eol.html), [lista de avisos da série 6300](https://www.cisco.com/c/en/us/products/servers-unified-computing/ucs-6300-series-fabric-interconnects/eos-eol-notice-listing.html)
- HyperFlex: [EOL15062, M5](https://www.cisco.com/c/en/us/products/collateral/hyperconverged-infrastructure/hyperflex-hx-series/hyperconverged-m5-eol.html), [EOL15064, Compute M5](https://www.cisco.com/c/en/us/products/collateral/hyperconverged-infrastructure/hyperflex-hx-series/hyperflex-compute-m5-eol.html), [EOL15171, M6 AMD](https://www.cisco.com/c/en/us/products/collateral/hyperconverged-infrastructure/hyperflex-hx-series/hyperflex-conve-comp-m6-platform-eol.html), [EOL15369, M6 Intel](https://www.cisco.com/c/en/us/products/collateral/hyperconverged-infrastructure/hyperflex-hx-series/hyperflex-converged-compute-m6-platform-eol.html), [lista de avisos do HyperFlex](https://www.cisco.com/c/en/us/products/hyperconverged-infrastructure/hyperflex-hx-series/eos-eol-notice-listing.html)
- Duo: [Editions and Pricing](https://duo.com/editions-and-pricing)
- Meraki: [End-of-Life Products and Dates](https://documentation.meraki.com/Platform_Management/Product_Information/End-of-Life_Notices/Meraki_End-of-Life_%28EOL%29_Products_and_Dates)
- ISE: [lista de avisos do ISE](https://www.cisco.com/c/en/us/products/security/identity-services-engine/eos-eol-notice-listing.html), [EOL15618, ISE-PIC](https://www.cisco.com/c/en/us/products/collateral/security/ise-passive-identity-connector/ise-pic-eol.html)

## 2026-12-31 (rotina diária)

- Famílias do lote (14): Cisco ISE (appliances SNS), Cisco roteamento e Catalyst SD-WAN, Cisco Secure Access, Splunk (Cisco), Fortinet FortiEDR, Fortinet FortiFlex, Juniper Secure Edge, Palo Alto Networks NGFW, Sophos SD-RED, Cisco Meraki MX e Z, Cisco Secure Firewall, Cisco Meraki MV, WatchGuard Firebox e Cisco Meraki MR.
- Resultado: 1.241 modelos (eram 1.226), 412 sem data (sem mudança), 132 fontes não conferidas (sem mudança). 2 fontes novas com `accessedAt` de 31/12/2026.
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).
- Leitura de páginas: a primeira rodada falhou nas páginas que não tinham aparecido em busca (pedido de permissão sem resposta na execução automática): listas de avisos da série 1000 e do ASR 1000, página da série 4000 e página de suporte do ISE em inglês. Depois de buscas, funcionaram: a página de fim de vida do Meraki, as páginas de fim de venda e de datas de hardware da Palo Alto, a referência de hardware e a ficha da série PA-5500, o blog da quinta geração, a política de fim de vida da WatchGuard (cópia de 31/12/2026, lida em parte) e o lembrete do T15, o guia de compatibilidade do Threat Defense (cópia de 26/10/2026; a seção de fim de vida veio só em resumo), a página de suporte do ISE em português, os avisos EOL13587, EOL15839, EOL15975, EOL14900, EOL15268 e EOL15273, o calendário de retirada da Sophos, a política de hardware da Sophos, as páginas do FortiEDR, do FortiFlex e do Juniper Secure Edge (versão GB) e as páginas de preço da Splunk.

### Mudanças (fontes oficiais)

- **Palo Alto NGFW**: entraram os 8 modelos da série PA-5500 pela referência de hardware (atualizada em 14/12/2026): PA-5540, PA-5550, PA-5560, PA-5570 e PA-5580 (PAN-OS 12.1.2 ou superior) e PA-5510, PA-5520 e PA-5530 (PAN-OS 12.2.4 ou superior, anunciados no blog de 16/10/2026). Pelo mesmo blog entraram a série PA-1500 (PA-1510-POE, PA-1520-POE e PA-1530-POE) e a série PA-50R (PA-52R-5G, PA-54R-POE, PA-54R-POE-D-5G e PA-56R-POE-5G). Todos em linha, sem datas e **sem part number**, porque nenhuma fonte lida publica os PIDs. A série PA-3500 foi citada sem nomes de modelo e não entrou. Regra nova PAN-05 (quinta geração). O sucessor do PA-5450 segue em rascunho (o aviso indica só a série PA-5500), com nota atualizada.
- Testes novos em `tests/portfolio.test.ts` (bloco "rotina de catálogo de 31/12/2026").

### Sem mudança (conferido)

- Meraki MX, MR e MV: página de fim de vida (metadado de 05/11/2026) igual aos pacotes: MX67C e MX68CW fora de venda em 27/11/2026; MR36, MR36H, MR44, MR46 e MR46E saem de venda hoje (31/12/2026), suporte até 31/12/2031; MV Gen 2 fora de venda desde 31/12/2025. Nenhuma linha para MX67, MX68, MX75, MX85, MX95, MX105, MX250, MX450, Z4, Cisco 8000 G2, MR28, MR57, MR78, MR86, CW916x, CW917x e câmeras MV atuais.
- Palo Alto: datas do PA-400 (22/03/2027), PA-5450 (22/11/2026), PA-7000, PA-220R, PA-800, PA-3200 e PA-5200 conferem. Avisos de dezembro de 2026 são só de software (Colo Connect 100G, já carregado, e CyberArk).
- WatchGuard Firebox: tabela igual ao pacote (T25-W, T45-PoE, T45-W-PoE, M290, M590 e M690 já carregados). M4800, M5800, T1x5 e Mx95 sem linha. Notícia de 12/08/2026 confirma o fim de vida do T15 e T15-W em março de 2027. O Fireware 2026.5 passou a exigir licença ativa para VPN; não muda níveis nem SKUs.
- Cisco ISE: a página em português lista a série 3800 sem aviso de fim de venda (guias de 25/11 e 02/12/2026); último aviso de hardware é o da série 3700 (EOL15685). EOL13587 (Base, Plus e Apex) é de 2022, sem mudança.
- Cisco Secure Access: EOL15839 igual ao pacote (emenda de 29/07/2026). EOL15975 (Umbrella SIG e DNS) já carregado na família Umbrella.
- Cisco roteamento: EOL14900 cobre só os bundles C8200-DNA, C8300-DNA e C8500-DNA (2022), não os chassis. EOL15268 (ISR 1000 com LTE CAT 6) e EOL15273 (G.SHDSL) cobrem PIDs fora do pacote. As listas de avisos da série 1000, do ASR 1000 e da série 4000 não foram lidas.
- Cisco Secure Firewall: guia de compatibilidade (atualizado em 22/09/2026) sem aviso para Firepower 1000, 3100, 4200, 6100 ou Secure Firewall 200 e 1200, mas só pelo resumo da seção; data de consulta não trocada.
- Sophos SD-RED: calendário (atualizado em 04/12/2026) igual ao pacote; módulo 3G/4G fora de venda desde 22/12/2026, já carregado.
- FortiEDR, FortiFlex, Juniper Secure Edge e Splunk: páginas sem fim de venda, migração ou nível novo. Splunk segue com Workload, Ingest, Activity-based e Entity Pricing.
- Datas de consulta: as fontes relidas de Meraki, Palo Alto, WatchGuard, Secure Access, Sophos, Fortinet, Juniper e Splunk têm `accessedAt` fixado em testes de rotinas anteriores e não foram trocadas.

### Fontes

- Palo Alto: [PA-5500 Series Firewall Overview](https://docs.paloaltonetworks.com/hardware/pa-5500-hardware-reference/pa-5500-series-firewall-overview), [blog da quinta geração](https://www.paloaltonetworks.com/blog/network-security/expanding-our-5th-gen-hardware-firewalls-built-for-ai-scale-and-quantum-resilience/), [ficha PA-5500](https://www.paloaltonetworks.com/resources/datasheets/pa-5500-series), [End-of-Sale](https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-sale), [Hardware End-of-Life Dates](https://www.paloaltonetworks.com/services/support/end-of-life-announcements/hardware-end-of-life-dates)
- Meraki: [End-of-Life Products and Dates](https://documentation.meraki.com/Platform_Management/Product_Information/End-of-Life_Notices/Meraki_End-of-Life_%28EOL%29_Products_and_Dates)
- WatchGuard: [End of Life Policy](https://www.watchguard.com/wgrd-trust-center/end-of-life-policy), [lembrete do T15 e T15-W](https://www.watchguard.com/node/121716)
- Cisco: [Threat Defense Compatibility Guide](https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/compatibility/threat-defense-compatibility.html), [ISE (pt-BR)](https://www.cisco.com/c/pt_br/support/security/identity-services-engine/series.html), [EOL13587](https://cisco.com/c/en/us/products/collateral/security/identity-services-engine/identity-services-engine-base-plus-apex-license-pids-eol.html), [EOL15839](https://www.cisco.com/c/en/us/products/collateral/security/security-cloud/secure-access-old-license-pids-eol.html), [EOL15975](https://www.cisco.com/c/en/us/products/collateral/security/security-cloud/umbrella-sig-dns-eol.html), [EOL14900](https://cisco.com/c/en/us/products/collateral/routers/catalyst-8300-series-edge-platforms/select-catalyst-8300-8200-8500-series-convenience-bundles-eol.html), [EOL15268](https://www.cisco.com/c/en/us/products/collateral/routers/1000-series-integrated-services-routers-isr/select-isr-1000-routers-integrated-cat-6-lte-eol.html), [EOL15273](https://www.cisco.com/c/en/us/products/collateral/routers/1000-series-integrated-services-routers-isr/select-isr-1000-routers-g-shdsl-wan-interface-eol.html)
- Sophos: [Network security lifecycle](https://docs.sophos.com/nsg/product-retirement-calendar/), [Network Security Hardware](https://docs.sophos.com/support/help/en-us/lifecycle/hardware/)
- Fortinet: [FortiEDR](https://www.fortinet.com/products/endpoint-security/fortiedr.html), [FortiFlex](https://www.fortinet.com/products/fortiflex)
- Juniper: [Secure Edge](https://www.juniper.net/gb/en/products/security/secure-edge.html)
- Splunk: [Pricing Models](https://www.splunk.com/en_us/products/pricing/pricing-models.html), [Pricing](https://splunk.com/pricing)

## 2026-12-30 (rotina diária)

- Famílias do lote (14): Sophos Email, Sophos Mobile, Sophos NDR, Sophos Phish Threat, Sophos ZTNA, WatchGuard AuthPoint, WatchGuard Endpoint Security, WatchGuard Firebox V e Firebox Cloud, WatchGuard FireCloud Internet Access, WatchGuard ThreatSync+, WatchGuard Secure Wi-Fi, Cisco Nexus (DCN), Check Point SASE e Splunk AppDynamics.
- Resultado: 1.226 modelos (eram 1.218), 412 sem data (sem mudança), 132 fontes não conferidas (sem mudança: as páginas de produto da Sophos e da WatchGuard seguem sem leitura). 9 fontes têm `accessedAt` de 30/12/2026.
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).
- Leitura de páginas: a primeira rodada falhou em todas as páginas (pedido de permissão sem resposta na execução automática), inclusive as páginas de produto da Sophos e da WatchGuard, a lista de avisos do Nexus 9000, a página do Check Point SASE e as páginas da Splunk citadas nos pacotes. Depois de uma busca, funcionaram: a política de fim de vida da WatchGuard (cópia de 29/12/2026, lida em parte), o blog de fim de vida dos APs Wi-Fi 5, a página de licenças de AP, o aviso EOL15575, o aviso do NX-OS 9.3(16), as páginas de suporte da série Nexus 9000 e do 92348GC-X, a página de fim de vida da Sophos, o artigo de ciclo de vida de rede da Sophos, o solution brief do Managed Harmony SASE e duas páginas de ajuda da Splunk. O calendário de retirada do Sophos Mobile (KBA-000003377) voltou vazio.

### Mudanças (fontes oficiais)

- **WatchGuard Secure Wi-Fi**: **AP125, AP225W, AP325, AP327X e AP420 chegam ao fim de vida em 31/12/2026** (blog de 19/11/2026). Entraram AP125 (fim de venda 01/03/2022), AP225W (01/05/2022), AP325 (01/07/2022) e AP327X (01/05/2022), com substitutos validados AP130, AP130, AP330 ou AP340 e AP332CR. A tabela de fim de vida indica o AP230W para o AP225W, mas o AP230W também sai de venda; usado o AP130 do blog (nota). **AP230W sai de venda em 31/12/2026**, fim de vida em 30/06/2032, migração AP130. AP340 entrou em linha. Regras WGW-02 (fim de vida do Wi-Fi 5, desligamento do Wi-Fi Cloud em janeiro de 2027 e remoção do Gateway Wireless Controller no Fireware v2027.1) e WGW-03 (licenças legadas Basic, Secure e Total Wi-Fi), recurso do USP Wi-Fi Management e dica de ciclo de vida. O leitor de SKU passou a reconhecer modelos com sufixo W e X (AP225W, AP230W, AP327X).
- **Cisco Nexus**: entrou o N9K-C92348GC-X pelo EOL15575 (anúncio em 03/03/2025, fim de venda em 01/09/2025, última renovação em 27/11/2029, fim de suporte em 31/08/2030), com substituto validado N9K-C92348GC-FX3, que entrou em linha. Regra DCN-04: NX-OS 9.3(16) fora de venda e de manutenção em 07/04/2026, suporte até 31/12/2027, sem release substituto. A página da série confirma que nenhum aviso de 2026 cita os modelos FX2, FX3, FXP, GX, GX2B, o N9K-C9408 ou o N9K-C9508 (só avisos de campo FN74406 e FN74095 para FX3 e FX3P, que não são fim de venda).
- **Check Point SASE**: fonte nova com o solution brief do Managed Harmony SASE (pacotes Essentials, Premium e Complete do serviço gerenciado; 1 Cloud Edge Gateway a cada 100 usuários). Os níveis do pacote não mudaram; nota com a divergência (Complete e Enterprise).
- **Sophos Mobile**: página de fim de venda e de fim de vida relida, sem itens novos (`accessedAt` atualizado).
- Testes novos em `tests/portfolio.test.ts` (bloco "rotina de catálogo de 30/12/2026").

### Sem mudança (pendências)

- Sophos Email, NDR, Phish Threat e ZTNA: páginas de produto sem leitura; a página de fim de vida não tem itens desses produtos, e o artigo de ciclo de vida de rede (dezembro de 2026) só trata de Firewall, Switch, SD-RED, Wireless e UTM. Sophos Mobile: calendário KBA-000003377 sem conteúdo.
- WatchGuard AuthPoint, Endpoint, FireCloud, ThreatSync+ e Firebox V/Cloud: a política de fim de vida não tem linhas novas para esses produtos (endpoint igual ao pacote; FireCloud Connection Manager em 01/03/2027 já carregado). Páginas de produto sem leitura. A data de consulta da tabela de APs (`wg-wifi-eol`) não foi trocada porque um teste de 23/12/2026 a fixa; a releitura entrou como fonte nova.
- Splunk AppDynamics: a página de definições de licença 26.10 só define unidades (CPU Core por instância); a lista de avisos de suporte não tem aviso novo de licenciamento ou edição com data. Nenhuma mudança no pacote.
- Cisco Nexus: o aviso do NX-OS 9.3(16) imprime 31/08/2025 como fim das correções de vulnerabilidade, anterior ao anúncio; a data não foi usada.

### Fontes

- WatchGuard: [End of Life Policy](https://www.watchguard.com/wgrd-trust-center/end-of-life-policy), [WiFi 5: End of Life for Legacy WatchGuard Wi-Fi Access Points](https://www.watchguard.com/wgrd-blog/wifi-5-end-life-legacy-watchguard-wi-fi-access-points), [About Access Point Licenses and Expiration](https://www.watchguard.com/help/docs/help-center/en-US/Content/en-US/my_products/access_point_license_expiration.html)
- Cisco: [EOL15575, N9K-C92348GC-X](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/nexus-n9k-c92348gc-x-fixed-switch-eol.html), [NX-OS 9.3(16)](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/nexus-3000-9000-releases-9-3-16-eol.html), [série Nexus 9000](https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/series.html), [Nexus 92348GC-X](https://www.cisco.com/c/en/us/support/switches/nexus-92348gc-x-switch/model.html)
- Check Point: [Managed Harmony SASE (PDF)](https://sc1.checkpoint.com/uc/igs/datasheets/Managed_Harmony_SASE_SB.pdf)
- Sophos: [End of Sale, End of Life](https://www.sophos.com/en-us/content/product-lifecycle), [Lifecycle Updates for Network Security Products](https://www.sophos.com/en-us/partner-news/important-lifecycle-updates-for-network-security-products-and-solutions)
- Splunk: [License Entitlement Definitions (26.10)](https://help.splunk.com/en/appdynamics-saas/licensing/26.10.0/license-entitlements-and-restrictions/license-entitlement-definitions), [AppDynamics Support Advisories](https://help.splunk.com/en/appdynamics-saas/product-announcements-and-alerts/appdynamics-support-advisories/appdynamics-support-advisories)

## 2026-12-29 (rotina diária)

- Famílias do lote (14): Fortinet FortiCamera e FortiRecorder, FortiClient e EMS, FortiEDR, FortiFlex, HPE Aruba Networking SSE, Huawei iMaster NCE, Juniper Apstra, Juniper Secure Edge, Palo Alto Cortex Cloud, Cortex XDR, Cortex XSIAM, Cortex XSOAR, IoT Security (Device Security) e Panorama.
- Resultado: 1.218 modelos (sem mudança), 412 sem data (sem mudança), 132 fontes não conferidas (eram 135: páginas de produto do FortiEDR, do FortiFlex e do Juniper Secure Edge lidas). 6 fontes têm `accessedAt` de 29/12/2026.
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).
- Leitura de páginas: funcionou para as páginas de fim de venda, de fim de vida e de hardware da Palo Alto, a página de planos do Cortex Cloud, os guias de pedidos do FortiClient, FortiEndpoint, FortiEDR, FortiCamera e FortiFlex (todos na mesma revisão), o blog e o comunicado do FortiEndpoint, as páginas do FortiEDR e do FortiFlex (em parte em resumo), a página do Juniper Secure Edge (em parte), a QuickSpecs do HPE Aruba SSE (em parte) e o comunicado da HPE de 27/10/2026. Falharam: a tabela de releases do Apstra (carrega por script), a página do Apstra Data Center Director (bloqueada por robots.txt), os avisos de ciclo de vida do Huawei NCE (erro do site) e as páginas de produto do FortiClient e do FortiCamera (pedido de permissão sem resposta na execução automática).

### Mudanças (fontes oficiais)

- **Palo Alto Cortex XSIAM**: regra com o fim dos produtos QRadar SaaS comprados da IBM (fora de venda desde 14/04/2025): QRadar on Cloud, Cloud-Native SIEM, QRadar Suite SOAR, SOAR on Cloud, Randori Recon e Log Insights com fim de vida em 14/04/2026; QRadar Suite EDR e XDR, X-Force Threat Intelligence, Randori Attack e QRadar Advisor with Watson em 31/08/2026. Migração sem custo para Cortex XSIAM ou outras soluções Cortex; o QRadar on-premises não é afetado. Fonte nova `pan-eos-qradar-saas`.
- **Palo Alto Cortex Cloud**: regra do workload protegido atualizada pela página de planos (1 VM, 1 endpoint, 10 contêineres, 10 buckets, 2 bancos PaaS, 1 TB em DBaaS, 4 usuários SaaS, 1 conexão on-premises, 4 ativos do Cloud ASM); a leitura de 17/12/2026 tinha registrado 10 usuários SaaS. Regra nova com os add-ons e o transbordo só de Posture para Runtime. Fonte nova `pan-cortex-cloud-license-plans-2912` ao lado da antiga (data fixada em teste).
- **Fortinet FortiClient**: regra FCT-04 com a migração para o FortiEndpoint (só em nuvem; FortiClient Cloud migra por co-term; sem upgrade a partir de FortiEDR ou FortiDLP; sem misturar SKUs no mesmo EMS; quem precisa de gerência on-premises segue com EMS e FortiEDR). Fonte nova: blog do FortiEndpoint de 14/07/2026 (o FortiDLP passou para o FortiEndpoint; nenhum fim de venda do FortiClient ou do FortiEDR).
- **Fortinet FortiEDR**: regra FEDR-04 com os SKUs dos bundles (FEDR1-350, 348 e 394; gerenciados 391, 349 e 597), as faixas do BPS e a quantidade mínima de 500 (100 nas famílias 350, 391, 392 e 349). Nota sobre o nome EPP/EDR-Basic e EPP/EDR-Light no mesmo guia. Página de produto passou a conferida.
- **Fortinet FortiCamera**: regras com os SKUs das câmeras de nuvem (FCM-FB85-CA, FD55-CA, FE120B-CA, CD51-C, CD55-C e MC51-C), a assinatura FC1-10-FCCLD-518-01-DD e o suporte dos gravadores. Nota com a divergência do limite da FRC-VM (1.024 na tabela, 1.000 nas perguntas frequentes).
- **Fortinet FortiFlex**: regra com os SKUs dos programas Enterprise (FC-10-ELAVR-221-02-DD) e MSSP (FC-10-ELAVS-221-02-12), versões de governo e faturamento mensal (FCB-ELAVM-01 a 03). Nota com a divergência da validade do pacote de 1M pontos. Página de produto passou a conferida.
- **HPE Aruba Networking SSE**: regra com o SKU configurável S0H30AAS (atributos Fnd, FndSWG, FndP, ADV e ADVP), os níveis de suporte Basic, Select e Premier do Customer Success Package e o Sandbox Package S0H31AAS. A nota do Advanced Plus agora traz a composição do nível. A data de consulta da QuickSpecs não foi trocada porque um teste de 17/12/2026 a fixa.
- **Juniper Secure Edge**: página de produto lida (URL atualizada para `/products/security/secure-edge.html/`): segue como produto atual, sem aviso de fim de venda e sem menção ao HPE Aruba SSE.
- Testes novos em `tests/portfolio.test.ts` (bloco "rotina de catálogo de 29/12/2026").

### Sem mudança (pendências)

- Palo Alto Panorama: tabela de hardware relida, igual ao pacote; M-300 e M-700 sem data de fim de venda. Cortex XDR e XSOAR: End-of-Life Summary relido, sem novidade (agente XDR 9.0 com fim de vida em 23/08/2026, já passado, e versões 9.1 a 9.4 como no pacote). IoT Security: aviso de 01/08/2025 confere com o pacote. Página de fim de venda sem aviso novo do Cortex ou do Panorama; o único aviso de dezembro de 2026 é o Colo Connect 100G do Prisma Access, já carregado. O aviso de serviços profissionais legados (fim de venda em 01/02/2026, com SKUs de consultoria de XDR, XSOAR, XSIAM e Prisma Cloud) não foi cadastrado, porque não afeta renovação de licença.
- Juniper Apstra: a tabela de releases e a página do produto não puderam ser lidas; sem aviso de fim de venda encontrado.
- Huawei iMaster NCE: a página de avisos de ciclo de vida voltou com erro; a busca só achou um aviso de switches (EOM dos CE6863H), fora desta família.
- HPE: o comunicado de 27/10/2026 integra o EdgeConnect (SASE) ao Mist e ao Aruba Central e não fala de fim de venda do Aruba SSE nem do Juniper Secure Edge.
- FortiClient e FortiCamera: páginas de produto não lidas. Os guias de pedidos do lote seguem na mesma revisão; as datas de consulta deles não foram trocadas porque um teste de 16/12/2026 as fixa.

### Fontes

- Palo Alto Networks: [End-of-Sale Announcements](https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-sale), [End-of-Life Summary](https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-life-summary), [Hardware End-of-Life Dates](https://www.paloaltonetworks.com/services/support/end-of-life-announcements/hardware-end-of-life-dates), [Cortex Cloud: Understand license plans](https://cortex-docs.paloaltonetworks.com/cortex-cloud-runtime-security/get-started/understand-license-plans)
- Fortinet: [FortiClient Ordering Guide](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-forticlient.pdf), [FortiEndpoint Ordering Guide](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiendpoint.pdf), [FortiEDR Ordering Guide](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiedr.pdf), [FortiCamera and FortiRecorder Ordering Guide](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-forticam.pdf), [FortiFlex Ordering Guide](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-flex-vm.pdf), [FortiEndpoint Expands Security for the AI Era (blog)](https://www.fortinet.com/blog/security-operations/fortiendpoint-expands-security-for-the-ai-era), [comunicado do FortiEndpoint](https://www.fortinet.com/corporate/about-us/newsroom/press-releases/2026/fortinet-expands-fortiendpoint-with-new-capabilities-for-the-ai-era), [FortiEDR](https://www.fortinet.com/products/endpoint-security/fortiedr), [FortiFlex](https://www.fortinet.com/products/fortiflex)
- HPE e Juniper: [HPE Aruba Networking SSE QuickSpecs](https://www.hpe.com/us/en/collaterals/collateral.a50009212enw.html), [Juniper Secure Edge](https://www.juniper.net/us/en/products/security/secure-edge.html/), [comunicado da HPE de 27/10/2026](https://www.hpe.com/us/en/newsroom/press-release/2026/10/hpe-unifies-visibility-of-premier-wired-wireless-and-sase-solutions-to-optimize-user-and-application-experiences-from-edge-to-cloud.html)

## 2026-12-28 (rotina diária)

- Famílias do lote (14): Cisco Secure Client (AnyConnect), Cisco Secure Email, Cisco Secure Endpoint, Cisco Secure Workload, Cisco Smart Net e Solution Support, Cisco Spaces, Cisco ThousandEyes, Cisco Umbrella, Cisco Webex (Flex 3.0), Cisco Webex Contact Center, Cisco XDR, ExtremeControl e ExtremeCloud IQ NAC, ExtremeCloud SD-WAN e Fortinet FortiAuthenticator e FortiToken.
- Resultado: 1.218 modelos (eram 1.217), 412 sem data (sem mudança), 135 fontes não conferidas (sem mudança: as páginas de produto citadas nos pacotes não foram relidas). 22 fontes novas têm `accessedAt` de 28/12/2026.
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).
- Leitura de páginas: funcionou para os avisos e listas da Cisco (a maioria em cópias armazenadas de outubro de 2026), o guia de pedidos do Secure Client (lido até a tabela 5; o resto só em resumo), o PDF dos serviços legados da Cisco, a documentação do ThousandEyes, o post da Fortinet na comunidade e o guia do FortiToken. Recusadas porque o pedido de permissão não teve resposta na execução automática: os três boletins em PDF da Extreme (sitecorecontenthub.cloud) e o guia de pedidos do FortiAuthenticator.

### Mudanças (fontes oficiais)

- **Cisco Smart Net e Solution Support**: **Solution Support, Expert Care, Spares Onsite, Business 4HR RMA, Smart Assist, UCS Onsite Troubleshooting e Services Full Coverage saíram de venda e de renovação em 25/07/2026** (anúncio de 10/09/2025, atualizado em 26/01/2026), com suporte dos contratos ativos até 25/07/2031. Alternativas: Solution Support para Cisco Support - Standard, Expert Care para Cisco Support - Signature, Smart Assist para Cisco Support, UCS Onsite Troubleshooting para 24x7x4 Onsite RMA, Services Full Coverage para Services EA. O Extended End of Vulnerability Support foi retirado do aviso e continua à venda. Regra SVC-04, dica e nota (o Cisco Support ainda não tem nível no pacote; o aviso não traz códigos de serviço).
- **Cisco Umbrella**: pacotes antigos do EOL15688 (fim de venda e de renovação em 30/09/2025, suporte até 30/09/2030) entraram como SKUs legados validados: UMBRELLA-SUB, UMBRELLA-ENT-SUB e UMBRELLA-MR-SUB para UMB-SEC-SUB; UMB-PROFESSIONAL para UMB-DNS-ESS-K9; UMB-INSIGHTS-K9 e UMB-PLATFORM-K9 para UMB-DNS-ADV-K9; UMB-SIG-ADDON para UMB-SIG-ESS-K9. UMB-RESERVED-IP para UMB-RESERVED-IP-R (EOL15507: fim de venda em 03/01/2025, suporte até 31/01/2028). Regras UMB-03 e UMB-04. A lista do Security Cloud não tem aviso de novembro ou dezembro de 2026.
- **Cisco Secure Endpoint**: entrou o Private Cloud Appliance 3000 (AMPPC3000-K9) pelo EOL15077: anúncio em 15/05/2023, fim de venda em 30/10/2023, última renovação em 25/01/2028, fim de suporte em 31/10/2028, substituto validado SEPC4000-K9 (que também já saiu de venda). Regra SEP-04.
- **Cisco Secure Email**: Cloud Mailbox Defense (EOL15301: fim de venda em 02/10/2024, suporte até 31/10/2027, renovação pelo ETD-SEC-SUB), bundles sob EMAIL-SEC-SUB e L-CES-SUB (EOL14510: fim de venda em 28/03/2022, suporte até 31/03/2027, migração para CSEMAIL-SEC-SUB) e Phishing Defense (EOL14864: fim de venda em 14/12/2022, suporte até 31/12/2027, substituto ETD-ESS-LIC). Regras SEM-03 a SEM-05, três SKUs legados validados e dica de ciclo de vida.
- **Cisco Secure Client**: guia de pedidos atualizado em 08/09/2026. Advantage e Premier por usuários únicos, mínimo de 25, de 12 a 60 meses (padrão de 36); só o Advantage tem perpétua (L-AC-PLS-P-G). VPN Only é perpétuo por conexões simultâneas por headend e não convive com Advantage ou Premier. Regras SCL-02 e SCL-03; o leitor de SKU passou a reconhecer as faixas -10 e -11 (L-AC-PLS/APX-xY-10/11) e o VPN Only perpétuo (L-AC-VPNO-25=, -50=, -100=). A lista de avisos não tem nada novo para as licenças.
- **Cisco Webex**: Training Center (EOL15602) e Support Center (EOL15653) com fim de venda em 15/09/2025 e sem suporte desde 31/03/2026; Webex Calling SP (EOL14860, emendado em 22/10/2026, sem suporte desde 30/04/2025) com os oito PIDs A-FLEX-*-SP e A-WORK-SP* como SKUs legados validados; Flex 3.0 for Education (EOL14869, sem suporte desde 30/06/2026), A-FLEX-3-EDU legado para A-FLEX-3. Regras WX-06 e WX-07 e dica. A lista do Flex Plan não tem aviso novo depois do UCM Cloud for Government (14/10/2026).
- **Cisco Webex Contact Center**: add-ons A-FLEX-WCCE-* do Webex Contact Center Enterprise (EOL15081): fim de venda em 31/01/2024, sem suporte desde 31/01/2026, sem SKU substituto (SolutionsPlus). Regra WXCC-06.
- **Cisco ThousandEyes**: regra TE-04 com o ciclo de suporte dos Enterprise Agents (Ubuntu 22.04 com fim de suporte em 30/04/2027 e fim de vida em 30/06/2027; RHEL/Oracle Linux 9.6 com fim de suporte em 30/05/2027) e regra TE-05 com o serviço AS-F ThousandEyes IICV fora de venda em 20/04/2026, sem substituto.
- **Cisco Spaces**: regra com o fim do Connector 2.x (fim de venda em 11/10/2024, sem suporte desde 31/10/2024, migração para o Connector 3). A página da série segue Available, sem aviso de 2025 ou 2026.
- **Fortinet FortiAuthenticator**: regra FAC-05 (desde 01/12/2025, contratos novos do FortiAuthenticator Cloud não incluem FortiIdentity Cloud; MFA à parte) e FAC-06 (o guia FTK-OG-R19-20260929 não permite transferir licenças de FortiToken enviadas a partir de 04/08/2025).
- Testes novos em `tests/portfolio.test.ts` (bloco "rotina de catálogo de 28/12/2026").

### Sem mudança (pendências)

- Extreme (ExtremeControl e SD-WAN): os três boletins em PDF (NAC/UZTNA de 07/10/2026, SD-WAN de 12/05/2026 e IPE-40ax-V2 de 28/09/2026) foram localizados na lista oficial, mas a leitura foi recusada; as datas efetivas e os substitutos seguem sem carga. A cópia da lista (27/10/2026) não mostra o aviso de 15/12/2026 dos appliances 30ax, 30so, 420ax e 2200ax citado em 19/12/2026. A data de consulta da lista não foi trocada porque um teste de 16/12/2026 a fixa.
- Cisco Secure Workload: lista de avisos relida (cópia de 17/10/2026), sem aviso novo além do M6 e do M5; os avisos de 2019 (Tetration M4 e PIDs de assinatura on-premises) não foram lidos. Data de consulta mantida (teste de 25/12/2026).
- Cisco XDR: a página da série só lista os avisos de 14/08/2024 e 03/07/2025, já carregados.
- Fortinet: o guia de pedidos do FortiAuthenticator não pôde ser lido; o do FortiToken segue na revisão R19, sem fim de pedido (data de consulta mantida pelo teste de 16/12/2026).
- Cisco Secure Client: SKUs VPN Only acima de 100 conexões e as seções 6 e 7 do guia só vieram em resumo e não foram cadastrados.

### Fontes

- Cisco serviços: [Solution Support e serviços legados (PDF)](https://www.cisco.com/c/dam/en_us/about/doing_business/legal/service_descriptions/docs/eos-eol-announcement-legacy-offers.pdf), [End of Sales Services Announcements](https://www.cisco.com/c/en/us/about/legal/service-descriptions/end-of-sale-service-eos.html), [AS-F ThousandEyes IICV (PDF)](https://www.cisco.com/c/dam/en_us/about/doing_business/legal/service_descriptions/docs/external_as-f-thousandeyes-iicv-eos-annoucement-cisco-july2025.pdf)
- Cisco Umbrella: [EOL15688, Some Legacy Offers](https://www.cisco.com/c/en/us/products/collateral/security/security-cloud/legacy-umbrella-offers-eol.html), [EOL15507, Reserved IP](https://www.cisco.com/c/en/us/products/collateral/security/security-cloud/umbrella-reserved-ip-eol.html), [lista do Security Cloud](https://www.cisco.com/c/en/us/products/security/security-cloud/eos-eol-notice-listing.html)
- Cisco Secure Endpoint e Email: [EOL15077, Private Cloud 3000](https://www.cisco.com/c/en/us/products/collateral/security/amp-for-endpoints/sec-endpoint-cloud-appliance-3000-mod-eol.html), [EOL15301, Cloud Mailbox Defense](https://www.cisco.com/c/en/us/products/collateral/security/email-security-appliance/sec-cloud-mailbox-def-eol.html), [EOL14510, bundles EMAIL-SEC-SUB e L-CES-SUB](https://www.cisco.com/c/en/us/products/collateral/security/email-security-appliance/secure-email-subscriptions-eol.html), [EOL14864, Phishing Defense](https://www.cisco.com/c/en/us/products/collateral/security/email-security-appliance/agari-phishing-domain-protection-eol.html)
- Cisco Secure Client: [Ordering Guide](https://www.cisco.com/c/en/us/products/collateral/security/anyconnect-secure-mobility-client/secure-client-og.html)
- Cisco Webex: [EOL14860, Webex Calling SP](https://www.cisco.com/c/en/us/products/collateral/unified-communications/webex-calling/webex-calling-sp-offer-eol.html), [lista do Webex Calling](https://www.cisco.com/c/en/us/products/unified-communications/webex-calling/eos-eol-notice-listing.html), [EOL15602, Training Center](https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/webex-training-center-eol.html), [EOL15653, Support Center](https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/webex-support-center-eol.html), [EOL14869, Flex 3.0 for Education](https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/flex-education-offer-eol.html), [EOL15081, add-ons WCCE](https://www.cisco.com/c/en/us/products/collateral/contact-center/webex-contact-center-enterprise/webex-contact-center-enterprise-skus-eol.html), [lista do Flex Plan](https://www.cisco.com/c/en/us/products/unified-communications/collaboration-flex-plan/eos-eol-notice-listing.html)
- Cisco Spaces, XDR e Secure Workload: [Connector 2.x](https://www.cisco.com/c/en/us/products/collateral/wireless/dna-spaces/space-connector-2-x-eol.html), [série Spaces](https://www.cisco.com/c/en/us/support/wireless/dna-spaces/series.html), [série XDR](https://www.cisco.com/c/en/us/support/security/xdr/series.html), [lista do Secure Workload](https://www.cisco.com/c/en/us/products/security/tetration/eos-eol-notice-listing.html)
- ThousandEyes: [Enterprise Agent Support Lifecycle](https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/enterprise-agent-support-lifecycle)
- Fortinet: [FortiAuthenticator Cloud Licensing Update](https://community.fortinet.com/t5/Blogs/FortiAuthenticator-Cloud-Licensing-Update/ba-p/417665), [FortiToken Ordering Guide](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortitoken.pdf)
- Extreme: [End of Sale and End of Service Life](https://www.extremenetworks.com/support/end-of-sale-and-end-of-support-products) (lida em parte)

## 2026-12-27 (rotina diária)

- Famílias do lote (14): Fortinet FortiDDoS, Fortinet FortiMail, Palo Alto Panorama, Sophos Endpoint e MDR, Cisco Secure Malware Analytics, Cisco roteamento de operadora (ASR 9000, NCS, 8000), Fortinet FortiExtender, Check Point Harmony Email & Collaboration, Harmony Endpoint, Harmony Mobile, Infinity XDR e MDR, Quantum IoT Protect, Cisco Secure Email Gateway e Secure Web Appliance, e Cisco MDS 9000.
- Resultado: 1.217 modelos (eram 1.212), 412 sem data (eram 413), 135 fontes não conferidas (eram 136). 11 fontes têm `accessedAt` de 27/12/2026.
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).
- Leitura de páginas: funcionou para a tabela de fim de vida de hardware da Palo Alto, avisos da Cisco que apareceram em resultado de busca (várias cópias armazenadas de out/2026), artigos da Sophos, a página de planos e o aviso do pacote Protect da Check Point, o guia do IoT Protect e as páginas de produto e de documentação da Fortinet (lidas em parte em resumo). Recusadas porque o pedido de permissão não teve resposta na execução automática: listas de avisos da Cisco (ASR 9000, NCS 5500, MDS 9100, Secure Email), guias de pedidos da Fortinet (FortiMail, FortiDDoS) e a documentação de hardware do FortiExtender. A página de preços do Harmony Email veio vazia.

### Mudanças (fontes oficiais)

- **Palo Alto Panorama**: M-200 e M-600 saíram de venda em 15/02/2024 e chegam ao fim de vida em 15/02/2029; último PAN-OS suportado 11.2 (suporte padrão até 02/05/2027, estendido até o fim de vida do hardware); substitutos M-300 e M-700 validados (Recommended Replacement da tabela). Entraram os modelos antigos M-500 (fim de venda em 29/02/2020, fim de vida em 28/02/2025) e M-100 (fim de venda em 31/10/2018, fim de vida em 31/10/2023), com substitutos validados. Regra PANO-02 e dica de refresh novas. A fonte nova fica ao lado da `pan-eol` (data fixada em testes anteriores).
- **Cisco roteamento de operadora**: **satélites NCS 5001 e ASR 9000v2 saem de venda em 31/08/2027** (EOL15588, anúncio em 18/09/2026), última renovação em 30/11/2031, fim de suporte em 31/08/2032. Entraram os modelos A9KV-V2 (A9KV-V2-AC, -DC-A, -DC-E; substituto validado 8011-4G24Y4H-I-SAT) e NCS-5001-SAT (NCS-5001-SAT-BUN e SAT1G-BUN; substituto validado 801132Y8L2H2FH-SAT). Regra e dica de ciclo de vida novas.
- **Cisco Secure Email e Web (appliances)**: regra com o fim de venda e de renovação das licenças Secure Awareness em 04/11/2025 (EOL15760; I-SA-SLT-LIC, I-SA-ULT-LIC, SA-SEC-SUB, SA-SLT-LIC, SA-SS-LIC, SA-ULT-LIC; suporte até 30/11/2030, sem substituto) e regra do AsyncOS 13.8 do Email and Web Manager (EOL15793: suporte até 30/11/2025, migração para SF-SMA-16.0-K9). O aviso EOL15813 dos x96 foi relido e confere com o pacote (S198, S398 e S698 seguem "upcoming"); a data de consulta não foi trocada porque um teste de 13/12/2026 a fixa.
- **Cisco MDS**: regras com a assinatura MDS SA + DCNM encerrada (EOL14631: fim de venda em 12/08/2022, sem suporte desde 31/08/2025) e o fim de vida do NX-OS 8.1(1) a 8.5(1) (EOL15184: sem correções de segurança desde 09/04/2025, última renovação e fim de suporte em 30/04/2027).
- **Sophos Endpoint**: o Intercept X Essentials por prazo teve o último pedido de renovação em 07/01/2026 (novas licenças CIXE/SVRCIXE até 01/11/2025); a renovação passa a Sophos Endpoint (CIXA/SVRCIXA). No MSP Flex, CIXE-MSP e SVRCIXE-MSP viraram CIXA-MSP e SVRCLOUDADV-MSP no fim de janeiro de 2026. Central Intercept X Advanced passou a Sophos Endpoint – User (e Server). Regras SEP-03 e SEP-04 e dica de ciclo de vida novas.
- **Check Point Harmony Email**: pacote Protect aposentado (fim de vendas novas em 15/10/2025, migração automática para Advanced Protect em 01/12/2025). Regra HEM-02 e dica de upgrade novas. A página de planos foi relida (mesmos níveis); a data de consulta não foi trocada porque um teste de 15/12/2026 a fixa.
- **Check Point Quantum IoT Protect**: regra com as versões mínimas (R81.20 em gateways e gerência, R81.10.00 em Quantum Spark; sem VSNext, VSX em Scalable Platforms e IPv6). O guia não fala de licença.
- **Fortinet FortiMail**: entrou o FML-900G (em linha, sem SKUs de bundle), que aparece na página do produto e na documentação de hardware; o FML-900F continua no catálogo porque o guia de pedidos R21 ainda o vende. A página do produto passou a conferida.
- **Fortinet FortiExtender**: só nota. A página de produto (lida em resumo) mostra WAN 50G, 101G, 211G, 511G, 511G-WiFi, os veiculares 211F, 212F e 511G e o Rugged 511G, e não mostra FEX-201F, 211F e 311F na tabela. Nenhum modelo foi cadastrado nem retirado sem o guia de pedidos.
- Testes novos em `tests/portfolio.test.ts` (bloco "rotina de catálogo de 27/12/2026").

### Sem mudança (pendências)

- Cisco: as listas de avisos do ASR 9000, NCS 5500, MDS 9100 e Secure Email não puderam ser lidas hoje; os chassis seguem como em linha pela consulta de 15/12 e 19/12. O aviso EOL14800 (placas da 3ª geração do ASR 9000) só foi lido em cópia de pseudoco.cisco.com e não foi cadastrado.
- Cisco Secure Malware Analytics: conferida em 25/12/2026, não relida.
- Fortinet FortiDDoS: guia de pedidos recusado; sem mudança. FortiMail: guia de pedidos recusado; FEX-201E segue com `noDates`.
- Check Point Harmony Endpoint, Harmony Mobile e Infinity XDR: nenhuma fonte nova encontrada; sem aviso de fim de venda.
- Sophos: o mapeamento dos níveis antigos (Intercept X) para Sophos Endpoint, EDR, XDR e MDR segue pendente (a tabela de níveis do artigo é imagem).

### Fontes

- Palo Alto Networks: [Hardware End-of-Life Dates](https://www.paloaltonetworks.com/services/support/end-of-life-announcements/hardware-end-of-life-dates)
- Cisco: [EOL15588 (NCS 5001 e ASR9K-v2 satellite)](https://www.cisco.com/c/en/us/products/collateral/routers/asr-9000-series-aggregation-services-routers/ncs-5001-satellite-asr9k-v2-eol.html), [EOL15760 (Secure Awareness)](https://www.cisco.com/c/en/us/products/collateral/security/email-security-appliance/secure-awareness-eol.html), [EOL15793 (SMA AsyncOS 13.8)](https://www.cisco.com/c/en/us/products/collateral/security/content-security-management-appliance/secure-email-and-web-manager-v13-8-eol-eos.html), [EOL15813 (Secure Web x96)](https://www.cisco.com/c/en/us/products/collateral/security/web-security-appliance/secure-web-x96-hardware-app-eol.html), [EOL14631 (MDS Subscription)](https://www.cisco.com/c/en/us/products/collateral/storage-networking/mds-9000-series-multilayer-switches/mds-subscription-eol.html), [EOL15184 (MDS NX-OS 8.x)](https://www.cisco.com/c/en/us/products/collateral/storage-networking/mds-9000-nx-os-san-os-software/mds-nx-os-eol.html)
- Sophos: [Powerful refresh of the Sophos endpoint security portfolio](https://www.sophos.com/en-us/partner-news/powerful-refresh-of-the-sophos-endpoint-security-portfolio), [The Next Chapter in the evolution of our Portfolio](https://www.sophos.com/en-us/partner-news/the-next-chapter-in-the-evolution-of-our-portfolio-advancing-endpoint-and-security-operations)
- Check Point: [Email Security Plans](https://www.checkpoint.com/harmony/email-security/plans-and-packages/), [mudanças no pacote Avanan Protect](https://emailsecurity.checkpoint.com/product-updates/important-update-for-msps-changes-to-your-avanan-protect-package), [Introduction to Quantum IoT Protect](https://sc1.checkpoint.com/documents/Infinity_Portal/WebAdminGuides/EN/Quantum-IoT-Admin-Guide/Topics-Admin-Guide/Introduction-to-Quantum-IoT-Protect.htm)
- Fortinet: [FortiMail](https://www.fortinet.com/products/email-security/fortimail), [FortiMail Appliance and VM Hardware](https://docs.fortinet.com/product/fortimail/hardware), [FortiExtender](https://www.fortinet.com/products/extender)

## 2026-12-26 (rotina diária)

- Famílias do lote (14): Sophos Email, Sophos Mobile, Sophos NDR, Sophos Phish Threat, Sophos ZTNA, WatchGuard AuthPoint, WatchGuard Endpoint Security, WatchGuard Firebox V e Firebox Cloud, WatchGuard FireCloud Internet Access, WatchGuard ThreatSync+, Cisco roteamento e Catalyst SD-WAN, Huawei WLAN (CloudCampus), Check Point Smart-1 e Fortinet FortiNDR.
- Resultado: 1.212 modelos (eram 1.205), 413 sem data (eram 421), 136 fontes não conferidas (sem mudança: as páginas de produto citadas nos pacotes não puderam ser lidas, então ganharam fontes novas ao lado). 26 fontes novas têm `accessedAt` de 26/12/2026.
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).
- Leitura de páginas: funcionou para os avisos da Cisco, artigos da Sophos (Partner News e Community) e páginas de ajuda e blog da WatchGuard. Recusadas ou vazias: artigos do suporte da Sophos (KBA-000005985, KBA-000003377), guia de licenciamento do Sophos Email, páginas de produto da WatchGuard (AuthPoint, FireCloud, ThreatSync, Firebox Cloud/Virtual: pedido de permissão sem resposta na execução automática), páginas de licença do ThreatSync+ NDR, SaaS e Total XDR, e todos os boletins da Huawei (erro do site ou login).

### Mudanças (fontes oficiais)

- **Cisco roteamento (ISR 1100)**: C1111-4P e C1111-8P pelo EOL15719 (emendado em 03/03/2026): anúncio em 28/07/2025, fim de venda em 28/07/2026, última renovação em 26/10/2030, fim de suporte em 31/07/2031, substitutos validados C1121-4P e C1121-8P. Entraram ISR1100-4G, ISR1100-6G, ISR1100X-4G e ISR1100X-6G pelo EOL15648 (mesmas datas; substitutos validados C1121X-8P e C8200-1N-4T). **C1161-8P sai de venda em 31/01/2027** (EOL15945, anúncio em 29/07/2026), última renovação em 30/04/2031, fim de suporte em 31/01/2032, sem produto de migração. C1121-8P passou de sem data para em linha (nenhum aviso da série 1000 o cobre); C1121-4P e C1121X-8P entraram em linha. Regra RT-03 e dica de ciclo de vida novas.
- **Cisco roteamento (ASR 1000)**: ASR1001-X e ASR1002-X pelo EOL14624: fim de venda em 01/08/2022, última renovação em 27/10/2026 (já passou), fim de suporte em 31/07/2027; substitutos validados C8500L-8S4X (1001-X) e C8500-12X ou C8500L-8S4X (1002-X). ASR1002-HX pelo EOL15470: fim de venda em 31/03/2025, última renovação em 26/06/2029, fim de suporte em 31/03/2030, substitutos validados C8500-12X e C8500-12X4QC (que entrou em linha). ASR1001-HX pelo EOL15582: fim de venda em 31/07/2025, última renovação em 26/10/2029, fim de suporte em 31/07/2030, sem substituto (a Cisco só recomenda a linha 8500). Regra RT-04 nova.
- **Sophos ZTNA (fim de venda)**: SKUs avulsos por prazo deixaram de ser vendidos em 01/05/2026 (MSP Flex: 27/04/2026). O ZTNA passou a fazer parte do Sophos Workspace Protection (por usuário, com Protected Browser, DNS Protection for Endpoints e Email Monitoring System); a renovação é cotada como Workspace Protection. Gateways ZTNA avulsos na AWS sem suporte desde 31/03/2024. Regras novas, dica de ciclo de vida e nota (o Workspace Protection ainda não tem família própria).
- **Sophos Email e Phish Threat**: desde 10/12/2025 o Phish Threat vem incluso nas licenças Sophos Email (CEMA), por prazo e MSP Flex; o Phish Threat avulso continua à venda. Regra SEM-02 no Email, regra e dica de downgrade no Phish Threat.
- **Sophos NDR**: passou a ser vendido avulso, sem exigir MDR ou XDR, em appliance virtual, hardware NDR 5500 ou hardware de terceiros (bloqueio ativo só no appliance com IDS/IPS). Regra nova; unidade de licença e SKUs do NDR avulso não publicados fora do Partner Portal (nota).
- **Sophos Mobile**: só nota. O Sophos Mobile gerenciado on-premises está na lista de produtos em fim de vida; o calendário do Sophos Mobile (KBA-000003377) não pôde ser lido.
- **WatchGuard AuthPoint**: o Password Manager saiu do Total Identity Security em 25/09/2024 (suporte até 24/09/2025) e o Dark Web Scan saiu do AuthPoint (suporte até 31/03/2025). O nome do recurso do nível TIS foi corrigido (não promete mais esses dois recursos), e entraram as regras WGAP-02 (mudança do TIS) e WGAP-03 (co-termo e renovação com menos usuários), mais uma dica de downgrade.
- **WatchGuard Endpoint Security**: a página do produto compara os níveis Basic, Prime, 360 e Elite, sem os nomes EPP/EDR/EPDR/Advanced EPDR (regra WGEP-02; níveis do pacote mantidos até a correspondência ser conferida). Suporte a sistemas legados (Windows XP, Vista, Server 2003/2008 e macOS até Mojave) terminou em 30/06/2026, com remoção automática das licenças (regra WGEP-03). A política de fim de vida dá 30/06/2027 para Windows Server 2003/2008, divergindo do blog (nota).
- **WatchGuard FireCloud**: nível superior renomeado para FireCloud Total Access (lançado em 25/09/2025). Regras novas: prazo ou assinatura mensal, downgrade para Internet Access apaga Gateways e recursos privados, e FireCloud Connection Manager com fim de venda e de vida em 01/03/2027 (migração para o WatchGuard Access App).
- **WatchGuard ThreatSync+**: regra nova sobre a licença Total NDR (NDR, SaaS DR, Compliance Reporting e ThreatSync Open, por usuário; 7 dias de carência e dados apagados depois do vencimento). A relação com os nomes ThreatSync+ NDR e SaaS não foi confirmada (nota).
- **WatchGuard Firebox V e Cloud**: regra com os portes do FireboxV (Micro, Small, Medium, Large, Extra Large) e hipervisores suportados; a política de fim de vida não tem linhas para FireboxV ou Firebox Cloud.
- Testes novos em `tests/portfolio.test.ts` (bloco "rotina de catálogo de 26/12/2026").

### Sem mudança (pendências)

- Check Point Smart-1: a política de ciclo de vida foi relida (cópia de 26/12/2026, tabela lida em resumo) e confere com o pacote; nenhum modelo novo. A data de consulta da fonte não foi trocada, porque um teste de 15/12/2026 fixa essa data. A página de produto do Smart-1 segue sem leitura.
- Huawei WLAN: boletins de AP e o Info-Finder recusaram a leitura (erro do site e login); os seis APs seguem com `noDates`.
- Fortinet FortiNDR: conferido ontem pelo guia de pedidos; não foi relido hoje. FNR-3500F segue dependendo do Product Life Cycle, que exige login.
- Sophos: níveis do Email (Standard e Advanced) e do Mobile seguem sem conferência; nenhum SKU de licença cadastrado nas famílias Sophos e WatchGuard do lote.
- Cisco: as linhas do EOL14624 além da tabela inicial (peças e licenças do ASR1001-X/1002-X) não foram lidas literalmente e não foram cadastradas.

### Fontes

- Cisco: [EOL15719 (ISR 1111)](https://www.cisco.com/c/en/us/products/collateral/routers/1000-series-integrated-services-routers-isr/isr-1111-series-ethernet-routers-eol.html), [EOL15648 (ISR1100/ISR1100X)](https://www.cisco.com/c/en/us/products/collateral/routers/1000-series-integrated-services-routers-isr/isr1100-isr1100x-series-routers-eol.html), [EOL15945 (C1112 a C1161)](https://www.cisco.com/c/en/us/products/collateral/routers/1000-series-integrated-services-routers-isr/c1112-1113-1116-1117-1131-1161-series-isr-eol.html), [lista de avisos da série 1000](https://www.cisco.com/c/en/us/products/routers/1000-series-integrated-services-routers-isr/eos-eol-notice-listing.html), [EOL14624 (ASR1001-X/1002-X)](https://www.cisco.com/c/en/us/products/collateral/routers/asr-1000-series-aggregation-services-routers/asr1001-x-1002-x-eol.html), [EOL15582 (ASR1001-HX)](https://www.cisco.com/c/en/us/products/collateral/routers/asr-1000-series-aggregation-services-routers/asr1001-hx-and-miscellaneous-parts-eol.html), [EOL15470 (ASR1002-HX)](https://www.cisco.com/c/en/us/products/collateral/routers/asr-1000-series-aggregation-services-routers/asr1002-hx-asso-part-eol.html), [lista de avisos do ASR 1000](https://www.cisco.com/c/en/us/products/routers/asr-1000-series-aggregation-services-routers/eos-eol-notice-listing.html)
- Sophos: [ZTNA para Workspace Protection (Partner News)](https://www.sophos.com/en-us/partner-news/sophos-ztna-transition-to-sophos-workspace-protection), [ZTNA para Workspace Protection (Community)](https://community.sophos.com/zero-trust-network-access/b/announcements/posts/sophos-ztna-transition-to-sophos-workspace-protection), [gateway ZTNA na AWS](https://community.sophos.com/zero-trust-network-access/b/announcements/posts/end-of-life-end-of-support-ztna-gateway-on-amazon-aws-platform), [Sophos Email inclui Phish Threat](https://www.sophos.com/en-us/partner-news/sophos-email-now-includes-sophos-phish-threat), [novo Sophos NDR](https://www.sophos.com/en-us/partner-news/introducing-the-new-sophos-ndr), [End of Sale, End of Life](https://www.sophos.com/en-us/content/product-lifecycle)
- WatchGuard: [mudanças no AuthPoint Total Identity Security](https://www.watchguard.com/wgrd-blog/important-changes-authpoint-total-identity-security), [AuthPoint: Renewals and Upgrades](https://www.watchguard.com/help/docs/help-center/en-US/Content/en-US/authpoint/licensing/authpoint_modify-license.html), [Endpoint Security (página do produto)](https://www.watchguard.com/wgrd-products/endpoint-security), [suporte a sistemas legados até 30/06/2026](https://www.watchguard.com/wgrd-blog/endpoint-security-support-legacy-os-extended-again-now-through-june-30-2026), [End of Life Policy](https://www.watchguard.com/wgrd-trust-center/end-of-life-policy), [About FireCloud Licenses](https://www.watchguard.com/help/docs/help-center/en-US/Content/en-US/FireCloud/licensing/firecloud_about-licensing.html), [FireCloud Subscription Licenses](https://www.watchguard.com/help/docs/help-center/en-US/Content/en-US/FireCloud/licensing/firecloud_subscription-license.html), [lançamento do FireCloud Total Access](https://www.watchguard.com/wgrd-news/press-releases/firecloud-total-access-first-hybrid-sase-scales-main-street-enterprise), [About Total NDR Licenses](https://www.watchguard.com/help/docs/help-center/en-us/Content/en-US/WG-Cloud/Total%20NDR/Licensing/total-ndr_about-licensing.html), [Introduction to FireboxV](https://www.watchguard.com/help/docs/help-center/en-US/Content/en-us/Fireware/firebox_v/fbv_intro.html)
- Check Point: [Support Life Cycle Policy](https://www.checkpoint.com/support-services/support-life-cycle-policy/)

## 2026-12-25 (rotina diária)

- Famílias do lote (14): Check Point Harmony Mobile, Check Point Infinity XDR e MDR, Cisco Secure Malware Analytics, Cisco Meraki Systems Manager, Cisco Secure Client, Cisco Secure Email, Cisco Secure Endpoint, Cisco Secure Network Analytics, Cisco Secure Workload, Cisco Spaces, Splunk (Cisco), Fortinet FortiNAC, Fortinet FortiNDR e Fortinet FortiPAM.
- Resultado: 1.205 modelos (eram 1.151), 421 sem data (eram 386: os 54 modelos novos incluem appliances em linha e modelos antigos sem data, que contam como sem data), 136 fontes não conferidas (eram 137). 28 fontes lidas hoje têm `accessedAt` de 25/12/2026.
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).
- Leitura de páginas: funcionou para as páginas que apareceram antes em resultado de busca (várias servidas como cópia armazenada de out/2026). As páginas de produto citadas nos pacotes (cisco.com/go/..., checkpoint.com/harmony/mobile-security/, xdr-xpr/) tiveram a leitura recusada porque o pedido de permissão não teve resposta na execução automática.

### Mudanças (fontes oficiais)

- **Cisco Meraki Systems Manager (fim de venda)**: o FAQ de fim de venda da Meraki dá anúncio em 03/12/2025, último dia para comprar licenças novas de 1 e 3 anos em 03/06/2026 (a de 5 anos foi descontinuada) e fim de suporte em 03/06/2029. A página de licenciamento confirma que, desde 03/06/2026, acabam o Change Subscription para somar licenças e a renovação de EA do SM. Alternativa indicada pela Cisco: Ivanti Neurons for MDM, pelo SolutionsPlus (o FAQ cita Q3 FY26 e Q4 FY26 em trechos diferentes). Entraram regra, dica de ciclo de vida, o SKU LIC-SME-1YR e o reconhecimento do padrão LIC-SME-(anos)YR.
- **Cisco Secure Network Analytics**: entraram os appliances. UCS M6 (FS1300, FS3300, FS4300, FC4300, SMC2300, DN6300, TB2300) pelo EOL15946: anúncio em 30/07/2026, fim de venda em 18/12/2026, última renovação em 15/03/2031, fim de suporte em 31/12/2031, com substitutos validados da geração x400 (FS1400 a TB2400, que entraram em linha). UCS M5 (FS1210, FS3210, FS4240, FC4210, FC5210, SMC2210, UDP2210, DS6200) pelo EOL15022: fim de venda em 09/10/2023, fim de suporte em 31/10/2028, com substitutos M6 (FC5210 sem substituto; UDP2210 para TB2300). Licenças: ST-EP-LIC (EOL15443, fim de venda em 23/09/2024) e SAL-OP/SEC-LOG-OP (EOL15687, fim de venda em 25/09/2025) entraram como SKUs legados, trocados por ST-FR-LIC (Flow Rate License).
- **Cisco Secure Workload**: clusters M6 de 39RU e 8RU fora de venda em 01/06/2026 (EOL15756, emendado em 21/04/2026), última renovação em 27/08/2030, fim de suporte em 31/05/2031, migração validada para CSW-ONPREM-K9 (Software Appliance). Clusters M5 (EOL15120): fim de venda em 13/02/2024, fim de suporte em 28/02/2029, substitutos M6 validados.
- **Cisco Secure Malware Analytics**: appliance M6 fora de venda em 31/03/2026 (EOL15663), última renovação em 31/03/2030, fim de suporte em 31/03/2031, substituto validado TG-M7-K9 (entrou em linha). M5 (EOL15076): fim de venda em 30/10/2023, fim de suporte em 31/10/2028, substituto TG-M6-K9.
- **Cisco Secure Endpoint**: guarda-chuva AMP4E-CL-SUB fora de venda e de alteração em 25/09/2025 (EOL15691, emendado em 06/08/2026), suporte até 30/09/2030, migração para AMP4E-SEC-SUB (nuvem pública) ou SEPVTCL-SEC-SUB com SE-PVTCL (nuvem privada); entrou como SKU legado. Private Cloud Appliance 4000 (SEPC4000-K9) fora de venda em 18/12/2025 (EOL15678), fim de suporte em 31/12/2030, substituto validado FP-AMP-CLOUD-SW (appliance virtual).
- **Cisco Secure Email (caixas de correio)**: regra SEM-02 com o fim de venda do Premier em 04/11/2025 (EOL15761, suporte até 30/11/2030, sem substituto: Advantage com ETD-SEC-SUB). A lista de avisos não tem aviso de 2026. Nota: o aviso descreve Premier como Advantage com Secure Awareness.
- **Cisco Spaces**: regra com a troca de part numbers do EOL15543 (fim de venda dos PIDs D-CISCODNAS-ACT-*, DNAS-ACT-* e D-DNAS-EXT-* em 13/03/2025, trocados por SPACES-ACT*, SPACES-EXT-*, SPACES-OPS/VEN e E3N-DNAS-EXT-M) e as promoções SPACES-*-UP-P-* fora de venda em 04/12/2024 sem substituto (EOL15552).
- **Splunk**: a página de preços e a de modelos de preço foram conferidas. Splunk Cloud Platform por atividade, ingestão ou carga de trabalho (SVC); Splunk Enterprise por ingestão ou carga de trabalho (vCPU), em licença de prazo. Regra SPL-02 nova; Enterprise Security vendido em Essentials e Premier Edition (nota).
- **Fortinet FortiNAC**: guia de pedidos FNAC-OG-R19-20260720. Entraram os appliances FNC-CA-500F, 600F, 700F, FNC-M-550F e as VMs CAX e MX (em linha), mais a série C e as VMs CentOS com o substituto da tabela de migração (validado) e sem datas. Entraram as licenças perpétuas LIC-FNAC-PLUS/PRO-100, 1K, 10K e 50K e as regras FNAC-02 e FNAC-03. O nível Base só aparece como upgrade de licença perpétua.
- **Fortinet FortiNDR**: o guia de pedidos vende FNR-1000F, FNR-2500G e FNR-3600G (os dois últimos entraram), VMs VM08/16/32 e VM Center, e o FortiNDR Cloud por dispositivo (mínimo de 150, regra que o guia diz valer a partir do 4º trimestre de 2026). O FNR-3500F não consta do guia e ficou com `noDates`.
- **Fortinet FortiPAM**: guia FPA-OG-R14-20260825. Entraram FPA-400G, 1000G, 1100G e 3000G (em linha) e a regra dos dois modelos de licença da VM (usuário nomeado ou sessão concorrente, que não se misturam).
- **Check Point Harmony Mobile e XDR/XPR**: só fontes novas e notas. O solution brief (© 2023) e o guia de licenciamento não trazem níveis, SKUs nem fim de venda. A página atual do XDR (checkpoint.com/infinity/xdr/, modificada em 28/07/2026) usa o nome XDR/XPR e lista o MDR/MPR como serviço da plataforma, sem níveis nem fim de venda.
- Testes novos em `tests/portfolio.test.ts` (bloco "rotina de catálogo de 25/12/2026").

### Sem mudança (pendências)

- Cisco Secure Client: a lista de avisos não tem aviso de 2025 ou 2026 (o mais recente é do Umbrella Roaming Client, 01/04/2024). Nada mudou nos níveis.
- Secure Network Analytics: as licenças de prazo L-ST-EP-* e L-ST-FR-* do EOL14582 (fim de suporte em 30/06/2027) não foram cadastradas, porque a tabela de PIDs veio cortada.
- FortiNAC: os SKUs de assinatura (FC5 a FC8-10-FNAC1-209/213) não foram cadastrados, porque o guia não rotula as colunas PLUS e PRO de forma literal. Outra tabela do mesmo guia chama o substituto do M-550C de FortiNAC-M-500F.
- Check Point: a página do MDR/MPR veio vazia; as páginas de produto citadas nos pacotes tiveram a leitura recusada.
- Datas de fim de venda dos modelos Fortinet antigos (FortiNAC série C, FNR-3500F) seguem dependendo do Product Life Cycle, que exige login.

### Fontes

- [Meraki: FAQ do fim de venda do Systems Manager](https://documentation.meraki.com/Platform_Management/SM_-_Endpoint_Management/Product_Information/FAQ:_Meraki_Systems_Manager_(SM)_End-of-Sale), [Systems Manager Licensing](https://documentation.meraki.com/Platform_Management/Product_Information/Meraki_Licensing/Co-Termination_Licensing/Systems_Manager_Licensing)
- Cisco Secure Network Analytics: [EOL15946 (M6)](https://www.cisco.com/c/en/us/products/collateral/security/stealthwatch/ucs-m6-secure-network-analytics-hw-eol.html), [EOL15022 (M5)](https://www.cisco.com/c/en/us/products/collateral/security/stealthwatch/secure-network-analytics-eol.html), [EOL15687 (SAL-OP)](https://www.cisco.com/c/en/us/products/collateral/security/stealthwatch/secure-network-analytics-sal-op-license-eol.html), [EOL15443 (Endpoint License)](https://www.cisco.com/c/en/us/products/collateral/security/stealthwatch/secure-net-analytic-endpoint-lic-eol.html), [EOL14582 (TnC, lido em parte)](https://www.cisco.com/c/en/us/products/collateral/security/stealthwatch/secure-network-analytics-tnc-subscription-license-eol.html)
- Cisco Secure Workload: [EOL15756 (M6)](https://www.cisco.com/c/en/us/products/collateral/security/secure-workload/secure-workload-m6-appliance-eol.html), [EOL15120 (M5)](https://www.cisco.com/c/en/us/products/collateral/security/secure-workload/nexus-9300-switch-c93180yc-c93108tc-fx-eol.html), [lista de avisos](https://www.cisco.com/c/en/us/products/security/tetration/eos-eol-notice-listing.html)
- Cisco Secure Malware Analytics: [EOL15663 (M6)](https://www.cisco.com/c/en/us/products/collateral/security/amp-threat-grid-appliances/secure-malware-analytics-m6-appliance-eol.html), [EOL15076 (M5)](https://www.cisco.com/c/en/us/products/collateral/security/amp-threat-grid-appliances/sec-malware-m5-hardware-mod-eol.html), [lista de avisos](https://www.cisco.com/c/en/us/products/security/amp-threat-grid-appliances/eos-eol-notice-listing.html)
- Cisco Secure Endpoint: [EOL15691 (AMP4E-CL-SUB)](https://www.cisco.com/c/en/us/products/collateral/security/amp-for-endpoints/secure-endpoint-cloud-subscription-pid-eol.html), [EOL15678 (Private Cloud M6)](https://www.cisco.com/c/en/us/products/collateral/security/fireamp-private-cloud-virtual-appliance/secure-endpoint-private-cloud-m6-eol.html), [lista de avisos](https://www.cisco.com/c/en/us/products/security/amp-for-endpoints/eos-eol-notice-listing.html)
- [Cisco Secure Client: lista de avisos](https://www.cisco.com/c/en/us/products/security/anyconnect-secure-mobility-client/eos-eol-notice-listing.html), [aviso das licenças de migração Plus e Apex (EOL10472)](https://www.cisco.com/c/en/us/products/collateral/security/anyconnect-secure-mobility-client/eos-eol-notice-C51-735391.html)
- Cisco Secure Email: [EOL15761 (Premier)](https://www.cisco.com/c/en/us/products/collateral/security/email-security-appliance/secure-email-premier-eol.html), [lista de avisos](https://www.cisco.com/c/en/us/products/security/email-security-appliance/eos-eol-notice-listing.html), [EOL14511 (Term SKUs)](https://www.cisco.com/c/en/us/products/collateral/security/email-security-appliance/secure-email-tnc-subscriptions-eol.html)
- Cisco Spaces: [EOL15543](https://www.cisco.com/c/en/us/products/collateral/wireless/dna-spaces/spaces-select-pids-eol.html), [EOL15552](https://www.cisco.com/c/en/us/products/collateral/wireless/dna-spaces/spaces-select-promo-pids-eol.html)
- Splunk: [Pricing (lida pelo endereço do FAQ)](https://www.splunk.com/en_us/products/pricing/faqs/enterprise-and-cloud.html), [Pricing Models](https://www.splunk.com/en_us/products/pricing/pricing-models.html)
- Fortinet: [FortiNAC Ordering Guide](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortinac.pdf), [FortiNDR Ordering Guide](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortindr.pdf), [FortiPAM Ordering Guide](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortipam.pdf)
- Check Point: [Harmony Mobile Solution Brief](https://www.checkpoint.com/downloads/products/harmony-mobile-solution-brief.pdf), [Harmony Mobile: Licensing the Product](https://sc1.checkpoint.com/documents/Infinity_Portal/WebAdminGuides/EN/Harmony-Mobile-Admin-Guide/Topics-Admin-Guide/Licensing.htm), [Check Point XDR/XPR](https://www.checkpoint.com/infinity/xdr/)

## 2026-12-24 (rotina diária)

- Famílias do lote (14): Huawei HiSecEngine USG, Juniper MX e ACX, Juniper QFX, Fortinet FortiADC, Extreme Fabric Engine, Fortinet FortiWeb, Huawei CloudEngine (data center), Fortinet FortiSwitch, HPE Aruba Networking switches, Sophos SD-RED, Cisco UCS e Intersight, Juniper EX, Sophos Endpoint (Intercept X) e MDR e Check Point CloudGuard Network.
- Resultado: 1.151 modelos (eram 1.150), 386 sem data (eram 388), 137 fontes não conferidas (eram 138). Seis fontes lidas hoje têm `accessedAt` de 24/12/2026.
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).
- Leitura de páginas: funcionou só para algumas páginas que apareceram em resultado de busca. As demais leituras foram recusadas porque o pedido de permissão não teve resposta na execução automática, ou o site recusou o acesso (Huawei, Juniper, GTAC da Extreme, PDFs da Aruba).

### Mudanças (fontes oficiais)

- **Sophos SD-RED**: o calendário de retirada da Sophos (atualizado em 04/12/2026) dá a RED 15, RED 15w e RED 50 fim de venda em 31/08/2020 (fora de estoque) e fim de vida em 31/08/2023, sem última renovação. Migrações validadas: RED 15 para SD-RED 20, RED 15w para SD-RED 20 com módulo Wi-Fi (ou um APX) e RED 50 para SD-RED 60. O RED 15w entrou como modelo novo. SD-RED 20 e 60 seguem disponíveis, sem datas declaradas. O módulo 3G/4G do SD-RED 20/60 saiu de venda em 22/12/2026 (fim de vida em 22/12/2029, sem substituto), registrado em nota. A fonte do produto passou para a página atual do SD-RED, que lista só os dois modelos.
- **Sophos Endpoint e MDR**: a Sophos tirou "Intercept X" dos nomes (Partner News, out/2025). A página de compra vende Sophos Endpoint, Sophos EDR, Sophos XDR e Sophos MDR (que inclui XDR), mais o complemento Sophos Endpoint for Legacy Platforms; o artigo também cita o Sophos Endpoint 100. O Intercept X Essentials saiu de venda em 1º de novembro para licenças por prazo (o artigo não repete o ano) e no fim de janeiro de 2026 para MSP Flex. Entrou a regra SEP-02 e uma nota; os níveis do pacote ficaram com os nomes antigos até os recursos de cada nível novo serem conferidos.
- **Cisco UCS e Intersight**: dois avisos novos de 2026 entraram como fonte, sem mudar os servidores. EOL15959 (anúncio em 24/07/2026): os bundles Azure Local UCS-MAN-S71A2T0V0 (nó C240 M7SN), UCS-MAN-S72A2T0V0 (nó C220 M7SN) e UCS-MAH-B00R00-M6 saíram de venda em 24/10/2026, com última entrega em 24/01/2027 e sem substituto direto. EOL15930 (anúncio em 23/06/2026, emendado em 12/07/2026): só acessórios (memórias, fontes, ventiladores, kits), com fim de venda em 22/09/2026. Nenhum aviso de fim de venda para C220 M7, C240 M7, X210c M7 ou a geração M8 apareceu na busca.
- Testes novos em `tests/portfolio.test.ts` (bloco "rotina de catálogo de 24/12/2026").

### Sem mudança (pendências)

- Huawei USG e CloudEngine: a busca achou o aviso de EOM dos Secospace USG6530/6550/6570/6320/6330/6350 (ENEWS2000011665) e boletins de CloudEngine (ENEWS1000011440 e ENEWS1000009114), mas o site da Huawei recusou todas as leituras. USG6330, USG6550 e CE6850-48S4Q-EI seguem com `noDates`.
- Juniper MX, QFX e EX: a página de fim de vida, as páginas de produto e o boletim TSB17796 não puderam ser lidos (permissão sem resposta ou robots.txt inacessível). MX104, ACX5448, QFX5110, QFX10002, EX2300, EX3400 e EX4300 seguem sem datas.
- Extreme Fabric Engine: o índice de boletins lista "End-of-Sale Notification for VSP 4450 products" com data de 27/01/2022 (lido no resumo da página, não no texto literal). O PDF do boletim não pôde ser lido; o VSP4450 segue com `noDates`.
- HPE Aruba switches: a busca achou um documento de mudança de garantia dos 2930F, 2930M e 5400R (hpe.com/psnow, a00140129enw), mas o PDF não pôde ser baixado; a lista de fim de venda de hardware da Aruba teve a leitura recusada.
- Fortinet FortiWeb, FortiSwitch e FortiADC: a página Product Life Cycle da documentação só remete à aba Hardware, que exige login; as páginas de produto tiveram a leitura recusada.
- Check Point CloudGuard: a página do produto e o guia do Central License Tool não puderam ser lidos.

### Fontes

- [Sophos: Network products retirement calendar](https://docs.sophos.com/nsg/product-retirement-calendar/index.html)
- [Sophos SD-RED Remote Ethernet Devices](https://www.sophos.com/en-us/products/next-gen-firewall/sd-red-sd-wan-edge-device)
- [Buy Sophos Endpoint](https://www.sophos.com/en-us/products/endpoint-security/how-to-buy)
- [Sophos Partner News: The Next Chapter in the evolution of our Portfolio (out/2025)](https://partnernews.sophos.com/en-us/2025/10/products/the-next-chapter-in-the-evolution-of-our-portfolio-advancing-endpoint-and-security-operations/)
- [Cisco: aviso dos Compute and Azure Local Bundles (EOL15959)](https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/compute-azure-local-bundles-eol.html)
- [Cisco: aviso dos acessórios UCS, UCSX e HCI (EOL15930)](https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-c-series-rack-servers/select-ucs-ucsx-hci-accessories-eol15930.html)
- [Extreme Networks: End of Sale and End of Service Life](https://www.extremenetworks.com/support/end-of-sale-and-end-of-support-products) (lido em parte)
- [Fortinet: Product Life Cycle (FortiCare)](https://docs.fortinet.com/document/forticloud/26.3.0/forticare/419858/product-life-cycle)
- Encontradas na busca, não lidas: [Huawei ENEWS2000011665](https://support.huawei.com/enterprise/en/bulletins-product/ENEWS2000011665), [Huawei ENEWS1000011440](https://support.huawei.com/enterprise/en/bulletins-product/ENEWS1000011440), [HPE: garantia dos 2930F, 2930M e 5400R](https://www.hpe.com/psnow/doc/a00140129enw), [Extreme: fim de venda do VSP 4450](https://extr-p-001.sitecorecontenthub.cloud/api/public/content/6d2a2b21cb774fda9dcc5db700f137b7?v=72436b01)

## 2026-12-23 (rotina diária)

- Famílias do lote (14): Fortinet FortiGate, Check Point Quantum, Sophos Firewall, Cisco dispositivos de colaboração, HPE Aruba Networking Central (APs), HPE Aruba Networking Gateways, Huawei switches de campus, Juniper SRX, Extreme Networks com ExtremeCloud IQ, Fortinet FortiManager e FortiAnalyzer, Cisco TelePresence, Fortinet FortiAP, Juniper Mist (APs) e WatchGuard Secure Wi-Fi.
- Resultado: 1.150 modelos, 388 sem data (eram 394), 138 fontes não conferidas (sem mudança). Seis modelos ganharam datas oficiais; sete fontes foram lidas e têm `accessedAt` de hoje.
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).
- Leitura de páginas: funcionou para as páginas que apareceram antes em resultado de busca. As demais leituras foram recusadas porque o pedido de permissão não teve resposta na execução automática, como em 22/12.

### Mudanças (fontes oficiais)

- **Sophos Firewall**: o calendário de aposentadoria da Sophos (atualizado em 04/12/2026) dá o fim de venda de cada XGS Gen.1 desktop: XGS 87 em 31/01/2025, XGS 107 em 01/03/2025 e os demais (87w, 107w, 116, 116w, 126, 126w, 136, 136w) em 14/04/2025. O pacote usava 30/09/2025 para todos (início da fase pós-venda). Última renovação (30/09/2029) e fim de vida (30/09/2030) sem mudança. XGS 88 a 138w, 2100 a 8500 e os 1U novos (2380 a 5580) seguem disponíveis, sem datas declaradas. Na linha XG o calendário traz fim de venda em 30/09/2021, e o FAQ de fim de vida traz 31/03/2022: o pacote manteve a data do FAQ e registrou a divergência na nota (última renovação e fim de vida iguais nas duas fontes).
- **WatchGuard Secure Wi-Fi**: a tabela de access points da política de fim de vida trouxe as datas da geração Wi-Fi 5 e os caminhos de migração (agora validados): AP120 (fim de venda 01/12/2019, fim de vida 31/12/2022, AP130), AP320 (01/10/2018, 01/10/2021, AP330), AP322 (01/12/2019, 01/12/2022, AP332CR) e AP420 (01/11/2021, 31/12/2026, AP432). AP130, AP330, AP332CR e AP432 aparecem só como migração; o AP430CR não aparece na tabela.
- **Cisco TelePresence**: o aviso EOL12129 emendado (16/06/2025) do MX200 G2 deu anúncio em 01/11/2017, último pedido em 02/05/2018, última renovação em 28/07/2022 e fim de suporte em 31/05/2023. O sucessor validado passou de Room Kit para Room Bar Pro (CS-BARPRO-K9); o aviso também indica o Board Pro 55 G2 (CS-BRDP55-K9).
- **HPE Aruba Networking Gateways**: o aviso de fim de venda dos 7005/7008 Branch Controllers (20/04/2022) deu ao gateway 7005 fim de venda em 31/10/2022 e fim de suporte em 31/10/2027, com substituto validado 9004. Entraram os SKUs do 7005 do aviso (JW633A a JW640A e JY849A). O aviso não cobre 7010, 7030 nem 7205, que seguem sem datas.
- **Check Point Quantum**: a política de ciclo de vida (Latest Announcements) confirma as datas do pacote. Entraram os meses de notificação: abr/2026 para 3600 e 3800 e jan/2026 para 6200, 6400, 6600, 16200, 16600 e 26000 (6700, 6900, 7000 e 28000 já tinham a nota). Nenhum Quantum Force tem fim de venda. A tabela também lista 28600, QLS250/450/650/800 e MLS200/400 (fim de venda out/2026), que não estão no pacote.
- **Cisco dispositivos de colaboração**: a página da série IP Phone 8800 (status Available) não lista aviso para 8811, 8841, 8851 ou 8861; entrou como fonte desses modelos. Aviso novo na lista, fora do pacote: IP Conference Phone 8832 branco (08/05/2026).
- **Extreme Networks**: índice de boletins relido. Nada novo para os modelos do pacote; as datas seguem nos PDFs dos boletins, ainda não lidos.
- Testes novos em `tests/portfolio.test.ts` (bloco "rotina de catálogo de 23/12/2026").

### Sem mudança (pendências)

- Fortinet FortiGate, FortiAP, FortiManager e FortiAnalyzer: o Product Life Cycle exige login e a busca não trouxe aviso oficial novo. Seguem as datas de fonte secundária já marcadas no pacote.
- Juniper SRX e Mist: a página de datas dos APs Mist (`support.juniper.net/support/eol/product/juniper_ap_series/`) carrega a tabela por JavaScript e veio vazia; a página geral de fim de vida teve a leitura recusada.
- Huawei: os boletins de EOM do S5700 (ENEWS2000005320 e NEWS2000009594) deram erro, e a ferramenta Info-Finder pede login.
- HPE Aruba Central (APs): as notificações de fim de vida da HPE (networkingsupport.hpe.com) só carregam com JavaScript.
- Check Point Quantum Spark: as datas de hardware vieram só no resumo da página, não no texto literal, e não foram aplicadas.
- Cisco TelePresence: o aviso do SX20 com câmera 12X (EOL12167: último pedido em 30/07/2018, fim de suporte em 31/07/2023) cobre só essa variante (CTS-SX20N-12X-K9) e não foi aplicado ao SX20 genérico.

### Fontes

- [Sophos: Network products retirement calendar](https://docs.sophos.com/nsg/product-retirement-calendar/index.html)
- [WatchGuard End of Life Policy](https://www.watchguard.com/wgrd-trust-center/end-of-life-policy)
- [Cisco: aviso do TelePresence MX200 G2 (EOL12129)](https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/telepresence-mx-series/eos-eol-notice-c51-739931.html), [lista de avisos da série MX](https://www.cisco.com/c/en/us/products/collaboration-endpoints/telepresence-mx-series/eos-eol-notice-listing.html), [lista de avisos da série SX](https://www.cisco.com/c/en/us/products/collaboration-endpoints/telepresence-quick-set-series/eos-eol-notice-listing.html), [aviso do SX20 com câmera 12X](https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/telepresence-quick-set-series/eos-eol-notice-c51-740247.html)
- [HPE Aruba: aviso de fim de venda dos 7005/7008 Branch Controllers (PDF)](https://asp-documents.arubanetworks.com/portals/0/el/EOS_Notice_7005-7008-Branch-Controllers.pdf)
- [Check Point Support Life Cycle Policy](https://www.checkpoint.com/support-services/support-life-cycle-policy/)
- [Cisco IP Phone 8800 Series](https://www.cisco.com/c/en/us/support/collaboration-endpoints/unified-ip-phone-8800-series/series.html)
- [Extreme Networks: End of Sale and End of Service Life](https://www.extremenetworks.com/support/end-of-sale-and-end-of-support-products)

## 2026-12-22 (rotina diária)

- Famílias do lote (11): Cisco Meraki MS e Catalyst-M, Cisco Secure Firewall Management Center (FMC), Cisco HyperFlex, Cisco UCS Fabric Interconnects, Cisco Catalyst wireless (APs), Cisco Meraki MG, Cisco Catalyst switching, Cisco Duo, Cisco ISE (licenças), Cisco Meraki MT e Cisco controladoras wireless.
- Resultado: **nenhuma mudança nos pacotes.** 1.150 modelos, 394 sem data e 138 fontes não conferidas, como ontem.
- Motivo: nenhuma página pôde ser lida. As 10 leituras de avisos da Cisco (FMC, HyperFlex e Fabric Interconnects) foram recusadas porque o pedido de permissão para buscar páginas não teve resposta na execução automática. A busca na web funcionou, mas só devolve título e endereço, sem o texto dos avisos. Por isso nenhuma data foi aplicada e nenhum `accessedAt` foi trocado: a data de consulta só muda quando a página é lida.
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).

### Pendências encontradas pela busca (avisos oficiais ainda não lidos)

Os títulos abaixo vieram da busca, restrita a cisco.com. Eles mostram que existe um aviso, mas sem datas, PIDs ou substitutos. Ler cada um na próxima execução que puder buscar páginas:

- Cisco controladoras wireless: existe aviso de fim de venda para o **C9800-40 e o C9800-80** ("End-of-Sale and End-of-Life Announcement for the Cisco Catalyst C9800-40/-80 Wireless LAN Controller", PDF de 2026) e outro para o **C9800-L**. O pacote ainda trata os três como em linha ("sem anúncio de fim de venda conhecido"). É a pendência mais importante do lote.
- Cisco Catalyst switching: existem avisos de fim de venda do **Catalyst 1000** (série inteira, PDF de 2024, e "Select Models"), além do kit de empilhamento do C9300L. O modelo C1000 está com `noDates`.
- Cisco Catalyst wireless (APs): existe aviso de fim de venda da **série Catalyst 9117** (eos-eol-notice-c51-744421, PDF de 2022). O pacote diz que não encontrou aviso próprio para o C9117.
- Cisco HyperFlex: além dos avisos de hardware já citados no pacote, existem avisos do **software HyperFlex Data Platform (HXDP)**, um aviso de fim de vida do software HyperFlex (2025) e outro do VMware Foundation instalado de fábrica. O aviso do M6 aparece também em outro endereço (`hyperflex-converged-compute-m6-platform-eol.html`).
- FMC, HyperFlex e Fabric Interconnects: seguem faltando as datas de fim de suporte que estão nos avisos já citados (FMC 1000/2500/4500, 1600/2600/4600 e x700; FMCv clássica; HX M5 e M6; FI 6200 e 6332).
- Cisco Duo: página de edições e guia de pedidos aparecem na busca sem sinal de edição nova no título; não lidos.
- Meraki MS, MG e MT, Cisco ISE: sem busca nova; a página de fim de vida da Meraki foi conferida em 21/12/2026.

### Fontes (resultados de busca, não lidos)

- [Lista de avisos do Catalyst 9800](https://www.cisco.com/c/en/us/products/wireless/catalyst-9800-series-wireless-controllers/eos-eol-notice-listing.html), [aviso do C9800-40/-80](https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/catalyst-c9800-wireless-lan-controller-eol.html), [aviso do 9800-L (PDF)](https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/catalyst-9800-l-wireless-controller-eol.pdf)
- [Lista de avisos do Catalyst 1000](https://www.cisco.com/c/en/us/products/switches/catalyst-1000-series-switches/eos-eol-notice-listing.html), [aviso do Catalyst 1000](https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-1000-series-switches/catalyst-1000-series-switches-eol.html), [aviso do Catalyst 1000 (Select Models)](https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-1000-series-switches/catalyst-1000-ser-switches-eol.html), [listas do Catalyst 9200](https://www.cisco.com/c/en/us/products/switches/catalyst-9200-series-switches/eos-eol-notice-listing.html) e [9300](https://cisco-apps.cisco.com/c/en/us/products/switches/catalyst-9300-series-switches/eos-eol-notice-listing.html)
- [Aviso da série Catalyst 9117](https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/eos-eol-notice-c51-744421.html), [lista de avisos do Catalyst 9100](https://www.cisco.com/c/en/us/products/wireless/catalyst-9100ax-access-points/eos-eol-notice-listing.html)
- [Lista de avisos do HyperFlex](https://www.cisco.com/c/en/us/products/hyperconverged-infrastructure/hyperflex-hx-series/eos-eol-notice-listing.html), [aviso do HXDP](https://www.cisco.com/c/en/us/products/collateral/hyperconverged-infrastructure/hyperflex-hx-series/hyperflex-data-platform-eol.html), [aviso de software HyperFlex 2025](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/sw/SA/SW_Advisory_2025_HX_eol_notice.html)
- [Duo Editions and Pricing](https://duo.com/editions-and-pricing), [Duo Ordering Guide](https://www.cisco.com/c/en/us/products/collateral/security/guide-c07-742970.html)

## 2026-12-21 (rotina diária)

- Famílias conferidas (lote do dia, 14): Palo Alto Prisma Access, SaaS Security e Enterprise DLP, Software NGFW (VM-Series e CN-Series), Palo Alto NGFW, Cisco Nexus (DCN), Check Point SASE, Splunk AppDynamics, Cisco ISE (appliances SNS), Cisco Secure Access, Cisco Secure Firewall, Cisco Meraki MX e Z, Cisco Meraki MV, WatchGuard Firebox e Cisco Catalyst wireless (APs).
- Resultado: 1.150 modelos (eram 1.146), 394 sem data (eram 402), 138 fontes não conferidas (sem mudança: as páginas de produto da Palo Alto e da Check Point não puderam ser lidas hoje; as fontes conferidas são avisos de fim de venda, listas de avisos e páginas de fim de vida).
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).

### Fins de venda e avisos (fontes oficiais)

- Cisco Catalyst 9100 Wi-Fi 6 internos (EOL15855, anúncio em 30/03/2026, atualizado em 19/08/2026): C9105AX, C9115AX, C9120AX e C9130AX saem de venda em 31/12/2026, com antecipações para o C9120AXE/AXP (10/07/2026), o C9120AXI (31/07/2026) e o C9130AXI (23/11/2026). Última entrega em 31/03/2027, fim das versões de manutenção em 31/12/2027, última renovação de contrato em 31/03/2031, fim de suporte em 31/12/2031. Substitutos validados do aviso: C9105AXI para Cisco Wireless 9171I e 9172I, C9105AXW para 9172H, C9115AXI para 9174I, C9115AXE para 9174E, C9120AXI para 9176I, C9120AXE/AXP para 9174E, C9130AXI para 9178I, C9130AXE para 9174E e C9130AXE-STA para 9179F (no pacote, como CW917x). O aviso exclui o C9124AX; C9117AX e C9136I não aparecem e seguem sem data. O mesmo aviso cobre MR36, MR36H, MR44, MR46 e MR46E, que já estavam com essas datas no pacote Meraki MR.
- Cisco Secure Access, PIDs antigos (EOL15839, anúncio em 18/02/2026, emendado em 29/07/2026): fim de venda em 18/04/2026; a emenda estende alteração e renovação das assinaturas existentes até 30/04/2031, que é também o fim de suporte. SA-SIA-ESS-K9 e SA-SIA-NR-ESS-K9 migram para SA-SIA-ESS, SA-SPA-NR-ESS-K9 para SA-SPA-ESS-K9 e o guarda-chuva SEC-ACCESS-NR-SUB para SECURE-ACCESS-SUB. Os quatro PIDs entraram como SKUs legados (validados), com regra SA-04 e dica de ciclo de vida. Leitura de cópia armazenada da página (outubro de 2026), tabela de PIDs completa.
- Cisco Secure Firewall, Firepower 4100 (EOL15698, anúncio em 08/07/2025): FPR4112, 4115, 4125 e 4145 saíram de venda em 06/01/2026; última entrega em 06/04/2026, fim das versões de manutenção em 06/01/2027, última renovação de contrato em 03/04/2030, fim de suporte em 31/01/2031. As assinaturas de 5 anos desses modelos saíram de venda e de alteração na mesma data (EOL15699). O pacote os tratava como em linha. O aviso remete à seção Product Migration Options sem PID substituto na parte lida, então os modelos ficaram sem sucessor.
- Cisco Secure Firewall, Firepower 9300 (EOL15770, anúncio em 30/09/2025): chassi FPR-C9300 e edições FPR-9300-E/N/X-K9 fora de venda em 31/03/2026; última entrega em 29/06/2026, última renovação em 26/06/2030, fim de suporte em 31/03/2031. Entrou como modelo novo FPR9300, com os PIDs do aviso e sem sucessor. Regra CSF-04 cobre 4100 e 9300.
- Cisco Nexus: a lista de avisos do Nexus 9000 não tem aviso de 2025 ou 2026 para os modelos FX2, FX3, FXP, GX, GX2B, o N9K-C9408 ou o chassi N9K-C9508. Entraram como modelos novos (antigos, ainda em uso) o N9K-C93180YC-FX e o N9K-C93108TC-FX (EOL15110: anúncio em 01/08/2023, fim de venda em 31/07/2024, última renovação em 29/10/2028, fim de suporte em 31/07/2029; substitutos validados FX3 e FX3P) e o chassi N9K-C9516 (EOL15936: anúncio em 31/07/2026, fim de venda em 29/01/2027, última renovação em 26/04/2031, fim de suporte em 31/01/2032; sem substituto no momento).
- Palo Alto Software NGFW: CN-Series fora de venda em 01/11/2026 (anúncio em 30/04/2026), fim de suporte em 01/11/2029, substituto AI Runtime Firewall (AIRS); os Software NGFW Credits seguem valendo na migração (regra VMS-04). Bundles VM-Series do programa CSSP (PAN-VM-****SP******-BND-YU/MU/HU) fora de venda em 01/04/2026 e de vida em 01/10/2026, com migração para MSSP pay-as-you-go ou Software NGFW Credits (regra VMS-05).
- Palo Alto Prisma Access: SKU PAN-PRISMA-ACCESS-COLO-CONNECT-100G sai de venda em 13/01/2027 (anúncio em 15/12/2026), trocado por PAN-PRISMA-ACCESS-COLO-CONNECT-10G em quantidade (regra PRA-03). Fim de vida dos plugins Cloud Services do Panorama pelo End-of-Life Summary (regra PRA-04): 5.1.0 em 30/04/2026, 5.2.0 e 6.0.0 em 28/02/2027, 6.1.0 em 31/05/2027, 6.2.0 em 31/12/2027, 7.0.0 em 31/05/2028.
- Palo Alto NGFW: datas da página de fim de vida de hardware conferidas, sem mudança. Entraram as datas de anúncio da página de avisos: série PA-400 (exceto robustos e celulares) em 22/09/2026 e PA-5450 em 22/05/2026 (regra PAN-04 para o PA-5450, cuja série substituta indicada é a PA-5500). Os modelos atuais (PA-500, PA-1400, PA-3400, PA-5400, PA-7500, PA-450R) seguem sem linha na página.

### Sem mudança nesta execução (pendências)

- Cisco ISE: a página de suporte da série não traz aviso para o SNS 3815, 3855 e 3895; a geração 3800 segue em linha, agora com essa página como fonte. Os avisos EOL14998 e EOL15685 não foram relidos (datas de consulta fixadas por teste de 18/12/2026).
- Cisco Meraki MX e Z: página oficial de EOL relida; sem anúncio novo além do MX67C e do MX68CW (já no pacote). O vMX100 e as variantes EAB-VMX100/E3N-VMX 100 têm fim de suporte em 22/12/2027, mas não entraram porque o pacote só modela o vMX S/M/L e o licenciamento do vMX100 não foi conferido.
- Cisco Meraki MV: as linhas de câmeras vieram só pelo resumo da página (MV Gen 2 com fim de venda em 31/12/2025, MV21 e MV71 com suporte até 19/06/2026), iguais ao pacote.
- WatchGuard Firebox: política de fim de vida relida (parte da tabela); todas as datas batem com o pacote. O blog de fim de venda do T85-PoE (17/09/2025) dá fim de vida em 31/12/2030, mas a política, mais recente, dá 01/07/2031, que fica. M4800, M5800 e a linha atual (T115-W a M5850) seguem sem datas.
- Cisco Secure Firewall: os demais modelos (1000, 1200, 200, 3100, 4200 e 6100) seguem sem aviso de fim de venda; o guia de compatibilidade (atualizado em 22/09/2026) os lista como suportados na versão 10.x. A data de consulta do guia não foi trocada porque a tabela de fim de vida veio só por resumo.
- Palo Alto Prisma Access, SaaS Security e Software NGFW: as páginas de produto não puderam ser lidas (permissão de leitura não respondida na execução automática). SaaS Security e Enterprise DLP: nenhum aviso de fim de venda na página de avisos.
- Check Point SASE: página do produto não pôde ser lida; níveis Essentials, Premium e Enterprise seguem a confirmar.
- Splunk AppDynamics: lista de avisos de fim de vida conferida; o único aviso de 2026 é do OTIS (serviço de ingestão). Entrou uma regra sobre licenças perpétuas e M&S (sem venda nem extensão desde 31/08/2023).

### Fontes

- Cisco wireless: [EOL15855, Cisco and Meraki Wi-Fi 6 Indoor Access Points](https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/meraki-wi-fi-6-indoor-access-points-eol.html) ([PDF](https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/meraki-wi-fi-6-indoor-access-points-eol.pdf))
- Cisco Secure Access: [EOL15839, Secure Access Old License PIDs](https://www.cisco.com/c/en/us/products/collateral/security/security-cloud/secure-access-old-license-pids-eol.html), [lista de avisos do Security Cloud](https://www.cisco.com/c/en/us/products/security/security-cloud/eos-eol-notice-listing.html)
- Cisco Secure Firewall: [EOL15698, Firepower 4100](https://www.cisco.com/c/en/us/products/collateral/security/firepower-ngfw/firepower-4100-series-security-appliances-eol.html), [EOL15699, assinaturas de 5 anos do 4100](https://www.cisco.com/c/en/us/products/collateral/security/firepower-ngfw/4100-series-appliances-5-yr-subscriptions-eol.html), [EOL15770, Firepower 9300](https://www.cisco.com/c/en/us/products/collateral/security/firepower-ngfw/firepower-9300-series-security-appliances-eol.html), [lista de avisos do Threat Defense](https://www.cisco.com/c/en/us/products/security/firepower-ngfw/eos-eol-notice-listing.html), [guia de compatibilidade do Threat Defense](https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/compatibility/threat-defense-compatibility.html)
- Cisco Nexus: [lista de avisos do Nexus 9000](https://www.cisco.com/c/en/us/products/switches/nexus-9000-series-switches/eos-eol-notice-listing.html), [EOL15110, C93180YC-FX e C93108TC-FX](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/nexus-c93180yc-fx-c93108tc-fx-fixed-switches-eol.html), [EOL15936, chassi N9500 de 16 slots](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/n9500-cloud-16-slot-chassis-comp-eol.html)
- Cisco ISE: [suporte da série ISE](https://www.cisco.com/c/en/us/support/security/identity-services-engine/series.html)
- Meraki: [Meraki End-of-Life (EOL) Products and Dates](https://documentation.meraki.com/Platform_Management/Product_Information/End-of-Life_Notices/Meraki_End-of-Life_(EOL)_Products_and_Dates), [lista de avisos dos appliances Meraki](https://www.cisco.com/c/en/us/products/security/meraki-cloud-managed-security-appliances/eos-eol-notice-listing.html)
- WatchGuard: [End of Life Policy](https://www.watchguard.com/wgrd-trust-center/end-of-life-policy), [fim de venda do M290](https://www.watchguard.com/wgrd-blog/end-sale-announcement-m290), [fim de venda do T85-PoE](https://www.watchguard.com/wgrd-blog/end-sale-announcement-watchguard-firebox-t85-poe)
- Palo Alto: [Hardware End-of-Life Dates](https://www.paloaltonetworks.com/services/support/end-of-life-announcements/hardware-end-of-life-dates), [End-of-Sale Announcements](https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-sale), [End-of-Life Summary](https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-life-summary)
- Splunk AppDynamics: [AppDynamics End of Life Notices](https://help.splunk.com/en/appdynamics-saas/product-announcements-and-alerts/appdynamics-end-of-life-notices), [licenças perpétuas e M&S](https://help.splunk.com/en/appdynamics-saas/product-announcements-and-alerts/appdynamics-end-of-life-notices/end-of-life-notice-perpetual-licenses-and-maintenance-and-support-licenses)

## 2026-12-20 (rotina diária)

- Famílias conferidas (lote do dia, 14): Fortinet FortiAuthenticator e FortiToken, FortiCamera e FortiRecorder, FortiClient e EMS, FortiEDR, FortiFlex, HPE Aruba Networking SSE, Huawei iMaster NCE, Juniper Apstra, Juniper Secure Edge, Palo Alto Cortex Cloud, Cortex XDR, Cortex XSIAM, Cortex XSOAR e IoT Security (Device Security).
- Resultado: 1.146 modelos (sem mudança), 402 sem data (sem mudança), 138 fontes não conferidas (sem mudança: as 14 páginas de produto do lote não puderam ser lidas hoje; as fontes conferidas são avisos de fim de venda e guias de pedidos).
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).

### Fins de venda e avisos (fontes oficiais)

- FortiAuthenticator Cloud (antigo FortiTrust): aviso de fim de pedido publicado pela Fortinet Product Management Team em 02/07/2026. Fim de pedidos, último contrato novo e última extensão de manutenção em 30/09/2026; suporte até 30/09/2027 ou até o fim do contrato vigente, o que vier depois. Sucessor indicado: FortiIdentity Cloud, com troca de SKU FC2/FC3/FC4/FC5-10-ACCLD-511-02-DD para FC1/FC2/FC3/FC4-10-IDCLD-445-02-DD (as faixas de usuários mudam). Entrou como regra FAC-04; sem SKU legado, porque o pacote não tem nível para o FortiAuthenticator Cloud.
- Palo Alto Cortex XSIAM, Enterprise Plus: SKU PAN-XSIAM-BASE-ENT-PLUS fora de venda em 30/04/2025 (aviso de 23/04/2025), sem fim de vida do produto e sem substituto. Explica o nível Enterprise Plus citado na página de alocação de licenças; entrou como regra e nota, sem virar nível.
- Palo Alto IoT Security: aviso de 01/08/2025 (não é fim de vida) passa a assinatura para Device Security em 15/08/2025. SKUs à la carte do PA-Series (PAN-PAN-IOT-XXX-ENT, PAN-PA-XX-IOT-DRDL, PAN-PA-XX-IOT, PAN-IOT-XX ENT-PLUS/MED/OT) fora de venda em 01/11/2025, com migração para PAN-PA-XX-DEVICE-SEC; modificadores FedRAMP e China trocados; add-on de integrações de terceiros deixou de ser SKU. VM-Series, CN-Series e Prisma Access Remote Networks seguem nos SKUs atuais (ex.: PAN-PRISMA-ACCESS-IOT), com fim de venda a anunciar. Entrou como regra, dica de renovação e nota. Os SKUs com "XX" são padrões do aviso e não entraram como SKUs legados.
- FortiAuthenticator e FortiToken: guias FAC-OG-R26-20261103 e FTK-OG-R19-20260929 relidos, mesma revisão, sem aviso de fim de pedido. A data de consulta não foi trocada porque um teste de 16/12/2026 fixa essa data.
- Cortex XDR e XSOAR: End-of-Life Summary relido, sem novidade em relação ao que já está no pacote (agente XDR 9.1 a 9.4 e versões CE; XSOAR 8.11 a 8.14 e 30/09/2029 para o 8.x on-premises). Data de consulta mantida pelo mesmo motivo (teste de 17/12/2026).

### Sem mudança nesta execução (pendências)

- As 14 páginas de produto do lote (Fortinet, Palo Alto, Aruba SSE, Huawei iMaster NCE, Juniper Apstra e Secure Edge) e os guias de pedidos do FortiClient, FortiEDR, FortiEndpoint, FortiCamera e FortiFlex não puderam ser lidos hoje (leitura bloqueada pela ferramenta, não pelo site). Seguem como "não conferidas" ou com a data de 16/12/2026.
- HPE Aruba SSE, Juniper Apstra e Secure Edge: a página de avisos de fim de vida da HPE Networking só carrega com JavaScript; nenhum aviso encontrado por busca. QuickSpecs do SSE (V8) não relido.
- Cortex Cloud: nenhum aviso de fim de venda do Cortex Cloud ou do Prisma Cloud na página de avisos.

### Fontes

- Fortinet: [FortiAuthenticator Cloud – End of Order Announcements](https://community.fortinet.com/blogs-103/fortiauthenticator-cloud-end-of-order-announcements-228660), [FortiAuthenticator Ordering Guide](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiauthenticator.pdf), [FortiToken Ordering Guide](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortitoken.pdf)
- Palo Alto: [End-of-Sale Announcements](https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-sale), [End-of-Life Summary](https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-life-summary)

## 2026-12-19 (rotina diária)

- Famílias conferidas (lote do dia, 14): Fortinet FortiExtender, Cisco Nexus (DCN), Check Point Harmony Email & Collaboration, Check Point Harmony Endpoint, Check Point Quantum IoT Protect, Cisco Secure Email Gateway e Secure Web Appliance, Cisco MDS 9000, Cisco Smart Net e Solution Support, Cisco ThousandEyes, Cisco Umbrella, Cisco Webex (Flex 3.0), Cisco Webex Contact Center, Cisco XDR, ExtremeControl e ExtremeCloud IQ NAC.
- Resultado: 1.146 modelos (eram 1.145), 402 sem data (eram 403), 138 fontes não conferidas (sem mudança: as páginas de produto antigas não foram relidas; as fontes conferidas hoje são avisos de fim de venda, listas de avisos e a página de suporte do Nexus 5000).
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).

### Fins de venda e avisos (fontes oficiais)

- Cisco Umbrella SIG e DNS (EOL15975): anúncio em 01/09/2026, fim de venda em 31/01/2027, última renovação ou alteração em 31/01/2028, fim de suporte em 31/01/2029. Migração para o Cisco Secure Access, nível por nível: UMB-DNSESS-K9 para SA-DNSESS-K9, UMB-DNSADV-K9 para SA-DNSADV-K9, UMB-SIGESS-K9 para SA-SIAESS, UMB-SIGADV-K9 para SA-SIAADV-K9, UMB-SECSUB para SECUREACCESSSUB; no Security EA 2.0, E2SF-UDNS-ESS, E2SF-UDNS-R-ADV, E2SF-USIG-ESSRK9 e E2SF-USIG-ADVK9 para E3S-SADNSESS, E3S-SADNSA, E3S-SASIA-E e E3S-SASIA-ADV. Os nove PIDs entraram como SKUs legados (validados), com regra e dica de renovação. A leitura do aviso foi parcial (a tabela de PIDs veio cortada); os PIDs carregados foram conferidos no texto literal.
- Cisco Webex, Flex Plan v2.0 legado (A-FLEX, EOL15825): fim de venda em 01/08/2026, renovação até 31/07/2027, suporte até 31/07/2028. Entrou como regra; a seção de migração não pôde ser lida por inteiro, então não há SKU legado com substituto.
- Cisco Webex Contact Center, Flex Contact Center v2.0 legado (A-FLEX-CC, EOL15826): mesmas datas do A-FLEX; migração indicada para o A-FLEX-3-CC (SKU legado validado).
- Cisco Webex WFO (EOL15916): fim de venda em 25/07/2026, renovação até 30/07/2027, suporte até 31/07/2031, sem PID substituto (SolutionsPlus ou recursos nativos do Webex Contact Center). Regra na família Webex Contact Center.
- Cisco Secure Email Premier (EOL15761): fim de venda e de renovação em 04/11/2025, suporte até 30/11/2030, sem substituto; a Cisco indica o bundle Advantage com Email Threat Defense à parte (ETD-SEC-SUB). Regra e dica de renovação na família de appliances de conteúdo. A lista de avisos do Secure Email Gateway não tem avisos de 2026.
- Cisco MDS 9132T, bundles com licenças tradicionais (EOL15519): anúncio em 04/10/2024, fim de venda em 04/10/2025, sem substituto. Entrou como modelo novo MDS-9132T-TRAD (DS-C9132T-24PESK9, -24PISK9, -8MESTK9 e versões promocionais). As licenças tradicionais incluídas seguem o EOL15497 (última renovação em 31/01/2028, suporte até 31/10/2028). O aviso não traz o fim de suporte do hardware. O MDS 9132T base continua em linha; nenhum aviso de 2026 na lista do MDS 9100.
- Cisco Nexus 5672UP: nenhum aviso da lista do Nexus 5000 cita o hardware. A página de suporte da série dá fim de suporte em 31/08/2026 para o 5672UP (e 31/05/2026 para o 5672UP-16G), já passado; o modelo ficou com essa data e sem data de fim de venda própria (a série saiu de venda em 05/05/2021). O aviso EOL13519 (CiscoONE legado, atualizado em 09/06/2026) não cobre o N5K-C5672UP.

### Sem mudança nesta execução (pendências)

- Check Point Harmony Email, Harmony Endpoint e IoT Protect: as páginas da Check Point recusaram a leitura hoje; dados de 15/12/2026 mantidos.
- FortiExtender: só sites de terceiros trazem datas do FEX-201E; o modelo segue sem data.
- ExtremeControl: a lista de avisos da Extreme foi relida. O boletim de fim de venda das assinaturas ExtremeControl NAC e UZTNA (07/10/2026) continua sem datas efetivas na página, e o PDF não foi encontrado. A lista também traz um aviso novo de 15/12/2026 para os appliances ExtremeCloud SD-WAN 30ax, 30so, 420ax e 2200ax (família `extreme-sdwan`, fora do lote). A data de consulta da lista não foi trocada, porque um teste de 16/12/2026 fixa essa data; fica para o próximo lote da Extreme.
- Cisco XDR: a página de suporte só lista os avisos de 2024 e 2025, já carregados.
- Cisco ThousandEyes, Smart Net e Solution Support: nenhum aviso novo procurado além das listas acima; guia de pedidos do ThousandEyes conferido em 16/12/2026 mantido.
- Cisco Secure Access: a lista do Security Cloud traz o aviso "Secure Access Old License PIDs" (29/07/2026), ainda não lido (família fora do lote).

### Fontes

- Cisco Umbrella: [EOL15975, Umbrella SIG and DNS](https://www.cisco.com/c/en/us/products/collateral/security/security-cloud/umbrella-sig-dns-eol.html) ([PDF](https://www.cisco.com/c/en/us/products/collateral/security/security-cloud/umbrella-sig-dns-eol.pdf)), [lista de avisos do Security Cloud](https://www.cisco.com/c/en/us/products/security/security-cloud/eos-eol-notice-listing.html)
- Cisco Webex: [EOL15825, Flex Plan v2.0 (A-FLEX)](https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/flex-plan-v2-legacy-a-flex-eol.html), [EOL15826, Flex Contact Center v2.0 (A-FLEX-CC)](https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/flex-plan-v2-legacy-a-flex-cc-eol.html), [EOL15916, Webex WFO](https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/webex-wfo-eol.html), [lista de avisos do Flex Plan](https://www.cisco.com/c/en/us/products/unified-communications/collaboration-flex-plan/eos-eol-notice-listing.html)
- Cisco Secure Email: [EOL15761, Secure Email Premier](https://www.cisco.com/c/en/us/products/collateral/security/email-security-appliance/secure-email-premier-eol.html), [lista de avisos do Secure Email Gateway](https://www.cisco.com/c/en/us/products/security/email-security-appliance/eos-eol-notice-listing.html)
- Cisco MDS: [EOL15519, MDS 9132T bundles](https://www.cisco.com/c/en/us/products/collateral/storage-networking/mds-9100-series-multilayer-fabric-switches/mds-9132t-bundles-eol.html), [EOL15497, licenças tradicionais do MDS](https://www.cisco.com/c/en/us/products/collateral/storage-networking/mds-9000-nx-os-san-os-software/mds-traditional-software-licenses-eol.html), [lista de avisos do MDS 9100](https://www.cisco.com/c/en/us/products/storage-networking/mds-9100-series-multilayer-fabric-switches/eos-eol-notice-listing.html), [suporte da série MDS 9100](https://www.cisco.com/c/en/us/support/storage-networking/mds-9100-series-multilayer-fabric-switches/series.html)
- Cisco Nexus: [suporte da série Nexus 5000](https://www.cisco.com/c/en/us/support/switches/nexus-5000-series-switches/series.html), [lista de avisos do Nexus 5000](https://www.cisco.com/c/en/us/products/switches/nexus-5000-series-switches/eos-eol-notice-listing.html)
- Cisco XDR: [suporte da série XDR](https://www.cisco.com/c/en/us/support/security/xdr/series.html)
- Extreme: [End of Sale and End of Service Life](https://www.extremenetworks.com/support/end-of-sale-and-end-of-support-products)

## 2026-12-18 (rotina diária)

- Famílias conferidas (lote do dia, 14): Check Point Smart-1, Cisco ISE (appliances SNS), Cisco Collaboration on-premises, HPE Aruba Networking UXI, Juniper Session Smart Router, Cisco Nexus (DCN), Sophos Switch e Wireless, Check Point Quantum Maestro, Cisco appliances do Catalyst Center, Palo Alto Prisma SD-WAN, Cisco APIC e Nexus Dashboard, Cisco Industrial IoT, Fortinet FortiDDoS e FortiMail.
- Resultado: 1.145 modelos (sem mudança), 403 sem data (eram 412), 138 fontes não conferidas (sem mudança: as páginas de produto antigas não foram relidas; as fontes conferidas hoje são avisos de fim de venda e o calendário de retirada da Sophos).
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).

### Fins de venda e avisos (fontes oficiais)

- Cisco ISE, SNS-3615, 3655 e 3695 (EOL14998): anúncio em 16/02/2023, fim de venda em 17/08/2023, última renovação em 12/11/2027, fim de suporte em 31/08/2028. O aviso indica a geração 3700 (SNS-3715, 3755, 3795), que também saiu de venda; a recomendação do pacote segue para a geração 3800 e o substituto do aviso ficou como segunda opção, validado.
- Cisco ISE, SNS-3715, 3755 e 3795 (EOL15685): anúncio em 01/07/2025, fim de venda em 30/12/2025, última renovação em 27/03/2030, fim de suporte em 31/12/2030. Substitutos SNS-3815, 3855 e 3895, validados. Não há aviso para a geração 3800.
- Cisco Nexus 93180YC-EX e 93108TC-EX (EOL14472): fim de venda em 09/08/2022, última renovação em 07/11/2026 (já passou), fim de suporte em 31/08/2027. Substitutos 93180YC-FX3 e 93108TC-FX3P, validados.
- Cisco Nexus 3172PQ e 3172PQ-XL (EOL13776): fim de venda em 25/02/2022, última renovação em 26/05/2026, fim de suporte em 28/02/2027. Substituto 93180YC-FX3, validado.
- Cisco Nexus 7009 (EOL13785): fim de venda em 28/02/2022, última renovação em 29/05/2026, fim de suporte em 28/02/2027. Substituto do chassi: N9K-C9508, validado.
- Cisco Nexus 9508: o chassi não tem aviso, mas o EOL15935 (31/07/2026) encerra a venda de ventiladores, fabric modules FM-E2 e SUP-A+ em 31/07/2027 (substitutos FAN2, FM-G e SUP-B+). Ficou como nota. O chassi de 16 slots N9K-C9516 saiu de venda pelo EOL15936 (29/01/2027); ele não está no catálogo e não foi incluído.
- Sophos Switch CS210-24FP: fim de venda em 22/09/2026, última renovação em 22/12/2030, fim de vida em 22/12/2031, sem sucessor no calendário. Os demais switches seguem disponíveis.
- Sophos APX 120, 320, 530 e 740: fim de venda em 31/03/2024 (ou enquanto durar o estoque), que faltava no pacote; fim de vida em 31/12/2027 mantido. O APX 530 passa a ter o AP6 420E como primeira opção (calendário de retirada) e o AP6 840 como alternativa (Migration Center).
- Cisco Meeting Server: notas atualizadas com os avisos do CMS 1000 M5 (EOL13770: suporte até 31/08/2026, encerrado), CMS 1000 M5v2 (EOL15023: fim de venda em 14/08/2023, suporte até 31/08/2028) e CMS 2000 M5v2 (EOL15091: fim de venda em 30/10/2023, suporte até 31/10/2028). Os modelos seguem sem data única, porque as datas dependem da geração. Nenhum aviso de 2026 na lista do Meeting Server; MCU 5300 e TelePresence Server 7010 seguem sem aviso encontrado.
- Cisco Industrial IoT: aviso EOL15914 (12/06/2026) encerra a venda e a renovação das licenças DNA dos IE 2000, 3000, 4000 e 5000 em 11/12/2026, suporte até 31/12/2029, sem substituto. Entrou como nota da família (os SKUs DNA desses IE não estão no catálogo). Nenhum aviso para IE3100, IE3300, IE3400, IE3505, IE9300, IR1101, IR1800, IW9165 ou IW9167.
- Palo Alto Prisma SD-WAN: página Hardware End-of-Life Dates relida, sem mudança (variantes celulares do ION 1200 com fim de venda em 01/09/2026, já carregadas).

### Sem mudança nesta execução (pendências)

- Nexus 5672UP: a lista de avisos do Nexus 5000 recusou a leitura; o modelo segue sem data.
- Check Point Smart-1 e Maestro: a política de ciclo de vida da Check Point recusou a leitura hoje; os dados de 15/12/2026 foram mantidos.
- HPE Aruba UXI e Juniper SSR (conferidos ontem), Catalyst Center e APIC/Nexus Dashboard (conferidos em 14/12/2026), FortiDDoS e FortiMail (guias de pedidos conferidos em 16/12/2026): nenhum aviso novo procurado além da lista de avisos da Cisco; datas de consulta mantidas.

### Fontes

- Cisco ISE: [EOL14998, SNS 3615, 3655 e 3695](https://www.cisco.com/c/en/us/products/collateral/security/identity-services-engine/secure-network-server-3615-3655-3695-eol.html), [EOL15685, SNS 3715, 3755 e 3795](https://www.cisco.com/c/en/us/products/collateral/security/identity-services-engine/secure-network-server-3715-3755-3795-eol.html), [lista de avisos do ISE](https://www.cisco.com/c/en/us/products/security/identity-services-engine/eos-eol-notice-listing.html)
- Cisco Nexus: [EOL14472, 93180YC-EX e 93108TC-EX](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/n9k-c93180yc-c93108tc-ex-eol.html), [EOL13776, 3172PQ](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-3000-series-switches/eos-eol-notice-c51-2353526.html), [EOL13785, N7K-C7009](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-7000-series-switches/eos-eol-notice-c51-2356763.pdf), [EOL15935, N9500 fabric modules, fans e SUPs](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/n9500-cloud-fabric-modules-fans-sups-eol.html), [EOL15936, N9500 16 slots](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/n9500-cloud-16-slot-chassis-comp-eol.html), [lista de avisos do Nexus 9000](https://www.cisco.com/c/en/us/products/switches/nexus-9000-series-switches/eos-eol-notice-listing.html)
- Cisco Meeting Server: [EOL13770, CMS 1000 M5](https://www.cisco.com/c/en/us/products/collateral/conferencing/meeting-server/eos-eol-notice-c51-2358118.html), [EOL15023, CMS 1000 M5v2](https://www.cisco.com/c/en/us/products/collateral/conferencing/meeting-server/meet-server-1000-m5v2-eol.html), [EOL15091, CMS 2000 M5v2](https://www.cisco.com/c/en/us/products/collateral/conferencing/meeting-server/meet-server-2000-m5v2-eol.html), [lista de avisos do Meeting Server](https://www.cisco.com/c/en/us/products/conferencing/meeting-server/eos-eol-notice-listing.html)
- Cisco Industrial IoT: [EOL15914, licenças DNA dos IE](https://www.cisco.com/c/en/us/products/collateral/switches/industrial-ethernet-3000-series-switches/catalyst-center-dna-licenses-ie-series-eol.html), [lista de avisos do IE 3000](https://www.cisco.com/c/en/us/products/switches/industrial-ethernet-3000-series-switches/eos-eol-notice-listing.html)
- Sophos: [Network products retirement calendar](https://docs.sophos.com/nsg/product-retirement-calendar/index.html)
- Palo Alto: [Hardware End-of-Life Dates](https://www.paloaltonetworks.com/services/support/end-of-life-announcements/hardware-end-of-life-dates)

## 2026-12-17 (rotina diária)

- Famílias conferidas (lote do dia, 14): HPE Aruba Networking SSE, HPE Aruba Networking UXI, Huawei iMaster NCE, Juniper Apstra, Juniper Secure Edge, Juniper Session Smart Router, Palo Alto Cortex Cloud, Cortex XDR, Cortex XSIAM, Cortex XSOAR, IoT Security (Device Security), Prisma Access, SaaS Security e Enterprise DLP, Software NGFW (VM-Series e CN-Series).
- Resultado: 1.145 modelos (eram 1.129), 412 sem data (eram 404: os modelos novos estão em linha ou sem fim de venda confirmado), 138 fontes não conferidas (sem mudança: as páginas de produto antigas não foram relidas; as fontes conferidas hoje são documentação de licenças, QuickSpecs e avisos).
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).

### Fins de venda e avisos (fontes oficiais)

- Palo Alto VM-Series de capacidade fixa (VM-50, VM-100, VM-200, VM-300, VM-500, VM-700 e VM-1000-HV): fim de venda em 31/07/2021 e fim de vida em 31/07/2024 (End-of-Life Summary). O fabricante manda usar Software NGFW Credits; não há modelo sucessor, então ficou como dica de troca, sem SKU sucessor. Licenças de capacidade novas não são mais vendidas, só renovações de 1 ano.
- HPE Aruba UXI série F (Q9X65A e Q9X68A): anunciado em 05/02/2021, fim de venda em 31/07/2021, fim de suporte em 31/07/2026 (já passou). Substitutos do aviso: R3R67A e R3S69A (série G), marcados como validados.
- Cortex XSOAR: o End-of-Life Summary traz fim de vida das versões on-premises (8.11 em 13/11/2026, 8.12 em 25/01/2027, 8.13 em 22/05/2027, 8.14 em 10/08/2027), mas também diz 30/09/2029 para todo o 8.x on-premises. Ficou como nota, com a divergência.
- Cortex XDR: fim de vida das versões do agente (9.1 em 22/11/2026; 9.2 até 28/02/2027; 9.3 até 16/05/2027; 9.4 até 22/08/2027). Nota na família.
- Nenhum aviso de fim de venda encontrado para Apstra, SSR, Secure Edge, HPE Aruba SSE, Prisma Access (o fabricante diz que "alguns SKUs" saíram de venda, sem lista), SaaS Security, Device Security, XSIAM ou Cortex Cloud.

### Modelos novos

- Juniper SSR: SSR400, SSR440, SSR1400 e SSR1500 (lista de hardware suportado do HPE Mist), em linha.
- HPE Aruba UXI: sensores 6 GHz 11ax (S0U51A, S0U52A) e Wi-Fi 7 (S4W52A, S4W53A) da QuickSpecs V18. Série G e G6/G6C entraram sem data, porque estão fora da tabela de pedidos e sem aviso lido.

### Licenciamento

- Cortex XSIAM: níveis NG-SIEM, Enterprise e Premium (antes um nível só). Analytics com mínimo de 100 GB/dia, Cortex Data Lake 50 GB/dia, Cloud Runtime 200 workloads; endpoints 1:1.
- Cortex XSOAR: edição Threat Intel Management (só TIM) entre Starter e Enterprise. Cortex AgentiX é apresentado como a próxima geração do XSOAR (comunicado de 28/10/2025): dica de troca, sem sucessor validado, porque não há aviso de fim de venda.
- Cortex XDR: planos atuais XDR ONE, Pro EP e EP Cloud; o add-on de rede e nuvem do plano anterior era Pro per GB (o pacote dizia TB). XDR ONE ficou como nota (sem data de disponibilidade nem SKUs).
- Cortex Cloud: planos Cloud Posture Management e Cloud Runtime Security, métrica de workload protegido (média de 90 dias). O nível "Plataforma completa" não existe na documentação; ficou com nota para remapear.
- Prisma Access: edições atuais Secure Web Gateway (antigo Business Premium), ZTNA e Enterprise (Core, Pro ou Platinum). A edição Business não aparece mais; nomes ajustados e regra nova.
- SaaS Security: a licença API se chama Data Security All Apps; Inline tem várias formas de compra (CASB-X, CASB-PA, por NGFW, créditos); Enterprise DLP é por canal.
- Device Security (antigo IoT Security, desde agosto de 2025): Enterprise, Medical e OT por firewall; Device Security X por dispositivo.
- Software NGFW: deployment profiles com até 64 vCPUs, prazo de 1 a 5 anos, créditos expiram no fim do prazo; CN-Series por vCPU dos pods.
- Apstra: agora Apstra Data Center Director. SKUs S-APSTRA-S/A/P (1, 3, 5 e 7 anos) e add-ons S-APSTRA-VM-S e S-APSTRA-FLOW cadastrados, com SKU de renovação.
- Juniper SSR: Standard (L3NID), Advanced (A1/A2) e Premium (P1/P2; P3 no AI-WAN), por banda máxima por roteador; nó HA secundário com licença própria. Reconhecimento dos SKUs S-SSN, S-WAN e S-AIWAN pelo padrão.
- Juniper Secure Edge: por usuário, Standard e Advanced, prazos de 1 e 3 anos.
- HPE Aruba SSE: níveis Foundation (ZTNA), Foundation (SWG), Foundation Plus, Advanced e Advanced Plus, mais SWG por site. SKUs não cadastrados (a tabela da QuickSpecs não pôde ser lida linha a linha).
- HPE Aruba UXI: SKUs de assinatura Cloud, LTE e agente cadastrados; prazo carregado só no UXI Cloud E-STU.

### Sem mudança nesta execução (pendências)

- A lista oficial de End-of-Sale Announcements da Palo Alto não foi lida: a leitura foi bloqueada pela verificação automática do ambiente ou ficou sem resposta de permissão. Nenhuma data de fim de venda de edições Palo Alto foi carregada por ela.
- Huawei iMaster NCE: o portal de suporte da Huawei (avisos de ciclo de vida e guias de licença) recusou a leitura; níveis e métrica seguem sem conferência. A página da família não lista mais o NCE-WAN.
- Páginas de fim de vida da Juniper e da HPE (networkingsupport.hpe.com) não carregaram; nenhuma data de fim de venda de SSR conferida.

### Fontes

- Palo Alto: [End-of-Life Summary](https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-life-summary), [VM-Series Firewall Licensing](https://docs.paloaltonetworks.com/vm-series/activation-and-onboarding/vm-series-firewall-licensing), [Software NGFW Credits](https://docs.paloaltonetworks.com/vm-series/10-1/vm-series-deployment/license-the-vm-series-firewall/software-ngfw), [License the CN-Series Firewall](https://docs.paloaltonetworks.com/cn-series/getting-started/cn-series-deployment-prereq/license-the-cn-series-firewall), [Your Prisma Access License](https://docs.paloaltonetworks.com/prisma-access/administration/your-prisma-access-license), [SaaS Security License Types](https://docs.paloaltonetworks.com/saas-security/activation-and-onboarding/license-types), [Enterprise DLP Licenses](https://docs.paloaltonetworks.com/enterprise-dlp/activation-and-onboarding/enterprise-dlp-licenses), [Licenses and Activation for Device Security](https://docs.paloaltonetworks.com/iot/activation-and-onboarding/licenses-and-activation-for-iot-security), [Device Security, agosto de 2025](https://docs.paloaltonetworks.com/iot/release-notes/new-features-in-2025/new-features-in-august-2025)
- Cortex: [XDR license plan](https://cortex-docs.paloaltonetworks.com/cortex-xdr/learn-about-cortex-xdr/cortex-xdr-license-plan), [XDR 3.x license plans](https://cortex-docs.paloaltonetworks.com/cortex-xdr-3.x/cortex-xdr-3.x-documentation/readme/understand-cortex-xdr-license-plans), [Cortex XDR One (blog)](https://www.paloaltonetworks.com/blog/2026/10/reinventing-endpoint-security-with-cortex-xdr-one/), [XSIAM license tiers](https://cortex-docs.paloaltonetworks.com/cortex-xsiam/learn-about-cortex-xsiam/cortex-xsiam-product-licenses), [XSIAM license allocation](https://cortex-docs.paloaltonetworks.com/cortex-xsiam/learn-about-cortex-xsiam/cortex-xsiam-product-licenses/license-allocation), [XSOAR licenses](https://cortex-docs.paloaltonetworks.com/cortex-xsoar-8-saas/investigate-and-respond-to-threats/threat-intel-management/get-started-with-threat-intel-management/understand-cortex-xsoar-licenses), [Cortex AgentiX (comunicado)](https://www.paloaltonetworks.com/company/press/2025/palo-alto-networks-unveils-cortex-agentix-to-build--deploy-and-govern-the-agentic-workforce-of-the-future), [AgentiX licenses](https://cortex-docs.paloaltonetworks.com/cortex-agentix/learn-about-cortex-agentix/understand-cortex-agentix-licenses), [Cortex Cloud license plans](https://cortex-docs.paloaltonetworks.com/cortex-cloud-runtime-security/get-started/understand-license-plans.md), [Cortex Cloud (comunicado)](https://www.paloaltonetworks.com/company/press/2025/palo-alto-networks-introduces-cortex-cloud--the-future-of-real-time-cloud-security)
- Juniper/HPE: [Apstra Data Center Director licenses](https://networkingdocs.hpe.com/documentation/us/en/software/license/juniper-licensing-user-guide/topics/concept/licenses-for-juniper-apstra.html), [Apstra 6.1 Product Usage](https://www.juniper.net/documentation/us/en/software/apstra6.1/apstra-user-guide/topics/topic-map/product-usage.html), [HPE Mist Supported Hardware](https://networkingdocs.hpe.com/documentation/us/en/software/mist/content/mist-supported-hardware.html), [Subscription Types for HPE Mist](https://www.juniper.net/documentation/us/en/software/mist/mist-management/topics/topic-map/mist-subscription-types.html), [Secure Edge Cloud Services Description](https://support.juniper.net/sites/support/pdf/guidelines/juniper-secure-edge-cloud-services-description.pdf)
- HPE Aruba: [SSE QuickSpecs](https://www.hpe.com/us/en/collaterals/collateral.a50009212enw.html), [UXI QuickSpecs](https://www.hpe.com/us/en/collaterals/collateral.a00067750enw.html), [Aviso EOS/EOSL UXI série F](https://asp-documents.arubanetworks.com/portals/0/el/EOS_Notice_UXI-F-Series-Sensors.pdf)
- Huawei: [iMaster NCE, família de produtos](https://e.huawei.com/en/products/network-analysis)

## 2026-12-16 (rotina diária)

- Famílias conferidas (lote do dia, 14): Cisco ThousandEyes, Cisco Webex (Flex 3.0), Webex Contact Center, Cisco XDR, ExtremeControl e ExtremeCloud IQ NAC, ExtremeCloud SD-WAN, Fortinet FortiADC, FortiAuthenticator e FortiToken, FortiCamera e FortiRecorder, FortiClient e EMS, FortiDDoS, FortiEDR, FortiFlex e FortiMail.
- Resultado: 1.129 modelos (eram 1.121), 404 sem data (eram 390: os modelos novos estão em linha, sem data de fim de venda), 138 fontes não conferidas (sem mudança: as páginas de produto não puderam ser lidas; as fontes conferidas hoje são guias de pedidos, data sheets e avisos novos).
- Base: branch nova a partir da `main` (nenhum PR de catálogo aberto).

### Fins de venda e avisos novos (fontes oficiais)

- Extreme: a lista oficial de avisos traz o fim de venda das assinaturas ExtremeControl NAC e ExtremeCloud UZTNA (publicado em 07/10/2026), das assinaturas ExtremeCloud SD-WAN e dos appliances associados (12/05/2026) e dos appliances e bundles baseados no IPE-40ax-V2 (28/09/2026). As datas acima são de publicação. Os boletins não puderam ser lidos, então as datas efetivas e os substitutos não foram carregados; ficaram como nota, regra e dica de troca nas duas famílias.
- Cisco XDR (EOL15661, emendado): os PIDs com preço regional (XDR-ESS/ADV/PRE com sufixo -AP ou -EU) e os add-ons XDR-DATARET-180/365 e XDR-ING-1GB saíram de venda em 04/08/2025, com suporte até 31/08/2030. Substitutos oficiais: XDR-ESS, XDR-ADV e XDR-PRE, e os add-ons XDR-DR e XDR-AING. Os seis PIDs regionais entraram como SKUs antigos com substituto.
- Webex: a oferta A-WX-NAMED-USER saiu de venda em 23/11/2022 e o suporte acabou em 30/11/2025. Migração indicada: Collaboration Flex Plan 3.0 (A-FLEX-3). Entrou como SKU antigo com substituto.

### Modelos novos

- FortiADC (guia FADC-OG-R21-20260806): FAD-320F, FAD-1000G, FAD-2000G, FAD-4000G e FAD-5000G. FAD-120F e FAD-1200F não constam do guia; ficaram sem data, com nota, porque não há aviso de fim de venda lido.
- FortiMail (guia FML-OG-R21-20260202): FML-3000F e FML-3000FH. O data sheet de 14/01/2026 cita FML-900G, mas o guia ainda vende o FML-900F; ficou como nota.
- FortiDDoS (guia FDD-OG-R13-20261020): FDD-3000G. O FDD-1500F-LR entrou como SKU do FDD-1500F.

### Licenciamento

- ThousandEyes (guia de 27/08/2026): só há Essentials e Advantage (Endpoint Experience e Cloud Insights). O nível Premier saiu do pacote, e Internet Insights virou pacote à parte. TE-UNITS exige no mínimo 2.000 unidades (500 se combinado com usuários ou Internet Insights). SKUs TE-SUB, TE-USERS-ES, TE-USERS e TE-INSIGHTS cadastrados.
- Webex Flex 3.0 (data sheet de 18/06/2026): três formas de compra, Enterprise Agreement (mínimo de 250 knowledge workers), Named User (mínimo de 5 para a Suite) e Active User (só Meetings, mínimo de 40). A Webex Suite tem dois níveis: Suite e Suite Essentials (só nuvem).
- Webex Contact Center (data sheet de 11/06/2026): canais digitais com agente, relatórios multicanal e supervisão só no Premium; supervisores e administradores sempre Premium; contagem Concurrent Agent ou Named Agent; IA vendida em unidades à parte.
- Cisco XDR: a visão geral oficial confirma Essentials, Advantage e Premier, mas não cita a métrica de licença. A regra por usuário ficou marcada para conferir no pedido.
- ExtremeCloud IQ NAC (guia de licenciamento 25.13.0): assinatura por end-system em pacotes de 1K, 10K e 100K por um ano. Seis SKUs XIQ-NAC-S cadastrados.
- FortiClient (guia FC-OG-R27-20260429): licença por dispositivo; ofertas VPN/ZTNA, EPP/ATP e Managed (só nuvem). Não existe oferta Unified: o nível ficou com nota para remapear. SKUs EMS01/EMS03 não têm upgrade direto para EMS04/EMS05.
- FortiEDR (guia FED-OG-R37-20260625): níveis com os nomes de bundle (EPP/EDR-Basic e EDR-Complete), um bundle por conta e BPS obrigatório com EDR ou XDR. O nível XDR e as opções gerenciadas ficaram como nota.
- FortiADC: o guia vende os bundles Network Security, Application Security e AI Security. Como o guia não deixa claro se são cumulativos, os níveis Standard e Advanced ficaram, com nota para remapear.
- FortiMail: o guia tem só Basic Hardware Bundle (640) e Advanced Hardware Bundle (1290, renovação 641), sem ATP intermediário. Regra nova.
- FortiAuthenticator (guia FAC-OG-R26-20261103): a partir da versão 8.0.4, conta usuários únicos autenticados em 30 dias corridos, com 10% de tolerância. FortiToken Cloud virou FortiIdentity Cloud (guia FTK-OG-R19-20260929). FAC-3000G previsto para o 1º trimestre de 2027.
- FortiCamera e FortiRecorder (guia FCM-OG-R14-20260720): capacidades dos gravadores, licença FRC-EXC para câmeras ONVIF de terceiros e assinatura anual por câmera no FortiCamera Cloud.
- FortiFlex (guia FVM-OG-R11-20260922): Enterprise pré-pago por pontos e MSSP pós-pago (mínimo anual de 50.000 pontos), carência de 90 dias e registro em até 365 dias.

### Sem mudança nesta execução (pendências)

- As páginas de produto de todas as famílias do lote recusaram a leitura; as fontes de página seguem sem data de consulta.
- Boletins da Extreme (NAC/UZTNA e SD-WAN): datas efetivas e substitutos a carregar.
- Datas de hardware Fortinet: a página Product Life Cycle não foi lida; nenhum modelo Fortinet ganhou data.

### Fontes

- [Cisco ThousandEyes Ordering Guide](https://www.cisco.com/c/en/us/products/collateral/security/cisco-thousandeyes-og.html)
- [Cisco Collaboration Flex Plan 3.0 and Webex Suite Data Sheet](https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/collaboration-flex-plan3-data-sheet.html)
- [EoS/EoL Webex-Named User (A-WX-NAMED-USER)](https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/webex-named-user-offer-eol.html)
- [Cisco Collaboration Flex 3.0 Contact Center Data Sheet](https://www.cisco.com/c/en/us/products/collateral/customer-collaboration/collab-flex-3-contact-center-ds.html)
- [EoS/EoL XDR regional uplift PIDs e add-ons (EOL15661)](https://www.cisco.com/c/en/us/products/collateral/security/xdr/xdr-essentials-addons-eol.html)
- [Cisco XDR At-a-Glance](https://www.cisco.com/c/en/us/products/collateral/security/xdr/xdr-aag.html)
- [Extreme End of Sale and End of Service Life](https://www.extremenetworks.com/support/end-of-sale-and-end-of-support-products)
- [Extreme Platform ONE Networking e ExtremeCloud IQ 25.13.0, guia de licenciamento](https://documentation.extremenetworks.com/Extreme_Platform_ONE_Networking_and_ExtremeCloud_IQ_25_13_0_Subscription_Licensing_Guide.pdf)
- [ExtremeCloud SD-WAN 26.1.0 Release Notes](https://documentation.extremenetworks.com/SD-WAN/latest/ExtremeCloud_SD_WAN_v26_1_0_Release_Notes.pdf)
- Guias de pedidos Fortinet: [FortiADC](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiadc.pdf), [FortiMail](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortimail.pdf), [FortiDDoS](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiddos.pdf), [FortiClient](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-forticlient.pdf), [FortiEDR](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiedr.pdf), [FortiEndpoint](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiendpoint.pdf), [FortiAuthenticator](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiauthenticator.pdf), [FortiToken](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortitoken.pdf), [FortiCamera e FortiRecorder](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-forticam.pdf), [FortiFlex](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-flex-vm.pdf)
- Data sheets Fortinet: [FortiADC](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/FortiADC.pdf), [FortiMail](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/FortiMail.pdf), [FortiDDoS](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/fortiddos.pdf)

## 2026-12-15 (rotina diária)

- Famílias conferidas (lote do dia, 14): Check Point Smart-1, Cisco roteamento de operadora (ASR 9000, NCS, Cisco 8000), Fortinet FortiExtender, Check Point CloudGuard Network, CloudGuard WAF, Harmony Browse, Harmony Email & Collaboration, Harmony Endpoint, Harmony Mobile, Harmony SASE, Infinity XDR e MDR, Quantum IoT Protect, Quantum Maestro, Splunk AppDynamics.
- Resultado: 1.121 modelos (eram 1.113), 390 sem data (sem mudança: saíram da conta 6000-L, 6000-XL, 5050, ASR 9001, ASR 9901 e 8201, e entraram modelos em linha sem data de fim de venda), 138 fontes não conferidas (eram 140).
- Base: a branch continua a de 13/12/2026 (PR #6), empilhada sobre `portfolio-completo` (PR #5).

### Fins de venda e datas novas (fontes oficiais)

- Check Point Smart-1 (tabela SMART-1 Appliances, lida literalmente; datas com mês e ano, dia ajustado para o primeiro do mês):
  - 6000-L e 6000-XL: fim de venda em jul/2026, fim do suporte de engenharia em jan/2030 e fim de suporte em jan/2032. Sucessores oficiais 7000-L e 7000-XL.
  - 5050 e 5150: fim de venda em set/2021 e fim de suporte em set/2026 (já encerrado). Sucessores 6000-L e 6000-XL.
  - Modelos antigos incluídos com datas oficiais: 5150, 625 (sucessor 600-M), 525 (suporte até set/2024), 405 e 410 (sucessor 600-S, suporte até set/2026).
- Check Point Quantum Maestro (tabela Scalable Platforms):
  - MHO-140 e MHO-175 continuam Active, sem fim de venda.
  - MHO-170 incluído: fim de venda em jul/2021 e fim de suporte em jul/2026 (já encerrado), sucessor MHO-175.
  - Modelo novo: MHO-200, disponível desde out/2026 (também no data sheet atual dos orquestradores).
- Check Point Quantum IoT Protect: a política lista o "IoT Protect Firmware" com fim de venda em set/2025 e fim de suporte em dez/2025. Ficou como nota na família.
- Cisco roteamento de operadora:
  - ASR 9001 e 9001-S: anúncio em 13/08/2021, último pedido em 11/02/2022, última renovação em 09/05/2026 (já passou), suporte até 28/02/2027 (EOL14473). O aviso indica ASR 9901 ou ASR 9902; o pacote aponta o 9902, porque o 9901 também saiu de venda.
  - ASR 9901: anúncio em 15/03/2024, último pedido em 15/06/2024, última renovação em 09/09/2028, suporte até 15/06/2029. Migração para o ASR 9902 (EOL15320).
  - Cisco 8201 e 8201-SYS: anúncio em 31/01/2024, último pedido em 30/01/2025, última renovação em 30/04/2029, suporte até 31/01/2030. O 8201-SYS migra para o 8201-32FH (EOL15236).
  - Correção: o 8201-32FH estava como SKU do 8201, mas é o produto de migração e não tem aviso de fim de venda. Virou modelo próprio, em linha.
  - ASR 9006, 9010, 9902, 9903, NCS 5501 e NCS 5508: nenhum aviso de fim de venda dos chassis nas listas oficiais. O EOL14930 (NCS 5500 de 1ª geração) cobre só ventiladores, fabric cards, fontes e RP.

### Licenciamento

- Harmony Endpoint: novo nível Elite (Posture Management, DLP & GenAI Security e Endpoint XDR). A tabela oficial tem ainda o pacote Data Protection, só de criptografia, que ficou citado na regra.
- Harmony Email & Collaboration: os níveis corretos são Advanced Protect e Complete Protect (o Complete soma DLP), nos pacotes Email Only e Email & Collaboration. Os nomes antigos do pacote ("Email Protect Basic" e "Email & Collaboration Advanced") não constam da página. Add-ons cadastrados: Archiving, IRaaS, DMARC Management e AI Phishing Training.
- Harmony SASE: o produto foi renomeado para Check Point SASE (formerly Harmony SASE). A página não lista planos e a de preços não carregou; os níveis Essentials, Premium e Enterprise seguem a confirmar.
- Splunk AppDynamics: edições renomeadas para Infrastructure Edition, Premium Edition e Enterprise Edition. A documentação de licenciamento mede por núcleo de CPU, mas a página de preços cita Premium e Enterprise por host/mês. Ficou como regra para conferir no pedido.
- FortiExtender: o FortiExtender Cloud License tem fim de pedido em 06/12/2026 e fim de suporte em 06/12/2027 (feed oficial de serviços). Ficou como nota.

### Sem mudança nesta execução (pendências)

- CloudGuard Network, CloudGuard WAF, Harmony Browse, Harmony Mobile, Infinity XDR e IoT Protect: as páginas de produto não puderam ser lidas (pedido de leitura sem resposta, ou página vazia). Níveis sem mudança.
- Página de produto do Smart-1 e página do Harmony Endpoint: não puderam ser lidas. A família Smart-1 segue em rascunho (SKUs de licença não conferidos).
- FortiExtender (FEX-201E e demais): as datas de hardware ficam na aba Hardware da página Product Life Cycle, que só carrega com JavaScript. Sem datas novas.
- SKUs de pedido do MHO-170 e do MHO-200 não conferidos: o pacote usa o nome do modelo.

### Fontes

- [Check Point Support Life Cycle Policy](https://www.checkpoint.com/support-services/support-life-cycle-policy/)
- [Maestro Hyperscale Orchestrator 140, 175 e 200 (data sheet)](https://www.checkpoint.com/downloads/products/maestro-hyperscale-orchestrator-datasheet.pdf)
- [Harmony Endpoint Packages (PDF)](https://sc1.checkpoint.com/uc/pdf/Har_EP_Pricing_Packages.pdf)
- [Email Security Plans](https://www.checkpoint.com/harmony/email-security/plans-and-packages/)
- [Check Point SASE Platform (formerly Harmony SASE)](https://www.checkpoint.com/harmony/sase/)
- [EOL14473, ASR 9001](https://www.cisco.com/c/en/us/products/collateral/routers/asr-9000-series-aggregation-services-routers/asr-9001-router-eol.html)
- [EOL15320, ASR 9901](https://www.cisco.com/c/en/us/products/collateral/routers/asr-9000-series-aggregation-services-routers/asr-9901-router-eol.html)
- [EOL15236, Cisco 8K de 1ª geração](https://www.cisco.com/c/en/us/products/collateral/routers/8000-series-routers/8k-1st-gen-products-eol.html)
- [Lista de avisos do ASR 9000](https://www.cisco.com/c/en/us/products/routers/asr-9000-series-aggregation-services-routers/eos-eol-notice-listing.html)
- [Lista de avisos do NCS 5500](https://www.cisco.com/c/en/us/products/routers/network-convergence-system-5500-series/eos-eol-notice-listing.html)
- [EOL14930, NCS 5500 de 1ª geração (commons)](https://www.cisco.com/c/en/us/products/collateral/routers/network-convergence-system-5500-series/1-gen-ncs-5500-common-eol.html)
- [EOL14800, ASR 9000 de 3ª geração](https://www.cisco.com/c/en/us/products/collateral/routers/asr-9000-series-aggregation-services-routers/selected-asr9000-3rd-generation-products-eol.html) (só placas; conferido, sem mudança no pacote)
- [Splunk Observability: preços (AppDynamics)](https://www.splunk.com/en_us/products/pricing/observability.html)
- [AppDynamics SaaS 26.1: direitos no Infrastructure Based Licensing](https://help.splunk.com/en/appdynamics-saas/licensing/26.1.0/license-entitlements-and-restrictions/license-entitlements-in-the-infrastructure-based-licensing-model/application-performance-monitoring)
- [Fortinet Product Lifecycle (Services), RSS](https://support.fortinet.com/rss/Services.xml)

## 2026-12-14 (rotina diária)

- Famílias conferidas (lote do dia, 14): Huawei NetEngine AR, Huawei OceanStor, Huawei HiSecEngine USG, Juniper MX e ACX, Juniper QFX, Cisco appliances do Catalyst Center, Cisco APIC e Nexus Dashboard, Cisco Industrial IoT, Cisco MDS 9000, Check Point Smart-1, Extreme Fabric Engine, FortiWeb, Huawei CloudEngine (data center), FortiSwitch.
- Resultado: 1.113 modelos (eram 1.100), 390 sem data (eram 388; a conta sobe porque 12 dos 13 modelos novos estão em linha, sem data de fim de venda, e 6000-L e 6000-XL deixaram de contar como em linha), 140 fontes não conferidas (eram 141).
- Base: a branch continua a de 13/12/2026, empilhada sobre `portfolio-completo` (PR #5).

### Fins de venda e datas novas (avisos oficiais)

- Cisco Catalyst Center:
  - Appliances DN3 (DN3-HW-APL, -L e -XL): anúncio em 02/07/2026, último pedido em 31/12/2026, última renovação em 28/03/2031, suporte até 31/12/2031. Migração para DN4-HW-APL, -L e -XL (EOL15828).
  - Appliances DN2: último pedido em 30/03/2024, última renovação em 25/06/2028, suporte até 31/03/2029. Migração para DN3 (EOL15177).
  - Modelos novos no catálogo: DN4-HW-APL, DN4-HW-APL-L e DN4-HW-APL-XL.
- Cisco APIC e Nexus Dashboard:
  - APIC-M4, APIC-L4 e ND-NODE-L4 (base M6): anúncio em 18/12/2025, último pedido em 18/06/2026, última renovação em 13/09/2030, suporte até 30/06/2031. Migração para APIC-SERVER-G5 e ND-NODE-G5S (EOL15814).
  - APIC-M3, APIC-L3 e SE-NODE-G2: último pedido em 30/10/2023, suporte até 31/10/2028. Sucessores oficiais APIC-M4, APIC-L4 e ND-NODE-L4 (EOL15070).
  - Modelos novos no catálogo: APIC-SERVER-G5 e ND-NODE-G5S.
- Cisco MDS:
  - 9148S: último pedido em 15/08/2023, suporte até 31/08/2028, migração para 9148V (EOL14731).
  - 9250i: último pedido em 19/12/2023, suporte até 31/12/2028, migração para 9220i (EOL15093).
  - 9396S: último pedido em 10/06/2022, última renovação em 05/09/2026 (já passou), suporte até 30/06/2027. O sucessor oficial é o 9396T (DS-C9396T-48EK9), não o 9396V como o pacote sugeria (EOL14577).
- Cisco Industrial IoT:
  - IE 2000 e IE 4000: último pedido em 26/07/2024, suporte até 31/07/2029. Sucessores oficiais corrigidos: IE 2000 para IE 3100 (antes IE 3300) e IE 4000 para IE-3505-8T3S-E (antes IE 3400) (EOL15266 e EOL15265).
  - IR829: o IR829-2LTE-EA-BK9 tem suporte até 29/02/2028, com migração para IR1831, IR1833 ou IR1835 (EOL14833).
  - IR829GW-LTE-GA-ZK9 tem aviso próprio e virou modelo separado: suporte encerrado em 31/07/2026 (EOL13745).
  - Modelos novos no catálogo: IE 3100 e IE 3505.
- Check Point Smart-1 (tabela SMART-1 Appliances da política de ciclo de vida):
  - 600-S: fim de venda em jul/2026, suporte até jan/2032, sucessor 700-S.
  - 600-M: fim de venda em set/2025, suporte até jan/2032, sucessor 700-M.
  - Modelos novos no catálogo: 700-S, 700-M, 7000-L, 7000-XL e 7000-UL, ativos desde mai/2025.
  - 6000-L, 6000-XL e 5050: as linhas não foram lidas literalmente. Ficaram sem data, com nota, e o 6000-L deixou de aparecer como "em linha" (a política o marca como "Successor Product Available").

### Sem mudança nesta execução (pendências)

- Huawei (AR, OceanStor, USG e CloudEngine): a página de boletins não respondeu ao pedido de leitura e as páginas de produto vieram vazias (renderizadas por JavaScript). Nenhuma data carregada.
- Juniper (MX, ACX e QFX): a página de EOL e as listas por série não puderam ser lidas (pedido de leitura expirou ou conteúdo só em JavaScript). O PDF 990833 é só a política geral de EOL, sem datas por modelo.
- Extreme Fabric Engine: a lista de fim de venda cita avisos de "VSP 4450 products" (27/01/2022) e "VSP 4450GSX DC" (30/05/2019), mas os PDFs dos avisos não puderam ser abertos. VSP4450 continua sem datas.
- FortiWeb e FortiSwitch: a página Product Life Cycle não respondeu ao pedido de leitura. Sem mudança.
- Licenciamento: nenhuma mudança de nível ou SKU confirmada em fonte oficial nas famílias do lote.

### Fontes

- [EOL15828, Catalyst Center 3ª geração](https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/dna-center/catalyst-center-3gen-appliance-eol.html)
- [EOL15177, DNA Center 2ª geração](https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/dna-center/dna-center-gen-appliance-eol.html)
- [EOL15814, Nexus Dashboard e APIC M6](https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/nexus-dashboard/nexus-dashboard-apic-m6-appliances-eol.html)
- [EOL15070, APIC-M3, APIC-L3 e SE-NODE-G2](https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/application-policy-infrastructure-controller-apic/apic-m3-l3-se-node-g2-eol.html)
- [EOL14731, MDS 9148S](https://www.cisco.com/c/en/us/products/collateral/storage-networking/mds-9100-series-multilayer-fabric-switches/mds-9148s-16g-multilayer-switch-eol.html)
- [EOL14577, MDS 9396S](https://www.cisco.com/c/en/us/products/collateral/storage-networking/mds-9000-series-multilayer-switches/mds-9396s-16g-multilayer-fabric-switch-eol.html)
- [EOL15093, MDS 9250i](https://www.cisco.com/c/en/us/products/collateral/storage-networking/mds-9100-series-multilayer-fabric-switches/mds-9250i-fabric-switch-eol.pdf)
- [EOL15224, licenças de porta MDS 16G](https://www.cisco.com/c/en/us/products/collateral/storage-networking/mds-9100-series-multilayer-fabric-switches/mds-16g-fixed-switches-eol.html) (só licenças; conferido, sem mudança no pacote)
- [EOL15265, IE 4000](https://cisco.com/c/en/us/products/switches/industrial-ethernet-4000-series-switches/industrial-ethernet-4000-series-switches-eol.html)
- [EOL15266, IE 2000](https://www.cisco.com/c/en/us/products/collateral/switches/industrial-ethernet-2000-series-switches/ind-ethernet-2000-2000u-ip67-poe-ser-switch-eol.html)
- [EOL14833, IR829](https://cisco.com/c/en/us/products/collateral/routers/829-industrial-router/829-industrial-integrated-services-routers.html)
- [EOL13745, IR829GW-LTE-GA](https://www.cisco.com/c/en/us/products/collateral/routers/829-industrial-router/eos-eol-notice-c51-744742.html)
- [Check Point Support Life Cycle Policy](https://www.checkpoint.com/support-services/support-life-cycle-policy/)
- [Extreme Networks End of Sale and End of Service Life](https://www.extremenetworks.com/support/end-of-sale-and-end-of-support-products)
- [Juniper EOL Policy (PDF 990833)](https://support.juniper.net/support/pdf/eol/990833.pdf)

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
