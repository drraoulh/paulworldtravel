import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { Container } from '@/components/ui';
import LoginForm from './LoginForm';

export const metadata: Metadata = { title: 'Connexion à votre espace', robots: { index: false } };

export default function Connexion() {
  return (
    <section className="bg-mist py-12 sm:py-16">
      <Container className="grid max-w-5xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="relative hidden h-[520px] overflow-hidden rounded-3xl lg:block">
          <Image src="/images/revision-maison.jpg" alt="" fill sizes="480px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/10 to-transparent" />
          <p className="absolute bottom-8 left-8 right-8 text-3xl font-extrabold leading-tight text-white">Chaque exercice vous rapproche de votre certificat.</p>
        </div>
        <div>
          <div className="rounded-2xl border border-rule bg-white p-6 shadow-sm sm:p-10"><Suspense><LoginForm /></Suspense></div>
          <p className="mt-6 text-center text-slate">Pas encore de compte ? <Link href="/inscription/" className="font-semibold text-navy underline decoration-2 underline-offset-4">Créer mon compte</Link></p>
        </div>
      </Container>
    </section>
  );
}
