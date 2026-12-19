import { CONTENT_OPEN, OPEN_BY_LINK, type Level } from '@/content/goethe';
import { createClient } from '@/lib/supabase/server';

/**
 * Whether a visitor may read a level's course content.
 * An account is required (OPEN_BY_LINK false): login means the visitor must sign in first.
 * preview: show the "being proofread" banner.
 */
export async function contentAccess(code: Level['code']) {
  if (OPEN_BY_LINK) return { login: false, allowed: true, preview: !CONTENT_OPEN[code] };
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { login: true, allowed: false, preview: false };
  // Every signed-in student reads every level; until a level is proofread it shows the review banner.
  return { login: false, allowed: true, preview: !CONTENT_OPEN[code] };
}

/**
 * The lessons this student has validated in a level, for the step-by-step path.
 * null means no gating: open-by-link mode, signed out, or the progress table is unreachable.
 * Staff are never gated, so trainers can read any lesson.
 */
export async function lessonProgress(level: string): Promise<{ done: Set<string>; staff: boolean } | null> {
  if (OPEN_BY_LINK) return null;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const [rows, staff] = await Promise.all([
    supabase.from('goethe_progress').select('lesson').eq('user_id', user.id).eq('level', level).not('completed_at', 'is', null),
    supabase.rpc('is_staff'),
  ]);
  if (rows.error) return null;
  return { done: new Set(rows.data.map((r: { lesson: string }) => r.lesson)), staff: staff.data === true };
}

/** Whether lesson `index` is open: the first one always, then each one once the previous is validated. */
export function lessonOpen(progress: Awaited<ReturnType<typeof lessonProgress>>, slugs: string[], index: number) {
  return !progress || progress.staff || index === 0 || progress.done.has(slugs[index - 1]);
}
