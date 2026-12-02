import { redirect } from 'next/navigation';
import { requireStaff } from '@/lib/auth';
import { entryAlerts } from '@/lib/alerts';
import { parseMonth, today, totals, withBalances } from '@/lib/ledger';
import { loadEntries, loadSummaries } from '@/lib/queries';
import Shell from '@/components/Shell';
import MonthNav from '@/components/MonthNav';
import Summary from '@/components/Summary';
import EntryForm from '@/components/EntryForm';
import LedgerList from '@/components/LedgerList';

export const metadata = { title: 'Ma caisse' };

export default async function Page({ searchParams }: { searchParams: Promise<{ mois?: string }> }) {
  const { supabase, member } = await requireStaff();
  if (member.role === 'owner') redirect('/admin/');
  const month = parseMonth((await searchParams).mois);
  const [entries, summaries] = await Promise.all([loadEntries(supabase, month, member.user_id), loadSummaries(supabase, month)]);
  const opening = summaries.find((s) => s.employee_id === member.user_id)?.opening ?? 0;
  const rows = withBalances(entries, opening);
  const t = totals(rows, opening);
  const pending = rows.filter((r) => r.status === 'flagged').length;
  // L'employé voit les signalements du patron, pas les alertes automatiques internes.
  const mine = new Map([...entryAlerts(rows)].map(([k, v]) => [k, v.filter((a) => a.level === 'high')]));

  return (
    <Shell member={member}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-2xl font-semibold tracking-tight text-night">Ma caisse</h1>
          <p className="text-sm text-slate">Notez chaque entrée et chaque sortie le jour même : le solde se calcule tout seul.</p></div>
        <MonthNav base="/" month={month} />
      </div>
      <Summary t={t} />
      {pending > 0 && <p role="status" className="mt-3 rounded-lg bg-bad-bg px-3 py-2 text-sm font-medium text-bad">{pending} ligne{pending > 1 ? 's' : ''} signalée{pending > 1 ? 's' : ''} par la direction : voir les messages ci-dessous.</p>}
      <div className="mt-6 grid gap-6 lg:grid-cols-[22rem_1fr]">
        <section aria-labelledby="add"><h2 id="add" className="mb-2 font-semibold">Nouvelle ligne</h2><EntryForm /></section>
        <section aria-labelledby="book"><h2 id="book" className="mb-2 font-semibold">Cahier du mois <span className="font-normal text-slate">· {rows.length} ligne{rows.length > 1 ? 's' : ''}</span></h2>
          <LedgerList rows={[...rows].reverse()} mode="employee" alerts={mine} />
          <p className="mt-2 text-xs text-slate">Une ligne peut être corrigée ou supprimée pendant 24 h, tant que la direction ne l’a pas vérifiée. Au-delà, demandez-lui. Nous sommes le {today().split('-').reverse().join('.')}.</p>
        </section>
      </div>
    </Shell>
  );
}
