import Link from 'next/link';
import type { ReactNode } from 'react';
import Icon from './Icon';

const green = 'inline-flex items-center justify-center gap-2 rounded-full bg-green px-6 py-3 text-sm font-bold text-navy-deep shadow-sm transition hover:bg-green-hover';
const outline = 'inline-flex items-center justify-center gap-2 rounded-full border-2 border-navy px-6 py-2.5 text-sm font-bold text-navy transition hover:bg-navy hover:text-white';

export function GreenLink({ href, children, arrow = false, external = false }: { href: string; children: ReactNode; arrow?: boolean; external?: boolean }) {
  const body = <>{children}{arrow && <Icon name="arrow" className="h-4 w-4" />}</>;
  return external ? <a href={href} target="_blank" rel="noopener noreferrer" className={green}>{body}</a> : <Link href={href} className={green}>{body}</Link>;
}
export function OutlineLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className={outline}>{children}</Link>;
}

/** Small green label above a title: a dot, uppercase letters. */
export function Overline({ children, dot = false }: { children: ReactNode; dot?: boolean }) {
  return <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-green-ink">{dot && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-green text-navy-deep" />}{children}</p>;
}

/** The "at a glance" card: label on the left, value on the right. */
export function GlanceCard({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <aside className="rounded-2xl border border-rule bg-white p-6 shadow-[0_10px_40px_-12px_rgba(36,53,107,0.25)]">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-green-ink">{title}</p>
      <dl className="mt-3 divide-y divide-rule">
        {rows.map(([k, v]) => <div key={k} className="flex items-baseline justify-between gap-6 py-3 text-sm"><dt className="text-slate">{k}</dt><dd className="text-right font-bold text-navy">{v}</dd></div>)}
      </dl>
    </aside>
  );
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}
