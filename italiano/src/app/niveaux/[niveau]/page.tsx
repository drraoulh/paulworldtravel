import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { Container, GlanceCard, OutlineLink, Overline, GreenLink } from '@/components/ui';
import { CILS_URL, LEVELS, MODULES, levelBySlug } from '@/content/cils';
import { contact } from '@/content/contact';
import { COURS, EXERCICES, UNITS } from '@/content/cours';
import { EXAMENS } from '@/content/examen';

export const dynamicParams = false;
export const generateStaticParams = () => LEVELS.map((l) => ({ niveau: l.slug }));

export async function generateMetadata({ params }: { params: Promise<{ niveau: string }> }): Promise<Metadata> {
  const level = levelBySlug((await params).niveau);
  return level ? { title: `Préparation ${level.exam}`, description: `${level.exam} : les ${level.modules.length} épreuves, la notation et la préparation en ligne ou à Douala et Yaoundé.` } : {};
}

export default async function LevelPage({ params }: { params: Promise<{ niveau: string }> }) {
  const level = levelBySlug((await params).niveau);
  if (!level) notFound();
  const others = LEVELS.filter((l) => l.slug !== level.slug);
  const lessons = COURS[level.course];
  const units = UNITS[level.course];
  const exercises = EXERCICES[level.slug];
  const exam = EXAMENS[level.slug];
  // Where "Commencer" leads: the course of this level, else its exercises, else its mock exam.
  const start = lessons ? `/espace/${level.course}/` : exercises ? `/espace/${level.slug}/exercices/` : exam ? `/espace/${level.slug}/examen/` : null;
  const notify = `${contact.whatsapp}?text=${encodeURIComponent(`Bonjour, je souhaite préparer la ${level.exam}.`)}`;
  const online = [
    lessons && (units ? `${units.length} unités et ${units.reduce((n, u) => n + u.lessons.length, 0)} leçons avec audio${level.course !== level.slug ? ` (cours ${level.course.toUpperCase()})` : ''}` : `${lessons.length} leçons`),
    exercises && `${exercises.length} exercices au format de l’examen`,
    exam && 'un examen blanc complet et chronométré',
  ].filter(Boolean);
  return (
    <>
      <section className="border-b border-rule">
        <Container className="grid items-start gap-10 py-14 lg:grid-cols-[1.2fr_1fr] lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-green/20 px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-green-ink"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-green" />Niveau {level.code} du CECR · en ligne et en salle</span>
            <h1 className="mt-5 text-4xl font-extrabold sm:text-5xl">Préparer la {level.exam}</h1>
            <p className="mt-5 text-lg text-slate">{level.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">{start ? <GreenLink href={start} arrow>Commencer</GreenLink> : <GreenLink href={`/inscription/?niveau=${level.target}`}>Créer mon compte gratuit</GreenLink>}<OutlineLink href="#epreuves">Voir les épreuves</OutlineLink></div>
            {online.length > 0 && <p className="mt-4 text-sm text-slate">En ligne dès maintenant : {online.join(', ')}.</p>}
          </div>
          <GlanceCard title={`La ${level.exam} en bref`} rows={[
            ['Niveau', `${level.code} du CECR`],
            ['Épreuves', level.modules.map((m) => m.name.replace('Produzione ', '')).join(' · ')],
            ['Notation', `chaque épreuve sur ${level.max}`],
            ['Réussite', `au moins ${level.pass} / ${level.max} dans chaque épreuve`],
            ['Épreuve ratée', level.capitalize ? 'se repasse seule (18 mois)' : 'tout l’examen est à repasser'],
          ]} />
        </Container>
      </section>

      <section className="py-16">
        <Container className="max-w-4xl">
          <Overline>01</Overline>
          <h2 className="mt-2 text-3xl font-bold">À qui s’adresse la {level.exam} ?</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">{level.uses.map((u) => <li key={u} className="flex gap-3 rounded-2xl bg-mist p-5"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-green-ink" /><span className="font-semibold text-navy">{u}</span></li>)}</ul>
          <p className="mt-4 text-sm text-slate">Chaque administration fixe ses propres exigences : vérifiez le niveau et la certification demandés pour votre démarche avant de vous inscrire.</p>
        </Container>
      </section>

      <section id="epreuves" className="scroll-mt-20 border-t border-rule py-16">
        <Container className="max-w-4xl">
          <Overline>02</Overline>
          <h2 className="mt-2 text-3xl font-bold">Les épreuves</h2>
          <p className="mt-4 text-slate">{level.modules.length} épreuves : les écrites le même jour, avec une pause de 15 minutes avant la Produzione scritta, puis l’oral face à un examinateur.</p>
          <div className="mt-8 space-y-4">
            {level.modules.map((m) => (
              <article key={m.key} className="rounded-2xl border border-rule bg-mist/60 p-6">
                <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-lg font-bold"><Icon name={MODULES[m.key].icon} className="h-5 w-5 self-center text-green-ink" />{m.label} <span lang="it" className="font-semibold text-slate">({m.name})</span><span className="text-xs font-semibold text-slate">{m.duration} · {m.parts}</span></h3>
                <p className="mt-2 text-slate">{m.detail}</p>
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate">Durées d’après les instructions publiées par le centre CILS. Le format peut évoluer : vérifiez la version en vigueur sur le <a href={CILS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline">site de la CILS</a>.</p>
        </Container>
      </section>

      <section className="bg-mist py-16">
        <Container className="max-w-4xl">
          <Overline>03</Overline>
          <h2 className="mt-2 text-3xl font-bold">Comprendre la notation</h2>
          <p className="mt-4 text-slate">{level.passText}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            <li className="rounded-xl bg-white p-4 text-center"><span className="block text-2xl font-extrabold text-navy">{level.max * level.modules.length}</span><span className="text-xs text-slate">points au total</span></li>
            <li className="rounded-xl bg-white p-4 text-center"><span className="block text-2xl font-extrabold text-navy">{level.pass} / {level.max}</span><span className="text-xs text-slate">minimum dans chaque épreuve</span></li>
            <li className="rounded-xl bg-white p-4 text-center"><span className="block text-2xl font-extrabold text-navy">{level.capitalize ? 'Oui' : 'Non'}</span><span className="text-xs text-slate">épreuve gardée si une autre est ratée</span></li>
          </ul>
        </Container>
      </section>

      <section className="py-16">
        <Container className="max-w-4xl">
          <Overline>04</Overline>
          <h2 className="mt-2 text-3xl font-bold">Comment nous vous préparons</h2>
          <ul className="mt-6 space-y-3">{['Un test de niveau pour partir du bon endroit', `Des leçons et des exercices pour chacune des ${level.modules.length} épreuves`, 'Des examens blancs chronométrés au format réel, notés sur le barème de la CILS', 'Une correction de vos textes par un enseignant, avec des conseils précis', 'Un suivi de vos notes, épreuve par épreuve'].map((t) => <li key={t} className="flex gap-3"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-green-ink" />{t}</li>)}</ul>
          <div className="mt-10 rounded-3xl bg-navy p-8 text-white sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div><p className="text-xl font-bold text-white">Prêt à préparer la {level.exam} ?</p><p className="mt-1 text-sm text-blue-100">{start ? 'Créez votre compte gratuit et commencez tout de suite.' : 'La préparation de ce niveau est en cours d’écriture. Réservez votre place : vous serez prévenu en premier.'}</p></div>
            {start ? <Link href={start} className="mt-5 inline-flex shrink-0 rounded-full bg-green px-6 py-3 text-sm font-bold text-navy-deep hover:bg-green-hover sm:mt-0">Commencer</Link> : <a href={notify} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex shrink-0 rounded-full bg-green px-6 py-3 text-sm font-bold text-navy-deep hover:bg-green-hover sm:mt-0">Réserver ma place</a>}
          </div>
          <p className="mt-10 text-sm font-bold text-navy">Autres niveaux : {others.map((o, i) => <span key={o.slug}>{i > 0 && ' · '}<Link href={`/niveaux/${o.slug}/`} className="text-green-ink hover:underline">{o.exam}</Link></span>)}</p>
        </Container>
      </section>
    </>
  );
}
