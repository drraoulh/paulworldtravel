import type { Metadata } from 'next';
import { Container } from '@/components/ui';
import { contact } from '@/content/contact';
import { publisher } from '@/content/legal';

export const metadata: Metadata = { title: 'Mentions légales' };

export default function Legal() {
  return (
    <Container className="max-w-3xl py-16">
      <h1 className="text-4xl font-extrabold">Mentions légales</h1>
      <div className="mt-8 space-y-6 text-slate">
        <section><h2 className="text-xl font-bold">Éditeur</h2><p className="mt-2">{publisher.name} ({publisher.shortName}), {publisher.form} au capital de {publisher.capital}. Siège : {publisher.headquarters}. RCCM {publisher.rccm}.</p></section>
        <section><h2 className="text-xl font-bold">Direction de la publication</h2><p className="mt-2">{publisher.manager}, gérant. Email : <a href={`mailto:${contact.email}`} className="text-navy underline">{contact.email}</a>. Téléphone : <a href={contact.phoneHref} className="text-navy underline">{contact.phone}</a>.</p></section>
        <section><h2 className="text-xl font-bold">Hébergement</h2><p className="mt-2">Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</p></section>
        <section id="donnees"><h2 className="text-xl font-bold">Données personnelles</h2><p className="mt-2">Pour créer votre compte, nous enregistrons votre nom, votre email, votre téléphone, votre ville et le niveau que vous préparez, puis vos résultats d’entraînement. Ils servent à gérer votre compte, suivre votre préparation et vous contacter à ce sujet ; ils ne sont ni vendus ni cédés. Ils sont hébergés chez Supabase (base de données) et Vercel (site). Votre compte d’italien est distinct de la préparation au TCF Canada, mais l’identifiant de connexion (email et mot de passe) est commun aux sites Paul World Travel. Pour consulter, corriger ou supprimer vos données, écrivez à <a href={`mailto:${contact.email}`} className="text-navy underline">{contact.email}</a>.</p></section>
        <section><h2 className="text-xl font-bold">CILS</h2><p className="mt-2">La CILS (Certificazione di Italiano come Lingua Straniera) est une certification de l’Università per Stranieri di Siena. Paul World Travel est un centre de préparation indépendant : il n’organise pas l’examen et n’a pas de lien avec l’université. Les cours, exercices et examens blancs de ce site sont écrits pour lui et ne reprennent aucun sujet officiel.</p></section>
        <section><h2 className="text-xl font-bold">Photographies</h2><p className="mt-2">Photographies d’illustration sous licence Pexels : elles ne représentent ni nos locaux ni nos candidats.</p></section>
      </div>
    </Container>
  );
}
