import Link from "next/link";
import type { Category, FamilyPack } from "@/domain/types";
import { ALL_VENDORS, CATEGORIES, PACKS, catalogTree, familyShortName as shortName, type CatalogEntry } from "@/packs";
import { METRIC } from "@/lib/labels";
import { CategoryDot, PageHeader, VendorMark } from "@/components/ui";

export const metadata = { title: "Catálogo" };

function PackState({ status }: { status: FamilyPack["status"] }) {
  return status === "validated" ? (
    <span className="inline-flex items-center gap-1 text-ok">
      <svg width="11" height="11" viewBox="0 0 10 10" aria-hidden>
        <path d="M1.5 5.2 4 7.6 8.6 2.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      validado
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-warn">
      <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
        <circle cx="5" cy="5" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2 1.6" />
      </svg>
      rascunho
    </span>
  );
}

function EntryCard({ e, vendorName }: { e: CatalogEntry; vendorName: string }) {
  if (e.kind === "family") {
    const p = e.families[0];
    return (
      <Link href={`/app/catalog/${p.id}`} className="group flex flex-col rounded-[10px] border border-line bg-white px-4 py-3 hover:border-vivo">
        <span className="font-bold leading-snug text-navy group-hover:text-vivo">{shortName(p, vendorName)}</span>
        <span className="mt-0.5 text-[0.82rem] leading-snug text-muted">{p.technology}</span>
        <span className="mt-auto flex flex-wrap gap-x-3 pt-2.5 text-[0.76rem] text-faint">
          <span>{METRIC[p.metric]}</span>
          {p.hardware.length > 0 && <span className="num">{p.hardware.length} modelos</span>}
          <PackState status={p.status} />
        </span>
      </Link>
    );
  }
  const skus = e.families.reduce((s, p) => s + p.skus.length, 0);
  const models = e.families.reduce((s, p) => s + p.hardware.length, 0);
  return (
    <div className="rounded-[10px] border border-vivo/35 bg-white px-4 py-3.5 sm:col-span-2" style={{ boxShadow: "inset 3px 0 0 var(--color-vivo)" }}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h4 className="text-[1.02rem] font-bold text-navy">{e.name}</h4>
        <span className="num text-[0.76rem] text-faint">
          {e.families.length} famílias, {models} modelos, {skus} SKUs
        </span>
      </div>
      <p className="mt-0.5 text-[0.82rem] leading-snug text-muted">{e.description}</p>
      <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label={`Famílias da linha ${e.name}`}>
        {e.families.map((p) => (
          <li key={p.id}>
            <Link href={`/app/catalog/${p.id}`} className="inline-flex items-center gap-1.5 rounded-md border border-line bg-mist px-2 py-1 text-[0.8rem] font-semibold text-navy hover:border-vivo hover:text-vivo" title={p.technology}>
              {shortName(p, e.name)}
              {p.status === "draft" && <span className="sr-only">(rascunho)</span>}
              {p.status === "draft" && <span className="h-1.5 w-1.5 rounded-full bg-warn" aria-hidden />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function CatalogPage({ searchParams }: { searchParams: Promise<{ area?: string }> }) {
  const { area } = await searchParams;
  const active = CATEGORIES.find((c) => c.id === area)?.id as Category | undefined;
  const tree = catalogTree()
    .map((g) => {
      const categories = g.categories.filter((c) => !active || c.category === active);
      return { ...g, categories, familyCount: categories.reduce((s, c) => s + c.entries.reduce((x, e) => x + e.families.length, 0), 0) };
    })
    .filter((g) => g.categories.length > 0);
  const withoutPack = ALL_VENDORS.filter((v) => !v.hasPack);
  const totals = {
    vendors: new Set(PACKS.map((p) => p.vendor)).size,
    families: PACKS.length,
    skus: PACKS.reduce((s, p) => s + p.skus.length, 0),
    models: PACKS.reduce((s, p) => s + p.hardware.length, 0),
    validated: PACKS.filter((p) => p.status === "validated").length,
  };
  const countIn = (c: Category) => PACKS.filter((p) => p.category === c).length;

  return (
    <>
      <PageHeader
        title="Catálogo de fabricantes"
        lead="Portfólio de cada fabricante por área. Linhas como Cisco Meraki e Catalyst reúnem as famílias que o cliente compra como uma plataforma só."
      />

      <dl className="mb-6 flex flex-wrap gap-x-8 gap-y-3">
        {[
          [totals.vendors, "fabricantes"],
          [totals.families, "famílias de produto"],
          [totals.models, "modelos de hardware"],
          [totals.skus, "SKUs cadastrados"],
          [totals.validated, "famílias validadas em fonte oficial"],
        ].map(([n, l]) => (
          <div key={l as string} className="flex items-baseline gap-1.5">
            <dt className="sr-only">{l}</dt>
            <dd className="num text-[1.3rem] font-bold tracking-[-0.02em] text-navy">{n}</dd>
            <span className="text-[0.85rem] text-muted">{l}</span>
          </div>
        ))}
      </dl>

      <nav aria-label="Filtrar por área" className="mb-8 flex flex-wrap gap-2">
        <Link href="/app/catalog" aria-current={!active ? "page" : undefined} className={`rounded-full border px-3 py-1 text-[0.84rem] font-semibold ${!active ? "border-navy bg-navy text-white" : "border-line-strong bg-white text-navy hover:border-navy"}`}>
          Todas as áreas
        </Link>
        {CATEGORIES.map((c) => (
          <Link
            key={c.id}
            href={`/app/catalog?area=${c.id}`}
            aria-current={active === c.id ? "page" : undefined}
            title={c.short}
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.84rem] font-semibold ${active === c.id ? "border-navy bg-navy text-white" : "border-line-strong bg-white text-navy hover:border-navy"}`}
          >
            <CategoryDot category={c.id} />
            {c.name}
            <span className={`num text-[0.76rem] ${active === c.id ? "text-white/70" : "text-faint"}`}>{countIn(c.id)}</span>
          </Link>
        ))}
      </nav>

      <div className="grid gap-10 lg:grid-cols-[200px_1fr]">
        <nav aria-label="Fabricantes" className="hidden lg:block">
          <ul className="sticky top-8 grid gap-0.5">
            {tree.map((g) => (
              <li key={g.vendor}>
                <a href={`#v-${g.vendor}`} className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[0.88rem] font-semibold text-navy hover:bg-white">
                  <VendorMark name={g.vendorName} size={26} />
                  <span className="min-w-0 flex-1 truncate">{g.vendorName}</span>
                  <span className="num text-[0.76rem] text-faint">{g.familyCount}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-12">
          {tree.map((g) => (
            <section key={g.vendor} id={`v-${g.vendor}`} aria-labelledby={`h-${g.vendor}`} className="scroll-mt-6">
              <header className="mb-4 flex items-center gap-3.5 border-b border-line-strong pb-3.5">
                <VendorMark name={g.vendorName} size={44} />
                <div>
                  <h2 id={`h-${g.vendor}`} className="text-[1.4rem] font-bold leading-tight tracking-[-0.015em]">
                    {g.vendorName}
                  </h2>
                  <p className="text-[0.84rem] text-muted">
                    {g.familyCount} {g.familyCount > 1 ? "famílias" : "família"} em {g.categories.length} {g.categories.length > 1 ? "áreas" : "área"}
                    {active ? " (filtrado)" : ""}
                  </p>
                </div>
              </header>
              <div className="grid gap-6">
                {g.categories.map((c) => (
                  <div key={c.category} className="grid gap-3 md:grid-cols-[150px_1fr]">
                    <h3 className="flex items-center gap-2 pt-2.5 text-[0.9rem] font-bold text-navy md:items-start md:pt-3">
                      <span className="md:mt-[5px]">
                        <CategoryDot category={c.category} />
                      </span>
                      {c.name}
                    </h3>
                    <div className="grid gap-2.5 [grid-auto-flow:row_dense] sm:grid-cols-2 xl:grid-cols-3">
                      {c.entries.map((e) => (
                        <EntryCard key={e.value} e={e} vendorName={g.vendorName} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}

          <section className="rounded-xl border border-dashed border-line-strong px-5 py-4">
            <h2 className="h-sub">Fabricantes reconhecidos sem pacote</h2>
            <p className="mt-1 text-[0.88rem] text-muted">
              {withoutPack.map((v) => v.name).join(", ")}. Itens desses fabricantes são identificados pelo formato do part number e vão para revisão manual. Um pacote novo é um arquivo em <span className="sku">src/packs</span> registrado em <span className="sku">src/packs/index.ts</span>.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
