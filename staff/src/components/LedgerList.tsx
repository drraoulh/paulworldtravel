import Link from 'next/link';
import { deleteEntry, setStatus } from '@/app/actions';
import { categoryById } from '@/lib/categories';
import { fmt, fmtDate, type Row } from '@/lib/ledger';
import type { Alert } from '@/lib/alerts';
import StatusPill from './StatusPill';
import ConfirmButton from './ConfirmButton';

const ALERT_CLS = { high: 'text-bad', medium: 'text-warn', low: 'text-slate' } as const;

/** Une ligne = une opération du cahier de caisse (date, libellé, entrée, sortie, solde). */
export default function LedgerList({ rows, mode, alerts }: { rows: Row[]; mode: 'employee' | 'owner'; alerts?: Map<string, Alert[]> }) {
  if (!rows.length) return <p className="rounded-lg border border-dashed border-rule bg-surface p-6 text-center text-slate">Aucune ligne ce mois-ci.</p>;
  return (
    <div className="print-card overflow-hidden rounded-lg border border-rule bg-surface">
      <div className="hidden grid-cols-[6rem_1fr_7rem_7rem_8rem] gap-3 border-b border-rule bg-paper px-4 py-2 text-xs font-medium text-slate md:grid">
        <span>Date</span><span>Libellé</span><span className="text-right">Entrée</span><span className="text-right">Sortie</span><span className="text-right">Solde</span>
      </div>
      <ul className="divide-y divide-rule">
        {rows.map((r) => {
          const editable = r.status !== 'verified';
          const al = alerts?.get(r.id) ?? [];
          return (
            <li key={r.id} className="px-4 py-3">
              <div className="grid grid-cols-[1fr_auto] items-start gap-x-3 gap-y-1 md:grid-cols-[6rem_1fr_7rem_7rem_8rem]">
                <span className="num col-span-2 text-xs text-slate md:col-span-1 md:text-sm md:text-ink">{fmtDate(r.entry_date)}</span>
                <div className="min-w-0 md:col-start-2">
                  <p className="break-words font-medium">{r.label}</p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate">
                    <span>{categoryById(r.categoryId).label}</span>
                    <StatusPill status={r.status} />
                  </p>
                </div>
                <span className={`num text-right font-semibold md:col-start-3 ${r.amount_in ? 'text-ok' : 'hidden md:block md:text-slate/40'}`}>{r.amount_in ? `+${fmt(r.amount_in)}` : ''}</span>
                <span className={`num text-right font-semibold md:col-start-4 ${r.amount_out ? 'text-bad' : 'hidden md:block'}`}>{r.amount_out ? `−${fmt(r.amount_out)}` : ''}</span>
                <span className={`num col-span-2 text-right text-xs md:col-span-1 md:col-start-5 md:text-sm ${r.balance < 0 ? 'font-semibold text-bad' : 'text-slate'}`}>
                  <span className="md:hidden">Solde </span>{fmt(r.balance)}
                </span>
              </div>
              {r.boss_note && <p className="mt-2 rounded bg-bad-bg px-2.5 py-1.5 text-sm text-bad">Patron : {r.boss_note}</p>}
              {al.length > 0 && (
                <ul className="mt-1.5 space-y-0.5 text-xs">
                  {al.map((a, i) => <li key={i} className={ALERT_CLS[a.level]}>▲ {a.text}</li>)}
                </ul>
              )}
              {mode === 'employee' && editable && (
                <div className="no-print mt-2 flex items-center gap-3 text-sm">
                  <Link href={`/entree/${r.id}/`} className="text-ocean underline underline-offset-2">Corriger</Link>
                  <form action={deleteEntry}><input type="hidden" name="id" value={r.id} /><ConfirmButton message="Supprimer cette ligne ?" className="text-bad underline underline-offset-2">Supprimer</ConfirmButton></form>
                </div>
              )}
              {mode === 'owner' && (
                <div className="no-print mt-2 flex flex-wrap items-center gap-2">
                  {r.status !== 'verified' && (
                    <form action={setStatus}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="status" value="verified" /><button className="btn btn-sm">Valider</button></form>
                  )}
                  {r.status === 'verified' && (
                    <form action={setStatus}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="status" value="pending" /><button className="btn btn-quiet btn-sm">Annuler la validation</button></form>
                  )}
                  <details className="group">
                    <summary className="btn btn-quiet btn-sm cursor-pointer list-none">{r.status === 'flagged' ? 'Modifier le signalement' : 'Signaler'}</summary>
                    <form action={setStatus} className="mt-2 flex flex-wrap gap-2">
                      <input type="hidden" name="id" value={r.id} /><input type="hidden" name="status" value="flagged" />
                      <input name="note" required maxLength={500} defaultValue={r.boss_note ?? ''} placeholder="Question pour l’employé" className="field !min-h-9 w-64 !py-1.5 text-sm" />
                      <button className="btn btn-sm">Signaler</button>
                    </form>
                  </details>
                  <Link href={`/entree/${r.id}/`} className="text-sm text-ocean underline underline-offset-2">Corriger</Link>
                  <form action={deleteEntry} className="ml-auto"><input type="hidden" name="id" value={r.id} /><ConfirmButton message="Supprimer cette ligne ?" className="btn btn-quiet btn-sm btn-danger">Supprimer</ConfirmButton></form>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
