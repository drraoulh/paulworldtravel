import Link from 'next/link';
import type { ReactNode } from 'react';
import Icon from '@/components/Icon';
import { Container } from '@/components/ui';
import { LEVELS, MODULES, type Level, type ModuleKey } from '@/content/cils';
import { COURS } from '@/content/cours';
import { contact } from '@/content/contact';
import JoinClass from './JoinClass';
import SignOut from './SignOut';

export type Progress = { level: string; lesson: string; last_seen: string; score: number | null; completed_at: string | null };
export type ExamRow = { level: string; module: ModuleKey; points: number; max: number; created_at: string };
export type Fav = { kind: 'lesson' | 'word'; level: string; ref: string; label: string | null };
export type Notice = { id: number; title: string; body: string | null; link: string | null; created_at: string; read: boolean };
export type Purchase = { id: number; title: string; level: string | null; starts_on: string | null; ends_on: string | null };
export type Payment = { id: number; label: string; amount: number; currency: string; method: string | null; status: string; paid_at: string };
export type Session = { id: number; teacher: string; title: string; starts_at: string; minutes: number; link: string | null };

export type ClassInfo = { id: string; name: string; level: string; teacher_name: string; archived: boolean };
export type Assignment = { id: number; class_id: string; level: string; lesson: string; due_on: string | null; note: string | null };
export type WritingRow = { id: number; title: string; status: string; teacher_score: number | null; teacher_comment: string | null; created_at: string; reviewed_at: string | null };

export type DashboardData = {
  firstName: string;
  level: Level;
  info: [string, string][];
  progress: Progress[];
  days: string[];
  exams: ExamRow[];
  favorites: Fav[];
  notices: Notice[];
  purchases: Purchase[];
  payments: Payment[];
  sessions: Session[];
  classes: ClassInfo[];
  assignments: Assignment[];
  writings: WritingRow[];
  teacher: boolean;
};

const date = (iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) => new Date(iso).toLocaleDateString('fr-FR', { timeZone: 'Africa/Douala', ...opts });
const money = (n: number, c: string) => `${n.toLocaleString('fr-FR')} ${c === 'XAF' ? 'FCFA' : c}`;

function Card({ title, action, children, className = '' }: { title: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-3xl bg-white p-6 shadow-[0_1px_2px_rgba(36,53,107,0.06)] ${className}`}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-navy-deep">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Bar({ pct, tone = 'bg-green-ink' }: { pct: number; tone?: string }) {
  return <span className="block h-2 overflow-hidden rounded-full bg-mist-strong"><span className={`block h-full rounded-full ${tone}`} style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} /></span>;
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-2xl border-2 border-dashed border-rule p-4 text-sm text-slate">{children}</p>;
}

/** Monday-to-Sunday of the current week, with the days the student studied. */
function week(days: Set<string>) {
  const now = new Date();
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const today = now.toLocaleDateString('en-CA');
  return ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((letter, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const key = d.toLocaleDateString('en-CA');
    return { letter, done: days.has(key), today: key === today };
  });
}

/** Consecutive study days up to today (or yesterday, so the streak survives until tonight). */
function streak(days: Set<string>) {
  const d = new Date();
  if (!days.has(d.toLocaleDateString('en-CA'))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(d.toLocaleDateString('en-CA'))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export default function Dashboard({ data, current }: { data: DashboardData; current: Level }) {
  // B1 Cittadinanza builds on the B1 course: its path is the B1 lessons.
  const fiches = COURS[current.course] ?? [];
  const mine = data.progress.filter((p) => p.level === current.course);
  const done = new Set(mine.filter((p) => p.completed_at).map((p) => p.lesson));
  const doneCount = fiches.filter((f) => done.has(f.slug)).length;
  const pct = fiches.length ? Math.round((doneCount / fiches.length) * 100) : 0;
  const last = [...data.progress].sort((a, b) => b.last_seen.localeCompare(a.last_seen))[0];
  const lastLevel = last && LEVELS.find((l) => l.slug === last.level);
  const lastFiche = lastLevel && COURS[lastLevel.slug]?.find((f) => f.slug === last.lesson);
  const nextFiche = fiches.find((f) => !done.has(f.slug));
  const allLessons = LEVELS.reduce((n, l) => n + (COURS[l.slug]?.length ?? 0), 0);
  const allDone = data.progress.filter((p) => p.completed_at).length;

  const days = new Set(data.days);
  const exams = data.exams.filter((e) => e.level === current.slug);
  const latest = (m: ModuleKey) => exams.find((e) => e.module === m);
  const words = data.favorites.filter((f) => f.kind === 'word');
  const lessons = data.favorites.filter((f) => f.kind === 'lesson');
  const upcoming = data.sessions.filter((s) => new Date(s.starts_at).getTime() + s.minutes * 60000 > Date.now());
  const unread = data.notices.filter((n) => !n.read).length;
  const completed = new Set(data.progress.filter((p) => p.completed_at).map((p) => `${p.level}/${p.lesson}`));
  const todo = data.assignments.filter((a) => !completed.has(`${a.level}/${a.lesson}`));
  const today = new Date().toLocaleDateString('en-CA');
  const lessonTitle = (a: Assignment) => COURS[a.level as keyof typeof COURS]?.find((f) => f.slug === a.lesson)?.title ?? a.lesson;

  return (
    <div className="bg-mist/60 py-10 sm:py-14">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl"><span className="text-slate/60">Bon retour,</span> <span className="text-navy-deep">{data.firstName || 'à vous'} !</span></h1>
          <div className="flex items-center gap-3">
            <a href="#notifications" className="relative rounded-full bg-white p-2.5 text-navy shadow-sm" aria-label={`Notifications${unread ? ` : ${unread} non lue${unread > 1 ? 's' : ''}` : ''}`}>
              <Icon name="bell" className="h-5 w-5" />
              {unread > 0 && <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-orange-500 ring-2 ring-white" />}
            </a>
            {data.teacher && <Link href="/enseignant/" className="rounded-full bg-navy px-4 py-2 text-sm font-bold text-white hover:bg-navy-deep">Espace enseignant</Link>}
            <SignOut />
          </div>
        </div>

        <nav aria-label="Niveau" className="mt-6 flex gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-sm">
          {LEVELS.map((l) => (
            <Link key={l.slug} href={`/espace/?niveau=${l.slug}`} aria-current={l.slug === current.slug ? 'page' : undefined} className={`min-w-16 flex-1 rounded-full px-4 py-2 text-center text-sm font-semibold transition ${l.slug === current.slug ? 'bg-navy text-white' : 'text-slate hover:text-navy'}`}>
              {l.slug === 'cittadinanza' ? 'B1 C' : l.code}
            </Link>
          ))}
        </nav>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="grid gap-6 lg:col-span-2 md:grid-cols-2">
            <Card title="Mon parcours" action={<Link href={`/espace/${current.course}/`} aria-label={`Toutes les leçons ${current.code}`} className="rounded-full border border-rule p-2 text-navy hover:border-navy"><Icon name="list" className="h-4 w-4" /></Link>}>
              <Link href={`/espace/${current.course}/${(nextFiche ?? fiches[0])?.slug ?? ''}/`} className="block rounded-2xl bg-navy p-5 text-white transition hover:bg-navy-deep">
                <span className="inline-flex rounded-full bg-green px-2.5 py-0.5 text-xs font-bold text-white">{doneCount ? 'À suivre' : 'Pour commencer'}</span>
                <span className="mt-2 block text-lg font-bold">{(nextFiche ?? fiches[0])?.title ?? `Leçons ${current.code}`}</span>
                <span className="mt-4 block"><Bar pct={pct} /></span>
                <span className="mt-2 flex justify-between text-xs text-white/80"><span>Progression {current.code}</span><span><strong className="text-white">{doneCount}</strong>/{fiches.length}</span></span>
              </Link>
              <ul className="mt-3 space-y-2">
                {fiches.filter((f) => f.slug !== nextFiche?.slug).slice(0, 3).map((f) => (
                  <li key={f.slug}>
                    <Link href={`/espace/${current.course}/${f.slug}/`} className="flex items-center justify-between gap-3 rounded-2xl bg-mist px-4 py-3 text-sm text-navy transition hover:bg-mist-strong">
                      <span className="truncate">{f.title}</span>
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${done.has(f.slug) ? 'bg-green-ink text-white' : 'bg-white text-slate'}`}><Icon name={done.has(f.slug) ? 'check' : 'arrow'} className="h-3.5 w-3.5" /></span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-slate">{doneCount} leçon{doneCount > 1 ? 's' : ''} terminée{doneCount > 1 ? 's' : ''}, {fiches.length - doneCount} restante{fiches.length - doneCount > 1 ? 's' : ''}. Une leçon est validée à partir de 60 % au test final.</p>
            </Card>

            <Card title="Niveau" action={<Link href={`/espace/${current.slug}/examen/`} className="inline-flex items-center gap-1.5 rounded-full border border-rule px-4 py-1.5 text-sm font-semibold text-navy hover:border-navy"><Icon name="arrow" className="h-3.5 w-3.5" /> Examen blanc</Link>}>
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-extrabold tracking-tight text-navy-deep">{current.code}</span>
                <span className="text-sm text-slate">{current.slug === data.level.slug ? 'Niveau préparé' : 'Niveau consulté'}<br />{current.exam}</span>
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-3">
                {current.modules.map((x) => x.key as ModuleKey).map((m, i) => {
                  const r = latest(m);
                  const p = r ? Math.round((r.points / r.max) * 100) : 0;
                  const tones = ['bg-green', 'bg-sky-500', 'bg-amber-400', 'bg-violet-500', 'bg-orange-400'];
                  return (
                    <li key={m} className="rounded-2xl bg-mist p-3">
                      <p className="text-sm font-semibold text-navy">{MODULES[m].name}</p>
                      <p className="mb-2 text-xs text-slate">{r ? `${p} % · ${date(r.created_at, { day: 'numeric', month: 'short' })}` : 'Pas encore passé'}</p>
                      <Bar pct={p} tone={tones[i]} />
                    </li>
                  );
                })}
              </ul>
            </Card>

            <Card title="Cours avec un enseignant" className="md:col-span-2" action={<a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Réserver un cours sur WhatsApp" className="rounded-full border border-rule p-2 text-navy hover:border-navy"><Icon name="calendar" className="h-4 w-4" /></a>}>
              {upcoming.length ? (
                <ul className="divide-y divide-rule">
                  {upcoming.map((s) => (
                    <li key={s.id} className="flex flex-wrap items-center gap-x-6 gap-y-1 py-3 text-sm">
                      <span className="w-40 font-semibold text-navy">{date(s.starts_at, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                      <span className="flex-1 text-navy">{s.title}<span className="block text-xs text-slate">avec {s.teacher} · {s.minutes} min</span></span>
                      {s.link && <a href={s.link} target="_blank" rel="noopener noreferrer" className="rounded-full bg-green px-4 py-1.5 text-xs font-bold text-white">Rejoindre</a>}
                    </li>
                  ))}
                </ul>
              ) : (
                <Empty>Aucun cours programmé. Pour réserver un cours individuel ou en groupe avec un formateur, <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline underline-offset-4">écrivez-nous sur WhatsApp</a>.</Empty>
              )}
            </Card>

            <Card title="Mes textes corrigés" className="scroll-mt-24 md:col-span-2">
              <div id="corrections" />
              {data.writings.length ? (
                <ul className="divide-y divide-rule">
                  {data.writings.map((w) => (
                    <li key={w.id} className="py-3 text-sm">
                      <details className="group">
                        <summary className="flex cursor-pointer list-none items-center gap-3">
                          <span className="min-w-0 flex-1"><span className="block truncate font-semibold text-navy">{w.title}</span><span className="text-xs text-slate">Envoyé le {date(w.created_at)}</span></span>
                          {w.status === 'reviewed'
                            ? <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${(w.teacher_score ?? 0) >= 60 ? 'bg-green-ink/25 text-green-ink' : 'bg-orange-100 text-orange-700'}`}>{w.teacher_score} / 100</span>
                            : <span className="rounded-full bg-mist px-2.5 py-0.5 text-xs font-semibold text-slate">En attente</span>}
                        </summary>
                        {w.status === 'reviewed' && <p className="mt-3 whitespace-pre-line rounded-2xl bg-mist p-4 text-navy">{w.teacher_comment || 'Pas de commentaire.'}</p>}
                      </details>
                    </li>
                  ))}
                </ul>
              ) : <Empty>Dans les exercices d’écriture (Produzione scritta) et à l’examen blanc, envoyez votre texte à un enseignant : sa note et son commentaire s’afficheront ici.</Empty>}
            </Card>

            <Card title="Mes cours achetés">
              {data.purchases.length ? (
                <ul className="space-y-2">
                  {data.purchases.map((p) => (
                    <li key={p.id} className="rounded-2xl bg-mist px-4 py-3 text-sm">
                      <span className="font-semibold text-navy">{p.title}</span>
                      <span className="block text-xs text-slate">{[p.level, p.starts_on && `du ${date(p.starts_on)}`, p.ends_on && `au ${date(p.ends_on)}`].filter(Boolean).join(' ')}</span>
                    </li>
                  ))}
                </ul>
              ) : <Empty>Vous suivez la préparation en ligne. Les formations achetées (cours en salle, coaching) apparaîtront ici.</Empty>}
            </Card>

            <Card title="Historique des paiements">
              {data.payments.length ? (
                <ul className="divide-y divide-rule text-sm">
                  {data.payments.map((p) => (
                    <li key={p.id} className="flex items-center justify-between gap-3 py-2.5">
                      <span><span className="font-semibold text-navy">{p.label}</span><span className="block text-xs text-slate">{date(p.paid_at)}{p.method ? ` · ${p.method}` : ''}</span></span>
                      <span className="text-right"><span className="block font-bold text-navy">{money(p.amount, p.currency)}</span><span className={`text-xs font-semibold ${p.status === 'payé' ? 'text-green-ink' : 'text-orange-600'}`}>{p.status}</span></span>
                    </li>
                  ))}
                </ul>
              ) : <Empty>Aucun paiement enregistré.</Empty>}
            </Card>
          </div>

          <div className="grid content-start gap-6">
            <Card title="Ma classe">
              {data.classes.length ? (
                <>
                  <ul className="space-y-2">
                    {data.classes.map((c) => (
                      <li key={c.id} className="rounded-2xl bg-mist px-4 py-3 text-sm">
                        <span className="font-semibold text-navy">{c.name}</span>
                        <span className="block text-xs text-slate">{LEVELS.find((l) => l.slug === c.level)?.short}{c.teacher_name ? ` · avec ${c.teacher_name}` : ''}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mb-2 mt-5 text-sm font-semibold text-navy">Leçons à faire</p>
                  {todo.length ? (
                    <ul className="space-y-2">
                      {todo.slice(0, 6).map((a) => (
                        <li key={a.id}>
                          <Link href={`/espace/${a.level}/${a.lesson}/`} className="block rounded-2xl border border-rule px-4 py-3 text-sm hover:border-navy">
                            <span className="block font-semibold text-navy">{lessonTitle(a)}</span>
                            <span className={`block text-xs ${a.due_on && a.due_on < today ? 'font-semibold text-orange-700' : 'text-slate'}`}>{a.due_on ? `Pour le ${date(a.due_on)}` : 'Sans date limite'}{a.note ? ` · ${a.note}` : ''}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : <Empty>{data.assignments.length ? 'Tout est fait : bravo !' : 'Votre enseignant ne vous a rien assigné pour l’instant.'}</Empty>}
                  <JoinClass compact />
                </>
              ) : (
                <>
                  <p className="mb-4 text-sm text-slate">Vous suivez un cours avec un enseignant ? Saisissez le code de votre classe : il suivra vos progrès et vous assignera des leçons.</p>
                  <JoinClass />
                </>
              )}
            </Card>

            <Card title="Activité" action={<Icon name="calendar" className="h-5 w-5 text-slate" />}>
              <p className="flex items-baseline gap-2"><span className="text-5xl font-extrabold text-navy-deep">{days.size}</span><span className="text-sm leading-tight text-slate">jour{days.size > 1 ? 's' : ''}<br />d’activité</span></p>
              <ul className="mt-4 grid grid-cols-7 gap-1.5">
                {week(days).map((d, i) => (
                  <li key={i} title={d.done ? 'Jour travaillé' : undefined} className={`relative flex aspect-square items-center justify-center rounded-xl text-sm font-semibold ${d.done ? 'bg-navy text-green-light' : 'bg-mist text-slate'}`}>
                    {d.done ? <Icon name="bolt" className="h-4 w-4" /> : d.letter}
                    {d.today && !d.done && <span className="absolute left-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-orange-500" />}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-slate">Série en cours : <strong className="text-navy">{streak(days)} jour{streak(days) > 1 ? 's' : ''}</strong>.</p>
            </Card>

            <Card title="Progression générale">
              <ul className="space-y-3 text-sm">
                {[
                  { icon: 'check', label: 'Leçons terminées', value: allDone },
                  { icon: 'book', label: 'Leçons restantes', value: Math.max(0, allLessons - allDone) },
                  { icon: 'bookmark', label: 'Mots sauvegardés', value: words.length },
                  { icon: 'chart', label: 'Examens blancs passés', value: data.exams.length },
                ].map((t) => (
                  <li key={t.label} className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mist text-navy"><Icon name={t.icon} className="h-4 w-4" /></span>
                    <span className="flex-1 text-navy">{t.label}</span>
                    <span className="rounded-xl bg-mist px-3 py-1 font-bold text-navy-deep">{t.value}</span>
                  </li>
                ))}
              </ul>
              <span className="mt-4 block"><Bar pct={allLessons ? (allDone / allLessons) * 100 : 0} /></span>
              <Link href={`/espace/${current.course}/${(nextFiche ?? fiches[0])?.slug ?? ''}/`} className="mt-5 block rounded-2xl bg-navy-deep py-3 text-center text-sm font-bold text-white hover:bg-navy">Continuer mes leçons</Link>
            </Card>

            {lastFiche && lastLevel && (
              <Card title="Dernière leçon" action={<Link href={`/espace/${lastLevel.slug}/${lastFiche.slug}/`} aria-label="Reprendre" className="rounded-full border border-rule p-2 text-navy hover:border-navy"><Icon name="arrow" className="h-4 w-4" /></Link>}>
                <p className="text-xs text-slate">CILS {lastLevel.short} · {date(last.last_seen, { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}</p>
                <p className="mt-1 font-bold text-navy-deep">{lastFiche.title}</p>
                <p lang="it" className="text-sm italic text-slate">{lastFiche.it}</p>
              </Card>
            )}

            <Card title="Notifications" className="scroll-mt-24" action={unread ? <span className="rounded-full bg-orange-500 px-2.5 py-0.5 text-xs font-bold text-white">{unread}</span> : undefined}>
              <div id="notifications" />
              {data.notices.length ? (
                <ul className="space-y-3 text-sm">
                  {data.notices.slice(0, 5).map((n) => (
                    <li key={n.id} className="flex gap-3">
                      <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.read ? 'bg-rule' : 'bg-orange-500'}`} />
                      <span><span className="font-semibold text-navy">{n.link ? <a href={n.link} className="underline-offset-4 hover:underline">{n.title}</a> : n.title}</span>{n.body && <span className="block text-slate">{n.body}</span>}<span className="block text-xs text-slate">{date(n.created_at)}</span></span>
                    </li>
                  ))}
                </ul>
              ) : <Empty>Pas de nouvelle notification.</Empty>}
            </Card>

            <Card title="Favoris et vocabulaire" action={words.length ? <Link href="/espace/vocabulaire/" className="text-sm font-semibold text-navy underline underline-offset-4">Tout voir</Link> : undefined}>
              {lessons.length || words.length ? (
                <>
                  {lessons.length > 0 && (
                    <ul className="space-y-2">
                      {lessons.slice(0, 4).map((f) => (
                        <li key={f.level + f.ref}><Link href={`/espace/${f.level}/${f.ref}/`} className="flex items-center gap-2 text-sm font-semibold text-navy hover:underline"><Icon name="star" className="h-4 w-4 shrink-0 text-green-ink" /><span className="truncate">{f.label ?? f.ref}</span><span className="ml-auto text-xs font-normal uppercase text-slate">{f.level}</span></Link></li>
                      ))}
                    </ul>
                  )}
                  {words.length > 0 && (
                    <p className="mt-4 flex flex-wrap gap-1.5">
                      {words.slice(0, 10).map((w) => <span key={w.level + w.ref} lang="it" title={w.label ?? undefined} className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-navy">{w.ref}</span>)}
                    </p>
                  )}
                </>
              ) : <Empty>Ajoutez une leçon aux favoris avec l’étoile, et gardez un mot avec le marque-page dans la liste de vocabulaire.</Empty>}
            </Card>

            <Card title="Mes informations">
              <dl className="divide-y divide-rule text-sm">
                {data.info.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2"><dt className="text-slate">{k}</dt><dd className="text-right font-semibold text-navy">{v || '—'}</dd></div>)}
              </dl>
              <p className="mt-3 text-xs text-slate">Une correction ? <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline underline-offset-4">Écrivez-nous sur WhatsApp</a>.</p>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
