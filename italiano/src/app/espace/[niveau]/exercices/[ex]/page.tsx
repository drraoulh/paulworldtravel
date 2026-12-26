import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Container, Overline } from '@/components/ui';
import { MODULES, levelBySlug } from '@/content/cils';
import { EXERCICES, ascoltoTracks } from '@/content/cours';
import { contentAccess } from '@/lib/access';
import Locked from '../../Locked';
import PreviewBanner from '../../PreviewBanner';
import Form from './Form';
import Items from './Items';
import Writing from './Writing';

export const dynamic = 'force-dynamic';

function find(niveau: string, slug: string) {
  const level = levelBySlug(niveau);
  const list = level ? EXERCICES[level.slug] : undefined;
  const index = list?.findIndex((e) => e.slug === slug) ?? -1;
  return level && list && index >= 0 ? { level, list, index, ex: list[index] } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ niveau: string; ex: string }> }): Promise<Metadata> {
  const { niveau, ex } = await params;
  const found = find(niveau, ex);
  return { title: found ? `${MODULES[found.ex.module].name} Prova ${found.ex.teil} · ${found.level.short}` : 'Exercice', robots: { index: false } };
}

export default async function ExercisePage({ params }: { params: Promise<{ niveau: string; ex: string }> }) {
  const { niveau, ex: slug } = await params;
  const found = find(niveau, slug);
  if (!found) notFound();
  const { level, list, index, ex } = found;
  const { login, allowed, preview } = await contentAccess(level.code);
  if (login) redirect(`/connexion/?suite=/espace/${level.slug}/exercices/${ex.slug}/`);
  if (!allowed) return <Locked code={level.code} />;
  const next = list[index + 1];
  const tracks = ex.module === 'ascolto' ? ascoltoTracks(level.slug, ex.slug) : undefined;

  return (
    <>
      {preview && <PreviewBanner />}
      <section className="border-b border-rule bg-white py-10">
        <Container className="max-w-3xl">
          <p className="text-sm"><Link href={`/espace/${level.slug}/exercices/#${ex.module}`} className="font-semibold text-slate hover:text-navy">← Exercices {level.short}</Link></p>
          <Overline dot>{MODULES[ex.module].name} · Prova {ex.teil}</Overline>
          <h1 className="mt-3 text-3xl font-extrabold text-navy-deep sm:text-4xl">{ex.title}</h1>
          <p className="mt-4 rounded-xl bg-mist p-4 text-sm text-navy"><strong>Consigne :</strong> {ex.consigne} <span className="text-slate">Environ {ex.minutes} minutes.</span></p>
        </Container>
      </section>

      <article className="bg-mist/40 py-10">
        <Container className="max-w-3xl space-y-6">
          {ex.text && <div lang="it" className="whitespace-pre-line rounded-xl border border-rule bg-white p-5 leading-relaxed text-navy sm:p-6">{ex.text}</div>}
          {ex.ads && (
            <ul className={`grid gap-3 ${ex.ads.every((a) => a.length < 25) ? 'grid-cols-2 sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
              {ex.ads.map((a, j) => (
                <li key={j} className="flex gap-3 rounded-xl border border-rule bg-white p-4 text-sm">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">{String.fromCharCode(97 + j)}</span>
                  <span lang="it" className="whitespace-pre-line text-navy">{a}</span>
                </li>
              ))}
            </ul>
          )}
          {ex.items && <Items items={ex.items} tracks={tracks} plays={ex.plays} shared={ex.sharedAudio} />}
          {ex.writing && <Writing {...ex.writing} send={{ level: level.slug, refId: `${level.slug}/exercices/${ex.slug}`, title: `${level.code} · ${MODULES[ex.module].name} Prova ${ex.teil} · ${ex.title}`, prompt: [ex.consigne, ex.text, ...ex.writing.points.map((pt, i) => `${i + 1}. ${pt}`)].filter(Boolean).join('\n\n') }} />}
          {ex.form && <Form intro={ex.form.intro} fields={ex.form.fields} />}

          <nav className="flex flex-wrap justify-end gap-3 pt-6 text-sm font-semibold">
            {next ? <Link href={`/espace/${level.slug}/exercices/${next.slug}/`} className="rounded-full bg-green px-5 py-2.5 text-navy-deep hover:bg-green-hover">Exercice suivant : {MODULES[next.module].name} Prova {next.teil} →</Link> : <Link href={`/espace/${level.slug}/exercices/`} className="rounded-full bg-green px-5 py-2.5 text-navy-deep hover:bg-green-hover">Tous les exercices</Link>}
          </nav>
        </Container>
      </article>
    </>
  );
}
