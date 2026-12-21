import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { Container, GlanceCard, OutlineLink, Overline, GreenLink } from '@/components/ui';
import { GOETHE_URL, LEVELS, MENTIONS, MODULES, levelBySlug } from '@/content/goethe';
import { contact } from '@/content/contact';
import { COURS, EXERCICES, isOnline, UNITS } from '@/content/cours';

export const dynamicParams = false;
export const generateStaticParams = () => LEVELS.map((l) => ({ niveau: l.slug }));

export async function generateMetadata({ params }: { params: Promise<{ niveau: string }> }): Promise<Metadata> {
  const level = levelBySlug((await params).niveau);
  return level ? { title: `Préparation Goethe ${level.code}`, description: `${level.exam} : format des quatre modules, notation et préparation en ligne ou à Douala et Yaoundé.` } : {};
}

export default async function LevelPage({ params }: { params: Promise<{ niveau: string }> }) {
  const level = levelBySlug((await params).niveau);
  if (!level) notFound();
  const others = LEVELS.filter((l) => l.slug !== level.slug);
  const online = isOnline(level.slug);
  const notify = `${contact.whatsapp}?text=${encodeURIComponent(`Bonjour, je souhaite préparer le Goethe ${level.code}.`)}`;
  return (
    <>
      <section className="border-b border-rule">
        <Container className="grid items-start gap-10 py-14 lg:grid-cols-[1.2fr_1fr] lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-green/20 px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-green-ink"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-green text-navy-deep" />Préparation Goethe {level.code} · en ligne et en salle</span>
            <h1 className="mt-5 text-4xl font-extrabold sm:text-5xl">Entraînement au Goethe {level.code}</h1>
            <p className="mt-5 text-lg text-slate">{level.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">{online ? <GreenLink href={`/espace/${level.slug}/`} arrow>Commencer les cours</GreenLink> : <GreenLink href={`/inscription/?niveau=${level.code}`}>Créer mon compte gratuit</GreenLink>}<OutlineLink href="#epreuves">Voir les épreuves</OutlineLink></div>
            {online && <p className="mt-4 text-sm text-slate">En ligne dès maintenant : {UNITS[level.slug as 'a1'] ? `${UNITS[level.slug as 'a1']!.length} unités, ${UNITS[level.slug as 'a1']!.reduce((n, u) => n + u.lessons.length, 0)} leçons et ${UNITS[level.slug as 'a1']!.length} bilans` : `${COURS[level.slug as 'a1']?.length} leçons`} avec audio et {EXERCICES[level.slug as 'a1']?.length} exercices au format de l’examen.</p>}
          </div>
          <GlanceCard title={`Le Goethe ${level.code} en bref`} rows={[
            ['Examen', level.exam.replace('Goethe-Zertifikat ', '')],
            ['Modules', 'Lesen · Hören · Schreiben · Sprechen'],
            ['Notation', level.modular ? 'chaque module sur 100' : 'sur 100 au total'],
            ['Réussite', level.modular ? '60 / 100 par module' : '60 / 100'],
            ['Passage', level.modular ? 'modules ensemble ou séparés' : 'les 4 parties le même jour'],
          ]} />
        </Container>
      </section>

      <section className="py-16">
        <Container className="max-w-4xl">
          <Overline>01</Overline>
          <h2 className="mt-2 text-3xl font-bold">À qui s’adresse le {level.code} ?</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">{level.uses.map((u) => <li key={u} className="flex gap-3 rounded-2xl bg-mist p-5"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-green-ink" /><span className="font-semibold text-navy">{u}</span></li>)}</ul>
          <p className="mt-4 text-sm text-slate">Chaque administration fixe ses propres exigences : vérifiez le niveau demandé pour votre démarche avant de vous inscrire.</p>
        </Container>
      </section>

      <section id="epreuves" className="scroll-mt-20 border-t border-rule py-16">
        <Container className="max-w-4xl">
          <Overline>02</Overline>
          <h2 className="mt-2 text-3xl font-bold">Les épreuves du Goethe {level.code}</h2>
          <p className="mt-4 text-slate">Quatre compétences, quatre modules{level.modular ? ', que vous pouvez passer ensemble ou séparément' : ', passés le même jour'}.</p>
          <div className="mt-8 space-y-4">
            {level.modules.map((m) => (
              <article key={m.key} className="rounded-2xl border border-rule bg-mist/60 p-6">
                <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-lg font-bold"><Icon name={MODULES[m.key].icon} className="h-5 w-5 self-center text-green-ink" />{m.label} ({m.name})<span className="text-xs font-semibold text-slate">{m.duration} · {m.parts}</span></h3>
                <p className="mt-2 text-slate">{m.detail}</p>
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate">Durées indicatives d’après les modèles d’examen publiés. Le format peut évoluer : vérifiez la version en vigueur sur le <a href={GOETHE_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline">site du Goethe-Institut</a>.</p>
        </Container>
      </section>

      <section className="bg-mist py-16">
        <Container className="max-w-4xl">
          <Overline>03</Overline>
          <h2 className="mt-2 text-3xl font-bold">Comprendre la notation</h2>
          <p className="mt-4 text-slate">{level.pass} {level.modular ? 'Un module réussi reste acquis : vous ne repassez que ceux qui manquent.' : 'L’oral et l’écrit comptent ensemble : un point faible peut être compensé ailleurs.'}</p>
          {level.modular && <ul className="mt-6 grid gap-2 sm:grid-cols-4">{MENTIONS.map((m) => <li key={m.range} className="rounded-xl bg-white p-4 text-center"><span className="block text-xl font-extrabold text-navy">{m.range}</span><span className="text-xs text-slate">{m.label}</span></li>)}</ul>}
        </Container>
      </section>

      <section className="py-16">
        <Container className="max-w-4xl">
          <Overline>04</Overline>
          <h2 className="mt-2 text-3xl font-bold">Comment nous vous préparons</h2>
          <ul className="mt-6 space-y-3">{['Un test de niveau pour partir du bon endroit', `Des leçons et des exercices pour chacun des quatre modules du ${level.code}`, 'Des examens blancs chronométrés au format réel', 'Une correction de vos textes et de votre oral avec des conseils précis', 'Un suivi de vos points sur 100, module par module'].map((t) => <li key={t} className="flex gap-3"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-green-ink" />{t}</li>)}</ul>
          <div className="mt-10 rounded-3xl bg-navy p-8 text-white sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div><p className="text-xl font-bold text-white">Prêt à préparer le Goethe {level.code} ?</p><p className="mt-1 text-sm text-blue-100">{online ? 'Les leçons, les exercices et l’examen blanc chronométré sont en ligne. La correction de vos textes arrive ensuite.' : 'Les cours de ce niveau sont en préparation. Réservez votre place : vous serez prévenu en premier.'}</p></div>
            {online ? <Link href={`/espace/${level.slug}/`} className="mt-5 inline-flex shrink-0 rounded-full bg-green px-6 py-3 text-sm font-bold text-navy-deep hover:bg-green-hover sm:mt-0">Commencer</Link> : <a href={notify} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex shrink-0 rounded-full bg-green px-6 py-3 text-sm font-bold text-navy-deep hover:bg-green-hover sm:mt-0">Réserver ma place</a>}
          </div>
          <p className="mt-10 text-sm font-bold text-navy">Autres niveaux : {others.map((o, i) => <span key={o.slug}>{i > 0 && ' · '}<Link href={`/niveaux/${o.slug}/`} className="text-green-ink hover:underline">Goethe {o.code}</Link></span>)}</p>
        </Container>
      </section>
    </>
  );
}
