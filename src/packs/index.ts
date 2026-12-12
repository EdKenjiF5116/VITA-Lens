import type { Category, FamilyPack, HardwareModel, SkuRecord, Source, VendorId } from "@/domain/types";
import { ciscoMerakiMr } from "./cisco-meraki-mr";
import { ciscoDuo } from "./cisco-duo";
import { ciscoMerakiMx } from "./cisco-meraki-mx";
import { ciscoMerakiMs } from "./cisco-meraki-ms";
import { ciscoMerakiMg } from "./cisco-meraki-mg";
import { ciscoMerakiMt } from "./cisco-meraki-mt";
import { ciscoMerakiMv } from "./cisco-meraki-mv";
import { ciscoSecureFirewall } from "./cisco-secure-firewall";
import { fortinetFortigate } from "./fortinet-fortigate";
import { paloaltoNgfw } from "./paloalto-ngfw";
import { arubaCentralAp } from "./aruba-central-ap";
import { huaweiWlan } from "./huawei-wlan";
import { watchguardFirebox } from "./watchguard-firebox";
import { checkpointQuantum } from "./checkpoint-quantum";
import { sophosFirewall } from "./sophos-firewall";
import { ciscoCatalystSwitching, ciscoCatalystWireless, ciscoRouting, ciscoWlc } from "./cisco-networking";
import { ciscoNexus, ciscoUcs } from "./cisco-datacenter";
import { ciscoIse, ciscoIseAppliance, ciscoSecureAccess, ciscoSecureClient, ciscoSecureEmail, ciscoSecureEndpoint, ciscoUmbrella, ciscoXdr } from "./cisco-security";
import { fortinetFortiap, fortinetForticlient, fortinetFortiedr, fortinetFortiauth, fortinetFortimail, fortinetFortinac, fortinetFortisase, fortinetFortiswitch, fortinetFortiweb, fortinetManagement } from "./fortinet-portfolio";
import { paloaltoCortexXdr, paloaltoPanorama, paloaltoPrismaAccess, paloaltoPrismaSdwan, paloaltoSoftwareNgfw } from "./paloalto-portfolio";
import { arubaClearpass, arubaCxSwitching, arubaEdgeconnect } from "./aruba-portfolio";
import { huaweiCampusSwitch, huaweiCloudengine, huaweiFirewall } from "./huawei-portfolio";
import { watchguardAuthpoint, watchguardEndpoint, watchguardWifi } from "./watchguard-portfolio";
import { checkpointCloudguard, checkpointHarmonyEmail, checkpointHarmonyEndpoint, checkpointHarmonySase, checkpointSmart1 } from "./checkpoint-portfolio";
import { sophosEmail, sophosEndpoint, sophosSwitchWifi } from "./sophos-portfolio";
import { extremeXiq, juniperEx, juniperMist, juniperSrx } from "./juniper-extreme";
import { ciscoAppdynamics, ciscoCatalystCenter, ciscoCollabInfra, ciscoContentSecurity, ciscoDcControllers, ciscoFmc, ciscoHyperflex, ciscoIndustrialIot, ciscoMalwareAnalytics, ciscoMds, ciscoMerakiSm, ciscoSecureWorkload, ciscoSna, ciscoSpaces, ciscoSpRouting, ciscoTelepresence, ciscoUcsFabric } from "./cisco-extended";
import { fortinetFortiextender, fortinetFortisandbox, fortinetFortiadc, fortinetFortiproxy, fortinetFortindr, fortinetFortiddos, fortinetFortisiem, fortinetFortisoar, fortinetFortipam, fortinetFortivoice, fortinetForticamera, fortinetFortiflex, paloaltoXsiam, paloaltoXsoar, paloaltoCortexCloud, paloaltoIot, paloaltoStrataCloud, paloaltoSaasSecurity, arubaGateways, arubaCxDatacenter, arubaUxi, arubaInstantOn, arubaSse, checkpointMaestro, checkpointHarmonyMobile, checkpointHarmonyBrowse, checkpointInfinityXdr, checkpointCloudguardWaf, checkpointIotProtect, sophosZtna, sophosMobile, sophosNdr, sophosPhishThreat, sophosCloud, sophosRed, watchguardFirecloud, watchguardThreatsync, watchguardFireboxVirtual, huaweiArRouter, huaweiOceanstor, huaweiNce, juniperQfx, juniperApstra, juniperMx, juniperSsr, juniperSecureEdge, extremeFabric, extremeControl, extremeSdwan } from "./vendors-extended";
import { ciscoCollabDevices, ciscoServices, ciscoThousandEyes, ciscoWebex, ciscoWebexCc, splunkPlatform } from "./cisco-collab";

/**
 * Registro de pacotes. Para incluir um fabricante novo, crie o arquivo do
 * pacote e adicione-o aqui. O motor e as telas não mudam.
 */
export const PACKS: FamilyPack[] = [
  // Cisco: Meraki
  ciscoMerakiMr,
  ciscoMerakiMx,
  ciscoMerakiMs,
  ciscoMerakiMv,
  ciscoMerakiMt,
  ciscoMerakiMg,
  ciscoMerakiSm,
  // Cisco: Networking
  ciscoCatalystSwitching,
  ciscoCatalystWireless,
  ciscoWlc,
  ciscoRouting,
  ciscoCatalystCenter,
  ciscoSpRouting,
  ciscoIndustrialIot,
  ciscoSpaces,
  // Cisco: Security
  ciscoSecureFirewall,
  ciscoFmc,
  ciscoDuo,
  ciscoIse,
  ciscoIseAppliance,
  ciscoSecureAccess,
  ciscoUmbrella,
  ciscoSecureEndpoint,
  ciscoSecureEmail,
  ciscoSecureClient,
  ciscoXdr,
  ciscoSna,
  ciscoSecureWorkload,
  ciscoMalwareAnalytics,
  ciscoContentSecurity,
  // Cisco: Data center, Collaboration, Observabilidade e Serviços
  ciscoNexus,
  ciscoUcs,
  ciscoUcsFabric,
  ciscoHyperflex,
  ciscoDcControllers,
  ciscoMds,
  ciscoWebex,
  ciscoWebexCc,
  ciscoCollabDevices,
  ciscoTelepresence,
  ciscoCollabInfra,
  ciscoThousandEyes,
  ciscoAppdynamics,
  splunkPlatform,
  ciscoServices,
  // Fortinet
  fortinetFortigate,
  fortinetFortiswitch,
  fortinetFortiap,
  fortinetManagement,
  fortinetForticlient,
  fortinetFortiedr,
  fortinetFortisase,
  fortinetFortinac,
  fortinetFortiauth,
  fortinetFortimail,
  fortinetFortiweb,
  fortinetFortiextender,
  fortinetFortisandbox,
  fortinetFortiadc,
  fortinetFortiproxy,
  fortinetFortindr,
  fortinetFortiddos,
  fortinetFortisiem,
  fortinetFortisoar,
  fortinetFortipam,
  fortinetFortivoice,
  fortinetForticamera,
  fortinetFortiflex,
  // Palo Alto Networks
  paloaltoNgfw,
  paloaltoPanorama,
  paloaltoSoftwareNgfw,
  paloaltoPrismaAccess,
  paloaltoPrismaSdwan,
  paloaltoCortexXdr,
  paloaltoXsiam,
  paloaltoXsoar,
  paloaltoCortexCloud,
  paloaltoIot,
  paloaltoStrataCloud,
  paloaltoSaasSecurity,
  // HPE Aruba Networking
  arubaCentralAp,
  arubaCxSwitching,
  arubaClearpass,
  arubaEdgeconnect,
  arubaGateways,
  arubaCxDatacenter,
  arubaUxi,
  arubaInstantOn,
  arubaSse,
  // WatchGuard
  watchguardFirebox,
  watchguardAuthpoint,
  watchguardEndpoint,
  watchguardWifi,
  watchguardFirecloud,
  watchguardThreatsync,
  watchguardFireboxVirtual,
  // Check Point
  checkpointQuantum,
  checkpointSmart1,
  checkpointCloudguard,
  checkpointHarmonyEndpoint,
  checkpointHarmonyEmail,
  checkpointHarmonySase,
  checkpointMaestro,
  checkpointHarmonyMobile,
  checkpointHarmonyBrowse,
  checkpointInfinityXdr,
  checkpointCloudguardWaf,
  checkpointIotProtect,
  // Sophos
  sophosFirewall,
  sophosEndpoint,
  sophosEmail,
  sophosSwitchWifi,
  sophosZtna,
  sophosMobile,
  sophosNdr,
  sophosPhishThreat,
  sophosCloud,
  sophosRed,
  // Huawei
  huaweiWlan,
  huaweiCampusSwitch,
  huaweiCloudengine,
  huaweiFirewall,
  huaweiArRouter,
  huaweiOceanstor,
  huaweiNce,
  // Juniper e Extreme
  juniperSrx,
  juniperEx,
  juniperMist,
  juniperQfx,
  juniperApstra,
  juniperMx,
  juniperSsr,
  juniperSecureEdge,
  extremeXiq,
  extremeFabric,
  extremeControl,
  extremeSdwan,
];

const byId = new Map(PACKS.map((p) => [p.id, p]));

export function getPack(id: string): FamilyPack | undefined {
  return byId.get(id);
}

/* ---------- Categorias e linhas de produto ---------- */

export const CATEGORIES: { id: Category; name: string; short: string }[] = [
  { id: "networking", name: "Networking", short: "Redes de campus, wireless, WAN e SD-WAN" },
  { id: "security", name: "Segurança", short: "Firewall, SSE/SASE, identidade, endpoint e e-mail" },
  { id: "datacenter", name: "Data Center", short: "Switching de data center, servidores e gerência" },
  { id: "collaboration", name: "Colaboração", short: "Reuniões, telefonia, contact center e dispositivos" },
  { id: "iot", name: "IoT e câmeras", short: "Câmeras inteligentes e sensores" },
  { id: "observability", name: "Observabilidade", short: "Monitoramento de rede, aplicações e SIEM" },
  { id: "services", name: "Serviços", short: "Contratos de suporte e serviços do fabricante" },
];
export const CATEGORY_NAME = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.name])) as Record<Category, string>;

/**
 * Linhas de produto. Uma linha reúne famílias que o cliente compra como uma
 * plataforma só (ex.: Meraki). Na criação da análise a linha é um item único.
 */
export interface ProductLine {
  id: string;
  vendor: VendorId;
  name: string;
  category: Category;
  description: string;
  /** Famílias avaliadas quando a linha é declarada e a lista ainda não trouxe itens dela. */
  core: string[];
}

export const LINES: ProductLine[] = [
  { id: "cisco-meraki", vendor: "cisco", name: "Cisco Meraki", category: "networking", description: "Plataforma em nuvem: wireless MR, switches MS, segurança e SD-WAN MX/Z, gateways MG, câmeras MV, sensores MT e Systems Manager.", core: ["cisco-meraki-mr", "cisco-meraki-ms", "cisco-meraki-mx"] },
  { id: "cisco-catalyst", vendor: "cisco", name: "Cisco Catalyst (campus)", category: "networking", description: "Switches Catalyst 9000 e anteriores, access points Catalyst/Aironet, controladoras wireless e appliances do Catalyst Center.", core: ["cisco-catalyst-switching", "cisco-catalyst-wireless"] },
  { id: "cisco-ise", vendor: "cisco", name: "Cisco ISE", category: "security", description: "Licenças por endpoint (Essentials, Advantage, Premier) e appliances SNS.", core: ["cisco-ise"] },
  { id: "fortinet-secure-lan", vendor: "fortinet", name: "Fortinet Secure LAN Edge", category: "networking", description: "FortiSwitch e FortiAP gerenciados pelo FortiGate (FortiLink) ou pela nuvem.", core: ["fortinet-fortiswitch", "fortinet-fortiap"] },
  { id: "paloalto-prisma-sase", vendor: "paloalto", name: "Palo Alto Prisma SASE", category: "security", description: "Prisma Access (SSE) e Prisma SD-WAN com appliances ION.", core: ["paloalto-prisma-access"] },
  { id: "hpe-aruba-central", vendor: "hpe-aruba", name: "HPE Aruba Networking Central", category: "networking", description: "Access points e switches CX/ArubaOS-Switch com assinatura Central.", core: ["hpe-aruba-central-ap", "hpe-aruba-switching"] },
  { id: "juniper-mist", vendor: "juniper", name: "Juniper Mist (AI-Driven Enterprise)", category: "networking", description: "APs Mist e switches EX com Wired Assurance.", core: ["juniper-mist-ap", "juniper-ex"] },
  { id: "cisco-webex", vendor: "cisco", name: "Cisco Collaboration (Webex e TelePresence)", category: "collaboration", description: "Webex Suite, Meetings e Calling, Contact Center, dispositivos de sala, telefones, TelePresence e CUCM/Expressway on-premises.", core: ["cisco-webex"] },
  { id: "cisco-secure-firewall", vendor: "cisco", name: "Cisco Secure Firewall", category: "security", description: "Firewalls Firepower, Secure Firewall e ASA, e a gerência pelo FMC.", core: ["cisco-secure-firewall"] },
  { id: "cisco-ucs", vendor: "cisco", name: "Cisco UCS", category: "datacenter", description: "Servidores UCS com Intersight, Fabric Interconnects e HyperFlex.", core: ["cisco-ucs-intersight"] },
];

const LINE_PREFIX = "line:";
const lineById = new Map(LINES.map((l) => [l.id, l]));

export function getLine(id: string): ProductLine | undefined {
  return lineById.get(id.startsWith(LINE_PREFIX) ? id.slice(LINE_PREFIX.length) : id);
}

export function lineFamilies(lineId: string): FamilyPack[] {
  return PACKS.filter((p) => p.line === lineId);
}

/** Valor de seleção de uma linha no formulário. */
export const lineSelection = (lineId: string) => `${LINE_PREFIX}${lineId}`;

/** Seleção válida: id de família ou "line:<id>". */
export function isSelection(id: string): boolean {
  return id.startsWith(LINE_PREFIX) ? !!getLine(id) : !!getPack(id);
}

/** Nome para mostrar de uma seleção (família ou linha). */
export function selectionName(id: string): string {
  if (id.startsWith(LINE_PREFIX)) return getLine(id)?.name ?? id;
  return getPack(id)?.name ?? id;
}

/**
 * Famílias que uma seleção declara. Uma linha entra com as famílias que já têm
 * itens ou respostas; sem nenhuma, entram as famílias principais da linha.
 */
export function expandSelection(ids: string[], present: Set<string> = new Set()): string[] {
  const out = new Set<string>();
  for (const id of ids) {
    if (!id.startsWith(LINE_PREFIX)) {
      if (getPack(id)) out.add(id);
      continue;
    }
    const line = getLine(id);
    if (!line) continue;
    const fams = lineFamilies(line.id).map((p) => p.id);
    const hit = fams.filter((f) => present.has(f));
    for (const f of hit.length ? hit : line.core) out.add(f);
  }
  return [...out];
}

/** Seleções marcadas no formulário a partir do que a análise declarou. */
export function selectedFromDeclared(declared: string[]): Set<string> {
  const sel = new Set(declared);
  for (const id of declared) {
    const p = getPack(id);
    if (p?.line) sel.add(lineSelection(p.line));
  }
  return sel;
}

/**
 * Nome curto da família dentro da linha ou do fabricante: tira as palavras
 * iniciais em comum (ex.: "Cisco Meraki MR" na linha "Cisco Meraki" vira "MR").
 */
export function familyShortName(p: FamilyPack, prefix: string): string {
  const a = p.name.split(" ");
  const b = prefix.split(" ");
  let i = 0;
  while (i < a.length - 1 && i < b.length && a[i] === b[i]) i++;
  const n = a.slice(i).join(" ");
  const clean = /^\(.*\)$/.test(n) ? n.slice(1, -1) : n;
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

export interface CatalogEntry {
  kind: "line" | "family";
  /** Valor de seleção ("line:<id>" ou id da família). */
  value: string;
  id: string;
  name: string;
  description: string;
  families: FamilyPack[];
}

export interface CatalogGroup {
  vendor: VendorId;
  vendorName: string;
  categories: { category: Category; name: string; entries: CatalogEntry[] }[];
  familyCount: number;
}

/** Catálogo agrupado por fabricante, área e linha. Base da tela de catálogo e do seletor. */
export function catalogTree(): CatalogGroup[] {
  const vendors: VendorId[] = [];
  for (const p of PACKS) if (!vendors.includes(p.vendor)) vendors.push(p.vendor);
  return vendors.map((vendor) => {
    const packs = PACKS.filter((p) => p.vendor === vendor);
    const categories = CATEGORIES.map((c) => {
      const entries: CatalogEntry[] = [];
      for (const l of LINES.filter((x) => x.vendor === vendor && x.category === c.id)) {
        const families = lineFamilies(l.id);
        if (families.length) entries.push({ kind: "line", value: lineSelection(l.id), id: l.id, name: l.name, description: l.description, families });
      }
      for (const p of packs.filter((x) => x.category === c.id && !x.line)) {
        entries.push({ kind: "family", value: p.id, id: p.id, name: p.name, description: p.technology, families: [p] });
      }
      return { category: c.id, name: c.name, entries };
    }).filter((c) => c.entries.length > 0);
    return { vendor, vendorName: packs[0].vendorName, categories, familyCount: packs.length };
  });
}

export function normalizeSku(raw: string): string {
  return raw
    .normalize("NFKC")
    .replace(/[‐-―−]/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    .toUpperCase();
}

const skuIndex = new Map<string, SkuRecord>();
for (const pack of PACKS) {
  for (const rec of pack.skus) {
    skuIndex.set(normalizeSku(rec.sku), rec);
    for (const a of rec.aliases ?? []) skuIndex.set(normalizeSku(a), rec);
  }
}

export function lookupSku(sku: string): SkuRecord | undefined {
  return skuIndex.get(normalizeSku(sku));
}

export function findHardware(pack: FamilyPack, model: string | undefined): HardwareModel | undefined {
  if (!model) return undefined;
  const m = normalizeSku(model);
  return pack.hardware.find((h) => normalizeSku(h.model) === m || h.skus.some((s) => normalizeSku(s) === m));
}

export function findSource(id: string): (Source & { packId: string }) | undefined {
  for (const p of PACKS) {
    const s = p.sources.find((x) => x.id === id);
    if (s) return { ...s, packId: p.id };
  }
  return undefined;
}

export interface VendorInfo {
  id: string;
  name: string;
  hasPack: boolean;
}

/**
 * Reconhece o fabricante pelo formato do part number, mesmo sem catálogo.
 * Permite separar "fabricante sem pacote" de "item desconhecido".
 */
const VENDOR_PATTERNS: { vendor: VendorInfo; re: RegExp }[] = [
  { vendor: { id: "cisco", name: "Cisco", hasPack: true }, re: /^(LIC-|DUO-|SVS-|MR\d|MS\d{2,3}|MX\d|MV\d|MT\d|MG\d|Z\d|CW9\d|C9\d{3}|C8\d{3}|C1\d{3}|CON-|E2SF|ISE-|L-ISE|L-FPR|L-CSF|L-ASA|L-AC-|FPR\d|CSF\d|ASA55|C1-|N[3579]K-|WS-C|AIR-|ISR\d|ASR-?\d|UCS[BCX]?-|FMC\d|FS-(?:VMW|KVM)|SF-FMC|CTS-|CTI-|BE[67][MH]-|CMS\d|EXPWY|HX|DN[23]-|IE-\d|IR\d{3,4}|IW\d|APIC|ND-|SE-NODE|DS-C9|N540|NCS-|8201|[CSM][13-6]9[05]-K9|SNS-|DNA-|DCN-|UMB-|SA-|A-FLEX|CS-|CP-\d|CP-DX|SECURE-|DC-MGT|TE-|SPLK-)/ },
  { vendor: { id: "fortinet", name: "Fortinet", hasPack: true }, re: /^(FG-|FWF-|FC-?\d{1,2}-|FAP-|FS-\d|FAZ-|FMG-|FCT-|FSA-|FML-|FWB-|FNC-|FAC-|FTK|FEDR|FEX-|FAD-|FPX-|FNR-|FDD-)/ },
  { vendor: { id: "paloalto", name: "Palo Alto Networks", hasPack: true }, re: /^(PAN-|ION-?\d)/ },
  { vendor: { id: "hpe-aruba", name: "HPE Aruba Networking", hasPack: true }, re: /^(AP-\d{3}|Q9Y\d{2}AAE|J[LWXZ]\d{3}A|J9\d{3}A|R[0-9][A-Z0-9]{2}\d{2}A|S[0-9][A-Z0-9]{3}A)/ },
  { vendor: { id: "huawei", name: "Huawei", hasPack: true }, re: /^(AIRENGINE|AP\d{4}[A-Z]{2}|N1-|S5\d{3}|S6\d{3}|S7\d{3}|S12\d{3}|USG\d|CE\d{4}|AR\d{3,4}|DORADO|OCEANSTOR|02\d{6}|88\d{6})/ },
  { vendor: { id: "watchguard", name: "WatchGuard", hasPack: true }, re: /^(WG[TMA]?\d{4,6}|FIREBOX|AP[1-4]\d{2}(CR)?$)/ },
  { vendor: { id: "checkpoint", name: "Check Point", hasPack: true }, re: /^(CP(AP|SB|SM|ES|AC)-|CPCES|SMART-1|MHO-)/ },
  { vendor: { id: "sophos", name: "Sophos", hasPack: true }, re: /^(XGS? ?\d{2,4}|SOPHOS|XT[A-Z]{2}\d|(SP|XS|ES|SS)\d{4}\d{2}ZZ|APX ?\d{3}|AP6-|CS[12]\d{2}-)/ },
  { vendor: { id: "juniper", name: "Juniper Networks", hasPack: true }, re: /^(SRX\d{3,4}|EX\d{4}|QFX\d{4}|JNP|MIST-|SUB-|AP\d{2}E?-|ACX\d|SSR\d)/ },
  { vendor: { id: "extreme", name: "Extreme Networks", hasPack: true }, re: /^(XIQ-|AP\d{3}C-|AP\d{4}-|5[345]20[FM]?-|X\d{3}-|VSP\d|7[57]20-)/ },
  { vendor: { id: "ruckus", name: "Ruckus (CommScope)", hasPack: false }, re: /^(901-|909-|ICX\d{4})/ },
  { vendor: { id: "dell", name: "Dell Technologies", hasPack: false }, re: /^(210-[A-Z0-9]{4}|S\d{4}-ON)/ },
];

export function detectVendor(sku: string): VendorInfo | undefined {
  const s = normalizeSku(sku);
  return VENDOR_PATTERNS.find((p) => p.re.test(s))?.vendor;
}

export const VENDOR_NAMES: Record<string, string> = Object.fromEntries(
  VENDOR_PATTERNS.map((p) => [p.vendor.id, p.vendor.name]),
);

export const ALL_VENDORS = VENDOR_PATTERNS.map((p) => p.vendor);
