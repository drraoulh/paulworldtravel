import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { Container, GlanceCard, OutlineLink, Overline, GreenLink } from '@/components/ui';
import { LEVELS } from '@/content/cils';
import { contact } from '@/content/contact';
import { EXERCICES, isOnline } from '@/content/cours';
import { EXAMENS } from '@/content/examen';
import WordOfTheDay from '@/components/WordOfTheDay';

const levelPhotos: Record<string, { src: string; alt: string }> = {
  a1: { src: '/images/famille.jpg', alt: 'Une famille réunie qui se serre dans les bras' },
  a2: { src: '/images/test-niveau.jpg', alt: 'Une jeune femme prend des notes devant son ordinateur' },
  cittadinanza: { src: '/images/diplomes.jpg', alt: 'De jeunes diplômés célèbrent leur réussite' },
  b1: { src: '/images/groupe-tuteur.jpg', alt: 'Deux étudiants travaillent avec une formatrice' },
  b2: { src: '/images/classe-groupe.jpg', alt: 'Un formateur et des étudiants en salle de cours' },
  c1: { src: '/images/revision-maison.jpg', alt: 'Une jeune femme révise chez elle' },
  c2: { src: '/images/cours-en-ligne.jpg', alt: 'Une candidate suit un cours en ligne avec un casque-micro' },
};

const steps = [
  { t: 'Choisissez votre niveau', d: 'Chaque page de niveau détaille les épreuves de la CILS, leur durée et la note à atteindre.' },
  { t: 'Apprenez pas à pas', d: 'Des leçons courtes, dans l’ordre : grammaire expliquée en français, vocabulaire avec audio, écoute et test.' },
  { t: 'Passez un examen blanc', d: 'Le format réel, chronométré, noté sur le barème de la CILS. Vous voyez tout de suite l’épreuve à retravailler.' },
];

const platform = [
  { icon: 'book', title: 'Un cours complet, de A1 à B2', text: 'Chaque leçon : un objectif, la grammaire, le vocabulaire avec sa prononciation, une écoute et un exercice type examen. Une leçon s’ouvre quand la précédente est réussie.' },
  { icon: 'doc', title: 'Examens blancs au format CILS', text: 'Ascolto, Lettura, Strutture, Produzione scritta et orale : mêmes épreuves, même minutage, même barème (7 sur 12 ou 11 sur 20 par épreuve).' },
  { icon: 'pen', title: 'Vos textes corrigés', text: 'Évaluez-vous avec les critères de la CILS, puis envoyez votre texte à un enseignant : sa note et son commentaire arrivent dans votre espace.' },
  { icon: 'chart', title: 'Suivi de progression', text: 'Vos leçons validées, vos notes par épreuve et votre vocabulaire, au même endroit, sur téléphone comme sur ordinateur.' },
];

const faq = [
  { q: 'Quel examen passer pour la nationalité italienne ?', a: 'La demande de nationalité (par mariage ou par résidence) exige un niveau B1. La CILS B1 Cittadinanza a été créée pour cela : quatre épreuves notées sur 12, il faut au moins 7 dans chacune. Si une épreuve est ratée, on repasse tout l’examen.' },
  { q: 'Quelle différence entre le B1 Cittadinanza et l’UNO-B1 ?', a: 'Le B1 Cittadinanza est plus court (environ 2 heures d’écrit) et n’a pas d’épreuve de grammaire séparée ; il sert à la nationalité. L’UNO-B1 compte cinq épreuves notées sur 20 et sert aussi pour le travail ou certaines formations.' },
  { q: 'Est-ce que vous délivrez la CILS ?', a: 'Non. La CILS est une certification de l’Università per Stranieri di Siena, passée dans ses centres agréés. Nous vous y préparons et vous aidons à vous inscrire à une session. Nos examens blancs sont écrits pour ce site et ne reprennent aucun sujet officiel.' },
  { q: 'Les cours sont-ils en ligne ou en présentiel ?', a: 'Les deux. La plateforme fonctionne sur téléphone et ordinateur, et des cours en salle ont lieu dans nos bureaux de Douala (Bonabo) et de Yaoundé (Essos).' },
  { q: 'Faut-il un compte ?', a: 'Oui, un compte gratuit : il garde votre progression, vos notes et votre vocabulaire, et permet à un enseignant de corriger vos textes.' },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-rule">
        <Container className="grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div>
            <Overline dot>Italien · CILS A1 à C2</Overline>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] sm:text-5xl">Apprenez l’italien et réussissez la CILS, du premier mot au B1 Cittadinanza.</h1>
            <p className="mt-6 max-w-xl text-lg text-slate">Un cours pas à pas avec audio, des exercices pour chaque épreuve et des examens blancs au format réel, chronométrés et notés comme le jour J.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <GreenLink href="/inscription/" arrow>Créer mon compte gratuit</GreenLink>
              <OutlineLink href="/niveaux/cittadinanza/">Le B1 Cittadinanza</OutlineLink>
            </div>
            <p className="mt-6 text-sm text-slate">Site de préparation indépendant, non affilié à l’Università per Stranieri di Siena.</p>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src="/images/cours-en-ligne.jpg" alt="Une candidate suit un cours en ligne avec un casque-micro" fill priority sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
            </div>
            <div className="relative z-10 mt-4 w-full sm:-mt-24 sm:ml-auto sm:w-72 lg:absolute lg:-bottom-8 lg:-left-10 lg:mt-0">
              <GlanceCard title="La CILS en bref" rows={[['Langue', 'Italien'], ['Délivrée par', 'Università per Stranieri di Siena'], ['Épreuves', 'Ascolto · Lettura · Strutture · Scritta · Orale'], ['Réussite', '7 / 12 ou 11 / 20 par épreuve']]} />
            </div>
          </div>
        </Container>
      </section>

      {/* Levels */}
      <section id="niveaux" className="scroll-mt-20 py-20">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Choisissez votre niveau</h2>
            <p className="mx-auto mt-3 max-w-xl text-slate">Partez de votre projet : nationalité, séjour, études ou travail en Italie.</p>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LEVELS.map((l) => {
              const exam = Boolean(EXAMENS[l.slug]);
              const lessons = isOnline(l.slug);
              const exercises = Boolean(EXERCICES[l.slug]);
              return (
                <li key={l.slug} className={l.slug === 'cittadinanza' ? 'sm:col-span-2 lg:col-span-1' : undefined}>
                  <Link href={`/niveaux/${l.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-rule bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="relative aspect-[16/10]">
                      <Image src={levelPhotos[l.slug].src} alt={levelPhotos[l.slug].alt} fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                      <span className="absolute left-3 top-3 rounded-md bg-green px-2.5 py-1 text-sm font-extrabold text-navy-deep">{l.short}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-lg font-bold">{l.exam}</h3>
                      <p className="mt-1 text-sm text-slate">{l.tagline}</p>
                      <p className="mt-3 flex flex-wrap gap-1.5 text-xs font-bold">
                        {lessons && <span className="rounded-full bg-green/20 px-2.5 py-0.5 text-green-ink">Cours en ligne</span>}
                        {exercises && <span className="rounded-full bg-mist px-2.5 py-0.5 text-navy">Exercices</span>}
                        {exam && <span className="rounded-full bg-mist px-2.5 py-0.5 text-navy">Examen blanc</span>}
                        {!lessons && !exercises && !exam && <span className="rounded-full bg-mist px-2.5 py-0.5 text-slate">Ouverture prochaine</span>}
                      </p>
                      <span className="mt-auto pt-4 text-sm font-bold text-green-ink">Voir le niveau ›</span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 text-center"><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-navy underline-offset-4 hover:underline">Pas sûr ? Un conseiller vous oriente sur WhatsApp ›</a></p>
        </Container>
      </section>

      {/* How it works + word of the day */}
      <section id="methode" className="scroll-mt-20 bg-mist py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Comment ça marche</h2>
            <ol className="mt-8 space-y-4">
              {steps.map((s, i) => (
                <li key={s.t} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-lg font-extrabold text-white">{i + 1}</span>
                  <span><strong className="block text-navy-deep">{s.t}</strong><span className="text-sm text-slate">{s.d}</span></span>
                </li>
              ))}
            </ol>
          </div>
          <WordOfTheDay />
        </Container>
      </section>

      {/* Platform */}
      <section className="py-20">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Découvrez la plateforme</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate">Du contenu original, écrit pour ce site, et un suivi qui montre l’épreuve à travailler.</p>
          </div>
          <div className="mt-12 grid items-center gap-8 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl"><Image src="/images/revision-maison.jpg" alt="Une jeune femme révise chez elle" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" /></div>
            <ul className="space-y-4">
              {platform.map((p) => (
                <li key={p.title} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-rule">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mist-strong text-navy"><Icon name={p.icon} /></span>
                  <span><strong className="block text-navy-deep">{p.title}</strong><span className="text-sm text-slate">{p.text}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Method band */}
      <section id="preparations" className="scroll-mt-20 bg-navy py-10 text-white">
        <Container className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10"><Icon name="trend" className="h-6 w-6" /></span>
          <div className="flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-blue-200">Tout savoir sur l’examen</p>
            <p className="mt-1 text-xl font-bold text-white">Niveaux, épreuves, notation, inscription : le guide de la CILS</p>
            <p className="mt-1 text-sm text-blue-100">Pour savoir quel niveau passer et ce qui vous attend le jour J.</p>
          </div>
          <Link href="/guide/" className="rounded-full bg-white px-6 py-3 text-sm font-bold text-navy hover:bg-mist">Lire le guide</Link>
        </Container>
      </section>

      {/* In person */}
      <section className="py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl"><Image src="/images/classe-groupe.jpg" alt="Un formateur et des étudiants en salle de cours" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" /></div>
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">En ligne, ou en salle avec un formateur</h2>
            <p className="mt-4 text-slate">La plateforme vous suit partout. Si vous préférez avancer en groupe, nos formateurs vous accueillent à Douala et à Yaoundé, avec les mêmes examens blancs et le même suivi.</p>
            <ul className="mt-6 space-y-3 text-sm">
              {['Test de niveau offert pour choisir le bon groupe', 'Simulations d’oral face à un examinateur, comme à la CILS', 'Aide à l’inscription auprès d’un centre d’examen'].map((t) => <li key={t} className="flex gap-3"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-green-ink" />{t}</li>)}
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
