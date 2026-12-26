import { redirect } from 'next/navigation';
import { COURS, UNITS } from '@/content/cours';
import { createClient } from '@/lib/supabase/server';

/**
 * The signed-in teacher, or a redirect: to the login page when signed out,
 * to the student space for an account that is not a trainer or an admin.
 */
export async function teacher(next = '/enseignant/') {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/connexion/?suite=${encodeURIComponent(next)}`);
  const { data: staff } = await supabase.rpc('is_staff');
  if (staff !== true) redirect('/espace/');
  return { supabase, user };
}

/** Whether the visitor is a teacher, without redirecting (for links to the teacher space). */
export async function isTeacher() {
  const supabase = await createClient();
  const { data } = await supabase.rpc('is_staff');
  return data === true;
}

export type Student = { id: string; first_name: string | null; last_name: string | null; phone: string | null; city: string | null; target_level: string | null };
export type ProgressRow = { user_id: string; level: string; lesson: string; last_seen: string; score: number | null; completed_at: string | null };

export const fullName = (s: Pick<Student, 'first_name' | 'last_name'> | undefined) => `${s?.first_name ?? ''} ${s?.last_name ?? ''}`.trim() || 'Élève sans nom';

/** A student's standing in one level: lessons validated, average test score, next step and unit. */
export function standing(level: string, rows: ProgressRow[]) {
  const fiches = COURS[level as keyof typeof COURS] ?? [];
  const mine = rows.filter((r) => r.level === level);
  const done = new Set(mine.filter((r) => r.completed_at).map((r) => r.lesson));
  const scored = mine.filter((r) => r.score != null);
  const avg = scored.length ? Math.round(scored.reduce((n, r) => n + (r.score ?? 0), 0) / scored.length) : null;
  const next = fiches.find((f) => !done.has(f.slug));
  const unit = next ? UNITS[level as keyof typeof UNITS]?.find((u) => u.bilan === next.slug || u.lessons.includes(next.slug)) : undefined;
  const last = mine.reduce<string | null>((m, r) => (!m || r.last_seen > m ? r.last_seen : m), null);
  return { total: fiches.length, done: fiches.filter((f) => done.has(f.slug)).length, doneSet: done, avg, next, unit, last };
}

export const shortDate = (iso: string | null, withTime = false) =>
  iso ? new Date(iso).toLocaleDateString('fr-FR', { timeZone: 'Africa/Douala', day: 'numeric', month: 'short', ...(withTime ? { hour: '2-digit', minute: '2-digit' } : { year: 'numeric' }) }) : '—';
