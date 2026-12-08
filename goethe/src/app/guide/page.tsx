import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { Container, GlanceCard, OutlineLink, Overline, GreenLink } from '@/components/ui';
import { GOETHE_URL, LEVELS, MENTIONS } from '@/content/goethe';

export const metadata: Metadata = { title: 'Guide du Goethe-Zertifikat', description: 'Niveaux, modules, notation, inscription et conseils : tout ce qu’il faut savoir pour réussir le Goethe-Zertifikat, de l’A1 au B2.' };

const sections = [
  { id: 'quoi', title: 'Qu’est-ce que le Goethe ?' },
  { id: 'niveaux', title: 'Quel niveau passer ?' },
  { id: 'epreuves', title: 'Les quatre modules' },
  { id: 'notation', title: 'Comprendre la notation' },
  { id: 'inscription', title: 'S’inscrire à l’examen' },
  { id: 'conseils', title: 'Conseils pour réussir' },
];

export default function Guide() {
  return (
    <>
      <section className="border-b border-rule">
        <Container className="grid items-start gap-10 py-14 lg:grid-cols-[1.2fr_1fr] lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-green/20 px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-green-ink"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-green text-navy-deep" />Guide · Goethe-Zertifikat</span>
            <h1 className="mt-5 text-4xl font-extrabold sm:text-5xl">Tout savoir sur le Goethe-Zertifikat</h1>
            <p className="mt-5 text-lg text-slate">Le certificat d’allemand le plus connu au monde. Voici ses niveaux, ses épreuves, sa notation et nos conseils pour le réussir.</p>
            <div className="mt-8 flex flex-wrap gap-3"><GreenLink href="/#niveaux" arrow>Choisir mon niveau</GreenLink><OutlineLink href="#sommaire">Sommaire</OutlineLink></div>
          </div>
          <GlanceCard title="Le Goethe en bref" rows={[['Langue', 'Allemand'], ['Niveaux', 'A1 à C2'], ['Préparés ici', 'A1 à B2'], ['Modules', 'Lesen · Hören · Schreiben · Sprechen'], ['Réussite', '60 / 100'], ['Validité', 'Sans date d’expiration']]} />
        </Container>
      </section>

      <Container className="py-12">
        <nav id="sommaire" aria-label="Sommaire" className="scroll-mt-24 rounded-2xl border border-rule p-6 shadow-sm">
          <p className="flex items-center gap-3 font-bold text-navy-deep"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-white"><Icon name="list" className="h-5 w-5" /></span>Sommaire de ce guide</p>
          <ol className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">{sections.map((s, i) => <li key={s.id}><a href={`#${s.id}`} className="flex gap-3 border-b border-rule pb-2 text-sm font-semibold text-navy hover:text-green-ink"><span className="font-bold text-green-ink">{String(i + 1).padStart(2, '0')}</span>{s.title}</a></li>)}</ol>
        </nav>
      </Container>

      <Block id="quoi" n={1} title="Qu’est-ce que le Goethe ?">
        <p>Le Goethe-Zertifikat est délivré par le Goethe-Institut, l’institut culturel allemand présent dans le monde entier. Il atteste votre niveau d’allemand selon le Cadre européen commun de référence (CECR), de l’A1 au C2.</p>
        <p>Il est reconnu par les administrations, les universités et les employeurs en Allemagne, en Autriche et en Suisse. Le certificat n’a pas de date d’expiration, mais certaines démarches demandent un résultat récent.</p>
      </Block>

      <Block id="niveaux" n={2} title="Quel niveau passer ?" muted>
        <ul className="grid gap-3 sm:grid-cols-2">{LEVELS.map((l) => <li key={l.slug}><Link href={`/niveaux/${l.slug}/`} className="block rounded-2xl bg-white p-5 shadow-sm hover:shadow-md"><span className="font-extrabold text-green-ink">{l.code}</span> <span className="font-bold text-navy-deep">{l.uses[0]}</span><span className="mt-1 block text-sm text-slate">{l.tagline}</span></Link></li>)}</ul>
      </Block>

      <Block id="epreuves" n={3} title="Les quatre modules">
        <p>Chaque niveau évalue quatre compétences : <strong>Lesen</strong> (lire), <strong>Hören</strong> (écouter), <strong>Schreiben</strong> (écrire) et <strong>Sprechen</strong> (parler). Les parties, les durées et les types de questions changent selon le niveau : le détail est sur chaque page de niveau.</p>
        <p>Aux niveaux B1 et B2, l’examen est modulaire : vous pouvez passer les quatre modules le même jour ou séparément. Aux niveaux A1 et A2, les quatre parties se passent ensemble.</p>
      </Block>

      <Block id="notation" n={4} title="Comprendre la notation" muted>
        <p>Il faut au moins 60 points sur 100 pour réussir. Au B1 et au B2, ce seuil s’applique à chaque module, noté séparément ; un module réussi reste acquis. Au A1 et au A2, c’est le total des quatre parties qui compte.</p>
        <ul className="grid gap-2 sm:grid-cols-4">{MENTIONS.map((m) => <li key={m.range} className="rounded-xl bg-white p-4 text-center"><span className="block text-xl font-extrabold text-navy">{m.range}</span><span className="text-xs text-slate">{m.label}</span></li>)}</ul>
      </Block>

      <Block id="inscription" n={5} title="S’inscrire à l’examen">
        <p>L’inscription se fait auprès d’un Goethe-Institut ou d’un centre d’examen agréé : vous choisissez une date, le niveau et, pour le B1 et le B2, les modules à passer, puis vous réglez les frais. Les places partent vite : inscrivez-vous plusieurs semaines à l’avance.</p>
        <p>Les dates, les centres et les tarifs sont sur le <a href={GOETHE_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline">site du Goethe-Institut</a>. Nos conseillers vous aident à faire la démarche.</p>
      </Block>

      <Block id="conseils" n={6} title="Conseils pour réussir" muted>
        <ol className="space-y-4">{['Connaissez le format par cœur : consignes, nombre de parties, minutage. Le jour J, vous ne devez rien découvrir.', 'Entraînez-vous en conditions réelles, chronomètre en main, au moins trois fois avant l’examen.', 'À l’oral, exercez-vous à deux : présenter, réagir, négocier. C’est l’échange qui est noté.', 'Écoutez et lisez de l’allemand chaque jour : radio, podcasts, presse, séries en version originale.'].map((t, i) => <li key={t} className="flex gap-4"><span className="text-2xl font-extrabold text-green-ink">{String(i + 1).padStart(2, '0')}</span><span className="pt-1">{t}</span></li>)}</ol>
        <div className="pt-4"><GreenLink href="/#niveaux" arrow>Commencer ma préparation</GreenLink></div>
      </Block>
    </>
  );
}

function Block({ id, n, title, muted = false, children }: { id: string; n: number; title: string; muted?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-20 border-t border-rule py-14 ${muted ? 'bg-mist/60' : ''}`}>
      <Container className="max-w-4xl">
        <Overline>{String(n).padStart(2, '0')}</Overline>
        <h2 className="mt-2 text-3xl font-bold">{title}</h2>
        <div className="mt-5 space-y-4 text-slate">{children}</div>
      </Container>
    </section>
  );
}
