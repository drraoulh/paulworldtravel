import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { Container, GlanceCard, OutlineLink, Overline, GreenLink } from '@/components/ui';
import { CILS_URL, LEVELS } from '@/content/cils';

export const metadata: Metadata = { title: 'Guide de la CILS', description: 'Niveaux, épreuves, notation, B1 Cittadinanza, inscription et conseils : tout ce qu’il faut savoir pour réussir la certification d’italien CILS.' };

const sections = [
  { id: 'quoi', title: 'Qu’est-ce que la CILS ?' },
  { id: 'niveaux', title: 'Quel niveau passer ?' },
  { id: 'cittadinanza', title: 'Le B1 Cittadinanza' },
  { id: 'epreuves', title: 'Les cinq épreuves' },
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
            <span className="inline-flex items-center gap-2 rounded-full bg-green-ink/20 px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-green-ink"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-green" />Guide · CILS</span>
            <h1 className="mt-5 text-4xl font-extrabold sm:text-5xl">Tout savoir sur la CILS</h1>
            <p className="mt-5 text-lg text-slate">La certification d’italien de l’Università per Stranieri di Siena, reconnue par l’État italien. Voici ses niveaux, ses épreuves, sa notation et nos conseils pour la réussir.</p>
            <div className="mt-8 flex flex-wrap gap-3"><GreenLink href="/#niveaux" arrow>Choisir mon niveau</GreenLink><OutlineLink href="#sommaire">Sommaire</OutlineLink></div>
          </div>
          <GlanceCard title="La CILS en bref" rows={[['Langue', 'Italien'], ['Délivrée par', 'Università per Stranieri di Siena'], ['Niveaux', 'A1 à C2, plus le B1 Cittadinanza'], ['Épreuves', 'Ascolto · Lettura · Strutture · Scritta · Orale'], ['Réussite', '7 / 12 ou 11 / 20 par épreuve'], ['Validité', 'Sans date d’expiration']]} />
        </Container>
      </section>

      <Container className="py-12">
        <nav id="sommaire" aria-label="Sommaire" className="scroll-mt-24 rounded-2xl border border-rule p-6 shadow-sm">
          <p className="flex items-center gap-3 font-bold text-navy-deep"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-white"><Icon name="list" className="h-5 w-5" /></span>Sommaire de ce guide</p>
          <ol className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">{sections.map((s, i) => <li key={s.id}><a href={`#${s.id}`} className="flex gap-3 border-b border-rule pb-2 text-sm font-semibold text-navy hover:text-green-ink"><span className="font-bold text-green-ink">{String(i + 1).padStart(2, '0')}</span>{s.title}</a></li>)}</ol>
        </nav>
      </Container>

      <Block id="quoi" n={1} title="Qu’est-ce que la CILS ?">
        <p>La CILS (<span lang="it">Certificazione di Italiano come Lingua Straniera</span>) est délivrée par l’Università per Stranieri di Siena. Elle atteste votre niveau d’italien selon le Cadre européen commun de référence (CECR), de l’A1 au C2. On la passe dans des centres agréés, en Italie et à l’étranger.</p>
        <p>Elle est reconnue par l’État italien, les universités et les employeurs. Le certificat n’a pas de date d’expiration.</p>
      </Block>

      <Block id="niveaux" n={2} title="Quel niveau passer ?" muted>
        <ul className="grid gap-3 sm:grid-cols-2">{LEVELS.map((l) => <li key={l.slug}><Link href={`/niveaux/${l.slug}/`} className="block rounded-2xl bg-white p-5 shadow-sm hover:shadow-md"><span className="font-extrabold text-green-ink">{l.short}</span> <span className="font-bold text-navy-deep">{l.uses[0]}</span><span className="mt-1 block text-sm text-slate">{l.tagline}</span></Link></li>)}</ul>
      </Block>

      <Block id="cittadinanza" n={3} title="Le B1 Cittadinanza">
        <p>Depuis la loi 132 de 2018, la demande de nationalité italienne par mariage ou par résidence exige un niveau <strong>B1</strong> d’italien. La CILS B1 Cittadinanza a été conçue pour cette démarche.</p>
        <p>Elle compte <strong>quatre épreuves</strong> notées chacune sur 12 : Ascolto (30 min), Lettura avec un peu de grammaire (40 min), Produzione scritta (un e-mail de 80 à 120 mots, 40 min) et Produzione orale (environ 10 min). Il faut au moins <strong>7 sur 12 dans chaque épreuve</strong>. Une épreuve ratée oblige à repasser tout l’examen.</p>
        <p><Link href="/niveaux/cittadinanza/" className="font-semibold text-navy underline">Voir la préparation au B1 Cittadinanza</Link></p>
      </Block>

      <Block id="epreuves" n={4} title="Les cinq épreuves" muted>
        <p>Chaque niveau évalue cinq capacités : <strong lang="it">Ascolto</strong> (écouter), <strong lang="it">Comprensione della lettura</strong> (lire), <strong lang="it">Analisi delle strutture di comunicazione</strong> (grammaire et vocabulaire en contexte), <strong lang="it">Produzione scritta</strong> (écrire) et <strong lang="it">Produzione orale</strong> (parler). Le B1 Cittadinanza n’a pas d’épreuve de grammaire séparée.</p>
        <p>Les épreuves écrites se passent le même jour, avec une pause de 15 minutes avant la Produzione scritta. L’oral se passe face à un examinateur et il est enregistré.</p>
      </Block>

      <Block id="notation" n={5} title="Comprendre la notation">
        <p>Aux niveaux A1, A2 et B1 Cittadinanza, chaque épreuve est notée sur 12 et il faut au moins 7. De l’UNO-B1 au QUATTRO-C2, chaque épreuve est notée sur 20 et il faut au moins 11 (55 points sur 100 au minimum).</p>
        <p>Sauf au B1 Cittadinanza, une épreuve réussie reste acquise : si vous en ratez une, vous avez 18 mois pour ne repasser que celle-là (la <span lang="it">capitalizzazione</span>).</p>
      </Block>

      <Block id="inscription" n={6} title="S’inscrire à l’examen" muted>
        <p>L’inscription se fait auprès d’un centre CILS agréé : vous choisissez une session et un niveau, puis vous réglez les frais. Il y a plusieurs sessions par an, et les inscriptions ferment environ six semaines avant chaque session.</p>
        <p>Les dates, les centres et les tarifs sont sur le <a href={CILS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline">site de la CILS</a>. Nos conseillers vous aident à faire la démarche.</p>
      </Block>

      <Block id="conseils" n={7} title="Conseils pour réussir">
        <ol className="space-y-4">{['Connaissez le format par cœur : consignes, nombre de prove, minutage. Le jour J, vous ne devez rien découvrir.', 'Entraînez-vous en conditions réelles, chronomètre en main, au moins trois fois avant l’examen.', 'Ne négligez aucune épreuve : il faut le minimum dans chacune, une très bonne note ailleurs ne compense pas.', 'Écoutez et lisez de l’italien chaque jour : radio, podcasts, journaux, séries en version originale.'].map((t, i) => <li key={t} className="flex gap-4"><span className="text-2xl font-extrabold text-green-ink">{String(i + 1).padStart(2, '0')}</span><span>{t}</span></li>)}</ol>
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
