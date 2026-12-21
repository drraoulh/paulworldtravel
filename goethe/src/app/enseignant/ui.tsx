import type { ReactNode } from 'react';

export const field = 'mt-1 w-full rounded-lg border border-rule bg-white px-3 py-2.5 text-sm text-navy focus:border-navy focus:outline-none';
export const primary = 'inline-flex items-center justify-center rounded-full bg-green px-5 py-2.5 text-sm font-bold text-navy-deep hover:bg-green-hover';
export const quiet = 'rounded-full border border-rule px-3 py-1.5 text-xs font-semibold text-slate hover:border-navy hover:text-navy';

export function Panel({ title, action, children, className = '' }: { title: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-3xl bg-white p-6 shadow-[0_1px_2px_rgba(36,53,107,0.06)] ${className}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-navy-deep">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-2xl border-2 border-dashed border-rule p-4 text-sm text-slate">{children}</p>;
}

export function Meter({ pct }: { pct: number }) {
  return <span className="block h-2 w-full overflow-hidden rounded-full bg-mist-strong"><span className="block h-full rounded-full bg-green" style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} /></span>;
}

/** Score badge: green from the 60 % pass mark, orange below. */
export function Score({ value }: { value: number | null }) {
  if (value == null) return <span className="text-slate">—</span>;
  return <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${value >= 60 ? 'bg-green/25 text-green-ink' : 'bg-orange-100 text-orange-700'}`}>{value} %</span>;
}
