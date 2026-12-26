'use client';

import { getSupabase } from '@/lib/supabase/client';

/**
 * Student-space writes from the browser. Each call is best effort: when the visitor is
 * signed out or the tables are missing, nothing is saved and the page keeps working.
 */
async function me() {
  const supabase = getSupabase();
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data.user ? { supabase, id: data.user.id } : null;
}

/** Marks the lesson as last seen and counts today as a study day. */
export async function touchLesson(level: string, lesson: string) {
  const s = await me();
  if (!s) return;
  const now = new Date().toISOString();
  await s.supabase.from('italiano_progress').upsert({ user_id: s.id, level, lesson, last_seen: now }, { onConflict: 'user_id,level,lesson', ignoreDuplicates: false });
  await studyDay();
}

export async function studyDay() {
  const s = await me();
  if (!s) return;
  const day = new Date().toLocaleDateString('en-CA');
  await s.supabase.from('italiano_activity').upsert({ user_id: s.id, day }, { onConflict: 'user_id,day', ignoreDuplicates: true });
}

import { LESSON_PASS } from '@/lib/pass';
export { LESSON_PASS };

/** Records the end-of-lesson test; the lesson is completed when the score reaches the pass mark. */
export async function finishLesson(level: string, lesson: string, score: number) {
  const s = await me();
  if (!s) return;
  const { data } = await s.supabase.from('italiano_progress').select('score, completed_at').eq('user_id', s.id).eq('level', level).eq('lesson', lesson).maybeSingle();
  const best = Math.max(score, data?.score ?? 0);
  const completed_at = data?.completed_at ?? (score >= LESSON_PASS ? new Date().toISOString() : null);
  await s.supabase.from('italiano_progress').upsert({ user_id: s.id, level, lesson, score: best, completed_at, last_seen: new Date().toISOString() }, { onConflict: 'user_id,level,lesson' });
}

export async function saveExamResult(level: string, module: string, points: number, max: number) {
  const s = await me();
  if (!s) return;
  await s.supabase.from('italiano_exam_results').insert({ user_id: s.id, level, module, points: Math.round(points * 10) / 10, max });
  await studyDay();
}

export type FavKind = 'lesson' | 'word';

/** The refs this student saved for a level, or null when signed out. */
export async function loadFavorites(kind: FavKind, level: string): Promise<Set<string> | null> {
  const s = await me();
  if (!s) return null;
  const { data } = await s.supabase.from('italiano_favorites').select('ref').eq('user_id', s.id).eq('kind', kind).eq('level', level);
  return new Set((data ?? []).map((r: { ref: string }) => r.ref));
}

/** Saves or removes a favourite; returns the new state, or null when it could not be saved. */
export async function setFavorite(kind: FavKind, level: string, ref: string, label: string, on: boolean): Promise<boolean | null> {
  const s = await me();
  if (!s) return null;
  const q = on
    ? s.supabase.from('italiano_favorites').upsert({ user_id: s.id, kind, level, ref, label }, { onConflict: 'user_id,kind,level,ref', ignoreDuplicates: true })
    : s.supabase.from('italiano_favorites').delete().eq('user_id', s.id).eq('kind', kind).eq('level', level).eq('ref', ref);
  const { error } = await q;
  return error ? null : on;
}

/** Sends a written text to the teachers for correction. Returns false when it could not be saved. */
export async function sendWriting(w: { level: string; source: 'exercice' | 'examen'; ref: string; title: string; prompt: string; content: string }) {
  const s = await me();
  if (!s) return false;
  const content = w.content.trim().slice(0, 8000);
  const { error } = await s.supabase.from('italiano_writings').insert({
    user_id: s.id, level: w.level, source: w.source, ref: w.ref.slice(0, 120), title: w.title.slice(0, 200),
    prompt: w.prompt.slice(0, 3000), content, word_count: content.split(/\s+/).filter(Boolean).length,
  });
  if (!error) await studyDay();
  return !error;
}
