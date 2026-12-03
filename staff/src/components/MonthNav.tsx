import Link from 'next/link';
import { monthLabel, shiftMonth, currentMonth } from '@/lib/ledger';

export default function MonthNav({ base, month, extra = '' }: { base: string; month: string; extra?: string }) {
  const href = (m: string) => `${base}?mois=${m}${extra}`;
  const isNow = month === currentMonth();
  return (
    <div className="no-print flex flex-wrap items-center gap-2">
      <Link href={href(shiftMonth(month, -1))} className="btn btn-quiet btn-sm !px-3" aria-label="Mois précédent">←</Link>
      <h2 className="min-w-[9.5rem] flex-1 text-center text-lg font-semibold capitalize sm:flex-none">{monthLabel(month)}</h2>
      <Link href={href(shiftMonth(month, 1))} className="btn btn-quiet btn-sm !px-3" aria-label="Mois suivant">→</Link>
      {!isNow && <Link href={href(currentMonth())} className="link-back whitespace-nowrap">Mois en cours</Link>}
    </div>
  );
}
