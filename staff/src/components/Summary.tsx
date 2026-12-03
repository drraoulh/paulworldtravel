import { fmtF, type Totals } from '@/lib/ledger';

export default function Summary({ t, extra }: { t: Totals; extra?: React.ReactNode }) {
  const cells = [
    { label: 'Solde au début du mois', value: t.opening, tone: '' },
    { label: 'Entrées', value: t.in, tone: 'text-ok' },
    { label: 'Sorties', value: t.out, tone: 'text-bad' },
    { label: 'Solde en caisse', value: t.closing, tone: t.closing < 0 ? 'text-bad' : '' },
  ];
  return (
    <div>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-rule bg-rule md:grid-cols-4">
        {cells.map((c) => (
          <div key={c.label} className="bg-surface px-3 py-3 sm:px-4">
            <dt className="text-xs text-slate">{c.label}</dt>
            <dd className={`num mt-0.5 whitespace-nowrap text-[17px] font-semibold sm:text-xl ${c.tone}`}>{fmtF(c.value)}</dd>
          </div>
        ))}
      </dl>
      {extra}
    </div>
  );
}
