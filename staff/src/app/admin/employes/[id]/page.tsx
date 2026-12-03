import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireOwner } from '@/lib/auth';
import { entryAlerts } from '@/lib/alerts';
import { byCategory, monthLabel, parseMonth, totals, withBalances } from '@/lib/ledger';
import { loadEntries, loadSummaries } from '@/lib/queries';
import { verifyMonth } from '@/app/actions';
import Shell from '@/components/Shell';
import MonthNav from '@/components/MonthNav';
import Summary from '@/components/Summary';
import LedgerList from '@/components/LedgerList';
import EntryForm from '@/components/EntryForm';
import { CategoryBars } from '@/components/Bars';

export const metadata = { title: 'Caisse d’un employé' };

export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ mois?: string }> }) {
  const { id } = await params;
  const { supabase, member } = await requireOwner();
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const month = parseMonth((await searchParams).mois);
  const { data: emp } = await supabase.from('staff_members').select('user_id, full_name, email, active').eq('user_id', id).maybeSingle();
  if (!emp) notFound();
  const [entries, summaries] = await Promise.all([loadEntries(supabase, month, id), loadSummaries(supabase, month)]);
  const opening = summaries.find((s) => s.employee_id === id)?.opening ?? 0;
  const rows = withBalances(entries, opening);
  const t = totals(rows, opening);
  const alerts = entryAlerts(rows);
  const pending = rows.filter((r) => r.status === 'pending').length;
  const cats = byCategory(rows.filter((r) => r.categoryId !== 'versement'));

  return (
    <Shell member={member}>
      <Link href={`/admin/?mois=${month}`} className="no-print link-back">← Tableau de bord</Link>
      <div className="mb-5 mt-2 flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-2xl font-semibold tracking-tight text-night">TABLEAU DE BORD DE SUIVI DE CAISSE</h1>
          <p className="text-sm text-slate">Émetteur : <strong className="text-ink">{emp.full_name}</strong> · {monthLabel(month)}</p></div>
        <MonthNav base={`/admin/employes/${id}/`} month={month} />
      </div>
      <Summary t={t} />
      <div className="no-print mt-4 flex flex-wrap items-center gap-2">
        {pending > 0 && (
          <form action={verifyMonth}><input type="hidden" name="employee_id" value={id} /><input type="hidden" name="month" value={month} />
            <button className="btn">Valider les {pending} ligne{pending > 1 ? 's' : ''} à vérifier</button></form>
        )}
        <a href={`/admin/export/?mois=${month}&employe=${id}`} className="btn btn-quiet">Exporter (Excel)</a>
        <Link href={`/admin/employes/${id}/releve/?mois=${month}`} className="btn btn-quiet">Relevé PDF</Link>
      </div>
      <div className="mt-6"><LedgerList rows={rows} mode="owner" alerts={alerts} /></div>
      <div className="no-print mt-8 grid gap-8 lg:grid-cols-2">
        <section className="min-w-0"><h2 className="mb-3 font-semibold">Dépenses par catégorie <span className="font-normal text-slate">· hors dépôts</span></h2>
          <div className="rounded-lg border border-rule bg-surface p-4"><CategoryBars data={cats} total={cats.reduce((a, c) => a + c.total, 0) || 1} /></div></section>
        <section className="min-w-0"><h2 className="mb-3 font-semibold">Ajouter une ligne à sa place</h2>
          <EntryForm employeeId={id} /></section>
      </div>
    </Shell>
  );
}
