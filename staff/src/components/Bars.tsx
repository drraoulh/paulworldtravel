import { categoryById } from '@/lib/categories';
import { fmtF, monthShort } from '@/lib/ledger';

export function CategoryBars({ data, total }: { data: { id: string; total: number; count: number }[]; total: number }) {
  if (!data.length) return <p className="text-sm text-slate">Rien à afficher.</p>;
  return (
    <ul className="space-y-2.5">
      {data.map((d) => (
        <li key={d.id}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span>{categoryById(d.id).label} <span className="text-slate">· {d.count}</span></span>
            <span className="num font-medium">{fmtF(d.total)}</span>
          </div>
          <div className="mt-1 h-1.5 rounded-full bg-rule" role="img" aria-label={`${Math.round((d.total / total) * 100)} %`}>
            <div className="h-full rounded-full bg-ocean" style={{ width: `${Math.max(2, (d.total / total) * 100)}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function MonthlyChart({ series, current }: { series: { month: string; in: number; out: number }[]; current: string }) {
  const max = Math.max(1, ...series.flatMap((s) => [s.in, s.out]));
  return (
    <div className="flex items-end gap-2 overflow-x-auto pb-1" role="img" aria-label="Entrées et sorties par mois">
      {series.map((s) => (
        <div key={s.month} className="flex min-w-14 flex-1 flex-col items-center gap-1">
          <div className="flex h-28 w-full items-end justify-center gap-1">
            <div title={`Entrées ${fmtF(s.in)}`} className="w-4 rounded-t bg-ok/70" style={{ height: `${Math.max(2, (s.in / max) * 100)}%` }} />
            <div title={`Sorties ${fmtF(s.out)}`} className="w-4 rounded-t bg-bad/70" style={{ height: `${Math.max(2, (s.out / max) * 100)}%` }} />
          </div>
          <span className={`text-xs ${s.month === current ? 'font-semibold text-ink' : 'text-slate'}`}>{monthShort(s.month)}</span>
        </div>
      ))}
    </div>
  );
}
