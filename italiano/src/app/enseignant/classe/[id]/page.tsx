import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui';
import { LEVELS, MODULES, type ModuleKey } from '@/content/cils';
import { COURS, UNITS } from '@/content/cours';
import { fullName, shortDate, standing, teacher, type ProgressRow, type Student } from '@/lib/teacher';
import { addAssignment, deleteAssignment, removeStudent, setArchived } from '../../actions';
import { Empty, Meter, Panel, Score, field, primary, quiet } from '../../ui';

export const metadata = { title: 'Classe' };

type Assignment = { id: number; level: string; lesson: string; due_on: string | null; note: string | null };
type Exam = { user_id: string; module: ModuleKey; points: number; max: number; created_at: string };

export default async function ClassPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, user } = await teacher(`/enseignant/classe/${id}/`);
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const { data: cls } = await supabase.from('italiano_classes').select('id, name, level, code, archived, teacher_id').eq('id', id).maybeSingle();
  if (!cls || cls.teacher_id !== user.id) notFound();

  const level = LEVELS.find((l) => l.slug === cls.level)!;
  const fiches = COURS[level.slug] ?? [];
  const { data: members } = await supabase.from('italiano_class_members').select('user_id, joined_at').eq('class_id', id).order('joined_at');
  const ids = (members ?? []).map((m) => m.user_id as string);
  const list = <T,>(q: PromiseLike<{ data: unknown }>) => q.then((r) => (r.data as T[] | null) ?? []);
  const none = ['00000000-0000-0000-0000-000000000000'];
  const [students, progress, exams, pending, assignments] = await Promise.all([
    list<Student>(supabase.from('italiano_profiles').select('id, first_name, last_name, phone, city, target_level').in('id', ids.length ? ids : none)),
    list<ProgressRow>(supabase.from('italiano_progress').select('user_id, level, lesson, last_seen, score, completed_at').eq('level', level.slug).in('user_id', ids.length ? ids : none)),
    list<Exam>(supabase.from('italiano_exam_results').select('user_id, module, points, max, created_at').eq('level', level.slug).in('user_id', ids.length ? ids : none).order('created_at', { ascending: false })),
    list<{ user_id: string }>(supabase.from('italiano_writings').select('user_id').eq('status', 'submitted').in('user_id', ids.length ? ids : none)),
    list<Assignment>(supabase.from('italiano_assignments').select('id, level, lesson, due_on, note').eq('class_id', id).order('created_at')),
  ]);
  const byId = new Map(students.map((s) => [s.id, s]));
  const rows = ids.map((uid) => {
    const st = standing(level.slug, progress.filter((p) => p.user_id === uid));
    const mine = exams.filter((e) => e.user_id === uid);
    const best = mine.length ? Math.round(Math.max(...mine.map((e) => (e.points / e.max) * 100))) : null;
    return { uid, student: byId.get(uid), st, exams: mine.length, best, pending: pending.filter((p) => p.user_id === uid).length };
  }).sort((a, b) => b.st.done - a.st.done);

  const doneBy = (lesson: string) => progress.filter((p) => p.lesson === lesson && p.completed_at).length;
  const avgPct = rows.length ? Math.round(rows.reduce((n, r) => n + (r.st.total ? r.st.done / r.st.total : 0), 0) / rows.length * 100) : 0;
  const week = Date.now() - 7 * 86400000;
  const activeWeek = rows.filter((r) => r.st.last && new Date(r.st.last).getTime() > week).length;
  const units = UNITS[level.slug];
  const label = (slug: string) => {
    const f = fiches.find((x) => x.slug === slug);
    const u = units?.find((x) => x.lessons.includes(slug) || x.bilan === slug);
    return `${u ? `U${u.n} · ` : ''}${f?.title ?? slug}`;
  };

  return (
    <Container className="py-10">
      <p className="text-sm"><Link href="/enseignant/" className="font-semibold text-slate hover:text-navy">← Mes classes</Link></p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-navy-deep sm:text-4xl">{cls.name}{cls.archived && <span className="ml-3 align-middle text-sm font-semibold text-slate">(archivée)</span>}</h1>
          <p className="mt-1 text-slate">CILS {level.short} · {rows.length} élève{rows.length > 1 ? 's' : ''}</p>
        </div>
        <div className="rounded-2xl bg-navy px-5 py-3 text-white">
          <p className="text-xs uppercase tracking-wider text-white/70">Code de la classe</p>
          <p className="font-mono text-3xl font-extrabold tracking-[0.25em] text-green-light">{cls.code}</p>
        </div>
      </div>
      <p className="mt-3 max-w-3xl text-sm text-slate">Pour rejoindre la classe, l’élève se connecte, ouvre <strong className="text-navy">Mon espace</strong> et saisit ce code dans « Ma classe ».</p>

      <ul className="mt-6 grid gap-4 sm:grid-cols-3">
        {[['Progression moyenne', `${avgPct} %`], ['Actifs cette semaine', `${activeWeek} / ${rows.length}`], ['Textes à corriger', String(pending.length)]].map(([k, v]) => (
          <li key={k} className="rounded-2xl bg-white p-4"><p className="text-xs font-semibold uppercase tracking-wider text-slate">{k}</p><p className="mt-1 text-2xl font-extrabold text-navy-deep">{v}</p></li>
        ))}
      </ul>

      <Panel title="Élèves" className="mt-6">
        {rows.length ? (
          <div className="-mx-6 overflow-x-auto px-6">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wider text-slate">
                <tr><th className="py-2 pr-4">Élève</th><th className="py-2 pr-4">Leçons {level.short}</th><th className="py-2 pr-4">Étape</th><th className="py-2 pr-4">Moy. tests</th><th className="py-2 pr-4">Examens blancs</th><th className="py-2 pr-4">Dernière activité</th><th /></tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {rows.map((r) => (
                  <tr key={r.uid} className="align-middle">
                    <td className="py-3 pr-4">
                      <Link href={`/enseignant/eleve/${r.uid}/?classe=${id}`} className="font-semibold text-navy hover:underline">{fullName(r.student)}</Link>
                      {r.pending > 0 && <span className="ml-2 rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">{r.pending} texte{r.pending > 1 ? 's' : ''}</span>}
                      <span className="block text-xs text-slate">{r.student?.city || ''}</span>
                    </td>
                    <td className="w-44 py-3 pr-4"><span className="mb-1 block text-xs text-slate">{r.st.done} / {r.st.total}</span><Meter pct={r.st.total ? (r.st.done / r.st.total) * 100 : 0} /></td>
                    <td className="py-3 pr-4 text-slate">{r.st.next ? (r.st.unit ? `Unité ${r.st.unit.n}` : r.st.next.title) : 'Terminé'}</td>
                    <td className="py-3 pr-4"><Score value={r.st.avg} /></td>
                    <td className="py-3 pr-4 text-slate">{r.exams ? <>{r.exams} · meilleur <Score value={r.best} /></> : '—'}</td>
                    <td className="py-3 pr-4 text-slate">{shortDate(r.st.last)}</td>
                    <td className="py-3 text-right">
                      <form action={removeStudent}>
                        <input type="hidden" name="class" value={id} /><input type="hidden" name="user" value={r.uid} />
                        <button type="submit" className={quiet} title="Retirer l’élève de la classe">Retirer</button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <Empty>Personne n’a encore rejoint la classe. Donnez le code <strong className="font-mono text-navy">{cls.code}</strong> à vos élèves.</Empty>}
      </Panel>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Panel title="Leçons à faire" className="lg:col-span-2">
          {assignments.length ? (
            <ul className="divide-y divide-rule">
              {assignments.map((a) => {
                const n = doneBy(a.lesson);
                const late = a.due_on && a.due_on < new Date().toLocaleDateString('en-CA');
                return (
                  <li key={a.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 text-sm">
                    <span className="min-w-0 flex-1">
                      <Link href={`/espace/${a.level}/${a.lesson}/`} className="font-semibold text-navy hover:underline">{label(a.lesson)}</Link>
                      <span className="block text-xs text-slate">{a.due_on ? <span className={late ? 'font-semibold text-orange-700' : ''}>Pour le {shortDate(a.due_on)}</span> : 'Sans date limite'}{a.note ? ` · ${a.note}` : ''}</span>
                    </span>
                    <span className="w-36"><span className="mb-1 block text-xs text-slate">{n} / {rows.length} validée{n > 1 ? 's' : ''}</span><Meter pct={rows.length ? (n / rows.length) * 100 : 0} /></span>
                    <form action={deleteAssignment}><input type="hidden" name="class" value={id} /><input type="hidden" name="id" value={a.id} /><button type="submit" className={quiet}>Supprimer</button></form>
                  </li>
                );
              })}
            </ul>
          ) : <Empty>Aucune leçon assignée. Les élèves voient les leçons à faire dans leur espace, avec la date limite.</Empty>}
        </Panel>

        <Panel title="Assigner une leçon">
          <form action={addAssignment} className="space-y-4">
            <input type="hidden" name="class" value={id} /><input type="hidden" name="level" value={level.slug} />
            <label className="block text-sm font-semibold text-navy">Leçon
              <select name="lesson" required className={field}>
                {units
                  ? units.map((u) => (
                      <optgroup key={u.n} label={`Unité ${u.n} · ${u.title}`}>
                        {[...u.lessons, u.bilan].map((s) => <option key={s} value={s}>{s === u.bilan ? `Bilan de l’unité ${u.n}` : fiches.find((f) => f.slug === s)?.title ?? s}</option>)}
                      </optgroup>
                    ))
                  : fiches.map((f) => <option key={f.slug} value={f.slug}>{f.title}</option>)}
              </select>
            </label>
            <label className="block text-sm font-semibold text-navy">Pour le (facultatif)<input type="date" name="due" className={field} /></label>
            <label className="block text-sm font-semibold text-navy">Consigne (facultatif)<input name="note" maxLength={300} placeholder="Refaire le test jusqu’à 80 %" className={field} /></label>
            <button type="submit" className={`${primary} w-full`}>Assigner</button>
          </form>
        </Panel>
      </div>

      <Panel title="Examens blancs récents" className="mt-6">
        {exams.length ? (
          <ul className="divide-y divide-rule text-sm">
            {exams.slice(0, 15).map((e, i) => (
              <li key={i} className="flex flex-wrap items-center justify-between gap-3 py-2.5">
                <span><span className="font-semibold text-navy">{fullName(byId.get(e.user_id))}</span><span className="block text-xs text-slate">{MODULES[e.module]?.name ?? e.module} · {shortDate(e.created_at, true)}</span></span>
                <Score value={Math.round((e.points / e.max) * 100)} />
              </li>
            ))}
          </ul>
        ) : <Empty>Aucun examen blanc passé au niveau {level.short} par les élèves de la classe.</Empty>}
      </Panel>

      <form action={setArchived} className="mt-8 text-right">
        <input type="hidden" name="id" value={id} /><input type="hidden" name="archived" value={cls.archived ? '0' : '1'} />
        <button type="submit" className={quiet}>{cls.archived ? 'Réactiver la classe' : 'Archiver la classe (le code ne fonctionnera plus)'}</button>
      </form>
    </Container>
  );
}
