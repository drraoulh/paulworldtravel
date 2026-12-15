import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import Icon from '@/components/Icon';
import { Container, Overline } from '@/components/ui';
import { MODULES, levelBySlug, type ModuleKey } from '@/content/goethe';
import { EXERCICES, courseHome } from '@/content/cours';
import { contentAccess } from '@/lib/access';
import Locked from '../Locked';
import PreviewBanner from '../PreviewBanner';

export const metadata: Metadata = { title: 'Exercices', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function Exercices({ params }: { params: Promise<{ niveau: string }> }) {
  const { niveau } = await params;
  const level = levelBySlug(niveau);
  const list = level && EXERCICES[level.slug];
  if (!level || !list) notFound();
  const { login, allowed, preview } = await contentAccess(level.code);
  if (login) redirect(`/connexion/?suite=/espace/${level.slug}/exercices/`);
  if (!allowed) return <Locked code={level.code} />;

  const back = courseHome(level.slug, level.code);
  return (
    <>
      {preview && <PreviewBanner />}
      <section className="border-b border-rule bg-white py-12">
        <Container>
          <p className="flex flex-wrap justify-between gap-3 text-sm"><Link href={back.href} className="font-semibold text-slate hover:text-navy">{back.label}</Link><span className="flex flex-wrap gap-x-5 gap-y-2"><Link href={`/espace/${level.slug}/`} className="font-semibold text-green-ink hover:text-navy">Fiches de cours →</Link><Link href={`/espace/${level.slug}/examen/`} className="font-semibold text-green-ink hover:text-navy">Examen blanc →</Link></span></p>
          <Overline dot>Goethe {level.code}</Overline>
          <h1 className="mt-3 text-3xl font-extrabold text-navy-deep sm:text-4xl">Exercices par épreuve</h1>
          <p className="mt-3 max-w-2xl text-slate">Chaque exercice reprend le format d’une partie de l’examen. Les enregistrements de l’épreuve Hören ne s’écoutent que le nombre de fois autorisé le jour de l’examen.</p>
        </Container>
      </section>
      <section className="bg-mist py-12">
        <Container className="space-y-10">
          {level.modules.map((m) => {
            const ex = list.filter((e) => e.module === m.key);
            return (
              <div key={m.key} id={m.key} className="scroll-mt-24">
                <h2 className="flex items-center gap-3 text-xl font-bold text-navy-deep">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy"><Icon name={MODULES[m.key as ModuleKey].icon} className="h-5 w-5" /></span>
                  {m.name} <span className="text-base font-normal text-slate">· {m.label}</span>
                </h2>
                {ex.length ? (
                  <ul className="mt-4 grid gap-4 md:grid-cols-3">
                    {ex.map((e) => (
                      <li key={e.slug}>
                        <Link href={`/espace/${level.slug}/exercices/${e.slug}/`} className="flex h-full flex-col rounded-2xl border border-rule bg-white p-5 shadow-sm transition hover:border-navy">
                          <span className="text-xs font-bold uppercase tracking-wide text-green-ink">Teil {e.teil}</span>
                          <span className="mt-1 font-bold text-navy-deep">{e.title}</span>
                          <span className="mt-auto pt-3 text-sm text-slate">{e.writing ? `1 texte, ${e.writing.words}` : `${e.items?.length ?? e.form?.fields.length} questions`} · environ {e.minutes} min</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 rounded-2xl border border-dashed border-rule bg-white p-5 text-sm text-slate">{m.key === 'sprechen' ? 'L’entraînement à l’oral, avec enregistrement de votre voix et correction, arrive bientôt.' : 'Bientôt disponible.'}</p>
                )}
                {m.key === 'schreiben' && ex.length > 0 && !ex.some((e) => e.writing) && <p className="mt-3 text-sm text-slate">Le Teil 2 (écrire un court message), corrigé automatiquement, arrive bientôt.</p>}
              </div>
            );
          })}
          <Link href={`/espace/${level.slug}/examen/`} className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy p-6 text-white transition hover:bg-navy-deep">
            <span><span className="block text-lg font-bold">Prêt ? Passez l’examen blanc {level.code}</span><span className="text-sm text-white/80">Les 4 épreuves dans les conditions du jour J, avec votre note à la fin</span></span>
            <span className="rounded-full bg-green px-5 py-2 text-sm font-bold text-navy-deep">Passer l’examen</span>
          </Link>
        </Container>
      </section>
    </>
  );
}
