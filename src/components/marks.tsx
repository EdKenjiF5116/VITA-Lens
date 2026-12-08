import type { Category } from "@/domain/types";

/* Marcas visuais sem dependência do catálogo: podem ir para componentes de cliente. */

const CAT_VAR: Record<Category, string> = {
  networking: "var(--color-cat-networking)",
  security: "var(--color-cat-security)",
  datacenter: "var(--color-cat-datacenter)",
  collaboration: "var(--color-cat-collaboration)",
  iot: "var(--color-cat-iot)",
  observability: "var(--color-cat-observability)",
  services: "var(--color-cat-services)",
};

/** Marcador da área do portfólio. Sempre acompanhado do nome da área. */
export function CategoryDot({ category }: { category: Category }) {
  return <span className="cat-dot" style={{ background: CAT_VAR[category] }} aria-hidden />;
}

const MONOGRAM: Record<string, string> = {
  Cisco: "Ci",
  Fortinet: "Ft",
  "Palo Alto Networks": "PA",
  "HPE Aruba Networking": "Ar",
  Huawei: "Hw",
  WatchGuard: "WG",
  "Check Point": "CP",
  Sophos: "So",
  "Juniper Networks": "Jn",
  "Extreme Networks": "Ex",
};

/** Monograma do fabricante (sem logotipo de terceiros). */
export function VendorMark({ name, size = 40 }: { name: string; size?: number }) {
  const initials = MONOGRAM[name] ?? name.slice(0, 2);
  return (
    <span className="grid shrink-0 place-items-center rounded-[10px] bg-plum font-bold text-white" style={{ width: size, height: size, fontSize: size * 0.4, letterSpacing: "-0.03em" }} aria-hidden>
      {initials}
    </span>
  );
}
