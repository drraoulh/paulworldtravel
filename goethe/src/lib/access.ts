import { CONTENT_OPEN, type Level } from '@/content/goethe';
import { createClient } from '@/lib/supabase/server';

/** Signed-in user and whether they may read a level's course content. */
export async function contentAccess(code: Level['code']) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { user: null, allowed: false, preview: false };
  if (CONTENT_OPEN[code]) return { user, allowed: true, preview: false };
  const { data: staff } = await supabase.rpc('is_staff');
  return { user, allowed: staff === true, preview: staff === true };
}
