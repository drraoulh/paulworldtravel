import type { SupabaseClient } from '@supabase/supabase-js';
import { type Entry, monthEnd, monthStart, round2, toEntry } from './ledger';

export type Summary = { employee_id: string; opening: number; total_in: number; total_out: number; entries: number; pending: number; flagged: number };

export async function loadSummaries(supabase: SupabaseClient, month: string): Promise<Summary[]> {
  const { data } = await supabase.rpc('staff_month_summary', { p_month: monthStart(month) });
  return ((data ?? []) as Record<string, unknown>[]).map((s) => ({
    employee_id: String(s.employee_id), opening: round2(Number(s.opening)), total_in: round2(Number(s.total_in)), total_out: round2(Number(s.total_out)),
    entries: Number(s.entries), pending: Number(s.pending), flagged: Number(s.flagged),
  }));
}

/** Lignes d'un mois (toutes les caisses visibles par l'utilisateur, ou une seule). */
export async function loadEntries(supabase: SupabaseClient, month: string, employeeId?: string): Promise<Entry[]> {
  let q = supabase.from('staff_entries').select('*').gte('entry_date', monthStart(month)).lt('entry_date', monthEnd(month)).order('entry_date').order('seq', { nullsFirst: false }).order('created_at').limit(5000);
  if (employeeId) q = q.eq('employee_id', employeeId);
  const { data } = await q;
  return (data ?? []).map(toEntry);
}

export async function loadSeries(supabase: SupabaseClient, fromMonth: string) {
  const { data } = await supabase.rpc('staff_monthly_series', { p_from: monthStart(fromMonth) });
  return ((data ?? []) as Record<string, unknown>[]).map((r) => ({ month: String(r.month).slice(0, 7), in: Number(r.total_in), out: Number(r.total_out) }));
}

export async function loadMembers(supabase: SupabaseClient) {
  const { data } = await supabase.from('staff_members').select('user_id, full_name, email, role, active, login_name').order('full_name');
  return (data ?? []) as { user_id: string; full_name: string; email: string; role: 'owner' | 'employee'; active: boolean; login_name: string | null }[];
}
