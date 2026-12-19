import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { createClient as createAnonClient } from '@supabase/supabase-js';
import { modules as defaults, type Module } from '@/content/parcours';
import { SUPABASE_KEY, SUPABASE_URL, supabaseConfigured } from '@/lib/supabase/config';
import { validateLesson, lessonKeyValid } from '@/lib/admin/lesson-validation';
export type Publication = { id: string; content: unknown; revision: number; archived: boolean; published_at: string };
/** Only the published table is read here. Drafts never enter a learner response. */
export const LESSONS_TAG = 'lessons';
type Row = { id: string; content: unknown; archived: boolean };
/** Publications are public (anon read policy), so they are read without the visitor's cookies
 *  and cached across requests: pages stay static. Publishing a lesson revalidates the tag. */
const publishedRows = unstable_cache(async (): Promise<Row[] | null> => {
  const supabase = createAnonClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await supabase.from('lesson_publications').select('id,content,archived').limit(1000);
  if (error) { console.error('Published lessons unavailable:', error.code); throw new Error('lessons unavailable'); }
  return (data ?? []) as Row[];
}, ['lesson-publications'], { revalidate: 300, tags: [LESSONS_TAG] });
export const publishedModules = cache(async (): Promise<Module[]> => {
  if (!supabaseConfigured) return defaults;
  const data = await publishedRows().catch(() => null);
  if (!data) return defaults;
  return defaults.map((m) => {
    const lessons = new Map(m.lessons.map((l) => [l.slug, l]));
    for (const row of data) {
      if (!lessonKeyValid(row.id) || !row.id.startsWith(`${m.id}/`)) continue;
      const slug = row.id.slice(m.id.length + 1);
      if (row.archived) { lessons.delete(slug); continue; }
      const checked = validateLesson(row.content);
      if (checked.lesson && checked.lesson.slug === slug) lessons.set(slug, checked.lesson);
    }
    return { ...m, lessons: [...lessons.values()] };
  });
});
export async function publishedLesson(moduleSlug: string, slug: string) {
  const trainingModule = (await publishedModules()).find((m) => m.slug === moduleSlug);
  const index = trainingModule?.lessons.findIndex((l) => l.slug === slug) ?? -1;
  return trainingModule && index >= 0 ? { module: trainingModule, lesson: trainingModule.lessons[index], index } : null;
}
