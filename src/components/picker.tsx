"use client";

import { useMemo, useState } from "react";
import type { Category } from "@/domain/types";
import { CategoryDot, VendorMark } from "./marks";

export interface PickerEntry {
  value: string;
  name: string;
  description: string;
  kind: "line" | "family";
  /** Nomes curtos das famílias da linha. */
  parts: string[];
  draft: boolean;
}

export interface PickerGroup {
  vendor: string;
  vendorName: string;
  categories: { category: Category; name: string; entries: PickerEntry[] }[];
}

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

/**
 * Seleção do portfólio esperado na análise. Uma linha (ex.: Cisco Meraki) é um
 * item só; famílias soltas aparecem pela área do portfólio.
 */
export function PortfolioPicker({ groups, initial }: { groups: PickerGroup[]; initial: string[] }) {
  const [selected, setSelected] = useState(() => new Set(initial));
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Set<string>>(() => new Set(groups.filter((g) => g.categories.some((c) => c.entries.some((e) => initial.includes(e.value)))).map((g) => g.vendor)));

  const byValue = useMemo(() => {
    const m = new Map<string, { entry: PickerEntry; vendorName: string }>();
    for (const g of groups) for (const c of g.categories) for (const e of c.entries) m.set(e.value, { entry: e, vendorName: g.vendorName });
    return m;
  }, [groups]);

  const q = norm(query.trim());
  const matches = (g: PickerGroup, e: PickerEntry) => !q || norm(`${g.vendorName} ${e.name} ${e.description} ${e.parts.join(" ")}`).includes(q);

  const toggle = (v: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(v)) next.delete(v);
      else next.add(v);
      return next;
    });
  const toggleOpen = (vendor: string, isOpen: boolean) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (isOpen) next.add(vendor);
      else next.delete(vendor);
      return next;
    });

  const chosen = [...selected].filter((v) => byValue.has(v));

  return (
    <fieldset className="grid gap-3">
      <legend className="h-section mb-1">Portfólio esperado</legend>
      <p className="hint max-w-[70ch] text-[0.84rem]">
        Opcional. O VITA Lens também reconhece as famílias pelos SKUs importados. Marcar aqui já libera as perguntas de utilização. Uma linha como Cisco Meraki entra como um item só e abre as famílias que aparecerem na lista.
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <label className="relative min-w-[16rem] flex-1">
          <span className="sr-only">Buscar no portfólio</span>
          <svg className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-faint" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar fabricante, linha ou produto (ex.: Nexus, ISE, FortiSwitch)" className="input pl-8" />
        </label>
        <span className="num text-[0.84rem] text-muted" aria-live="polite">
          {chosen.length === 0 ? "Nada selecionado" : `${chosen.length} ${chosen.length > 1 ? "selecionados" : "selecionado"}`}
        </span>
      </div>

      {chosen.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label="Selecionados">
          {chosen.map((v) => {
            const it = byValue.get(v)!;
            return (
              <li key={v}>
                <button type="button" onClick={() => toggle(v)} className="inline-flex items-center gap-1.5 rounded-full bg-vivo px-2.5 py-0.5 text-[0.8rem] font-semibold text-white hover:bg-plum" aria-label={`Remover ${it.entry.name}`}>
                  {it.entry.name}
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
                    <path d="M2 2l6 6M8 2 2 8" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <div className="grid gap-2">
        {groups.map((g) => {
          const visible = g.categories.map((c) => ({ ...c, shown: c.entries.filter((e) => matches(g, e)) }));
          const any = visible.some((c) => c.shown.length > 0);
          const count = g.categories.reduce((s, c) => s + c.entries.filter((e) => selected.has(e.value)).length, 0);
          const isOpen = q ? any : open.has(g.vendor);
          return (
            <details key={g.vendor} open={isOpen} hidden={!any} onToggle={(e) => !q && toggleOpen(g.vendor, (e.currentTarget as HTMLDetailsElement).open)} className="group rounded-xl border border-line bg-white open:border-line-strong">
              <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl px-3.5 py-2.5 hover:bg-mist [&::-webkit-details-marker]:hidden">
                <VendorMark name={g.vendorName} size={30} />
                <span className="font-bold text-navy">{g.vendorName}</span>
                <span className="text-[0.8rem] text-faint">{g.categories.map((c) => c.name).join(", ")}</span>
                {count > 0 && <span className="num ml-auto rounded-full bg-vivo-50 px-2 text-[0.76rem] font-bold text-vivo">{count}</span>}
                <svg className={`${count > 0 ? "" : "ml-auto"} shrink-0 text-muted transition-transform group-open:rotate-180`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <div className="grid gap-4 border-t border-line px-3.5 pb-4 pt-3.5">
                {visible.map((c) => (
                  <div key={c.category} hidden={c.shown.length === 0}>
                    <p className="mb-2 flex items-center gap-2 text-[0.82rem] font-bold text-navy">
                      <CategoryDot category={c.category} />
                      {c.name}
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {c.entries.map((e) => (
                        <label key={e.value} className={`pick ${e.kind === "line" ? "sm:col-span-2 lg:col-span-1" : ""}`} hidden={!c.shown.includes(e)}>
                          <input type="checkbox" name="families" value={e.value} checked={selected.has(e.value)} onChange={() => toggle(e.value)} className="mt-[3px] h-4 w-4 accent-vivo" />
                          <span className="min-w-0">
                            <span className="flex items-center gap-2 text-[0.9rem] font-bold leading-snug text-navy">
                              {e.name}
                              {e.kind === "line" && <span className="rounded bg-plum-50 px-1.5 text-[0.7rem] font-bold text-plum">linha</span>}
                            </span>
                            <span className="mt-0.5 block text-[0.78rem] leading-snug text-muted">{e.kind === "line" ? e.parts.join(", ") : e.description}</span>
                            {e.draft && <span className="mt-1 block text-[0.72rem] text-faint">Catálogo em rascunho</span>}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </details>
          );
        })}
        {q && !groups.some((g) => g.categories.some((c) => c.entries.some((e) => matches(g, e)))) && <p className="rounded-xl border border-dashed border-line-strong px-4 py-5 text-center text-[0.88rem] text-muted">Nada no catálogo com “{query}”. Itens desse produto ainda podem ser importados: vão para revisão manual.</p>}
      </div>
    </fieldset>
  );
}
