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
