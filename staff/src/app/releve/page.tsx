import { redirect } from 'next/navigation';
import { requireStaff } from '@/lib/auth';
import { parseMonth, totals, withBalances } from '@/lib/ledger';
import { loadEntries, loadSummaries } from '@/lib/queries';
import ReportSheet from '@/components/ReportSheet';
import ReportBar from '@/components/ReportBar';

export const metadata = { title: 'Relevé de caisse' };

export default async function Page({ searchParams }: { searchParams: Promise<{ mois?: string }> }) {
  const { supabase, member } = await requireStaff();
  if (member.role === 'owner') redirect('/admin/');
  const month = parseMonth((await searchParams).mois);
  const [entries, summaries] = await Promise.all([loadEntries(supabase, month, member.user_id), loadSummaries(supabase, month)]);
  const opening = summaries.find((s) => s.employee_id === member.user_id)?.opening ?? 0;
  const rows = withBalances(entries, opening);
  return (
    <>
      <ReportBar back={`/?mois=${month}`} base="/releve/" month={month} />
      <ReportSheet name={member.full_name} month={month} rows={rows} t={totals(rows, opening)} />
    </>
  );
}
