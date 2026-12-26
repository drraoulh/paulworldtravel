'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { LEVELS } from '@/content/cils';
import { COURS } from '@/content/cours';
import { teacher } from '@/lib/teacher';

const text = (f: FormData, k: string, max: number) => String(f.get(k) ?? '').trim().slice(0, max);
const isLevel = (s: string) => LEVELS.some((l) => l.slug === s);

export async function createClass(form: FormData) {
  const { supabase, user } = await teacher();
  const name = text(form, 'name', 80);
  const level = text(form, 'level', 2);
  if (!name || !isLevel(level)) return;
  const [{ data: g }, { data: p }] = await Promise.all([
    supabase.from('italiano_profiles').select('first_name, last_name').eq('id', user.id).maybeSingle(),
    supabase.from('profiles').select('first_name, last_name').eq('id', user.id).maybeSingle(),
  ]);
  const who = g ?? p;
  const teacher_name = `${who?.first_name ?? ''} ${who?.last_name ?? ''}`.trim().slice(0, 80);
  // The code is random: on the rare clash with an existing code, try again.
  for (let i = 0; i < 3; i++) {
    const { data, error } = await supabase.from('italiano_classes').insert({ name, level, teacher_id: user.id, teacher_name }).select('id').single();
    if (!error && data) redirect(`/enseignant/classe/${data.id}/`);
    if (error?.code !== '23505') break;
  }
  revalidatePath('/enseignant/');
}

export async function setArchived(form: FormData) {
  const { supabase } = await teacher();
  const id = text(form, 'id', 40);
  await supabase.from('italiano_classes').update({ archived: form.get('archived') === '1' }).eq('id', id);
  revalidatePath('/enseignant/', 'layout');
}

export async function removeStudent(form: FormData) {
  const { supabase } = await teacher();
  const classId = text(form, 'class', 40);
  await supabase.from('italiano_class_members').delete().eq('class_id', classId).eq('user_id', text(form, 'user', 40));
  revalidatePath(`/enseignant/classe/${classId}/`);
}

export async function addAssignment(form: FormData) {
  const { supabase } = await teacher();
  const classId = text(form, 'class', 40);
  const level = text(form, 'level', 2);
  const lesson = text(form, 'lesson', 80);
  if (!COURS[level as keyof typeof COURS]?.some((f) => f.slug === lesson)) return;
  const due = text(form, 'due', 10);
  await supabase.from('italiano_assignments').upsert(
    { class_id: classId, level, lesson, due_on: /^\d{4}-\d{2}-\d{2}$/.test(due) ? due : null, note: text(form, 'note', 300) || null },
    { onConflict: 'class_id,level,lesson' },
  );
  revalidatePath(`/enseignant/classe/${classId}/`);
}

export async function deleteAssignment(form: FormData) {
  const { supabase } = await teacher();
  const classId = text(form, 'class', 40);
  await supabase.from('italiano_assignments').delete().eq('id', Number(form.get('id'))).eq('class_id', classId);
  revalidatePath(`/enseignant/classe/${classId}/`);
}

export async function gradeWriting(form: FormData) {
  const { supabase, user } = await teacher();
  const id = Number(form.get('id'));
  const score = Math.round(Number(form.get('score')));
  if (!Number.isFinite(id) || !Number.isFinite(score) || score < 0 || score > 100) return;
  await supabase.from('italiano_writings').update({
    teacher_score: score, teacher_comment: text(form, 'comment', 4000) || null,
    status: 'reviewed', reviewed_by: user.id, reviewed_at: new Date().toISOString(),
  }).eq('id', id);
  revalidatePath('/enseignant/', 'layout');
  redirect('/enseignant/corrections/');
}
