import type { Source } from "@/domain/types";
import { hwl, inLine, life, noDates, official, quick, to } from "./kit";

/* Cisco: gerência de firewall, TelePresence e infraestrutura de colaboração, UCS completo,
   HyperFlex, controladores, IoT industrial, segurança adicional e roteamento de operadora. */

const D = "2026-12-12";
const src = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, accessedAt: D, official: true, note });
const ref = official("Cisco");
/* Avisos conferidos em cisco.com na rotina de catálogo de 13/12/2026. */
const R13 = "2026-12-13";
const eol13 = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, accessedAt: R13, official: true, note });
const E = {
  x90: eol13("eol-content-x90", "End-of-Sale and End-of-Life Announcement for the Cisco Email, Web and Security Management x90 Hardware Appliances (EOL12972, emendado)", "https://www.cisco.com/c/en/us/products/collateral/security/email-security-appliance/eos-eol-notice-c51-742450.html", "Anúncio em 31/05/2019, último pedido em 12/06/2019, última renovação em 25/09/2023. Fim de suporte estendido para 30/09/2025 (C e M); S190/S390/S690 mantêm 30/06/2024. Substitutos da série x95."),
  emailX95: eol13("eol-email-x95", "End-of-Sale and End-of-Life Announcement for the Cisco Email and Security Management x95 Hardware Appliances (EOL15099, emendado)", "https://www.cisco.com/c/en/us/products/collateral/security/email-security-appliance/email-security-x95-hardware-appliance-eol.html", "Anúncio em 01/08/2023, último pedido em 31/10/2023, última renovação em 26/01/2028, fim de suporte em 31/10/2028. Sem hardware substituto: a Cisco indica appliances virtuais, Secure Email Cloud ou Email Threat Defense."),
  webX95: eol13("eol-web-x95", "End-of-Sale and End-of-Life Announcement for the Cisco Secure Web x95 Hardware Appliances (EOL15242)", "https://www.cisco.com/c/en/us/products/collateral/security/web-security-appliance/secure-web-x95-hardware-app-eol.html", "Anúncio em 19/12/2023, último pedido em 19/03/2024, última renovação em 14/06/2028, fim de suporte em 31/03/2029. Substitutos S196, S396, S696 e S696F."),
  webX96: eol13("eol-web-x96", "End-of-Sale and End-of-Life Announcement for the Cisco Secure Web x96 Hardware Appliances (EOL15813, emendado)", "https://www.cisco.com/c/en/us/products/collateral/security/web-security-appliance/secure-web-x96-hardware-app-eol.html", "Anúncio em 17/12/2025, último pedido em 17/06/2026, última renovação em 12/09/2030, fim de suporte em 30/06/2031. Substitutos WSA-S198/S398/S698-K9, marcados como upcoming no aviso."),
  be6kM5: eol13("eol-be6000-m5", "End-of-Sale and End-of-Life Announcement for the Cisco Business Edition 6000M and 6000H M5 Appliances", "https://www.cisco.com/c/en/us/products/collateral/unified-communications/business-edition-6000/business-edition-appliances-eol.html", "Anúncio em 01/12/2022, último pedido em 02/03/2023, fim de suporte em 29/02/2028. BE6M-M5-K9 migra para BE6K-M6-K9; o BE6H-M5 não tem substituto direto."),
  be7kM5: eol13("eol-be7000-m5", "End-of-Sale and End-of-Life Announcement for the Cisco Business Edition 7000M and 7000H M5 Appliances", "https://www.cisco.com/c/en/us/products/collateral/unified-communications/business-edition-7000/business-edition-7000m-7000h-appliances-eol.html", "Anúncio em 01/12/2022, último pedido em 02/03/2023, fim de suporte em 29/02/2028. Migração para BE7M-M6-K9 e BE7H-M6-K9."),
  be6kM6: eol13("eol-be6000-m6", "End-of-Sale and End-of-Life Announcement for the Cisco Business Edition 6000 M6 Appliance", "https://www.cisco.com/c/en/us/products/collateral/unified-communications/business-edition-6000/business-edition-6000-m6-appliance-eol.html", "Anúncio em 30/06/2025, último pedido em 29/09/2025, fim de suporte em 30/09/2030. Migração para BE6K-M7-K9 ou hardware virtualizado."),
  be7kM6: eol13("eol-be7000-m6", "End-of-Sale and End-of-Life Announcement for the Cisco Business Edition 7000M and 7000H M6 Appliances", "https://www.cisco.com/c/en/us/products/collateral/unified-communications/business-edition-7000/business-edition-7000m-m6-7000h-appliances-eol.html", "Anúncio em 30/06/2025, último pedido em 29/09/2025, fim de suporte em 30/09/2030. Migração para BE7M-M7-K9 e BE7H-M7-K9 ou hardware virtualizado."),
  ce1200: eol13("eol-expressway-ce1200", "End-of-Sale and End-of-Life Announcement for the Cisco Expressway CE1200 Appliance", "https://www.cisco.com/c/en/us/products/collateral/unified-communications/expressway-series/expressway-ce1200-app-eol.html", "Anúncio em 31/07/2023, último pedido em 30/10/2023, fim de suporte em 31/10/2028. Substituído pelo Expressway CE1300 (EXPWY-1300-K9)."),
  cms1kM6: eol13("eol-cms1000-m6", "End-of-Sale and End-of-Life Announcement for the Cisco Meeting Server 1000 M6", "https://www.cisco.com/c/en/us/products/collateral/conferencing/meeting-server/meeting-server-1000-m6-eol.html", "Anúncio em 16/06/2025, último pedido em 15/09/2025, fim de suporte em 30/09/2030. Substituto CMS-S-M7-K9 (Meeting Server M7 Small)."),
  cms2kM6: eol13("eol-cms2000-m6", "End-of-Sale and End-of-Life Announcement for the Cisco Meeting Server 2000 M6", "https://www.cisco.com/c/en/us/products/collateral/conferencing/meeting-server/meeting-server-2000-m6-eol.html", "Anúncio em 01/10/2025, último pedido em 31/12/2025, fim de suporte em 31/12/2030. Substituto: Meeting Server Medium M8, sem bundle no CCW."),
  cms2kM5: eol13("eol-cms2000-m5", "End-of-Sale and End-of-Life Announcement for the Cisco Meeting Server 2000 M5", "https://www.cisco.com/c/en/us/products/collateral/conferencing/meeting-server/eos-eol-notice-c51-2358415.html", "Anúncio em 01/03/2021, último pedido em 30/08/2021, fim de suporte em 31/08/2026."),
  cms1kM5: { ...eol13("eol-cms1000-m5", "End-of-Sale and End-of-Life Announcement for the Cisco Meeting Server 1000 M5 (EOL13770)", "https://www.cisco.com/c/en/us/products/collateral/conferencing/meeting-server/eos-eol-notice-c51-2358118.html", "Anúncio em 01/03/2021, último pedido em 30/08/2021, última renovação em 25/11/2025, fim de suporte em 31/08/2026. CTI-CMS-1000-M5-K9 vai para CTI-CMS1KM52BUN-K9 (M5v2)."), accessedAt: "2026-12-18" },
  cms1kM5v2: { ...eol13("eol-cms1000-m5v2", "End-of-Sale and End-of-Life Announcement for the Cisco Meeting Server 1000 M5v2 (EOL15023)", "https://www.cisco.com/c/en/us/products/collateral/conferencing/meeting-server/meet-server-1000-m5v2-eol.html", "Anúncio em 15/05/2023, último pedido em 14/08/2023, última renovação em 09/11/2027, fim de suporte em 31/08/2028. Migração para CTI-CMS-1K-M6-K9."), accessedAt: "2026-12-18" },
  cms2kM5v2: { ...eol13("eol-cms2000-m5v2", "End-of-Sale and End-of-Life Announcement for the Cisco Meeting Server 2000 M5v2 (EOL15091)", "https://www.cisco.com/c/en/us/products/collateral/conferencing/meeting-server/meet-server-2000-m5v2-eol.html", "Anúncio em 31/07/2023, último pedido em 30/10/2023, última renovação em 25/01/2028, fim de suporte em 31/10/2028. Migração para CTI-CMS-2K-M6-K9."), accessedAt: "2026-12-18" },
};
/* Avisos conferidos em cisco.com na rotina de catálogo de 14/12/2026. */
const R14 = "2026-12-14";
const eol14 = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, accessedAt: R14, official: true, note });
const E14 = {
  dn2: eol14("eol-catc-dn2", "End-of-Sale and End-of-Life Announcement for the Cisco DNA Center Second Generation Appliance (EOL15177, emendado)", "https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/dna-center/dna-center-gen-appliance-eol.html", "Anúncio em 30/09/2023, último pedido em 30/03/2024, última renovação em 25/06/2028, fim de suporte em 31/03/2029. DN2-HW-APL, -L e -XL migram para DN3-HW-APL, -L e -XL."),
  dn3: eol14("eol-catc-dn3", "End-of-Sale and End-of-Life Announcement for the Cisco Catalyst Center Third Generation Appliance (EOL15828)", "https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/dna-center/catalyst-center-3gen-appliance-eol.html", "Anúncio em 02/07/2026, último pedido em 31/12/2026, última entrega em 31/03/2027, última renovação em 28/03/2031, fim de suporte em 31/12/2031. Migração para DN4-HW-APL, DN4-HW-APL-L e DN4-HW-APL-XL."),
  apic3: eol14("eol-apic-m3-l3", "End-of-Sale and End-of-Life Announcement for the Cisco APIC-M3, APIC-L3 and SE-NODE-G2 (EOL15070, emendado)", "https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/application-policy-infrastructure-controller-apic/apic-m3-l3-se-node-g2-eol.html", "Anúncio em 01/05/2023, último pedido em 30/10/2023, última renovação em 25/01/2028, fim de suporte em 31/10/2028. APIC-M3 vai para APIC-M4, APIC-L3 para APIC-L4 e SE-NODE-G2 para ND-NODE-L4."),
  apicM6: eol14("eol-nd-apic-m6", "End-of-Sale and End-of-Life Announcement for the Cisco Nexus Dashboard and APIC M6 Appliances (EOL15814, emendado)", "https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/nexus-dashboard/nexus-dashboard-apic-m6-appliances-eol.html", "Anúncio em 18/12/2025, último pedido em 18/06/2026, última renovação em 13/09/2030, fim de suporte em 30/06/2031. APIC-M4 e APIC-L4 migram para APIC-SERVER-G5; ND-NODE-L4 para ND-NODE-G5S."),
  mds9148s: eol14("eol-mds-9148s", "End-of-Sale and End-of-Life Announcement for the Cisco MDS 9148S 16G Multilayer Fabric Switch (EOL14731, emendado)", "https://www.cisco.com/c/en/us/products/collateral/storage-networking/mds-9100-series-multilayer-fabric-switches/mds-9148s-16g-multilayer-switch-eol.html", "Anúncio em 15/11/2022, último pedido em 15/08/2023, última renovação em 10/11/2027, fim de suporte em 31/08/2028. Migração para DS-C9148V (por exemplo DS-C9148S-48PK9 para DS-C9148V-48PETK9)."),
  mds9396s: eol14("eol-mds-9396s", "End-of-Sale and End-of-Life Announcement for the Cisco MDS 9396S 16G Multilayer Fabric Switch (EOL14577, emendado)", "https://www.cisco.com/c/en/us/products/collateral/storage-networking/mds-9000-series-multilayer-switches/mds-9396s-16g-multilayer-fabric-switch-eol.html", "Anúncio em 10/12/2021, último pedido em 10/06/2022, última renovação em 05/09/2026, fim de suporte em 30/06/2027. Substitutos da série DS-C9396T (32G); DS-C9396S-96EK9 e DS-C9396S-96IK9 sem substituto."),
  mds9250i: eol14("eol-mds-9250i", "End-of-Sale and End-of-Life Announcement for the Cisco MDS 9250i Multiservice Fabric Switch (EOL15093, emendado)", "https://www.cisco.com/c/en/us/products/collateral/storage-networking/mds-9100-series-multilayer-fabric-switches/mds-9250i-fabric-switch-eol.pdf", "Anúncio em 20/06/2023, último pedido em 19/12/2023, última renovação em 15/03/2028, fim de suporte em 31/12/2028. Migração para o MDS 9220i."),
  ie4000: eol14("eol-ie4000", "End-of-Sale and End-of-Life Announcement for the Cisco Industrial Ethernet 4000 Series Switches (EOL15265, emendado)", "https://cisco.com/c/en/us/products/switches/industrial-ethernet-4000-series-switches/industrial-ethernet-4000-series-switches-eol.html", "Anúncio em 26/01/2024, último pedido em 26/07/2024, última renovação em 21/10/2028, fim de suporte em 31/07/2029. IE-4000-8GT4G-E e IE-4000-16GT4G-E migram para IE-3505-8T3S-E."),
  ie2000: eol14("eol-ie2000", "End-of-Sale and End-of-Life Announcement for the Cisco Industrial Ethernet 2000, 2000U and 2000-IP67-PoE Series Switches (EOL15266, emendado)", "https://www.cisco.com/c/en/us/products/collateral/switches/industrial-ethernet-2000-series-switches/ind-ethernet-2000-2000u-ip67-poe-ser-switch-eol.html", "Anúncio em 26/01/2024, último pedido em 26/07/2024, última renovação em 21/10/2028, fim de suporte em 31/07/2029. IE-2000-8TC-G-E vai para IE-3100-8T2C-E e IE-2000-16TC-G-E para IE-3100-18T2C-E."),
  ir829: eol14("eol-ir829", "End-of-Sale and End-of-Life Announcement for the Cisco 829 Industrial Integrated Services Routers (EOL14833)", "https://cisco.com/c/en/us/products/collateral/routers/829-industrial-router/829-industrial-integrated-services-routers.html", "Anúncio em 31/08/2022, último pedido em 01/03/2023, última renovação em 27/05/2027, fim de suporte em 29/02/2028. IR829-2LTE-EA-BK9 migra para IR1831-K9, IR1833-K9 ou IR1835-K9 (com WP-WIFI6-B)."),
  ir829ga: eol14("eol-ir829gw-lte-ga", "End-of-Sale and End-of-Life Announcement for the Cisco IR829GW-LTE-GA-*K9 SKUs Only (EOL13745)", "https://www.cisco.com/c/en/us/products/collateral/routers/829-industrial-router/eos-eol-notice-c51-744742.html", "Anúncio em 11/01/2021, último pedido em 12/07/2021, última renovação em 07/10/2025, fim de suporte em 31/07/2026. Substitutos IR829B-LTE-LA-ZK9 (sem PoE) e IR829M-LTE-LA-ZK9 (com PoE)."),
  ieDna: { ...eol14("eol-ie-dna-licenses", "End-of-Sale and End-of-Life Announcement for the Cisco Catalyst Center DNA Licenses for IE2000, IE3000, IE4000, IE4010, IE5000 (EOL15914, emendado)", "https://www.cisco.com/c/en/us/products/collateral/switches/industrial-ethernet-3000-series-switches/catalyst-center-dna-licenses-ie-series-eol.html", "Anúncio em 12/06/2026; último pedido, última entrega e última renovação em 11/12/2026; fim de suporte em 31/12/2029. Licenças DNA Essentials e Advantage dos IE 2000, 3000, 4000 e 5000 (ex.: IE2000-DNA-E-L, IE4000-DNA-A-M). Sem substituto no momento."), accessedAt: "2026-12-18" },
};
/* Avisos e listas conferidos em cisco.com na rotina de catálogo de 19/12/2026. */
const R19 = "2026-12-19";
const eol19 = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, accessedAt: R19, official: true, note });
const E19 = {
  mds9132tBun: eol19("eol-mds-9132t-bundles", "End-of-Sale and End-of-Life Announcement for the Cisco MDS 9132T Bundles With Traditional Software Licenses (EOL15519)", "https://www.cisco.com/c/en/us/products/collateral/storage-networking/mds-9100-series-multilayer-fabric-switches/mds-9132t-bundles-eol.html", "Anúncio em 04/10/2024, último pedido em 04/10/2025, última entrega em 03/01/2026. Cobre DS-C9132T-24PESK9, DS-C9132T-24PISK9, DS-C9132T-8MESTK9 e as versões promocionais (-P). Sem substituto. Para o suporte das licenças incluídas, o aviso remete ao EOL15497."),
  mdsTradLic: eol19("eol-mds-traditional-licenses", "End-of-Sale and End-of-Life Announcement for the Cisco MDS Traditional Software Licenses (EOL15497, emendado)", "https://www.cisco.com/c/en/us/products/collateral/storage-networking/mds-9000-nx-os-san-os-software/mds-traditional-software-licenses-eol.html", "Anúncio em 04/10/2024, último pedido em 04/10/2025, última entrega em 03/01/2026, última renovação em 31/01/2028, fim de suporte das licenças em 31/10/2028."),
  mdsList: eol19("cisco-mds-9100-eos-list", "Cisco MDS 9100 Series Multilayer Fabric Switches: End-of-Life and End-of-Sale Notices", "https://www.cisco.com/c/en/us/products/storage-networking/mds-9100-series-multilayer-fabric-switches/eos-eol-notice-listing.html", "Nenhum aviso de 2026 para MDS 9132T (hardware base), 9148T, 9124V, 9148V ou 9220i. O aviso mais recente da lista é a atualização do MDS 9148S (02/04/2026)."),
  emailPremier: eol19("eol-secure-email-premier", "End-of-Sale and End-of-Life Announcement for the Cisco Secure Email Premier (EOL15761, emendado)", "https://www.cisco.com/c/en/us/products/collateral/security/email-security-appliance/secure-email-premier-eol.html", "Anúncio em 15/09/2025; último pedido, última renovação e última alteração em 04/11/2025; fim de suporte em 30/11/2030. PIDs ESA-PRE-LIC, ESA-PRE-ULT-LIC, H-ESA-PRE-LIC, H-ESA-PRE-ULT-LIC, CES-PRE-LIC, CES-PRE-ULT-LIC, CES-PRE-IMD-LIC, CES-PRE-IMD-UL-LIC e I-EMAIL-TDC-LIC. Sem substituto: a Cisco indica o bundle Advantage (CES/ESA) com Email Threat Defense à parte (ETD-SEC-SUB)."),
  emailList: eol19("cisco-esa-eos-list", "Cisco Secure Email Gateway: End-of-Life and End-of-Sale Notices", "https://www.cisco.com/c/en/us/products/security/email-security-appliance/eos-eol-notice-listing.html", "Nenhum aviso de 2026. Os mais recentes são de 14/10/2025 (Secure Email Premier e Secure Awareness)."),
};
const C = { vendor: "cisco" as const, vendorName: "Cisco" };

const S = {
  fmc1k: src("eol-fmc-1000", "End-of-Sale and End-of-Life Announcement for the Cisco Firepower Management Center FMC 1000, 2500, 4500", "https://cisco.com/c/en/us/products/collateral/security/firesight-management-center/eos-eol-notice-c51-742625.html", "Último pedido em 12/07/2019. Substitutos FMC 1600, 2600 e 4600."),
  fmc1600: src("eol-fmc-1600", "End-of-Sale and End-of-Life Announcement for the Cisco Secure Firewall Management Center FMC 1600, 2600, 4600 (EOL15179)", "https://www.cisco.com/c/en/us/products/collateral/security/firesight-management-center/secure-fmc-platforms-1600-2600-4600-eol.html", "Anúncio em 01/10/2023, último pedido em 30/11/2023. Substitutos FMC 1700, 2700 e 4700."),
  fmc1700: src("eol-fmc-1700", "End-of-Sale and End-of-Life Announcement for the Cisco Secure Firewall Management Center x700 Series (FMC 1700, 2700, 4700)", "https://www.cisco.com/c/en/us/products/collateral/security/firesight-management-center/fmc-x700-1700-2700-4700-eol.html", "Anúncio em 30/06/2026, último pedido em 20/12/2026. Migração para a série x800."),
  fmcv: src("eol-fmcv-classic", "End-of-Sale and End-of-Life Announcement for the Cisco Secure Firewall Management Center for Virtual Classic license (EOL14868)", "https://cisco.com/c/en/us/products/collateral/security/firesight-management-center/secure-firewall-mgmt-center-virtual-classic-license-eol.html", "FS-VMW-* e FS-KVM-* substituídos por SF-FMC-VMW-* e SF-FMC-KVM-* (Smart Licensing)."),
  mx300: src("eol-mx300g2", "End-of-Sale and End-of-Life Announcement for the Cisco TelePresence MX300 G2", "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/telepresence-mx-series/eos-eol-notice-c51-739932.html", "Último pedido em 02/05/2018."),
  mx200: { ...src("eol-mx200g2", "End-of-Sale and End-of-Life Announcement for the Cisco TelePresence MX200 G2 (EOL12129, emendado)", "https://cisco.com/c/en/us/products/collateral/collaboration-endpoints/telepresence-mx-series/eos-eol-notice-c51-739931.html", "Atualizado em 16/06/2025. Anúncio em 01/11/2017, último pedido em 02/05/2018, última entrega em 31/07/2018, fim das versões de manutenção em 02/05/2021, última renovação de contrato em 28/07/2022, fim de suporte em 31/05/2023. CTS-MX200-K9 migra para CS-BARPRO-K9 (Room Bar Pro) ou CS-BRDP55-K9 (Board Pro 55 G2); os demais PIDs remetem às opções de migração, sem PID substituto."), accessedAt: "2026-12-23" },
  sx: src("eol-sx-series", "Cisco TelePresence Quick Set Series (SX10, SX20, SX80): status e avisos de fim de vida", "https://www.cisco.com/c/zh_cn/support/collaboration-endpoints/telepresence-quick-set-series/series.html", "Série aposentada: a Cisco não dá mais suporte a SX10, SX20 e SX80."),
  fi62: src("eol-ucs-fi-6200", "End-of-Sale and End-of-Life Announcement for the Cisco UCS 6200 Series Fabric Interconnects (EOL12960)", "https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-b-series-blade-servers/eos-eol-notice-c51-742066.html", "UCS-FI-6248UP substituído por UCS-FI-6454."),
  fi63: src("eol-ucs-fi-6332", "End-of-Sale and End-of-Life Announcement for the Cisco UCS Fabric Interconnect (FI 6332, FI 6332-16UP)", "https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-fabric-interconnect-f1-6332-16up-eol.html", "Último pedido em 30/10/2023. FI 6536 como SKU de migração."),
  fi63s: src("ucs-6300-series", "Cisco UCS 6300 Series Fabric Interconnects (status da série)", "https://www.cisco.com/c/ko_kr/support/servers-unified-computing/ucs-6300-series-fabric-interconnects/series.html", "Fim de venda da série em 30/01/2025 e fim de suporte em 31/12/2030 (modelo mais recente, 6324)."),
  hxm4: src("eol-hx-m4", "End-of-Sale and End-of-Life Announcement for the Cisco HyperFlex HX-Series M4", "https://www.cisco.com/c/en/us/products/collateral/hyperconverged-infrastructure/hyperflex-hx-series/eos-eol-notice-c51-741237.html", "Último pedido em 14/02/2019."),
  hxm5: src("eol-hx-m5", "End-of-Sale and End-of-Life Announcement for the Cisco Hyperconverged M5 (HX Hybrid, HX All Flash, HX Edge)", "https://www.cisco.com/c/en/us/products/collateral/hyperconverged-infrastructure/hyperflex-hx-series/hyperconverged-m5-eol.html"),
  hxc5: src("eol-hx-compute-m5", "End-of-Sale and End-of-Life Announcement for the Cisco HyperFlex Compute M5", "https://www.cisco.com/c/en/us/products/collateral/hyperconverged-infrastructure/hyperflex-hx-series/hyperflex-compute-m5-eol.html", "Anúncio em 01/05/2023, último pedido em 30/10/2023, correções de segurança até 31/10/2028."),
  hxm6: src("eol-hx-m6", "End-of-Sale and End-of-Life Announcement for the Cisco HyperFlex Converged and Compute M6 Platform", "https://www.cisco.com/c/en/us/products/collateral/hyperconverged-infrastructure/hyperflex-hx-series/hyperflex-conve-comp-m6-platform-eol.html", "Anúncio em 12/09/2023, última entrega em 10/06/2024."),
  collab: ref("cisco-collab-onprem", "Cisco Unified Communications e Business Edition", "https://www.cisco.com/go/unified-communications", "CUCM, Expressway, Meeting Server e TMS, licenciados pelo Flex on-premises."),
  ucs: ref("cisco-ucs", "Cisco Unified Computing System", "https://www.cisco.com/go/ucs"),
  catc: ref("cisco-catalyst-center", "Cisco Catalyst Center (antigo DNA Center)", "https://www.cisco.com/go/catalystcenter", "Appliances de 2ª e 3ª geração (DN2 e DN3)."),
  iiot: ref("cisco-industrial-iot", "Cisco Industrial IoT", "https://www.cisco.com/go/iot", "Switches IE, roteadores IR, wireless IW e Cyber Vision."),
  spaces: ref("cisco-spaces", "Cisco Spaces", "https://www.cisco.com/go/spaces", "Licenças por AP: SEE, ACT e EXTEND."),
  sna: ref("cisco-sna", "Cisco Secure Network Analytics", "https://www.cisco.com/go/secure-network-analytics", "Licenciado por taxa de fluxos (FPS), com níveis Essentials, Advantage e Premier."),
  workload: ref("cisco-secure-workload", "Cisco Secure Workload", "https://www.cisco.com/go/secure-workload"),
  malware: ref("cisco-malware-analytics", "Cisco Secure Malware Analytics", "https://www.cisco.com/go/secure-malware-analytics"),
  appliances: ref("cisco-content-security", "Cisco Secure Email Gateway e Secure Web Appliance", "https://www.cisco.com/go/secure-email", "Appliances x90 substituídos pela série x95."),
  mds: ref("cisco-mds", "Cisco MDS 9000 Series", "https://www.cisco.com/go/mds"),
  aci: ref("cisco-aci-nd", "Cisco APIC e Nexus Dashboard", "https://www.cisco.com/go/aci"),
  sp: ref("cisco-sp-routing", "Cisco ASR 9000, NCS e Cisco 8000", "https://www.cisco.com/go/asr9000", "Licenças IOS XR em Essentials e Advantage, com modelo de consumo flexível."),
  appd: { ...ref("cisco-appdynamics", "Splunk AppDynamics: preços (Splunk Observability)", "https://www.splunk.com/en_us/products/pricing/observability.html", "Edições Infrastructure, Premium e Enterprise. A página de preços cobra o Infrastructure por vCPU ou núcleo e o Premium e o Enterprise por host/mês. O endereço antigo appdynamics.com/pricing redireciona para cá."), accessedAt: "2026-12-15" },
  appdEol: { ...ref("splunk-appdynamics-eol-notices", "AppDynamics End of Life Notices (Splunk AppDynamics SaaS)", "https://help.splunk.com/en/appdynamics-saas/product-announcements-and-alerts/appdynamics-end-of-life-notices", "Lista atualizada em 27/11/2026; o único aviso de 2026 é do OpenTelemetry Ingestion Service (OTIS), não de edição ou SKU. Licenças perpétuas e de Manutenção e Suporte (M&S): fora de venda para clientes novos desde 01/09/2022 e sem venda nem extensão depois de 31/08/2023; ao vencer o M&S, migrar para assinatura. SKU AppDynamics Cloud descontinuado em 21/09/2023."), accessedAt: "2026-12-21" },
  appdIbl: { ...ref("cisco-appdynamics-ibl", "Splunk AppDynamics SaaS 26.1: License Entitlements in the Infrastructure Based Licensing Model (APM)", "https://help.splunk.com/en/appdynamics-saas/licensing/26.1.0/license-entitlements-and-restrictions/license-entitlements-in-the-infrastructure-based-licensing-model/application-performance-monitoring", "Direitos Enterprise, Premium, Infrastructure Monitoring e Enterprise Edition for SAP Solutions, cada unidade cobrindo até 1 núcleo de CPU."), accessedAt: "2026-12-15" },
  sm: ref("meraki-sm", "Cisco Meraki Systems Manager", "https://meraki.cisco.com/products/systems-manager/", "Licença por dispositivo gerenciado."),
};

/* ======================= Segurança ======================= */

const L_FMC1K = life([S.fmc1k.id], { eos: "2019-07-12" });
const L_FMC16 = life([S.fmc1600.id], { ann: "2023-10-01", eos: "2023-11-30" });
const L_FMC17 = life([S.fmc1700.id], { ann: "2026-06-30", eos: "2026-12-20" });
const X800 = inLine([S.fmc1700.id], "Série x800, indicada como migração da x700.");
const vmw = (n: string) => [`SF-FMC-VMW-${n}-K9`, `SF-FMC-KVM-${n}-K9`];

export const ciscoFmc = quick(C, {
  id: "cisco-fmc",
  name: "Cisco Secure Firewall Management Center (FMC)",
  technology: "Gerência centralizada de Secure Firewall/FTD (appliance ou virtual)",
  category: "security",
  line: "cisco-secure-firewall",
  metric: "HARDWARE_ATTACHED",
  unit: ["appliance", "appliances"],
  coverageLabel: "Smart Net e licença de gerência",
  haHelp: "FMC em alta disponibilidade conta como dois appliances.",
  tiers: [["mgmt", "FMC com suporte"]],
  features: [["central", "Políticas, objetos, atualizações, eventos e relatórios de todos os FTD", "*"]],
  hardware: hwl([
    ["FMC1000", "FMC 1000", L_FMC1K, to("FMC1600", "FMC1600-K9", "Substituto indicado no aviso.", "validated"), ["FMC1000-K9"]],
    ["FMC2500", "FMC 2500", L_FMC1K, to("FMC2600", "FMC2600-K9", "Substituto indicado no aviso.", "validated"), ["FMC2500-K9"]],
    ["FMC4500", "FMC 4500", L_FMC1K, to("FMC4600", "FMC4600-K9", "Substituto indicado no aviso.", "validated"), ["FMC4500-K9"]],
    ["FMC1600", "FMC 1600 (até 50 dispositivos)", L_FMC16, to("FMC1700", "FMC1700-K9", "Substituto indicado no aviso.", "validated"), ["FMC1600-K9"]],
    ["FMC2600", "FMC 2600 (até 300 dispositivos)", L_FMC16, to("FMC2700", "FMC2700-K9", "Substituto indicado no aviso.", "validated"), ["FMC2600-K9"]],
    ["FMC4600", "FMC 4600 (até 750 dispositivos)", L_FMC16, to("FMC4700", "FMC4700-K9", "Substituto indicado no aviso.", "validated"), ["FMC4600-K9"]],
    ["FMC1700", "FMC 1700", L_FMC17, to("FMC1800", "FMC1800-K9", "Migração para a série x800 indicada no aviso.", "validated"), ["FMC1700-K9"]],
    ["FMC2700", "FMC 2700", L_FMC17, to("FMC2800", "FMC2800-K9", "Migração para a série x800 indicada no aviso.", "validated"), ["FMC2700-K9"]],
    ["FMC4700", "FMC 4700", L_FMC17, to("FMC4800", "FMC4800-K9", "Migração para a série x800 indicada no aviso.", "validated"), ["FMC4700-K9"]],
    ["FMC1800", "FMC 1800", X800, undefined, ["FMC1800-K9"]],
    ["FMC2800", "FMC 2800", X800, undefined, ["FMC2800-K9"]],
    ["FMC4800", "FMC 4800", X800, undefined, ["FMC4800-K9"]],
    ["FMCV-2", "FMCv para 2 dispositivos", inLine([S.fmcv.id]), undefined, vmw("2")],
    ["FMCV-10", "FMCv para 10 dispositivos", inLine([S.fmcv.id]), undefined, vmw("10")],
    ["FMCV-25", "FMCv para 25 dispositivos", inLine([S.fmcv.id]), undefined, ["SF-FMC-VMW-K9", "SF-FMC-KVM-K9"]],
    ["FMCV-CLASSIC", "FMCv licença clássica (FS-VMW/FS-KVM)", noDates([S.fmcv.id], "Licença clássica com fim de venda (EOL14868). Datas no aviso."), to("FMCV-10", "SF-FMC-VMW-10-K9", "Substituto indicado no aviso.", "validated"), ["FS-VMW-2-SW-K9", "FS-VMW-10-SW-K9", "FS-VMW-SW-K9", "FS-KVM-2-SW-K9", "FS-KVM-10-SW-K9", "FS-KVM-SW-K9"]],
  ]),
  rules: [
    ["Capacidade por modelo", "Cada FMC gerencia um número máximo de dispositivos (ex.: FMCv para 2, 10 ou 25). Crescimento do parque pode pedir modelo maior."],
    ["x700 sai de venda em 20/12/2026", "FMC 1700, 2700 e 4700 saem de venda em 20/12/2026, com migração para 1800, 2800 e 4800."],
    ["Gerência em nuvem", "O cdFMC (Security Cloud Control) é alternativa ao appliance e vale comparar na renovação."],
  ],
  hints: { refresh: "Na troca de FMC, conferir a versão de FTD suportada e o número de firewalls gerenciados." },
  sources: [S.fmc1k, S.fmc1600, S.fmc1700, S.fmcv],
  status: "validated",
});

type Row = Parameters<typeof hwl>[0][number];
export const ciscoContentSecurity = quick(C, {
  id: "cisco-content-security-appliances",
  name: "Cisco Secure Email Gateway e Secure Web Appliance",
  technology: "Appliances de e-mail (ESA), web (WSA) e gerência (SMA)",
  category: "security",
  metric: "HARDWARE_ATTACHED",
  unit: ["appliance", "appliances"],
  coverageLabel: "Bundle de segurança por appliance",
  tiers: [["ess", "Essentials"], ["adv", "Advantage"], ["prem", "Premier"]],
  features: [["filter", "Antispam, antivírus, filtros de URL e reputação", "*"], ["amp", "Proteção avançada contra malware e sandbox", ["adv", "prem"]], ["dlp", "DLP e criptografia", ["prem"]]],
  hardware: hwl([
    ...(["C190", "C390", "C690", "S190", "S390", "S690", "M190", "M390", "C195", "C395", "C695", "S195", "S395", "S695", "M195", "M395"] as const).map((m): Row => {
      const kind = m.startsWith("C") ? "Secure Email Gateway" : m.startsWith("S") ? "Secure Web Appliance" : "Email and Web Manager";
      const old = m.endsWith("90");
      const pre = m.startsWith("C") ? "ESA" : m.startsWith("S") ? "WSA" : "SMA";
      const web = m.startsWith("S");
      const lc = old
        ? life([E.x90.id], { ann: "2019-05-31", eos: "2019-06-12", lr: "2023-09-25", eost: web ? "2024-06-30" : "2025-09-30", note: web ? "A extensão do fim de suporte não vale para S190/S390/S690." : "Fim de suporte estendido pela Cisco (data com asterisco no aviso)." })
        : web
          ? life([E.webX95.id], { ann: "2023-12-19", eos: "2024-03-19", lr: "2028-06-14", eost: "2029-03-31" })
          : life([E.emailX95.id], { ann: "2023-08-01", eos: "2023-10-31", lr: "2028-01-26", eost: "2028-10-31", note: "Sem hardware substituto: a Cisco indica appliance virtual, Secure Email Cloud ou Email Threat Defense." });
      const next = old ? `${m.slice(0, 2)}95` : web ? `${m.slice(0, 2)}96` : undefined;
      const succ = next ? to(next, `${pre}-${next}-K9`, "Migração indicada no aviso de fim de venda da Cisco.", "validated") : undefined;
      return [m, `${kind} ${m}`, lc, succ, [`${m}-K9`, `${pre}-${m}-K9`]];
    }),
    ...(["S196", "S396", "S696"] as const).map((m): Row => [
      m,
      `Secure Web Appliance ${m}`,
      life([E.webX96.id], { ann: "2025-12-17", eos: "2026-06-17", lr: "2030-09-12", eost: "2031-06-30", note: "Fim da manutenção de software em 17/06/2027." }),
      to(`${m.slice(0, 2)}98`, `WSA-${m.slice(0, 2)}98-K9`, "Indicado no aviso EOL15813 como upcoming. Sem data sheet publicado até 13/12/2026.", "validated"),
      [`WSA-${m}-K9`],
    ]),
  ]),
  rules: [
    ["Bundle por appliance", "Os bundles de e-mail e web são assinaturas por usuário associadas aos appliances; o hardware tem suporte próprio."],
    ["Hardware físico em fim de vida", "As gerações x90 e x95 saíram de venda. Para e-mail não há hardware novo: a Cisco indica appliance virtual ou nuvem. Para web, a série x96 também saiu de venda em 17/06/2026."],
    ["Secure Email Premier fora de venda", "O bundle Secure Email Premier (ESA-PRE-LIC, H-ESA-PRE-LIC, CES-PRE-LIC e variantes Ultimate) saiu de venda e de renovação em 04/11/2025 (aviso EOL15761), com suporte até 30/11/2030. Não há substituto: a Cisco indica o bundle Advantage com Email Threat Defense contratado à parte (ETD-SEC-SUB)."],
  ],
  hints: { downgrade: "Quem tem Secure Email Premier não consegue renovar o mesmo nível desde 04/11/2025: na renovação, cotar o bundle Advantage e o Email Threat Defense (ETD-SEC-SUB)." },
  sources: [S.appliances, E.x90, E.emailX95, E.webX95, E.webX96, E19.emailPremier, E19.emailList],
});

export const ciscoSna = quick(C, {
  id: "cisco-secure-network-analytics",
  name: "Cisco Secure Network Analytics (Stealthwatch)",
  technology: "Visibilidade e detecção de ameaças por análise de fluxos",
  category: "security",
  metric: "PER_CAPACITY",
  unit: ["fluxo por segundo (FPS)", "fluxos por segundo (FPS)"],
  tiers: [["ess", "Essentials"], ["adv", "Advantage"], ["prem", "Premier"]],
  features: [["visibility", "Coleta de NetFlow/IPFIX, visibilidade e segmentação", "*"], ["detection", "Detecção de ameaças por comportamento e ETA", ["adv", "prem"]], ["ndr", "Análise em nuvem e integração XDR", ["prem"]]],
  rules: [["Capacidade em FPS", "Licença dimensionada pela taxa de fluxos por segundo coletada. Comparar com o pico real do Manager."]],
  sources: [S.sna],
  activeHelp: "Pico de fluxos por segundo nos últimos 90 dias.",
});

export const ciscoSecureWorkload = quick(C, {
  id: "cisco-secure-workload",
  name: "Cisco Secure Workload (Tetration)",
  technology: "Microssegmentação de workloads",
  category: "security",
  metric: "PER_DEVICE",
  unit: ["workload", "workloads"],
  tiers: [["saas", "Secure Workload SaaS"], ["onprem", "Secure Workload on-premises"]],
  features: [["microseg", "Visibilidade de dependências e microssegmentação por política", "*"]],
  rules: [["Por workload", "Licença por workload (servidor, VM ou contêiner) com agente."]],
  sources: [S.workload],
});

export const ciscoMalwareAnalytics = quick(C, {
  id: "cisco-malware-analytics",
  name: "Cisco Secure Malware Analytics (Threat Grid)",
  technology: "Sandbox e inteligência de ameaças",
  category: "security",
  metric: "CONSUMPTION_BASED",
  unit: ["amostra por dia", "amostras por dia"],
  tiers: [["cloud", "Malware Analytics Cloud"], ["appliance", "Malware Analytics Appliance"]],
  features: [["sandbox", "Análise dinâmica de arquivos e relatórios de comportamento", "*"]],
  rules: [["Amostras por dia", "Contratado por volume diário de amostras. Comparar com o uso no portal."]],
  sources: [S.malware],
});

export const ciscoMerakiSm = quick(C, {
  id: "cisco-meraki-sm",
  name: "Cisco Meraki Systems Manager",
  technology: "Gerência de dispositivos móveis e estações (MDM/UEM)",
  category: "security",
  line: "cisco-meraki",
  metric: "PER_DEVICE",
  unit: ["dispositivo gerenciado", "dispositivos gerenciados"],
  tiers: [["sm", "Systems Manager"]],
  features: [["mdm", "Inventário, políticas, apps e postura integrada ao MR e MX", "*"]],
  rules: [["Por dispositivo", "Uma licença por dispositivo gerenciado (celular, tablet ou computador)."]],
  sources: [S.sm],
});

/* ======================= Colaboração ======================= */

const SX = noDates([S.sx.id], "Série aposentada: a Cisco informa que não dá mais suporte. Data exata no aviso.");
const OLD_TP = noDates([S.mx200.id], "Endpoint TelePresence de geração anterior. Conferir o aviso de fim de vida.");
export const ciscoTelepresence = quick(C, {
  id: "cisco-telepresence",
  name: "Cisco TelePresence (endpoints de vídeo)",
  technology: "Codecs e salas TelePresence: SX, MX, DX, EX, IX e codecs C",
  category: "collaboration",
  line: "cisco-webex",
  metric: "HARDWARE_ATTACHED",
  unit: ["endpoint", "endpoints"],
  coverageLabel: "Contrato de suporte do endpoint",
  tiers: [["hw", "Endpoint com suporte"]],
  features: [["video", "Videoconferência SIP/H.323 registrada no CUCM, VCS/Expressway ou Webex", "*"]],
  hardware: hwl([
    ["SX10", "SX10 Quick Set", SX, to("ROOM-BAR", "CS-BAR-K9"), ["CTS-SX10-K9", "CTS-SX10N-K9"]],
    ["SX20", "SX20 Quick Set", SX, to("ROOM-KIT-EQ", "CS-KIT-EQ-K9"), ["CTS-SX20-PHD4X-K9", "CTS-SX20-PHD12X-K9", "CTS-SX20N-P40-K9"]],
    ["SX80", "SX80 (codec para integradores)", SX, to("ROOM-KIT-PRO", "CS-KITPRO-K9"), ["CTS-SX80-K9", "CTS-SX80-IPST60-K9", "CTS-SX80-IP40-K9"]],
    ["MX200-G2", "MX200 G2", life([S.mx200.id], { ann: "2017-11-01", eos: "2018-05-02", lr: "2022-07-28", eost: "2023-05-31", note: "Aviso EOL12129 emendado. Suporte encerrado." }), to("ROOM-BAR-PRO", "CS-BARPRO-K9", "Indicado no aviso de fim de vida (EOL12129, emendado). O aviso também indica o Board Pro 55 G2 (CS-BRDP55-K9).", "validated"), ["CTS-MX200-K9", "CS-MX200-K9"]],
    ["MX300-G2", "MX300 G2", life([S.mx300.id], { eos: "2018-05-02" }), to("BOARD-PRO-55-G2", "CS-BRDP55-K9", "Indicado no aviso de fim de vida.", "validated"), ["CTS-MX300-K9", "CS-MX300-K9"]],
    ["MX700", "MX700 (sala média)", OLD_TP, to("ROOM-KIT-PRO", "CS-KITPRO-K9"), ["CTS-MX700D-K9", "CTS-MX700-K9"]],
    ["MX800", "MX800 (sala grande)", OLD_TP, to("ROOM-KIT-PRO", "CS-KITPRO-K9"), ["CTS-MX800-K9", "CTS-MX800D-K9"]],
    ["DX70", "DX70 (mesa)", OLD_TP, to("DESK", "CS-DESK-K9"), ["CP-DX70-W-K9", "CP-DX70-K9"]],
    ["EX60", "EX60 (mesa)", OLD_TP, to("DESK", "CS-DESK-K9"), ["CTS-EX60-K9"]],
    ["EX90", "EX90 (mesa executiva)", OLD_TP, to("DESK-PRO", "CS-DESKPRO-K9"), ["CTS-EX90-K9"]],
    ["IX5000", "IX5000 (TelePresence imersiva)", OLD_TP, undefined, ["CTS-IX5000-K9", "CTS-IX5200-K9"]],
    ["C40", "Codec C40", OLD_TP, to("ROOM-KIT-EQ", "CS-KIT-EQ-K9"), ["CTS-C40-K9"]],
    ["C60", "Codec C60", OLD_TP, to("ROOM-KIT-PRO", "CS-KITPRO-K9"), ["CTS-C60-K9"]],
    ["C90", "Codec C90", OLD_TP, to("ROOM-KIT-PRO", "CS-KITPRO-K9"), ["CTS-C90-K9"]],
  ]),
  rules: [
    ["Linha TelePresence em fim de vida", "SX10, SX20 e SX80 estão aposentados e sem suporte. MX200 G2 (suporte encerrado em 31/05/2023) e MX300 G2 saíram de venda; para o MX200 G2 a Cisco indica Room Bar Pro ou Board Pro 55 G2."],
    ["Registro e licença de sala", "Endpoints novos registrados no Webex precisam de licença de dispositivo ou de sala; no CUCM, de licença Flex on-premises."],
  ],
  hints: { refresh: "Trocar SX e MX por Room Bar, Room Kit EQ, Room Kit Pro ou Board Pro. Conferir câmeras, microfones e telas reaproveitáveis." },
  sources: [S.sx, S.mx200, S.mx300],
});

const COLLAB = [S.collab.id];
export const ciscoCollabInfra = quick(C, {
  id: "cisco-collab-infra",
  name: "Cisco Collaboration on-premises (CUCM, Expressway, Meeting Server)",
  technology: "Servidores Business Edition, Expressway, Meeting Server, TMS e MCU",
  category: "collaboration",
  line: "cisco-webex",
  metric: "HARDWARE_ATTACHED",
  unit: ["servidor ou appliance", "servidores ou appliances"],
  coverageLabel: "Suporte e assinatura Flex on-premises",
  tiers: [["flex", "Flex on-premises (CUCM, Expressway, Meeting Server)"]],
  features: [["call-control", "Controle de chamadas, voicemail e presença (CUCM, Unity, IM&P)", "*"], ["edge", "Acesso remoto e B2B por Expressway", "*"], ["meetings", "Reuniões on-premises com Meeting Server", "*"]],
  hardware: hwl([
    ["BE6000-M5", "Business Edition 6000 M5", life([E.be6kM5.id], { ann: "2022-12-01", eos: "2023-03-02", eost: "2028-02-29", note: "O BE6H-M5 não tem substituto direto: o aviso indica um BE7M-M6 ou um par de BE6K-M6." }), to("BE6000-M6", "BE6K-M6-K9", "Migração indicada no aviso para o BE6M-M5-K9.", "validated"), ["BE6M-M5-K9", "BE6H-M5-K9"]],
    ["BE7000-M5", "Business Edition 7000 M5", life([E.be7kM5.id], { ann: "2022-12-01", eos: "2023-03-02", eost: "2028-02-29" }), to("BE7000-M6", "BE7M-M6-K9", "Migração indicada no aviso (BE7H-M5 migra para BE7H-M6).", "validated"), ["BE7M-M5-K9", "BE7H-M5-K9"]],
    ["BE6000-M6", "Business Edition 6000 M6", life([E.be6kM6.id], { ann: "2025-06-30", eos: "2025-09-29", eost: "2030-09-30" }), to("BE6000-M7", "BE6K-M7-K9", "Migração indicada no aviso, ou hardware virtualizado.", "validated"), ["BE6M-M6-K9", "BE6H-M6-K9"]],
    ["BE7000-M6", "Business Edition 7000 M6", life([E.be7kM6.id], { ann: "2025-06-30", eos: "2025-09-29", eost: "2030-09-30" }), to("BE7000-M7", "BE7M-M7-K9", "Migração indicada no aviso (BE7H-M6 migra para BE7H-M7), ou hardware virtualizado.", "validated"), ["BE7M-M6-K9", "BE7H-M6-K9"]],
    ["EXPWY-CE1200", "Expressway CE1200 (appliance)", life([E.ce1200.id], { ann: "2023-07-31", eos: "2023-10-30", eost: "2028-10-31" }), to("EXPWY-CE1300", "EXPWY-1300-K9", "Substituto indicado no aviso de fim de venda.", "validated"), ["EXPWY-CE1200-K9"]],
    ["CMS1000", "Meeting Server 1000", noDates([E.cms1kM5.id, E.cms1kM5v2.id, E.cms1kM6.id, ...COLLAB], "Datas dependem da geração. M4: suporte até 29/02/2024. M5 (EOL13770): último pedido em 30/08/2021 e suporte até 31/08/2026 (encerrado). M5v2 (EOL15023): último pedido em 14/08/2023 e suporte até 31/08/2028. M6: último pedido em 15/09/2025 e suporte até 30/09/2030."), to("CMS-M7-SMALL", "CMS-S-M7-K9", "Substituto indicado no aviso do CMS 1000 M6.", "validated"), ["CMS1000-M5-K9", "CMS1000-K9"]],
    ["CMS2000", "Meeting Server 2000", noDates([E.cms2kM5.id, E.cms2kM5v2.id, E.cms2kM6.id, ...COLLAB], "Datas dependem da geração. M5: suporte até 31/08/2026 (encerrado). M5v2 (EOL15091): último pedido em 30/10/2023 e suporte até 31/10/2028. M6: último pedido em 31/12/2025 e suporte até 31/12/2030. Substituto do M6: Meeting Server Medium M8."), undefined, ["CMS2000-K9"]],
    ["MCU5300", "TelePresence MCU 5300", noDates(COLLAB, "Listado como obsoleto no site da Cisco. O texto do aviso de fim de venda não foi encontrado; a Cisco indica a versão mais recente do Meeting Server."), "CMS1000", ["CTI-5310-MCU-K9", "CTI-5320-MCU-K9"]],
    ["TPS-7010", "TelePresence Server 7010", noDates(COLLAB, "Listado como obsoleto no site da Cisco. O texto do aviso de fim de venda não foi encontrado; a Cisco indica a versão mais recente do Meeting Server."), "CMS1000", ["CTI-7010-TPSRV-K9"]],
  ]),
  rules: [
    ["Licenças pelo Flex on-premises", "CUCM, Expressway e Meeting Server usam licenças Flex (Smart Licensing). Contar usuários ativos antes de renovar."],
    ["MCU e TelePresence Server", "MCU 5300 e TelePresence Server já saíram de linha. O caminho é Meeting Server ou reuniões Webex."],
    ["Appliances M5 e M6 fora de venda", "BE6000 e BE7000 M5 saíram de venda em 02/03/2023 e os M6 em 29/09/2025. Expressway CE1200 saiu em 30/10/2023 (substituto CE1300)."],
  ],
  sources: [S.collab, E.be6kM5, E.be7kM5, E.be6kM6, E.be7kM6, E.ce1200, E.cms1kM5, E.cms1kM5v2, E.cms1kM6, E.cms2kM5, E.cms2kM5v2, E.cms2kM6],
});

/* ======================= Data Center ======================= */

const L_FI62 = noDates([S.fi62.id], "Série 6200 fora de venda (EOL12960). Ainda suportada; data de fim de suporte no aviso.");
const L_FI63 = life([S.fi63.id], { eos: "2023-10-30", note: "Fim de suporte: consultar o aviso." });
const FI_NOW = inLine([S.ucs.id]);
export const ciscoUcsFabric = quick(C, {
  id: "cisco-ucs-fabric",
  name: "Cisco UCS Fabric Interconnects",
  technology: "Fabric Interconnects 6200, 6300, 6400 e 6500 (UCS Manager e Intersight)",
  category: "datacenter",
  line: "cisco-ucs",
  metric: "HARDWARE_ATTACHED",
  unit: ["fabric interconnect", "fabric interconnects"],
  coverageLabel: "Smart Net e licenças de porta",
  tiers: [["hw", "FI com suporte"]],
  features: [["fabric", "Conectividade unificada LAN/SAN e gerência UCS Manager ou IMM", "*"]],
  hardware: hwl([
    ["FI-6248UP", "FI 6248UP", L_FI62, to("FI-6454", "UCS-FI-6454", "Substituto indicado no aviso.", "validated"), ["UCS-FI-6248UP", "UCS-FI-6248UP-UPG"]],
    ["FI-6296UP", "FI 6296UP", L_FI62, "FI-64108", ["UCS-FI-6296UP", "UCS-FI-6296E16-48P"]],
    ["FI-6324", "FI 6324 (UCS Mini)", life([S.fi63s.id], { eos: "2025-01-30", eost: "2030-12-31", note: "Datas da página da série 6300.", status: "draft" })],
    ["FI-6332", "FI 6332", L_FI63, to("FI-6536", "UCS-FI-6536", "SKU de migração indicado no aviso.", "validated"), ["UCS-FI-6332", "UCS-FI-6332-U"]],
    ["FI-6332-16UP", "FI 6332-16UP", L_FI63, to("FI-6536", "UCS-FI-6536", "SKU de migração indicado no aviso.", "validated"), ["UCS-FI-6332-16UP", "UCS-FI-6332-16UP-U"]],
    ["FI-6454", "FI 6454", FI_NOW, undefined, ["UCS-FI-6454", "UCS-FI-6454-U"]],
    ["FI-64108", "FI 64108", FI_NOW, undefined, ["UCS-FI-64108", "UCS-FI-64108-U"]],
    ["FI-6536", "FI 6536", FI_NOW, undefined, ["UCS-FI-6536", "UCS-FI-6536-U"]],
    ["FI-9108-100G", "UCS X-Series Direct (FI 9108 100G)", FI_NOW, undefined, ["UCSX-S9108-100G"]],
  ]),
  parseSku: (sku) => {
    const m = /^(?:UCS|HX)-FI-(6248UP|6296UP|6324|6332-16UP|6332|6454|64108|6536)/.exec(sku);
    return m ? { vendor: "cisco", familyId: "cisco-ucs-fabric", sku, category: "HARDWARE", kind: "hardware", model: `FI-${m[1]}`, description: `Fabric Interconnect ${m[1]}`, status: "draft", sourceIds: [S.ucs.id] } : null;
  },
  rules: [
    ["Par de FIs", "FIs trabalham em par (A e B); conte os dois na renovação."],
    ["6200 e 6300 fora de venda", "FI 6248UP migra para 6454; FI 6332 e 6332-16UP saíram de venda em 30/10/2023 com 6536 como migração."],
  ],
  hints: { refresh: "A troca de FI pode exigir novos IOMs/FEX nos chassis e mudança de UCS Manager para Intersight Managed Mode." },
  sources: [S.fi62, S.fi63, S.fi63s, S.ucs],
  status: "validated",
});

const HX_M4 = life([S.hxm4.id], { eos: "2019-02-14" });
const HX_M5 = noDates([S.hxm5.id], "Fim de venda anunciado para toda a linha M5. Datas exatas no aviso.");
const HX_C5 = life([S.hxc5.id], { ann: "2023-05-01", eos: "2023-10-30", note: "Correções de segurança até 31/10/2028." });
const HX_M6 = life([S.hxm6.id], { ann: "2023-09-12", note: "Última entrega em 10/06/2024. Fim de suporte no aviso." });
const HCIX = to("C240-M7", "UCSC-C240-M7SX", "Sugestão: Cisco Compute Hyperconverged com Nutanix ou UCS com outro HCI.");
export const ciscoHyperflex = quick(C, {
  id: "cisco-hyperflex",
  name: "Cisco HyperFlex",
  technology: "Hiperconvergência HX (nós HX220c, HX240c, Edge e Compute)",
  category: "datacenter",
  line: "cisco-ucs",
  metric: "HARDWARE_ATTACHED",
  unit: ["nó", "nós"],
  coverageLabel: "HXDP e suporte por nó",
  tiers: [["edge", "HXDP Edge"], ["dc-adv", "HXDP Datacenter Advantage"], ["dc-prem", "HXDP Datacenter Premier"]],
  features: [["hci", "Storage distribuído, deduplicação e compressão", "*"], ["stretch", "Stretched cluster e replicação", ["dc-prem"]], ["sed", "Criptografia de software e recursos de escala", ["dc-adv", "dc-prem"]]],
  hardware: hwl([
    ["HX220C-M4", "HX220c M4", HX_M4, HCIX, ["HX220C-M4S", "HXAF220C-M4S"]],
    ["HX240C-M4", "HX240c M4", HX_M4, HCIX, ["HX240C-M4SX", "HXAF240C-M4SX"]],
    ["HX220C-M5", "HX220c M5 (Hybrid e All Flash)", HX_M5, HCIX, ["HX220C-M5SX", "HXAF220C-M5SX", "HXAF220C-M5SN", "HX-E-220M5SX"]],
    ["HX240C-M5", "HX240c M5 (Hybrid e All Flash)", HX_M5, HCIX, ["HX240C-M5SX", "HX240C-M5L", "HXAF240C-M5SX", "HX-E-240-M5SX"]],
    ["HX-COMPUTE-M5", "HX Compute M5 (B200, C220, C240, C480)", HX_C5, HCIX, ["HX-B200-M5", "HX-C220-M5SX", "HX-C240-M5SX", "HX-C480-M5"]],
    ["HX220C-M6", "HX220c M6 (Hybrid, All Flash, Express)", HX_M6, HCIX, ["HX220C-M6S", "HXAF220C-M6S", "HXAF220C-M6SN", "HX220C-M6S-EXP", "HX-E-220M6S"]],
    ["HX240C-M6", "HX240c M6 (Hybrid, All Flash, Express)", HX_M6, HCIX, ["HX240C-M6SX", "HX240C-M6L", "HXAF240C-M6SX", "HX240C-M6SX-EXP", "HX-E-240-M6SX"]],
  ]),
  rules: [
    ["HyperFlex fora de venda", "Todas as gerações HX (M4, M5 e M6) têm aviso de fim de venda. O plano de renovação deve incluir a saída da plataforma."],
    ["Licença HXDP por nó", "Cada nó tem licença HXDP (Edge, Datacenter Advantage ou Premier) e suporte do hardware."],
  ],
  hints: { refresh: "Avaliar Cisco Compute Hyperconverged com Nutanix ou UCS com storage externo. Considerar o licenciamento do hypervisor." },
  sources: [S.hxm4, S.hxm5, S.hxc5, S.hxm6],
  status: "validated",
});

const APIC3 = life([E14.apic3.id], { ann: "2023-05-01", eos: "2023-10-30", lr: "2028-01-25", eost: "2028-10-31", note: "Aviso EOL15070. Fim das correções de vulnerabilidade em 31/10/2028." });
const APIC_M6 = life([E14.apicM6.id], { ann: "2025-12-18", eos: "2026-06-18", lr: "2030-09-13", eost: "2031-06-30", note: "Aviso EOL15814 (appliances M6). Última entrega em 16/09/2026." });
const G5 = inLine([E14.apicM6.id], "Modelo de migração indicado no aviso EOL15814 (dez/2025). Sem anúncio de fim de venda conhecido (dez/2026).");
const dcTo = (model: string, sku: string, eol: string) => to(model, sku, `Migração indicada no aviso ${eol}.`, "validated");
export const ciscoDcControllers = quick(C, {
  id: "cisco-dc-controllers",
  name: "Cisco APIC e Nexus Dashboard",
  technology: "Controladores ACI e nós do Nexus Dashboard",
  category: "datacenter",
  metric: "HARDWARE_ATTACHED",
  unit: ["nó", "nós"],
  coverageLabel: "Suporte do appliance",
  tiers: [["hw", "Appliance com suporte"]],
  features: [["controller", "Controle da fabric ACI e serviços do Nexus Dashboard (Insights, Orchestrator, Fabric Controller)", "*"]],
  hardware: hwl([
    ["APIC-M3", "APIC M3 (médio)", APIC3, dcTo("APIC-M4", "APIC-M4", "EOL15070"), ["APIC-M3", "APIC-SERVER-M3"]],
    ["APIC-L3", "APIC L3 (grande)", APIC3, dcTo("APIC-L4", "APIC-L4", "EOL15070"), ["APIC-L3", "APIC-SERVER-L3"]],
    ["APIC-M4", "APIC M4 (médio)", APIC_M6, dcTo("APIC-SERVER-G5", "APIC-SERVER-G5", "EOL15814"), ["APIC-M4", "APIC-SERVER-M4"]],
    ["APIC-L4", "APIC L4 (grande)", APIC_M6, dcTo("APIC-SERVER-G5", "APIC-SERVER-G5", "EOL15814"), ["APIC-L4", "APIC-SERVER-L4"]],
    ["ND-NODE-L4", "Nexus Dashboard (nó físico)", APIC_M6, dcTo("ND-NODE-G5S", "ND-NODE-G5S", "EOL15814"), ["ND-NODE-L4", "ND-CLUSTERL4", "ND-CLUSTER-L4"]],
    ["SE-NODE-G2", "Nexus Dashboard (nó SE-NODE-G2)", APIC3, dcTo("ND-NODE-L4", "ND-NODE-L4", "EOL15070"), ["SE-NODE-G2", "SE-CL-L3"]],
    ["APIC-SERVER-G5", "APIC 5ª geração", G5, undefined, ["APIC-SERVER-G5", "APIC-CLUSTERG5"]],
    ["ND-NODE-G5S", "Nexus Dashboard (nó físico G5S, base M8)", G5, undefined, ["ND-NODE-G5S", "ND-CLUSTERG5S"]],
  ]),
  rules: [
    ["Cluster de controladores", "APIC trabalha em cluster de 3 ou mais nós; Nexus Dashboard físico em cluster de 3 nós."],
    ["Appliances M6 fora de venda", "APIC-M4, APIC-L4 e ND-NODE-L4 saíram de venda em 18/06/2026 (aviso EOL15814). Novos clusters vão para APIC-SERVER-G5 e ND-NODE-G5S."],
  ],
  sources: [S.aci, E14.apic3, E14.apicM6],
});

export const ciscoMds = quick(C, {
  id: "cisco-mds",
  name: "Cisco MDS 9000 (SAN)",
  technology: "Switches e diretores Fibre Channel",
  category: "datacenter",
  metric: "HARDWARE_ATTACHED",
  unit: ["switch SAN", "switches SAN"],
  coverageLabel: "Licenças de porta e pacotes por switch",
  tiers: [["std", "Licença padrão"], ["ent", "Enterprise Package"], ["adv", "SAN Analytics / NDFC SAN Advanced"]],
  features: [["fc", "Fibre Channel, zoning e VSAN", "*"], ["ent", "Segurança e QoS avançados (Enterprise Package)", ["ent", "adv"]], ["analytics", "SAN Insights e telemetria", ["adv"]]],
  hardware: hwl([
    ["MDS-9148S", "MDS 9148S (16G)", life([E14.mds9148s.id], { ann: "2022-11-15", eos: "2023-08-15", lr: "2027-11-10", eost: "2028-08-31", note: "Aviso EOL14731." }), to("MDS-9148V", "DS-C9148V-48PETK9", "Migração indicada no aviso EOL14731 (DS-C9148S-48PK9 para DS-C9148V-48PETK9; DS-C9148S-12PK9 para DS-C9148V-24EK9).", "validated"), ["DS-C9148S-12PK9", "DS-C9148S-48PK9"]],
    ["MDS-9250I", "MDS 9250i (multiprotocolo)", life([E14.mds9250i.id], { ann: "2023-06-20", eos: "2023-12-19", lr: "2028-03-15", eost: "2028-12-31", note: "Aviso EOL15093." }), to("MDS-9220I", "DS-C9220I-K9", "Migração indicada no aviso EOL15093 (MDS 9220i).", "validated"), ["DS-C9250I-K9"]],
    ["MDS-9396S", "MDS 9396S (16G)", life([E14.mds9396s.id], { ann: "2021-12-10", eos: "2022-06-10", lr: "2026-09-05", eost: "2027-06-30", note: "Aviso EOL14577. A última renovação de contrato já passou." }), to("MDS-9396T", "DS-C9396T-48EK9", "Substituto indicado no aviso EOL14577 (DS-C9396S-48EK9 para DS-C9396T-48EK9). O DS-C9396S-96EK9 não tem substituto no aviso.", "validated"), ["DS-C9396S-48EK9", "DS-C9396S-96EK9"]],
    ["MDS-9132T", "MDS 9132T (32G)", inLine([S.mds.id, E19.mdsList.id], "Em linha, sem aviso de fim de venda do hardware base (lista de avisos conferida em 19/12/2026). Os bundles com licenças tradicionais saíram de venda (EOL15519)."), undefined, ["DS-C9132T-8PMESK9", "DS-C9132T-MEK9"]],
    ["MDS-9132T-TRAD", "MDS 9132T (32G), bundle com licenças tradicionais", life([E19.mds9132tBun.id, E19.mdsTradLic.id], { ann: "2024-10-04", eos: "2025-10-04", note: "Aviso EOL15519 (última entrega em 03/01/2026), sem substituto. O aviso não traz o fim de suporte do hardware; as licenças tradicionais incluídas seguem o EOL15497: última renovação em 31/01/2028 e fim de suporte em 31/10/2028." }), undefined, ["DS-C9132T-24PESK9", "DS-C9132T-24PISK9", "DS-C9132T-8MESTK9", "DS-C9132T-24PESK9P", "DS-C9132T-24PISK9P"]],
    ["MDS-9148T", "MDS 9148T (32G)", inLine([S.mds.id]), undefined, ["DS-C9148T-24PETK9", "DS-C9148T-48PETK9"]],
    ["MDS-9396T", "MDS 9396T (32G)", inLine([S.mds.id]), undefined, ["DS-C9396T-48EK9", "DS-C9396T-96EK9"]],
    ["MDS-9124V", "MDS 9124V (64G)", inLine([S.mds.id]), undefined, ["DS-C9124V-8PEK9", "DS-C9124V-24PEK9"]],
    ["MDS-9148V", "MDS 9148V (64G)", inLine([S.mds.id]), undefined, ["DS-C9148V-24PEK9", "DS-C9148V-48PEK9"]],
    ["MDS-9396V", "MDS 9396V (64G)", inLine([S.mds.id]), undefined, ["DS-C9396V-48EK9", "DS-C9396V-96EK9"]],
    ["MDS-9220I", "MDS 9220i (multiprotocolo)", inLine([S.mds.id]), undefined, ["DS-C9220I-K9"]],
    ["MDS-9706", "MDS 9706 (diretor)", inLine([S.mds.id]), undefined, ["DS-C9706"]],
    ["MDS-9710", "MDS 9710 (diretor)", inLine([S.mds.id]), undefined, ["DS-C9710"]],
  ]),
  parseSku: (sku) => {
    const m = /^DS-C(9\d{3}[A-Z]?)-/.exec(sku);
    return m ? { vendor: "cisco", familyId: "cisco-mds", sku, category: "HARDWARE", kind: "hardware", model: `MDS-${m[1]}`, description: `MDS ${m[1]}`, status: "draft", sourceIds: [S.mds.id] } : null;
  },
  rules: [["Licenças de porta", "Modelos com 'PK9'/'PEK9' trazem portas ativas parciais; portas adicionais são licenças de porta à parte."]],
  sources: [S.mds, E14.mds9148s, E14.mds9396s, E14.mds9250i, E19.mds9132tBun, E19.mdsTradLic, E19.mdsList],
});

/* ======================= Networking ======================= */

const DN2 = life([E14.dn2.id], { ann: "2023-09-30", eos: "2024-03-30", lr: "2028-06-25", eost: "2029-03-31", note: "Aviso EOL15177." });
const DN3 = life([E14.dn3.id], { ann: "2026-07-02", eos: "2026-12-31", lr: "2031-03-28", eost: "2031-12-31", note: "Aviso EOL15828. Última entrega em 31/03/2027." });
const DN4 = inLine([E14.dn3.id], "Modelo de migração indicado no aviso EOL15828 (jul/2026). Sem anúncio de fim de venda conhecido (dez/2026).");
const catTo = (model: string, eol: string) => to(model, model, `Migração indicada no aviso ${eol}.`, "validated");
export const ciscoCatalystCenter = quick(C, {
  id: "cisco-catalyst-center",
  name: "Cisco appliances do Catalyst Center",
  technology: "Appliances do Catalyst Center (antigo DNA Center)",
  category: "networking",
  line: "cisco-catalyst",
  metric: "HARDWARE_ATTACHED",
  unit: ["appliance", "appliances"],
  coverageLabel: "Suporte do appliance",
  tiers: [["hw", "Appliance com suporte"]],
  features: [["mgmt", "Automação, assurance e SD-Access da rede Catalyst", "*"]],
  hardware: hwl([
    ["DN2-HW-APL", "Catalyst Center 2ª geração (44 núcleos)", DN2, catTo("DN3-HW-APL", "EOL15177"), ["DN2-HW-APL", "DN2-HW-APL-U"]],
    ["DN2-HW-APL-L", "Catalyst Center 2ª geração (56 núcleos)", DN2, catTo("DN3-HW-APL-L", "EOL15177"), ["DN2-HW-APL-L", "DN2-HW-APL-L-U"]],
    ["DN2-HW-APL-XL", "Catalyst Center 2ª geração (112 núcleos)", DN2, catTo("DN3-HW-APL-XL", "EOL15177"), ["DN2-HW-APL-XL", "DN2-HW-APL-XL-U"]],
    ["DN3-HW-APL", "Catalyst Center 3ª geração (32 núcleos)", DN3, catTo("DN4-HW-APL", "EOL15828"), ["DN3-HW-APL", "DN3-HW-APL-U"]],
    ["DN3-HW-APL-L", "Catalyst Center 3ª geração (56 núcleos)", DN3, catTo("DN4-HW-APL-L", "EOL15828"), ["DN3-HW-APL-L", "DN3-HW-APL-L-U"]],
    ["DN3-HW-APL-XL", "Catalyst Center 3ª geração (80 núcleos)", DN3, catTo("DN4-HW-APL-XL", "EOL15828"), ["DN3-HW-APL-XL", "DN3-HW-APL-XL-U"]],
    ["DN4-HW-APL", "Catalyst Center 4ª geração (32 núcleos)", DN4, undefined, ["DN4-HW-APL"]],
    ["DN4-HW-APL-L", "Catalyst Center 4ª geração (48 núcleos)", DN4, undefined, ["DN4-HW-APL-L"]],
    ["DN4-HW-APL-XL", "Catalyst Center 4ª geração (72 núcleos)", DN4, undefined, ["DN4-HW-APL-XL"]],
  ]),
  rules: [
    ["Licença está no dispositivo", "O appliance não traz licença; Essentials ou Advantage vêm com a assinatura de cada switch, AP ou roteador."],
    ["Geração DN3 sai de venda", "Os appliances DN3 têm último pedido em 31/12/2026 (aviso EOL15828). Compras novas vão para a geração DN4."],
  ],
  sources: [S.catc, E14.dn2, E14.dn3],
});

const IOT = [S.iiot.id];
const IE_OLD = (id: string, eol: string) => life([id], { ann: "2024-01-26", eos: "2024-07-26", lr: "2028-10-21", eost: "2029-07-31", note: `Aviso ${eol}.` });
const IOT_NEW = (id: string, eol: string) => inLine([id], `Modelo de migração indicado no aviso ${eol}. Sem anúncio de fim de venda conhecido (dez/2026).`);
const iotTo = (model: string, sku: string, eol: string, extra = "") => to(model, sku, `Migração indicada no aviso ${eol}.${extra}`, "validated");
export const ciscoIndustrialIot = quick(C, {
  id: "cisco-industrial-iot",
  name: "Cisco Industrial IoT (IE, IR, IW e Cyber Vision)",
  technology: "Switches industriais, roteadores industriais e wireless industrial",
  category: "iot",
  metric: "HARDWARE_ATTACHED",
  unit: ["equipamento", "equipamentos"],
  coverageLabel: "Assinatura DNA/IoT por equipamento",
  tiers: [["ess", "Network Essentials + DNA Essentials"], ["adv", "Network Advantage + DNA Advantage"]],
  features: [["l2", "Switching e roteamento industrial, PoE e redundância (REP, PRP)", "*"], ["cv", "Sensor Cyber Vision e segmentação industrial", ["adv"]], ["iox", "Edge computing IOx", ["adv"]]],
  hardware: hwl([
    ["IE-2000", "IE 2000", IE_OLD(E14.ie2000.id, "EOL15266"), iotTo("IE-3100", "IE-3100-8T2C-E", "EOL15266", " IE-2000-16TC-G-E vai para IE-3100-18T2C-E."), ["IE-2000-8TC-G-E", "IE-2000-16TC-G-E"]],
    ["IE-4000", "IE 4000", IE_OLD(E14.ie4000.id, "EOL15265"), iotTo("IE-3505", "IE-3505-8T3S-E", "EOL15265"), ["IE-4000-8GT4G-E", "IE-4000-16GT4G-E"]],
    ["IE-3100", "IE 3100", IOT_NEW(E14.ie2000.id, "EOL15266"), undefined, ["IE-3100-8T2C-E", "IE-3100-18T2C-E"]],
    ["IE-3505", "IE 3505", IOT_NEW(E14.ie4000.id, "EOL15265"), undefined, ["IE-3505-8T3S-E"]],
    ["IE-3300", "IE 3300", inLine(IOT), undefined, ["IE-3300-8T2S-E", "IE-3300-8P2S-E", "IE-3300-8T2X-E"]],
    ["IE-3400", "IE 3400", inLine(IOT), undefined, ["IE-3400-8T2S-E", "IE-3400-8P2S-E"]],
    ["IE-9300", "IE 9300 (rack)", inLine(IOT), undefined, ["IE-9310-26S2C-E", "IE-9320-26S2C-E"]],
    ["IR829", "IR829 (roteador veicular/industrial)", life([E14.ir829.id], { ann: "2022-08-31", eos: "2023-03-01", lr: "2027-05-27", eost: "2028-02-29", note: "Aviso EOL14833." }), iotTo("IR1800", "IR1831-K9", "EOL14833", " Opções: IR1831-K9, IR1833-K9 ou IR1835-K9, com WP-WIFI6-B."), ["IR829-2LTE-EA-BK9"]],
    ["IR829GW-LTE-GA", "IR829GW-LTE-GA (variante com aviso próprio)", life([E14.ir829ga.id], { ann: "2021-01-11", eos: "2021-07-12", lr: "2025-10-07", eost: "2026-07-31", note: "Aviso EOL13745. Suporte encerrado em 31/07/2026." }), iotTo("IR829", "IR829B-LTE-LA-ZK9", "EOL13745", " IR829B-LTE-LA-ZK9 sem PoE, IR829M-LTE-LA-ZK9 com PoE. A linha 829 também tem aviso de fim de venda (EOL14833): avaliar o IR1800."), ["IR829GW-LTE-GA-ZK9"]],
    ["IR1101", "IR1101", inLine(IOT), undefined, ["IR1101-K9", "IR1101-A-K9"]],
    ["IR1800", "IR1800 (IR1821, IR1831, IR1833, IR1835)", inLine(IOT), undefined, ["IR1821-K9", "IR1831-K9", "IR1833-K9", "IR1835-K9"]],
    ["IW9165", "IW9165 (wireless industrial)", inLine(IOT), undefined, ["IW9165E-ROW-K9", "IW9165D-ROW-K9"]],
    ["IW9167", "IW9167 (wireless industrial externo)", inLine(IOT), undefined, ["IW9167EH-ROW-K9", "IW9167IH-ROW-K9"]],
  ]),
  rules: [["Assinatura por equipamento", "Como no Catalyst, cada equipamento IE/IR tem Network stack perpétuo e assinatura DNA de 3, 5 ou 7 anos."]],
  notes: ["Aviso EOL15914: as licenças DNA dos IE 2000, 3000, 4000 e 5000 saíram de venda e de renovação em 11/12/2026 (suporte até 31/12/2029), sem substituto. Assinatura DNA desses switches não renova mais: planejar a troca do equipamento."],
  sources: [S.iiot, E14.ie2000, E14.ie4000, E14.ir829, E14.ir829ga, E14.ieDna],
});

export const ciscoSpaces = quick(C, {
  id: "cisco-spaces",
  name: "Cisco Spaces",
  technology: "Plataforma de espaços inteligentes sobre a rede wireless",
  category: "iot",
  metric: "PER_AP",
  unit: ["access point", "access points"],
  tiers: [["see", "Spaces SEE"], ["act", "Spaces ACT"], ["extend", "Spaces EXTEND"]],
  features: [["location", "Localização e análise de ocupação", "*"], ["engage", "Captive portal, engajamento e integrações", ["act", "extend"]], ["apps", "Apps de parceiros e IoT services", ["extend"]]],
  rules: [["Por AP", "Licença por AP conectado ao Cisco Spaces, inclusive APs Meraki e Catalyst."]],
  sources: [S.spaces],
});

/* Avisos conferidos em cisco.com na rotina de catálogo de 15/12/2026. */
const R15 = "2026-12-15";
const eol15 = (id: string, title: string, url: string, note?: string): Source => ({ id, title, publisher: "Cisco", url, accessedAt: R15, official: true, note });
const E15 = {
  asr9001: eol15("eol-asr-9001", "End-of-Sale and End-of-Life Announcement for the Cisco ASR 9001 Router (EOL14473, emendado)", "https://www.cisco.com/c/en/us/products/collateral/routers/asr-9000-series-aggregation-services-routers/asr-9001-router-eol.html", "Anúncio em 13/08/2021, último pedido em 11/02/2022, última renovação em 09/05/2026, fim de suporte em 28/02/2027. ASR-9001 e ASR-9001-S migram para ASR-9901 ou ASR-9902."),
  asr9901: eol15("eol-asr-9901", "End-of-Sale and End-of-Life Announcement for the Cisco ASR 9901 Router (EOL15320)", "https://www.cisco.com/c/en/us/products/collateral/routers/asr-9000-series-aggregation-services-routers/asr-9901-router-eol.html", "Anúncio em 15/03/2024, último pedido em 15/06/2024, última renovação em 09/09/2028, fim de suporte em 15/06/2029. ASR-9901 migra para ASR-9902; ASR-9901-FC e ASR-9901-256G para ASR-9902-FC; ASR-9901-120G para ASR-9902-200G-FC."),
  c8k1: eol15("eol-8k-1st-gen", "End-of-Sale and End-of-Life Announcement for the Cisco Select 8K 1st Gen Products (EOL15236, emendado)", "https://www.cisco.com/c/en/us/products/collateral/routers/8000-series-routers/8k-1st-gen-products-eol.html", "Anúncio em 31/01/2024, último pedido em 30/01/2025, última renovação em 30/04/2029, fim de suporte em 31/01/2030. 8201-SYS migra para 8201-32FH; o 8201 sem sufixo não tem migração indicada. Última versão do IOS XR: 25.4.x."),
  asr9kList: eol15("eol-asr9k-listing", "Cisco ASR 9000 Series: End-of-Life and End-of-Sale Notices", "https://www.cisco.com/c/en/us/products/routers/asr-9000-series-aggregation-services-routers/eos-eol-notice-listing.html", "Nenhum aviso para os chassis ASR 9006, ASR 9010, ASR 9902 e ASR 9903 (consulta em 15/12/2026)."),
  ncs5500List: eol15("eol-ncs5500-listing", "Cisco NCS 5500 Series: End-of-Life and End-of-Sale Notices", "https://www.cisco.com/c/en/us/products/routers/network-convergence-system-5500-series/eos-eol-notice-listing.html", "Nenhum aviso para NCS-5501, NCS-5501-SE ou o chassi NCS-5508. O aviso EOL14930 (1st generation NCS-5500 Commons) cobre só ventiladores, fabric cards, fontes e RP do 5504/5508 (consulta em 15/12/2026)."),
};
const SP_LIST = (srcId: string) => inLine([S.sp.id, srcId], "Em linha: nenhum aviso de fim de venda para o chassi na lista oficial da Cisco (consulta em 15/12/2026).");
export const ciscoSpRouting = quick(C, {
  id: "cisco-sp-routing",
  name: "Cisco roteamento de operadora (ASR 9000, NCS, Cisco 8000)",
  technology: "Roteadores de borda, agregação e core com IOS XR",
  category: "networking",
  metric: "HARDWARE_ATTACHED",
  unit: ["roteador", "roteadores"],
  coverageLabel: "Licença IOS XR (Essentials/Advantage)",
  tiers: [["ess", "IOS XR Essentials"], ["adv", "IOS XR Advantage"]],
  features: [["routing", "Roteamento, MPLS e serviços L2/L3 básicos", "*"], ["adv", "L3VPN em escala, Segment Routing avançado e recursos de operadora", ["adv"]]],
  hardware: hwl([
    ["ASR-9001", "ASR 9001", life([E15.asr9001.id], { ann: "2021-08-13", eos: "2022-02-11", lr: "2026-05-09", eost: "2027-02-28", note: "Aviso EOL14473. A última renovação de contrato já passou." }), to("ASR-9902", "ASR-9902", "Migração indicada no aviso EOL14473 (ASR 9901 ou ASR 9902). O ASR 9901 também já saiu de venda (EOL15320), por isso o pacote aponta o ASR 9902.", "validated"), ["ASR-9001", "ASR-9001-S"]],
    ["ASR-9901", "ASR 9901", life([E15.asr9901.id], { ann: "2024-03-15", eos: "2024-06-15", lr: "2028-09-09", eost: "2029-06-15", note: "Aviso EOL15320. Última versão de IOS XR 64 bits suportada: 25.4.2." }), to("ASR-9902", "ASR-9902", "Migração indicada no aviso EOL15320 (versões FC e PayG migram para ASR-9902-FC ou ASR-9902-200G-FC).", "validated"), ["ASR-9901", "ASR-9901-FC", "ASR-9901-120G", "ASR-9901-256G"]],
    ["ASR-9902", "ASR 9902", SP_LIST(E15.asr9kList.id), undefined, ["ASR-9902", "ASR-9902-FC", "ASR-9902-200G-FC"]],
    ["ASR-9903", "ASR 9903", SP_LIST(E15.asr9kList.id)],
    ["ASR-9006", "ASR 9006 (chassi)", SP_LIST(E15.asr9kList.id)],
    ["ASR-9010", "ASR 9010 (chassi)", SP_LIST(E15.asr9kList.id)],
    ["NCS-540", "NCS 540 (acesso)", inLine([S.sp.id]), undefined, ["N540-24Z8Q2C-SYS", "N540X-12Z16G-SYS-A"]],
    ["NCS-5501", "NCS 5501", SP_LIST(E15.ncs5500List.id), undefined, ["NCS-5501", "NCS-5501-SE"]],
    ["NCS-5508", "NCS 5508 (chassi)", SP_LIST(E15.ncs5500List.id)],
    ["8201", "Cisco 8201 (1ª geração)", life([E15.c8k1.id], { ann: "2024-01-31", eos: "2025-01-30", lr: "2029-04-30", eost: "2030-01-31", note: "Aviso EOL15236 (8201 e 8201-SYS). Última versão do IOS XR: 25.4.x." }), to("8201-32FH", "8201-32FH", "Migração indicada no aviso EOL15236 para o 8201-SYS. O 8201 sem sufixo não tem migração indicada.", "validated"), ["8201-SYS", "8201"]],
    ["8201-32FH", "Cisco 8201-32FH (32x400G)", inLine([E15.c8k1.id], "Modelo de migração indicado no aviso EOL15236 (jan/2024). Sem anúncio de fim de venda conhecido (dez/2026)."), undefined, ["8201-32FH"]],
  ]),
  rules: [["Licença por porta ou banda", "IOS XR usa licenças Essentials/Advantage por porta ou capacidade, no modelo de consumo flexível."]],
  sources: [S.sp, E15.asr9001, E15.asr9901, E15.c8k1, E15.asr9kList, E15.ncs5500List],
});

/* ======================= Observabilidade ======================= */

export const ciscoAppdynamics = quick(C, {
  id: "cisco-appdynamics",
  name: "Splunk AppDynamics",
  technology: "Monitoramento de desempenho de aplicações (APM)",
  category: "observability",
  metric: "PER_CORE",
  unit: ["núcleo de CPU", "núcleos de CPU"],
  tiers: [["infra", "Infrastructure Edition"], ["premium", "Premium Edition"], ["enterprise", "Enterprise Edition"]],
  features: [["infra", "Monitoramento de servidores, rede e banco", "*"], ["apm", "APM com rastreamento de transações", ["premium", "enterprise"]], ["biz", "Business iQ e análise de jornada", ["enterprise"]]],
  rules: [["Por núcleo", "Licenciamento por núcleo de CPU monitorado (Infrastructure Based Licensing). A página de preços também cita Premium e Enterprise por host/mês: conferir a unidade no pedido."], ["Add-ons à parte", "Application Security e SAP por núcleo de CPU, Real User Monitoring por tokens e Browser Synthetics por local de teste."], ["Licença perpétua sem extensão", "Licenças perpétuas e de Manutenção e Suporte (M&S) não são vendidas nem estendidas desde 31/08/2023. Ao vencer o M&S, a renovação é por assinatura."]],
  sources: [S.appd, S.appdIbl, S.appdEol],
  notes: ["Nomes das edições conferidos em 15/12/2026 na página de preços da Splunk (antes Infrastructure Monitoring, Premium e Enterprise). Existe também a Enterprise Edition for SAP Solutions."],
});
