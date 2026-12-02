import type { Metadata } from 'next';
import LoginForm from './LoginForm';

export const metadata: Metadata = { title: 'Connexion' };

export default async function Page({ searchParams }: { searchParams: Promise<{ erreur?: string }> }) {
  const { erreur } = await searchParams;
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-4 py-10">
      <p className="text-sm font-medium text-slate">Paul World Travel</p>
      <h1 className="mt-1 text-2xl font-semibold tracking-tight text-night">Espace équipe</h1>
      <p className="mt-2 text-slate">Connectez-vous pour tenir votre caisse. Les comptes sont créés par la direction.</p>
      {erreur === 'acces' && <p role="alert" className="mt-4 rounded-lg bg-bad-bg px-3 py-2 text-sm text-bad">Ce compte n’a pas accès à l’espace équipe.</p>}
      <LoginForm />
    </main>
  );
}
