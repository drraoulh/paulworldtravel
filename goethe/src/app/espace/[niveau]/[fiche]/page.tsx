import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import Rich from '@/components/Rich';
import Say from '@/components/Say';
import Letter from '@/components/Letter';
import Speed from '@/components/Speed';
import { Container, Overline } from '@/components/ui';
import { MODULES, levelBySlug } from '@/content/goethe';
import { COURS } from '@/content/cours';
import type { Block } from '@/content/a1/fiches';
import { audioFor } from '@/content/a1/audio';
import { contentAccess } from '@/lib/access';
import Locked from '../Locked';
import PreviewBanner from '../PreviewBanner';
import Quiz from './Quiz';

export const dynamic = 'force-dynamic';

function find(niveau: string, slug: string) {
  const level = levelBySlug(niveau);
  const fiches = level ? COURS[level.slug] : undefined;
  const index = fiches?.findIndex((f) => f.slug === slug) ?? -1;
  return level && fiches && index >= 0 ? { level, fiches, index, fiche: fiches[index] } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ niveau: string; fiche: string }> }): Promise<Metadata> {
  const { niveau, fiche } = await params;
  const found = find(niveau, fiche);
  return { title: found ? `${found.fiche.title} · ${found.level.code}` : 'Fiche', robots: { index: false } };
}

const sayProps = (de: string, level: string) => { const a = audioFor(de, level); return { text: a.say, src: a.src }; };

function BlockView({ b, level }: { b: Block; level: string }) {
  switch (b.type) {
    case 'p':
      return <p className="leading-relaxed text-slate"><Rich text={b.text} /></p>;
    case 'h':
      return <h2 className="pt-4 text-xl font-bold text-navy-deep">{b.text}</h2>;
    case 'tip':
      return (
        <aside className="rounded-xl border-l-4 border-green bg-green/10 p-5">
          <p className="text-sm font-bold text-navy-deep">{b.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-navy"><Rich text={b.text} /></p>
        </aside>
      );
    case 'table':
      return (
        <figure>
          <div className="overflow-x-auto rounded-xl border border-rule bg-white">
            <table className="w-full min-w-[28rem] text-left text-sm">
              {b.head.some(Boolean) && <thead className="bg-navy text-white"><tr>{b.head.map((h, i) => <th key={i} className="px-4 py-2.5 font-semibold">{h}</th>)}</tr></thead>}
              <tbody className="divide-y divide-rule">
                {b.rows.map((r, i) => <tr key={i} className="even:bg-mist/50">{r.map((c, j) => <td key={j} className={`px-4 py-2.5 align-top ${j === 0 ? 'font-semibold text-navy' : 'text-slate'}`}>{b.say?.includes(j) ? <span className="flex items-start gap-1"><Say {...sayProps(c, level)} /><span lang="de" className="pt-1"><Rich text={c} /></span></span> : <Rich text={c} />}</td>)}</tr>)}
              </tbody>
            </table>
          </div>
          {b.note && <figcaption className="mt-2 text-xs text-slate">{b.note}</figcaption>}
        </figure>
      );
    case 'letters':
      return (
        <div className="grid grid-cols-5 gap-2 sm:grid-cols-6">
          {b.items.map((x) => <Letter key={x.l} l={x.l} fr={x.fr} say={x.say} src={sayProps(x.say, level).src} />)}
        </div>
      );
    case 'examples':
      return (
        <ul className="divide-y divide-rule rounded-xl border border-rule bg-white">
          {b.items.map((e, i) => (
            <li key={i} className="flex items-start gap-2 px-4 py-3">
              <Say {...sayProps(e.de, level)} />
              <span>
                <span lang="de" className="block whitespace-pre-line font-semibold text-navy">{e.de}</span>
                <span className="block text-sm text-slate">{e.fr}</span>
              </span>
            </li>
          ))}
        </ul>
      );
  }
}

export default async function FichePage({ params }: { params: Promise<{ niveau: string; fiche: string }> }) {
  const { niveau, fiche: slug } = await params;
  const found = find(niveau, slug);
  if (!found) notFound();
  const { level, fiches, index, fiche } = found;
  const { login, allowed, preview } = await contentAccess(level.code);
  if (login) redirect(`/connexion/?suite=/espace/${level.slug}/${fiche.slug}/`);
  if (!allowed) return <Locked code={level.code} />;
  const prev = fiches[index - 1];
  const next = fiches[index + 1];

  return (
    <>
      {preview && <PreviewBanner />}
      <section className="border-b border-rule bg-white py-10">
        <Container className="max-w-3xl">
          <p className="text-sm"><Link href={`/espace/${level.slug}/`} className="font-semibold text-slate hover:text-navy">← Fiches {level.code}</Link></p>
          <Overline dot>Fiche {index + 1} sur {fiches.length}</Overline>
          <h1 className="mt-3 text-3xl font-extrabold text-navy-deep sm:text-4xl">{fiche.title}</h1>
          <p lang="de" className="mt-1 text-lg italic text-slate">{fiche.de}</p>
          <p className="mt-4 rounded-xl bg-mist p-4 text-sm text-navy"><strong>Objectif :</strong> {fiche.goal}</p>
          <p className="mt-3 flex flex-wrap gap-1.5 text-xs">Utile pour :{fiche.modules.map((m) => <span key={m} className="rounded-full bg-mist px-2.5 py-0.5 font-semibold text-navy">{MODULES[m].name}</span>)}</p>
          <div className="mt-4"><Speed /></div>
        </Container>
      </section>

      <article className="bg-mist/40 py-10">
        <Container className="max-w-3xl space-y-5">
          {fiche.blocks.map((b, i) => <BlockView key={i} b={b} level={level.slug} />)}

          <h2 className="pt-6 text-xl font-bold text-navy-deep">Vocabulaire à retenir</h2>
          <ul className="grid gap-px overflow-hidden rounded-xl border border-rule bg-rule sm:grid-cols-2">
            {fiche.vocab.map((v) => (
              <li key={v.de} className="flex items-center gap-2 bg-white px-4 py-2.5">
                <Say {...sayProps(v.de, level.slug)} />
                <span><span lang="de" className="block font-semibold text-navy">{v.de}</span>{v.pron && <span className="block text-xs italic text-slate">« {v.pron} »</span>}</span>
                <span className="ml-auto text-right text-sm text-slate">{v.fr}</span>
              </li>
            ))}
          </ul>

          <h2 className="pt-6 text-xl font-bold text-navy-deep">Vérifiez vos acquis</h2>
          <Quiz items={fiche.quiz} />

          <nav className="flex flex-wrap justify-between gap-3 pt-8 text-sm font-semibold">
            {prev ? <Link href={`/espace/${level.slug}/${prev.slug}/`} className="rounded-full border-2 border-navy px-5 py-2 text-navy hover:bg-navy hover:text-white">← {prev.title}</Link> : <span />}
            {next ? <Link href={`/espace/${level.slug}/${next.slug}/`} className="rounded-full bg-green px-5 py-2.5 text-navy-deep hover:bg-green-hover">{next.title} →</Link> : <Link href={`/espace/${level.slug}/exercices/`} className="rounded-full bg-green px-5 py-2.5 text-navy-deep hover:bg-green-hover">Passer aux exercices →</Link>}
          </nav>
        </Container>
      </article>
    </>
  );
}
