import { notFound } from 'next/navigation';
import { requireOwner } from '@/lib/auth';
import { parseMonth, totals, withBalances } from '@/lib/ledger';
import { loadEntries, loadSummaries } from '@/lib/queries';
import ReportSheet from '@/components/ReportSheet';
import ReportBar from '@/components/ReportBar';

export const metadata = { title: 'Relevé de caisse' };

export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ mois?: string }> }) {
  const { id } = await params;
  const { supabase } = await requireOwner();
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const month = parseMonth((await searchParams).mois);
  const { data: emp } = await supabase.from('staff_members').select('full_name').eq('user_id', id).maybeSingle();
  if (!emp) notFound();
  const [entries, summaries] = await Promise.all([loadEntries(supabase, month, id), loadSummaries(supabase, month)]);
  const opening = summaries.find((s) => s.employee_id === id)?.opening ?? 0;
  const rows = withBalances(entries, opening);
  return (
    <>
      <ReportBar back={`/admin/employes/${id}/?mois=${month}`} base={`/admin/employes/${id}/releve/`} month={month} />
      <ReportSheet name={emp.full_name} month={month} rows={rows} t={totals(rows, opening)} />
    </>
  );
}
