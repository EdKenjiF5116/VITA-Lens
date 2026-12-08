import { catalogTree, familyShortName, selectedFromDeclared } from "@/packs";
import { PortfolioPicker, type PickerGroup } from "./picker";

/** Seleção do portfólio esperado: fabricante, área e linha de produto. */
export function FamilyPicker({ selected = [] }: { selected?: string[] }) {
  const groups: PickerGroup[] = catalogTree().map((g) => ({
    vendor: g.vendor,
    vendorName: g.vendorName,
    categories: g.categories.map((c) => ({
      category: c.category,
      name: c.name,
      entries: c.entries.map((e) => ({
        value: e.value,
        name: e.kind === "line" ? e.name : familyShortName(e.families[0], g.vendorName),
        description: e.description,
        kind: e.kind,
        parts: e.kind === "line" ? e.families.map((f) => familyShortName(f, e.name)) : [],
        draft: e.families.every((f) => f.status === "draft"),
      })),
    })),
  }));
  return <PortfolioPicker groups={groups} initial={[...selectedFromDeclared(selected)]} />;
}

export function TermSelect({ value = 36, name = "termMonths" }: { value?: number; name?: string }) {
  return (
    <select name={name} defaultValue={String(value)} className="select">
      {[12, 24, 36, 48, 60].map((m) => (
        <option key={m} value={m}>
          {m} meses
        </option>
      ))}
    </select>
  );
}
