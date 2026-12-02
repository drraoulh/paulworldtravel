import { fmt, fmtDate, monthLabel, today, type Row, type Totals } from '@/lib/ledger';

/** Relevé de caisse imprimable : un tableau clair, une ligne par opération, solde en caisse après chacune. */
export default function ReportSheet({ name, month, rows, t }: { name: string; month: string; rows: Row[]; t: Totals }) {
  const verified = rows.filter((r) => r.status === 'verified').length;
  return (
    <article className="report mx-auto max-w-4xl bg-white p-6 text-ink print:max-w-none print:p-0">
      <div className="flex items-center gap-4 border-b-2 border-night pb-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo.png" alt="Paul World Travel" width={800} height={607} className="h-16 w-auto" />
        <div className="flex-1">
          <h1 className="text-xl font-bold uppercase tracking-wide text-night">État de caisse</h1>
          <p className="text-sm">Émetteur : <strong>{name}</strong></p>
          <p className="text-sm capitalize">Période : <strong>{monthLabel(month)}</strong></p>
        </div>
        <p className="self-start text-right text-xs text-slate">Édité le {fmtDate(today())}</p>
      </div>

      <table className="report-table mt-4 w-full border-collapse text-[13px]">
        <thead>
          <tr className="bg-night text-white">
            <th className="w-[5.5rem] px-2 py-2 text-left font-semibold">Date</th>
            <th className="px-2 py-2 text-left font-semibold">Libellé</th>
            <th className="w-24 px-2 py-2 text-right font-semibold">Entrée</th>
            <th className="w-24 px-2 py-2 text-right font-semibold">Sortie</th>
            <th className="w-28 px-2 py-2 text-right font-semibold">Solde en caisse</th>
            <th className="w-8 px-1 py-2 text-center font-semibold" title="Vérifiée par la direction">Vér.</th>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-[#e8f0fd] font-semibold">
            <td className="border border-rule px-2 py-1.5" />
            <td className="border border-rule px-2 py-1.5">SOLDE AU DÉBUT DU MOIS (report)</td>
            <td className="border border-rule" /><td className="border border-rule" />
            <td className={`num border border-rule px-2 py-1.5 text-right ${t.opening < 0 ? 'text-bad' : ''}`}>{fmt(t.opening)}</td>
            <td className="border border-rule" />
          </tr>
          {rows.map((r, i) => (
            <tr key={r.id} className={i % 2 ? 'bg-[#f6f8fb]' : ''}>
              <td className="num whitespace-nowrap border border-rule px-2 py-1.5">{fmtDate(r.entry_date).slice(0, 5).replace('.', '/')}</td>
              <td className="border border-rule px-2 py-1.5">
                <span className="break-words">{r.label}</span>
              </td>
              <td className="num border border-rule px-2 py-1.5 text-right font-medium text-ok">{r.amount_in ? fmt(r.amount_in) : ''}</td>
              <td className="num border border-rule px-2 py-1.5 text-right font-medium text-bad">{r.amount_out ? fmt(r.amount_out) : ''}</td>
              <td className={`num border border-rule px-2 py-1.5 text-right font-semibold ${r.balance < 0 ? 'text-bad' : ''}`}>{fmt(r.balance)}</td>
              <td className="border border-rule px-1 py-1.5 text-center text-ok">{r.status === 'verified' ? '✓' : ''}</td>
            </tr>
          ))}
          {rows.length === 0 && <tr><td colSpan={6} className="border border-rule px-2 py-6 text-center text-slate">Aucune opération ce mois-ci.</td></tr>}
        </tbody>
        <tfoot>
          <tr className="bg-night font-bold text-white">
            <td className="px-2 py-2" colSpan={2}>TOTAUX DU MOIS</td>
            <td className="num px-2 py-2 text-right">{fmt(t.in)}</td>
            <td className="num px-2 py-2 text-right">{fmt(t.out)}</td>
            <td className="num px-2 py-2 text-right">{fmt(t.closing)}</td>
            <td />
          </tr>
        </tfoot>
      </table>

      <section className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded border border-rule bg-rule text-sm sm:grid-cols-4 print:grid-cols-4" style={{ breakInside: 'avoid' }}>
        {[['Début du mois', t.opening], ['Total des entrées', t.in], ['Total des sorties', t.out], ['SOLDE EN CAISSE', t.closing]].map(([label, v], i) => (
          <div key={String(label)} className={`bg-white px-3 py-2 ${i === 3 ? 'font-bold' : ''}`}>
            <p className="text-[11px] text-slate">{label}</p>
            <p className={`num text-base ${Number(v) < 0 ? 'text-bad' : ''}`}>{fmt(Number(v))} F</p>
          </div>
        ))}
      </section>
      <p className="mt-2 text-[11px] text-slate">
        {rows.length} opération{rows.length > 1 ? 's' : ''} · {verified} vérifiée{verified > 1 ? 's' : ''} par la direction (✓). Montants en FCFA.
      </p>

      <footer className="mt-8 grid grid-cols-2 gap-10 text-sm" style={{ breakInside: 'avoid' }}>
        <div><p>Signature de l’émetteur</p><div className="mt-10 border-b border-ink" /></div>
        <div><p>Visa de la direction</p><div className="mt-10 border-b border-ink" /></div>
      </footer>
    </article>
  );
}
