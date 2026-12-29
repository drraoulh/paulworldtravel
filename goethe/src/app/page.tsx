import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { Container, GlanceCard, OutlineLink, Overline, GreenLink } from '@/components/ui';
import { LEVELS, MODULES } from '@/content/goethe';
import { contact } from '@/content/contact';
import { isOnline } from '@/content/cours';
import Tarifs from '@/components/Tarifs';

const levelPhotos: Record<string, { src: string; alt: string }> = {
  a1: { src: '/images/famille.jpg', alt: 'Une famille réunie qui se serre dans les bras' },
  a2: { src: '/images/test-niveau.jpg', alt: 'Une jeune femme prend des notes devant son ordinateur' },
  b1: { src: '/images/groupe-tuteur.jpg', alt: 'Deux étudiants travaillent avec une formatrice' },
  b2: { src: '/images/diplomes.jpg', alt: 'De jeunes diplômés célèbrent leur réussite' },
  c1: { src: '/images/revision-maison.jpg', alt: 'Une jeune femme révise chez elle' },
  c2: { src: '/images/classe-groupe.jpg', alt: 'Un formateur et des étudiants en salle de cours' },
};

const platform = [
  { icon: 'book', title: 'Leçons par niveau', text: 'Chaque leçon : un objectif, la grammaire, le vocabulaire, une écoute et un exercice type examen. Explications en français jusqu’à l’A2.' },
  { icon: 'check', title: 'Exercices', text: 'Des séries courtes par module pour fixer chaque point, avec la correction expliquée.' },
  { icon: 'doc', title: 'Examens blancs', text: 'Le format réel : mêmes parties, même minutage, pour arriver serein le jour de l’examen. Un examen complet par niveau, en ligne.' },
  { icon: 'chart', title: 'Suivi de progression', text: 'Vos points sur 100 par module et ce qu’il reste à travailler pour atteindre 60. Bientôt en ligne.' },
];

const faq = [
  { q: 'Quel niveau dois-je passer ?', a: 'Cela dépend de votre projet : A1 pour le regroupement familial, B1 pour l’Ausbildung et la plupart des emplois, B2 pour les études et les métiers qualifiés, C1 ou C2 pour la médecine, l’enseignement et les postes exigeants. Un conseiller vous oriente gratuitement sur WhatsApp.' },
  { q: 'Les cours sont-ils en ligne ou en présentiel ?', a: 'Les deux. La plateforme fonctionne sur téléphone et ordinateur, et des cours en salle ont lieu dans nos bureaux de Douala (Bonabo) et de Yaoundé (Essos).' },
  { q: 'Est-ce que vous délivrez le Goethe-Zertifikat ?', a: 'Non. L’examen est organisé par le Goethe-Institut et ses centres agréés. Nous vous y préparons et vous aidons à vous inscrire à une session.' },
  { q: 'Combien coûte le cours ?', a: 'Vous payez par période, 3 mois minimum : 150 000 FCFA le trimestre (50 000 FCFA par mois), 270 000 FCFA le semestre (45 000 FCFA par mois) ou 400 000 FCFA l’année, qui couvre tout le parcours A1 à B2 (environ 33 300 FCFA par mois). Vous pouvez aussi payer mois par mois (50 000 FCFA par mois, 3 mois minimum) ou niveau par niveau : A1 90 000, A2 100 000, B1 130 000, B2 140 000 FCFA ; pour le C1 et le C2, contactez-nous. Cours en salle et en ligne compris. S’ajoutent 50 000 FCFA de frais d’inscription, payés une fois. Les frais d’examen sont payés au centre d’examen.' },
  { q: 'Faut-il créer un compte ?', a: 'Non. Les leçons et exercices s’ouvrent directement, et votre progression est gardée sur votre téléphone ou votre ordinateur.' },
  { q: 'La plateforme est-elle ouverte ?', a: 'Oui, pour les six niveaux : A1, A2, B1, B2, C1 et C2. Les leçons avec audio et les exercices au format de l’examen sont en ligne. Chaque niveau a aussi son examen blanc complet et chronométré, avec la note sur le barème du Goethe.' },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-rule">
        <Container className="grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div>
            <Overline dot>Allemand · niveaux A1 à C2</Overline>
            <p className="mt-5 rounded-xl border-2 border-navy bg-mist p-4 text-base font-bold leading-snug text-navy-deep sm:text-lg">Site d’apprentissage complémentaire, non affilié au Goethe-Institut. Il prépare aux examens Goethe-Zertifikat A1 à C2.</p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] sm:text-5xl">La préparation qui vous mène au certificat d’allemand dont votre projet a besoin.</h1>
            <p className="mt-6 max-w-xl text-lg text-slate">Un parcours pas à pas pour chaque niveau, des examens blancs au format réel et un suivi de vos points, pour réussir les quatre modules du premier coup.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <GreenLink href="#niveaux" arrow>Choisir mon niveau</GreenLink>
              <OutlineLink href="/guide/">Parcourir le guide</OutlineLink>
            </div>
            <p className="mt-6 text-sm text-slate">En ligne, ou en salle à Douala et à Yaoundé.</p>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src="/images/cours-en-ligne.jpg" alt="Une candidate suit un cours d’allemand en ligne avec un casque-micro" fill priority sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
            </div>
            <div className="relative z-10 mt-4 w-full sm:-mt-24 sm:ml-auto sm:w-72 lg:absolute lg:-bottom-8 lg:-left-10 lg:mt-0">
              <GlanceCard title="L’examen en bref" rows={[['Langue', 'Allemand'], ['Niveaux préparés', 'A1 à C2'], ['Modules', 'Lesen · Hören · Schreiben · Sprechen'], ['Réussite', '60 / 100']]} />
            </div>
          </div>
        </Container>
      </section>

      {/* Levels */}
      <section id="niveaux" className="scroll-mt-20 py-20">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Choisissez votre niveau</h2>
            <p className="mx-auto mt-3 max-w-xl text-slate">Partez de votre projet en Allemagne : chaque démarche demande un niveau précis.</p>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LEVELS.map((l) => (
              <li key={l.slug}>
                <Link href={`/niveaux/${l.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-rule bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative aspect-[16/10]">
                    <Image src={levelPhotos[l.slug].src} alt={levelPhotos[l.slug].alt} fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    <span className="absolute left-3 top-3 rounded-md bg-green px-2.5 py-1 text-sm font-extrabold text-navy-deep">{l.code}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold">Niveau {l.code}</h3>
                    <p className="mt-1 text-sm text-slate">{l.uses.join(' · ')}</p>
                    {isOnline(l.slug) && <p className="mt-3 self-start rounded-full bg-green/20 px-2.5 py-0.5 text-xs font-bold text-green-ink">Cours en ligne</p>}
                    <span className="mt-auto pt-4 text-sm font-bold text-green-ink">Explorer ›</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center"><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-navy underline-offset-4 hover:underline">Pas sûr ? Un conseiller vous oriente sur WhatsApp ›</a></p>
        </Container>
      </section>

      {/* Platform */}
      <section className="bg-mist py-20">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Découvrez la plateforme</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate">Du contenu concret pour progresser dans chaque module, et des statistiques pour réviser ce qui rapporte des points.</p>
          </div>
          <div className="mt-12 grid items-center gap-8 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl"><Image src="/images/revision-maison.jpg" alt="Une jeune femme révise chez elle" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" /></div>
            <ul className="space-y-4">
              {platform.map((p) => (
                <li key={p.title} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mist-strong text-navy"><Icon name={p.icon} /></span>
                  <span><strong className="block text-navy-deep">{p.title}</strong><span className="text-sm text-slate">{p.text}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Method band */}
      <section id="methode" className="scroll-mt-20 bg-navy py-10 text-white">
        <Container className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10"><Icon name="trend" className="h-6 w-6" /></span>
          <div className="flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-blue-200">Notre méthode</p>
            <p className="mt-1 text-xl font-bold text-white">Un test de niveau, un plan de travail, des examens blancs</p>
            <p className="mt-1 text-sm text-blue-100">Vous savez à chaque étape quel module travailler pour passer la barre des 60 points.</p>
          </div>
          <Link href="/guide/" className="rounded-full bg-white px-6 py-3 text-sm font-bold text-navy hover:bg-mist">Découvrir le guide</Link>
        </Container>
      </section>

      {/* Products */}
      <section id="preparations" className="scroll-mt-20 py-20">
        <Container>
          <h2 className="text-3xl font-bold">Nos préparations</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LEVELS.map((l) => (
              <li key={l.slug} className="flex flex-col overflow-hidden rounded-2xl border border-rule bg-white shadow-sm">
                <div className="flex aspect-[16/9] flex-col justify-between bg-navy-deep p-4 text-white">
                  <span className="self-start rounded-md bg-green text-navy-deep px-2.5 py-1 text-xs font-extrabold">GOETHE</span>
                  <span className="text-4xl font-extrabold">{l.code}</span>
                </div>
                <div className="flex flex-1 flex-col p-5 text-center">
                  <h3 className="font-bold">Préparation Goethe {l.code}</h3>
                  <p className="mt-1 text-sm text-slate">{Object.values(MODULES).map((m) => m.name).join(' · ')}</p>
                  {isOnline(l.slug) ? (
                    <>
                      <p className="mt-3 text-sm font-bold text-green-ink">Cours et exercices en ligne</p>
                      <Link href={`/espace/${l.slug}/`} className="mt-4 rounded-full bg-green px-5 py-2.5 text-sm font-bold text-navy-deep hover:bg-green-hover">Commencer</Link>
                    </>
                  ) : (
                    <>
                      <p className="mt-3 text-sm font-bold text-navy">Ouverture prochaine</p>
                      <a href={`${contact.whatsapp}?text=${encodeURIComponent(`Bonjour, je souhaite être prévenu de l’ouverture de la préparation Goethe ${l.code}.`)}`} target="_blank" rel="noopener noreferrer" className="mt-4 rounded-full bg-green px-5 py-2.5 text-sm font-bold text-navy-deep hover:bg-green-hover">Être prévenu</a>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Fees */}
      <section id="tarifs" className="scroll-mt-20 bg-mist py-20">
        <Container>
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Tarifs</h2>
            <p className="mt-3 text-slate">Payez par mois ou par niveau, comme vous préférez. Cours en salle et en ligne compris.</p>
          </div>
          <Tarifs />
        </Container>
      </section>

      {/* In person */}
      <section className="border-t border-rule py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl"><Image src="/images/classe-groupe.jpg" alt="Un formateur et des étudiants en salle de cours" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" /></div>
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">En ligne, ou en salle avec un formateur</h2>
            <p className="mt-4 text-slate">La plateforme vous suit partout. Si vous préférez avancer en groupe, nos formateurs vous accueillent à Douala et à Yaoundé, avec les mêmes examens blancs et le même suivi.</p>
            <ul className="mt-6 space-y-3 text-sm">
              {['Test de niveau offert pour choisir le bon groupe', 'Simulations d’oral en binôme, comme le jour de l’examen', 'Aide à l’inscription auprès d’un centre d’examen'].map((t) => <li key={t} className="flex gap-3"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-green-ink" />{t}</li>)}
            </ul>
            <div className="mt-8"><GreenLink href={contact.whatsapp} external>Parler à un conseiller</GreenLink></div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section id="questions" className="scroll-mt-20 bg-mist py-20">
        <Container className="max-w-3xl">
          <h2 className="text-center text-3xl font-bold">Questions fréquentes</h2>
          <div className="mt-10 space-y-3">
            {faq.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-white p-5 shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-navy-deep">{f.q}<Icon name="chevron" className="h-5 w-5 shrink-0 transition group-open:rotate-180" /></summary>
                <p className="mt-3 text-slate">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
