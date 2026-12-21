import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import Rich from '@/components/Rich';
import Say from '@/components/Say';
import Letter from '@/components/Letter';
import Speed from '@/components/Speed';
import { Container, Overline } from '@/components/ui';
import { MODULES, levelBySlug } from '@/content/goethe';
import { COURS, EXERCICES, unitOf } from '@/content/cours';
import type { Block, Fiche } from '@/content/a1/fiches';
import { audioFor } from '@/content/a1/audio';
import { illustrationFor } from '@/content/illustrations';
import Image from 'next/image';
import Icon from '@/components/Icon';
import { LESSON_PASS } from '@/lib/pass';
import { contentAccess, lessonOpen, lessonProgress } from '@/lib/access';
import Locked from '../Locked';
import PreviewBanner from '../PreviewBanner';
import Quiz from './Quiz';
import { LessonTrack, VocabList } from './Track';
import deA2 from '@/content/a2/de.json';
import deB1 from '@/content/b1/de.json';
import deB2 from '@/content/b2/de.json';
import Listening, { type ListenItem } from './Listening';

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
  return { title: found ? `Leçon ${found.index + 1} · ${found.fiche.title} · ${found.level.code}` : 'Leçon', robots: { index: false } };
}

const sayProps = (de: string, level: string) => { const a = audioFor(de, level); return { text: a.say, src: a.src }; };

/** Three listening items built from the lesson's own recorded examples (vocabulary when there are too few). */
function listening(fiche: Fiche, level: string): ListenItem[] {
  const pool: { de: string; fr: string }[] = [];
  const add = (de: string, fr: string) => { if (de.length < 120 && !de.includes('\n') && !pool.some((x) => x.fr === fr || x.de === de)) pool.push({ de, fr }); };
  fiche.blocks.forEach((b) => { if (b.type === 'examples') b.items.forEach((e) => add(e.de, e.fr)); });
  if (pool.length < 5) fiche.vocab.forEach((v) => add(v.de, v.fr));
  const n = pool.length;
  if (n < 3) return [];
  return [0, 1, 2].map((k) => {
    const at = Math.floor((k * n) / 3);
    const right = pool[at];
    const others = [pool[(at + 1) % n], pool[(at + 2) % n]];
    const options = others.map((o) => o.fr);
    options.splice(k % 3, 0, right.fr);
    const a = audioFor(right.de, level);
    return { de: right.de, src: a.src, options, answer: k % 3 };
  });
}

/** Section labels: French up to A2, German from B1 (candidates read German instructions at the exam). */
const LABELS = {
  fr: { lesson: 'Leçon', of: 'sur', back: 'Leçons', goal: 'Objectif :', plan: 'Dans cette leçon :', parts: ['Grammaire', 'Vocabulaire', 'Écoute', 'Exercice type examen', 'Test'], grammar: '1. Grammaire et explications', vocab: '2. Vocabulaire à retenir', listen: '3. Exercice d’écoute', exam: '4. Exercice type examen', examText: 'Entraînez-vous sur une vraie partie de l’épreuve, au format du Goethe-Zertifikat.', quiz: '5. Vérifiez vos acquis', useful: 'Utile pour :', go: 'Faire l’exercice', next: 'Leçon suivante', toEx: 'Passer aux exercices' },
  de: { lesson: 'Lektion', of: 'von', back: 'Lektionen', goal: 'Lernziel:', plan: 'In dieser Lektion:', parts: ['Grammatik', 'Wortschatz', 'Hören', 'Prüfungsaufgabe', 'Test'], grammar: '1. Grammatik und Erklärungen', vocab: '2. Wortschatz', listen: '3. Hörübung', exam: '4. Prüfungsaufgabe', examText: 'Üben Sie mit einem Prüfungsteil im Format des Goethe-Zertifikats.', quiz: '5. Testen Sie sich', useful: 'Wichtig für:', go: 'Zur Aufgabe', next: 'Nächste Lektion', toEx: 'Zu den Übungen' },
};

/** German versions of the explanations: a little at A2 (headings, tips, goal), most of the text from B1. */
const DE: Record<string, Record<string, string>> = { a2: deA2, b1: deB1, b2: deB2 };
const de = (level: string, fr: string) => DE[level]?.[fr];
/** C1 and C2: the lessons are written in German only. */
const allGerman = (level: string) => level === 'c1' || level === 'c2';
const germanFirst = (level: string) => level === 'b1' || level === 'b2' || allGerman(level);

/** The French text, folded away under the German one from B1. */
function InFrench({ text }: { text: string }) {
  return (
    <details className="mt-1 text-sm text-slate">
      <summary className="cursor-pointer select-none text-xs font-semibold text-green-ink">Explication en français</summary>
      <p className="mt-1 leading-relaxed"><Rich text={text} /></p>
    </details>
  );
}

function BlockView({ b, level }: { b: Block; level: string }) {
  const main = germanFirst(level);
  if (allGerman(level) && b.type === 'p') return <p lang="de" className="leading-relaxed text-navy"><Rich text={b.text} /></p>;
  if (allGerman(level) && b.type === 'h') return <h3 lang="de" className="pt-3 text-lg font-bold text-navy">{b.text}</h3>;
  if (allGerman(level) && b.type === 'tip') return (
    <aside lang="de" className="rounded-xl border-l-4 border-green bg-green/10 p-5">
      <p className="text-sm font-bold text-navy-deep">{b.title}</p>
      <p className="mt-1 text-sm leading-relaxed text-navy"><Rich text={b.text} /></p>
    </aside>
  );
  switch (b.type) {
    case 'p': {
      const d = main ? de(level, b.text) : undefined;
      return d
        ? <div><p lang="de" className="leading-relaxed text-navy"><Rich text={d} /></p><InFrench text={b.text} /></div>
        : <p className="leading-relaxed text-slate"><Rich text={b.text} /></p>;
    }
    case 'h': {
      const d = de(level, b.text);
      if (!d) return <h3 className="pt-3 text-lg font-bold text-navy">{b.text}</h3>;
      return main
        ? <h3 lang="de" className="pt-3 text-lg font-bold text-navy">{d}</h3>
        : <h3 className="pt-3 text-lg font-bold text-navy">{b.text} <span lang="de" className="block text-sm font-semibold italic text-slate">{d}</span></h3>;
    }
    case 'tip': {
      const dt = de(level, b.title);
      const dx = de(level, b.text);
      if (main && dx) return (
        <aside className="rounded-xl border-l-4 border-green bg-green/10 p-5">
          <p lang="de" className="text-sm font-bold text-navy-deep">{dt ?? b.title}</p>
          <p lang="de" className="mt-1 text-sm leading-relaxed text-navy"><Rich text={dx} /></p>
          <InFrench text={b.text} />
        </aside>
      );
      return (
        <aside className="rounded-xl border-l-4 border-green bg-green/10 p-5">
          <p className="text-sm font-bold text-navy-deep">{b.title}{dt && <span lang="de" className="font-semibold italic text-slate"> · {dt}</span>}</p>
          <p className="mt-1 text-sm leading-relaxed text-navy"><Rich text={b.text} /></p>
          {dx && <p lang="de" className="mt-2 border-t border-green/30 pt-2 text-sm leading-relaxed text-navy"><span className="font-bold">Auf Deutsch : </span><Rich text={dx} /></p>}
        </aside>
      );
    }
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
  const progress = await lessonProgress(level.slug);
  const slugs = fiches.map((f) => f.slug);
  if (!lessonOpen(progress, slugs, index)) return <LessonLocked level={level.slug} code={level.code} prev={prev} index={index} />;
  // The next lesson opens once this one's test is passed; until then the quiz shows the way on.
  const nextOpen = lessonOpen(progress, slugs, index + 1);
  const L = LABELS[germanFirst(level.slug) ? 'de' : 'fr'];
  const listen = listening(fiche, level.slug);
  const picture = illustrationFor(level.slug, fiche.slug);
  const exercises = EXERCICES[level.slug] ?? [];
  const matching = exercises.filter((e) => fiche.modules.includes(e.module));
  const task = (matching.length ? matching : exercises)[index % Math.max(1, (matching.length ? matching : exercises).length)];
  const inUnit = unitOf(level.slug, fiche.slug);
  const isBilan = !!inUnit && inUnit.step === 0;

  return (
    <>
      {preview && <PreviewBanner />}
      <section className="border-b border-rule bg-white py-10">
        <Container className="max-w-3xl">
          <p className="text-sm"><Link href={`/espace/${level.slug}/`} className="font-semibold text-slate hover:text-navy">← {L.back} {level.code}</Link></p>
          <Overline dot>{inUnit ? (isBilan ? `Unité ${inUnit.unit.n} · Bilan` : `Unité ${inUnit.unit.n} · ${L.lesson} ${inUnit.step} ${L.of} ${inUnit.unit.lessons.length}`) : `${L.lesson} ${index + 1} ${L.of} ${fiches.length}`}</Overline>
          {germanFirst(level.slug)
            ? <><h1 lang="de" className="mt-3 text-3xl font-extrabold text-navy-deep sm:text-4xl">{fiche.de}</h1><p className="mt-1 text-lg italic text-slate">{fiche.title}</p></>
            : <><h1 className="mt-3 text-3xl font-extrabold text-navy-deep sm:text-4xl">{fiche.title}</h1><p lang="de" className="mt-1 text-lg italic text-slate">{fiche.de}</p></>}
          <div className="mt-4 rounded-xl bg-mist p-4 text-sm text-navy">
            {allGerman(level.slug)
              ? <p lang="de"><strong>{L.goal}</strong> {fiche.goal}</p>
              : germanFirst(level.slug) && de(level.slug, fiche.goal)
              ? <><p lang="de"><strong>{L.goal}</strong> {de(level.slug, fiche.goal)}</p><p className="mt-1 text-xs text-slate">{fiche.goal}</p></>
              : <><p><strong>{L.goal}</strong> {fiche.goal}</p>{de(level.slug, fiche.goal) && <p lang="de" className="mt-1 italic text-slate">Lernziel: {de(level.slug, fiche.goal)}</p>}</>}
          </div>
          {!isBilan && <p className="mt-3 text-sm text-slate"><strong className="text-navy">{L.plan}</strong> {L.parts.join(' · ')}</p>}
          <p className="mt-3 flex flex-wrap gap-1.5 text-xs">{L.useful}{fiche.modules.map((m) => <span key={m} className="rounded-full bg-mist px-2.5 py-0.5 font-semibold text-navy">{MODULES[m].name}</span>)}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3"><Speed /><LessonTrack level={level.slug} lesson={fiche.slug} title={fiche.title} /></div>
        </Container>
      </section>

      <article className="bg-mist/40 py-10">
        <Container className="max-w-3xl space-y-5">
          {picture && <figure className={`mx-auto overflow-hidden rounded-2xl border border-rule bg-white shadow-sm ${picture.width > picture.height ? 'max-w-2xl' : 'max-w-md'}`}><Image src={picture.src} alt={picture.alt} width={picture.width} height={picture.height} sizes={picture.width > picture.height ? '(min-width: 704px) 672px, 100vw' : '(min-width: 640px) 448px, 100vw'} className="h-auto w-full" priority /></figure>}
          <h2 className="text-2xl font-bold text-navy-deep">{isBilan ? 'Les phrases clés de l’unité' : L.grammar}</h2>
          {fiche.blocks.map((b, i) => <BlockView key={i} b={b} level={level.slug} />)}

          {fiche.vocab.length > 0 && <>
            <h2 className="pt-6 text-2xl font-bold text-navy-deep">{L.vocab}</h2>
            <VocabList level={level.slug} words={fiche.vocab.map((v) => ({ fr: v.fr, pron: v.pron, ...sayProps(v.de, level.slug), de: v.de }))} />
          </>}

          {listen.length > 0 && <>
            <h2 className="pt-6 text-2xl font-bold text-navy-deep">{L.listen}</h2>
            <Listening items={listen} de={L === LABELS.de} />
          </>}

          {task && !isBilan && <>
            <h2 className="pt-6 text-2xl font-bold text-navy-deep">{L.exam}</h2>
            <Link href={`/espace/${level.slug}/exercices/${task.slug}/`} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-navy p-5 text-white transition hover:bg-navy-deep">
              <span><span className="block text-xs font-bold uppercase tracking-wider text-green">{MODULES[task.module].name} · Teil {task.teil}</span><span className="mt-1 block font-bold">{task.title}</span><span className="mt-1 block text-sm text-white/80">{L.examText}</span></span>
              <span className="rounded-full bg-green px-5 py-2 text-sm font-bold text-navy-deep">{L.go} →</span>
            </Link>
          </>}

          <h2 className="pt-6 text-2xl font-bold text-navy-deep">{isBilan ? `Test de l’unité ${inUnit?.unit.n}` : L.quiz}</h2>
          <Quiz items={fiche.quiz} level={level.slug} lesson={fiche.slug} next={next && !nextOpen ? { href: `/espace/${level.slug}/${next.slug}/`, title: next.title } : undefined} />

          <nav className="flex flex-wrap justify-between gap-3 pt-8 text-sm font-semibold">
            {prev ? <Link href={`/espace/${level.slug}/${prev.slug}/`} className="rounded-full border-2 border-navy px-5 py-2 text-navy hover:bg-navy hover:text-white">← {prev.title}</Link> : <span />}
            {next && !nextOpen ? <span className="flex items-center gap-2 rounded-full bg-mist px-5 py-2.5 text-slate"><Icon name="lock" className="h-4 w-4" />{L.next} : réussissez le test ({LESSON_PASS} %)</span>
              : next ? <Link href={`/espace/${level.slug}/${next.slug}/`} className="rounded-full bg-green px-5 py-2.5 text-navy-deep hover:bg-green-hover">{L.next} : {next.title} →</Link> : <Link href={`/espace/${level.slug}/exercices/`} className="rounded-full bg-green px-5 py-2.5 text-navy-deep hover:bg-green-hover">{L.toEx} →</Link>}
          </nav>
        </Container>
      </article>
    </>
  );
}

function LessonLocked({ level, code, prev, index }: { level: string; code: string; prev?: { slug: string; title: string }; index: number }) {
  return (
    <section className="bg-mist/40 py-16">
      <Container className="max-w-xl text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white"><Icon name="lock" className="h-6 w-6" /></span>
        <h1 className="mt-5 text-2xl font-extrabold text-navy-deep">Leçon {index + 1} pas encore ouverte</h1>
        <p className="mt-3 text-slate">Le parcours {code} se suit dans l’ordre. Cette leçon s’ouvre quand vous avez réussi le test de la leçon précédente avec au moins {LESSON_PASS} % de bonnes réponses.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm font-semibold">
          {prev && <Link href={`/espace/${level}/${prev.slug}/`} className="rounded-full bg-green px-5 py-2.5 text-navy-deep hover:bg-green-hover">Reprendre : {prev.title} →</Link>}
          <Link href={`/espace/${level}/`} className="rounded-full border-2 border-navy px-5 py-2 text-navy hover:bg-navy hover:text-white">Toutes les leçons {code}</Link>
        </div>
      </Container>
    </section>
  );
}
