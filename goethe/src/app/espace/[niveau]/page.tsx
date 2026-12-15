import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import Icon from '@/components/Icon';
import { Container, Overline } from '@/components/ui';
import { MODULES, levelBySlug } from '@/content/goethe';
import { COURS, courseHome } from '@/content/cours';
import { contentAccess } from '@/lib/access';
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
  return (
    <>
      {preview && <PreviewBanner />}
      <section className="border-b border-rule bg-white py-12">
        <Container>
          <p className="flex flex-wrap justify-between gap-3 text-sm"><Link href={back.href} className="font-semibold text-slate hover:text-navy">{back.label}</Link><span className="flex flex-wrap gap-x-5 gap-y-2"><Link href={`/espace/${level.slug}/exercices/`} className="font-semibold text-green-ink hover:text-navy">Exercices par épreuve →</Link><Link href={`/espace/${level.slug}/examen/`} className="font-semibold text-green-ink hover:text-navy">Examen blanc →</Link></span></p>
          <Overline dot>Goethe {level.code}</Overline>
          <h1 className="mt-3 text-3xl font-extrabold text-navy-deep sm:text-4xl">Fiches de cours {level.code}</h1>
          <p className="mt-3 max-w-2xl text-slate">{fiches.length} fiches pour apprendre les bases, dans l’ordre. Chaque fiche se termine par le vocabulaire à retenir et un petit test. Le bouton <Icon name="sound" className="inline h-4 w-4 text-green-ink" /> lit l’allemand à voix haute.</p>
          <Link href={`/espace/${level.slug}/examen/`} className="mt-6 flex max-w-2xl flex-wrap items-center justify-between gap-4 rounded-xl bg-navy p-5 text-white transition hover:bg-navy-deep">
            <span><span className="block text-lg font-bold">Examen blanc Goethe {level.code}</span><span className="text-sm text-white/80">Lesen, Hören, Schreiben, Sprechen : le format réel, chronométré et noté</span></span>
            <span className="rounded-full bg-green px-5 py-2 text-sm font-bold text-navy-deep">Passer l’examen</span>
          </Link>
        </Container>
      </section>
      <section className="bg-mist py-12">
        <Container>
          <ol className="grid gap-4 md:grid-cols-2">
            {fiches.map((f, i) => (
              <li key={f.slug}>
                <Link href={`/espace/${level.slug}/${f.slug}/`} className="flex h-full gap-4 rounded-2xl border border-rule bg-white p-5 shadow-sm transition hover:border-navy">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green text-sm font-extrabold text-navy-deep">{i + 1}</span>
                  <span>
                    <span className="block font-bold text-navy-deep">{f.title}</span>
                    <span lang="de" className="block text-sm italic text-slate">{f.de}</span>
                    <span className="mt-2 block text-sm text-slate">{f.goal}</span>
                    <span className="mt-3 flex flex-wrap gap-1.5">{f.modules.map((m) => <span key={m} className="rounded-full bg-mist px-2.5 py-0.5 text-xs font-semibold text-navy">{MODULES[m].name}</span>)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
