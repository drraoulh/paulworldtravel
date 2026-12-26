import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { Container } from '@/components/ui';
import SignupForm from './SignupForm';

export const metadata: Metadata = { title: 'Créer mon compte', robots: { index: false } };

export default function Inscription() {
  return (
    <section className="bg-mist py-12 sm:py-16">
      <Container className="max-w-2xl">
        <div className="rounded-2xl border border-rule bg-white p-6 shadow-sm sm:p-10">
          <Suspense><SignupForm /></Suspense>
        </div>
        <p className="mt-6 text-center text-slate">Déjà un compte ? <Link href="/connexion/" className="font-semibold text-navy underline decoration-2 underline-offset-4">Me connecter</Link></p>
      </Container>
    </section>
  );
}
