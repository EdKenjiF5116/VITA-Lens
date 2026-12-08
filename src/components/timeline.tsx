import Link from "next/link";
import type { Severity } from "@/domain/types";
import { addDays, addMonths, daysBetween, formatDate } from "@/lib/dates";
import { SEVERITY_STYLE, SeverityGlyph } from "./ui";

export interface TimelineEntry {
  id: string;
  name: string;
  clientName: string;
  renewalDate: string | null;
  /** Pior severidade aberta na análise. */
  severity: Severity;
  critical: number;
}

const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const LANE = 80;
const LABEL_SPAN = 23; // largura aproximada do rótulo, em % da régua

/**
 * Régua de renovações: os próximos 12 meses com cada análise no dia em que vence.
 * A faixa clara marca os 90 dias em que a proposta precisa estar pronta.
 */
export function RenewalTimeline({ entries, today }: { entries: TimelineEntry[]; today: string }) {
  const start = `${today.slice(0, 7)}-01`;
  const end = addMonths(start, 12);
  const span = daysBetween(start, end);
  const pos = (d: string) => Math.min(100, Math.max(0, (daysBetween(start, d) / span) * 100));

  const dated = entries.filter((e) => e.renewalDate).sort((a, b) => a.renewalDate!.localeCompare(b.renewalDate!));
  const later = dated.filter((e) => e.renewalDate! >= end);
  const undated = entries.filter((e) => !e.renewalDate);
  const shown = dated.filter((e) => e.renewalDate! < end);

  // Distribui em faixas para os rótulos não se sobreporem.
  const laneEnd: number[] = [];
  const placed = shown.map((e) => {
    const x = e.renewalDate! < start ? 0 : pos(e.renewalDate!);
    let lane = laneEnd.findIndex((endX) => x >= endX);
    if (lane === -1) lane = laneEnd.length;
    laneEnd[lane] = x + LABEL_SPAN;
    return { ...e, x, lane, flip: x > 100 - LABEL_SPAN };
  });
  const lanes = Math.max(1, laneEnd.length);
  const todayX = pos(today);
  const windowEnd = pos(addDays(today, 90));
  const months = Array.from({ length: 12 }, (_, i) => addMonths(start, i));

  return (
    <div className="overflow-x-auto">
      <div className="relative min-w-[760px]" style={{ height: 44 + lanes * LANE + 12 }}>
        {/* janela de 90 dias */}
        <div className="absolute bottom-0 top-7 rounded-md bg-plum-50" style={{ left: `${todayX}%`, width: `${windowEnd - todayX}%` }} aria-hidden />
        <span className="absolute bottom-1 text-[0.72rem] font-semibold text-vivo" style={{ left: `calc(${todayX}% + 8px)` }}>
          Próximos 90 dias
        </span>

        {/* meses */}
        {months.map((m, i) => {
          const x = pos(m);
          const mo = Number(m.slice(5, 7)) - 1;
          return (
            <div key={m} className="absolute top-0 bottom-0" style={{ left: `${x}%` }} aria-hidden>
              <span className={`absolute top-0 whitespace-nowrap pl-1.5 text-[0.76rem] ${mo === 0 || i === 0 ? "font-bold text-navy" : "text-muted"}`}>
                {MONTHS[mo]}
                {(mo === 0 || i === 0) && ` ${m.slice(0, 4)}`}
              </span>
              <span className="absolute top-6 bottom-0 w-px bg-line" />
            </div>
          );
        })}
        <div className="absolute left-0 right-0 top-7 h-px bg-line-strong" aria-hidden />

        {/* hoje */}
        <div className="absolute top-5 bottom-0 w-[2px] rounded-full bg-helio" style={{ left: `${todayX}%` }} aria-hidden>
          <span className="absolute -top-1 left-1.5 rounded bg-helio px-1 text-[0.68rem] font-bold leading-4 text-white">hoje</span>
        </div>

        {/* análises */}
        <ol className="contents">
          {placed.map((e) => {
            const days = daysBetween(today, e.renewalDate!);
            const s = SEVERITY_STYLE[e.severity];
            const top = 40 + e.lane * LANE;
            return (
              <li key={e.id} className="absolute" style={{ left: `${e.x}%`, top }}>
                <span className="absolute left-[-1px] z-[1] w-[2px] bg-navy/20" style={{ top: 28 - top, height: top - 28 }} aria-hidden />
                <Link
                  href={`/app/analyses/${e.id}`}
                  className={`group absolute top-0 z-[2] block w-[14rem] rounded-lg border border-line bg-white px-2.5 py-1.5 shadow-[0_1px_2px_rgb(3_26_52/0.06)] hover:border-vivo ${e.flip ? "right-0" : "left-0"}`}
                  style={{ transform: e.flip ? "translateX(1px)" : "translateX(-1px)" }}
                >
                  <span className={`flex items-center gap-1.5 text-[0.82rem] font-bold leading-tight text-navy group-hover:text-vivo`}>
                    <span className={s.fg}>
                      <SeverityGlyph severity={e.severity} />
                    </span>
                    <span className="truncate">{e.name}</span>
                  </span>
                  <span className="mt-0.5 block truncate text-[0.74rem] text-muted">{e.clientName}</span>
                  <span className={`num block text-[0.74rem] font-semibold ${days < 0 ? "text-crit" : days <= 90 ? "text-warn" : "text-navy"}`}>
                    {formatDate(e.renewalDate)}, {days < 0 ? `vencida há ${-days} dias` : `em ${days} dias`}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
      {(later.length > 0 || undated.length > 0) && (
        <p className="mt-3 text-[0.8rem] text-muted">
          {later.length > 0 && `${later.length} ${later.length > 1 ? "análises vencem" : "análise vence"} depois de ${MONTHS[Number(end.slice(5, 7)) - 1]} ${end.slice(0, 4)}. `}
          {undated.length > 0 && `${undated.length} sem data de renovação.`}
        </p>
      )}
    </div>
  );
}
