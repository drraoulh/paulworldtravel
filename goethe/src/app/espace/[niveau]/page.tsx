import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import Icon from '@/components/Icon';
import { Container, Overline } from '@/components/ui';
import { MODULES, levelBySlug } from '@/content/goethe';
import { COURS, courseHome } from '@/content/cours';
import { contentAccess, lessonOpen, lessonProgress } from '@/lib/access';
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

  const back = courseHome(level.slug, level.code);
  const progress = await lessonProgress(level.slug);
  const slugs = fiches.map((f) => f.slug);
  const gated = !!progress && !progress.staff;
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
          <p className="mt-3 max-w-2xl text-slate">{fiches.length} leçons à suivre dans l’ordre. Chaque leçon donne un objectif clair, puis la grammaire, le vocabulaire, un exercice d’écoute, un exercice type examen et un petit test. Le bouton <Icon name="sound" className="inline h-4 w-4 text-green-ink" /> lit l’allemand à voix haute.</p>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ...(intro ? [{ href: `/espace/${level.slug}/${fiches[0].slug}/`, t: intro.t, d: intro.d }] : []),
              { href: `/espace/${level.slug}/${fiches[intro?.n ?? 0]?.slug ?? ''}/`, t: 'Suivre les leçons', d: `${fiches.length - (intro?.n ?? 0)} leçons dans l’ordre, avec audio` },
              { href: `/espace/${level.slug}/exercices/`, t: 'S’entraîner par épreuve', d: 'Lesen, Hören, Schreiben, Sprechen' },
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
          {gated && <p className="mb-5 rounded-xl bg-white px-4 py-3 text-sm text-slate shadow-sm"><strong className="text-navy">{progress.done.size} / {fiches.length} leçons validées.</strong> Chaque leçon s’ouvre quand le test de la précédente est réussi.</p>}
          <ol className="grid gap-4 md:grid-cols-2">
            {fiches.map((f, i) => {
              const done = !!progress?.done.has(f.slug);
              const open = lessonOpen(progress, slugs, i);
              return (
              <li key={f.slug}>
                <LessonCard href={open ? `/espace/${level.slug}/${f.slug}/` : undefined} className={`flex h-full gap-4 rounded-2xl border p-5 shadow-sm transition ${open ? 'border-rule bg-white hover:border-navy' : 'border-transparent bg-white/60 opacity-70'}`}>
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${done ? 'bg-navy text-white' : open ? 'bg-green text-navy-deep' : 'bg-mist text-slate'}`}>{done ? <Icon name="check" className="h-5 w-5" /> : open ? i + 1 : <Icon name="lock" className="h-4 w-4" />}<span className="sr-only">{done ? 'Validée' : open ? '' : 'Verrouillée'}</span></span>
                  <span>
                    <span className="block font-bold text-navy-deep">{f.title}</span>
                    <span lang="de" className="block text-sm italic text-slate">{f.de}</span>
                    <span className="mt-2 block text-sm text-slate">{f.goal}</span>
                    <span className="mt-3 flex flex-wrap gap-1.5">{f.modules.map((m) => <span key={m} className="rounded-full bg-mist px-2.5 py-0.5 text-xs font-semibold text-navy">{MODULES[m].name}</span>)}</span>
                  </span>
                </LessonCard>
              </li>
              );
            })}
          </ol>
        </Container>
      </section>
    </>
  );
}

/** A lesson tile: a link when the lesson is open, plain text while it is locked. */
function LessonCard({ href, className, children }: { href?: string; className: string; children: React.ReactNode }) {
  return href ? <Link href={href} className={className}>{children}</Link> : <div className={className}>{children}</div>;
}
