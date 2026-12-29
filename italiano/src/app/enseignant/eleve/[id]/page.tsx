import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui';
import { LEVELS, MODULES, levelByTarget, type ModuleKey } from '@/content/cils';
import { COURS, UNITS } from '@/content/cours';
import { fullName, shortDate, standing, teacher, type ProgressRow, type Student } from '@/lib/teacher';
import { Empty, Meter, Panel, Score } from '../../ui';

export const metadata = { title: 'Élève' };

type Exam = { level: string; module: ModuleKey; points: number; max: number; created_at: string };
type Writing = { id: number; level: string; title: string; status: string; teacher_score: number | null; created_at: string };

export default async function StudentPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ classe?: string }> }) {
  const { id } = await params;
  const { classe } = await searchParams;
  const { supabase } = await teacher(`/enseignant/eleve/${id}/`);
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const { data: student } = await supabase.from('italiano_profiles').select('id, first_name, last_name, phone, city, target_level').eq('id', id).maybeSingle<Student>();
  if (!student) notFound();

  const list = <T,>(q: PromiseLike<{ data: unknown }>) => q.then((r) => (r.data as T[] | null) ?? []);
  const since = new Date(Date.now() - 28 * 86400000).toLocaleDateString('en-CA');
  const [progress, exams, writings, days] = await Promise.all([
    list<ProgressRow>(supabase.from('italiano_progress').select('user_id, level, lesson, last_seen, score, completed_at').eq('user_id', id)),
    list<Exam>(supabase.from('italiano_exam_results').select('level, module, points, max, created_at').eq('user_id', id).order('created_at', { ascending: false }).limit(50)),
    list<Writing>(supabase.from('italiano_writings').select('id, level, title, status, teacher_score, created_at').eq('user_id', id).order('created_at', { ascending: false })),
    list<{ day: string }>(supabase.from('italiano_activity').select('day').eq('user_id', id).gte('day', since)),
  ]);

  const target = levelByTarget(student.target_level);
  const levels = LEVELS.filter((l) => l.slug === target?.slug || progress.some((p) => p.level === l.slug));
  const byLesson = new Map(progress.map((p) => [`${p.level}/${p.lesson}`, p]));
  const back = classe && /^[0-9a-f-]{36}$/.test(classe) ? `/enseignant/classe/${classe}/` : '/enseignant/';

  return (
    <Container className="py-10">
      <p className="text-sm"><Link href={back} className="font-semibold text-slate hover:text-navy">← Retour</Link></p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-navy-deep sm:text-4xl">{fullName(student)}</h1>
          <p className="mt-1 text-slate">{[target && `Prépare le ${target.code}`, student.city, student.phone].filter(Boolean).join(' · ')}</p>
        </div>
        <p className="rounded-2xl bg-white px-4 py-2 text-sm text-slate"><strong className="text-2xl text-navy-deep">{days.length}</strong> jour{days.length > 1 ? 's' : ''} d’activité sur 4 semaines</p>
      </div>

      {levels.length === 0 && <div className="mt-6"><Empty>Cet élève n’a encore ouvert aucune leçon.</Empty></div>}
      {levels.map((l) => {
        const st = standing(l.slug, progress);
        const units = UNITS[l.slug];
        const fiches = COURS[l.slug] ?? [];
        const cell = (slug: string, title: string, bilan = false) => {
          const p = byLesson.get(`${l.slug}/${slug}`);
          const tone = p?.completed_at ? 'bg-green-ink text-white' : p?.score != null ? 'bg-orange-200 text-orange-800' : p ? 'bg-sky-100 text-navy' : 'bg-mist text-slate/60';
          return (
            <li key={slug} title={`${title}${p?.score != null ? ` · test ${p.score} %` : p ? ' · ouverte' : ' · pas commencée'}`}
              className={`flex h-9 items-center justify-center rounded-lg text-xs font-bold ${bilan ? 'col-span-2' : ''} ${tone}`}>
              {p?.score != null ? p.score : bilan ? 'Bilan' : '·'}
            </li>
          );
        };
        return (
          <Panel key={l.slug} title={`CILS ${l.short}`} className="mt-6" action={<span className="text-sm text-slate">{st.done} / {st.total} validées · moyenne <Score value={st.avg} /></span>}>
            <Meter pct={st.total ? (st.done / st.total) * 100 : 0} />
            {units ? (
              <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {units.map((u) => (
                  <li key={u.n} className="rounded-2xl border border-rule p-3">
                    <p className="mb-2 text-xs font-semibold text-navy">Unité {u.n} · {u.title}</p>
                    <ul className="grid grid-cols-5 gap-1.5">
                      {u.lessons.map((s) => cell(s, fiches.find((f) => f.slug === s)?.title ?? s))}
                      {cell(u.bilan, `Bilan de l’unité ${u.n}`, true)}
                    </ul>
                  </li>
                ))}
              </ol>
            ) : (
              <ul className="mt-5 grid grid-cols-4 gap-1.5 sm:grid-cols-8">{fiches.map((f) => cell(f.slug, f.title))}</ul>
            )}
            <p className="mt-4 flex flex-wrap gap-4 text-xs text-slate">
              <span><span className="mr-1 inline-block h-3 w-3 rounded bg-green-ink align-middle" />validée (score ≥ 60 %)</span>
              <span><span className="mr-1 inline-block h-3 w-3 rounded bg-orange-200 align-middle" />test sous 60 %</span>
              <span><span className="mr-1 inline-block h-3 w-3 rounded bg-sky-100 align-middle" />ouverte, test pas fait</span>
              <span>Dernière activité : {shortDate(st.last, true)}</span>
            </p>
          </Panel>
        );
      })}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Examens blancs">
          {exams.length ? (
            <ul className="divide-y divide-rule text-sm">
              {exams.map((e, i) => (
                <li key={i} className="flex items-center justify-between gap-3 py-2.5">
                  <span><span className="font-semibold text-navy">{LEVELS.find((l) => l.slug === e.level)?.code} · {MODULES[e.module]?.name ?? e.module}</span><span className="block text-xs text-slate">{shortDate(e.created_at, true)} · {e.points} / {e.max} points</span></span>
                  <Score value={Math.round((e.points / e.max) * 100)} />
                </li>
              ))}
            </ul>
          ) : <Empty>Aucun examen blanc passé.</Empty>}
        </Panel>

        <Panel title="Textes envoyés">
          {writings.length ? (
            <ul className="divide-y divide-rule text-sm">
              {writings.map((w) => (
                <li key={w.id} className="flex items-center justify-between gap-3 py-2.5">
                  <Link href={`/enseignant/corrections/${w.id}/`} className="min-w-0"><span className="block truncate font-semibold text-navy hover:underline">{w.title}</span><span className="block text-xs text-slate">{shortDate(w.created_at, true)}</span></Link>
                  {w.status === 'reviewed' ? <Score value={w.teacher_score} /> : <span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">À corriger</span>}
                </li>
              ))}
            </ul>
          ) : <Empty>Aucun texte envoyé pour correction.</Empty>}
        </Panel>
      </div>
    </Container>
  );
}
