import { notFound } from 'next/navigation';
import Link from 'next/link';
import { requireStaff } from '@/lib/auth';
import { toEntry } from '@/lib/ledger';
import Shell from '@/components/Shell';
import EntryForm from '@/components/EntryForm';

export const metadata = { title: 'Corriger une ligne' };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, member } = await requireStaff();
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data } = await supabase.from('staff_entries').select('*').eq('id', id).maybeSingle();
  if (!data) notFound();
  const e = toEntry(data);
  const back = member.role === 'owner' ? `/admin/employes/${e.employee_id}/?mois=${e.entry_date.slice(0, 7)}` : `/?mois=${e.entry_date.slice(0, 7)}`;
  return (
    <Shell member={member}>
      <Link href={back} className="text-sm text-ocean underline underline-offset-2">← Retour au cahier</Link>
      <h1 className="mb-4 mt-2 text-2xl font-semibold tracking-tight text-night">Corriger une ligne</h1>
      <div className="max-w-md">
        <EntryForm initial={{ id: e.id, date: e.entry_date, label: e.label, kind: e.amount_in > 0 ? 'in' : 'out', amount: e.amount_in || e.amount_out, category: e.category }} />
      </div>
    </Shell>
  );
}
