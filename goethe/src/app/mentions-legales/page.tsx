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
        <section><h2 className="text-xl font-bold">Goethe-Zertifikat</h2><p className="mt-2">Goethe-Zertifikat est un examen du Goethe-Institut e.V. Paul World Travel est un centre de préparation indépendant : il n’organise pas l’examen et n’a pas de lien avec le Goethe-Institut.</p></section>
        <section><h2 className="text-xl font-bold">Photographies</h2><p className="mt-2">Photographies d’illustration sous licence Pexels : elles ne représentent ni nos locaux ni nos candidats.</p></section>
      </div>
    </Container>
  );
}
