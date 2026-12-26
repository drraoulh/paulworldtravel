import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import Icon from '@/components/Icon';
import { Container, Overline } from '@/components/ui';
import { MODULES, levelBySlug } from '@/content/cils';
import { COURS, UNITS, courseHome } from '@/content/cours';
import { contentAccess, lessonOpen, lessonProgress } from '@/lib/access';
import type { Fiche } from '@/content/types';
import Locked from './Locked';
import PreviewBanner from './PreviewBanner';

export const metadata: Metadata = { title: 'Mes cours', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function Cours({ params }: { params: Promise<{ niveau: string }> }) {
  const { niveau } = await params;
  const level = levelBySlug(niveau);
  const fiches = level && COURS[level.slug];
  if (!level || !fiches) notFound();
  const { login, allowed, preview } = await contentAccess(level.code);
  if (login) redirect(`/connexion/?suite=/espace/${level.slug}/`);
  if (!allowed) return <Locked code={level.code} />;

  const back = courseHome(level.slug, level.short);
  const progress = await lessonProgress(level.slug);
  const slugs = fiches.map((f) => f.slug);
  const gated = !!progress && !progress.staff;
  const units = UNITS[level.slug];
  const lessonCount = units ? units.reduce((n, u) => n + u.lessons.length, 0) : fiches.length;
  // The first step of the path: the alphabet (A1) or a review of the level below.
  const intro = fiches[0]?.slug === 'alphabet'
    ? { n: 2, t: 'Commencer par l’alphabet', d: 'Les lettres, puis comment elles forment les mots' }
    : fiches[0]?.slug.startsWith('bases-')
      ? { n: 1, t: 'Revoir les bases', d: 'L’essentiel du niveau précédent, en 10 minutes' }
      : null;
  return (
    <>
      {preview && <PreviewBanner />}
      <section className="border-b border-rule bg-white py-12">
        <Container>
          <p className="flex flex-wrap justify-between gap-3 text-sm"><Link href={back.href} className="font-semibold text-slate hover:text-navy">{back.label}</Link><span className="flex flex-wrap gap-x-5 gap-y-2"><Link href={`/espace/${level.slug}/exercices/`} className="font-semibold text-green-ink hover:text-navy">Exercices par épreuve →</Link><Link href={`/espace/${level.slug}/examen/`} className="font-semibold text-green-ink hover:text-navy">Examen blanc →</Link></span></p>
          <Overline dot>Niveau {level.code} (CECR)</Overline>
          <h1 className="mt-3 text-3xl font-extrabold text-navy-deep sm:text-4xl">Leçons {level.code}</h1>
          <p className="mt-3 max-w-2xl text-slate">{units ? `${units.length} unités de ${units[0].lessons.length} leçons, chacune terminée par un bilan, à suivre dans l’ordre.` : `${fiches.length} leçons à suivre dans l’ordre.`} Chaque leçon donne un objectif clair, puis la grammaire, le vocabulaire, un exercice d’écoute, un exercice type examen et un petit test. Le bouton <Icon name="sound" className="inline h-4 w-4 text-green-ink" /> lit l’italien à voix haute.</p>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ...(intro ? [{ href: `/espace/${level.slug}/${fiches[0].slug}/`, t: intro.t, d: intro.d }] : []),
              { href: `/espace/${level.slug}/${fiches[intro?.n ?? 0]?.slug ?? ''}/`, t: 'Suivre les leçons', d: units ? `${lessonCount} leçons en ${units.length} unités, avec audio` : `${fiches.length - (intro?.n ?? 0)} leçons dans l’ordre, avec audio` },
              { href: `/espace/${level.slug}/exercices/`, t: 'S’entraîner par épreuve', d: 'Ascolto, Lettura, Strutture, Scritta, Orale' },
              { href: `/espace/${level.slug}/examen/`, t: 'Passer l’examen blanc', d: 'Le format réel, chronométré et noté' },
            ].map((s, i) => (
              <li key={s.t}>
                <Link href={s.href} className={`flex h-full gap-3 rounded-xl p-4 transition ${i === 0 ? 'bg-navy text-white hover:bg-navy-deep' : 'border border-rule bg-white hover:border-navy'}`}>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${i === 0 ? 'bg-green text-navy-deep' : 'bg-mist text-navy'}`}>{i + 1}</span>
                  <span><span className={`block font-bold ${i === 0 ? '' : 'text-navy-deep'}`}>{s.t} →</span><span className={`text-sm ${i === 0 ? 'text-white/80' : 'text-slate'}`}>{s.d}</span></span>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <section className="bg-mist py-12">
        <Container>
          {gated && <p className="mb-8 rounded-xl bg-white px-4 py-3 text-sm text-slate shadow-sm"><strong className="text-navy">{fiches.filter((f) => progress.done.has(f.slug)).length} / {fiches.length} étapes validées.</strong> Chaque leçon s’ouvre quand le test de la précédente est réussi{units ? ', et chaque unité quand le bilan de la précédente est réussi' : ''}.</p>}
          {units ? units.map((u) => {
            const steps = [...u.lessons, u.bilan];
            const done = steps.filter((x) => progress?.done.has(x)).length;
            return (
              <section key={u.n} className="mb-10">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-rule pb-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-green-ink">Unité {u.n}</p>
                    <h2 className="text-xl font-extrabold text-navy-deep">{u.title} <span lang="it" className="text-base font-semibold italic text-slate">· {u.it}</span></h2>
                    <p className="mt-1 text-sm text-slate">{u.goal}</p>
                  </div>
                  {progress && <p className="text-sm font-semibold text-navy">{done} / {steps.length}</p>}
                </div>
                <ol className="grid gap-4 md:grid-cols-2">
                  {steps.map((slug) => {
                    const i = slugs.indexOf(slug);
                    return <LessonTile key={slug} f={fiches[i]} label={slug === u.bilan ? 'Bilan' : `${u.lessons.indexOf(slug) + 1}`} bilan={slug === u.bilan} level={level.slug} done={!!progress?.done.has(slug)} open={lessonOpen(progress, slugs, i)} />;
                  })}
                </ol>
              </section>
            );
          }) : (
          <ol className="grid gap-4 md:grid-cols-2">
            {fiches.map((f, i) => <LessonTile key={f.slug} f={f} label={`${i + 1}`} level={level.slug} done={!!progress?.done.has(f.slug)} open={lessonOpen(progress, slugs, i)} />)}
          </ol>
          )}
        </Container>
      </section>
    </>
  );
}

/** One step of the path: a lesson or a unit test, shown done, open or locked. */
function LessonTile({ f, label, level, done, open, bilan }: { f: Fiche; label: string; level: string; done: boolean; open: boolean; bilan?: boolean }) {
  return (
    <li className={bilan ? 'md:col-span-2' : undefined}>
      <LessonCard href={open ? `/espace/${level}/${f.slug}/` : undefined} className={`flex h-full gap-4 rounded-2xl border p-5 shadow-sm transition ${open ? (bilan ? 'border-navy bg-navy/5 hover:bg-navy/10' : 'border-rule bg-white hover:border-navy') : 'border-transparent bg-white/60 opacity-70'}`}>
        <span className={`flex h-10 min-w-10 shrink-0 items-center justify-center rounded-full px-2 text-sm font-extrabold ${done ? 'bg-navy text-white' : open ? 'bg-green text-navy-deep' : 'bg-mist text-slate'}`}>{done ? <Icon name="check" className="h-5 w-5" /> : open ? label : <Icon name="lock" className="h-4 w-4" />}<span className="sr-only">{done ? 'Validée' : open ? '' : 'Verrouillée'}</span></span>
        <span>
          <span className="block font-bold text-navy-deep">{f.title}</span>
          <span lang="it" className="block text-sm italic text-slate">{f.it}</span>
          <span className="mt-2 block text-sm text-slate">{f.goal}</span>
          <span className="mt-3 flex flex-wrap gap-1.5">{f.modules.map((m) => <span key={m} className="rounded-full bg-mist px-2.5 py-0.5 text-xs font-semibold text-navy">{MODULES[m].name}</span>)}</span>
        </span>
      </LessonCard>
    </li>
  );
}

/** A lesson tile: a link when the lesson is open, plain text while it is locked. */
function LessonCard({ href, className, children }: { href?: string; className: string; children: React.ReactNode }) {
  return href ? <Link href={href} className={className}>{children}</Link> : <div className={className}>{children}</div>;
}
