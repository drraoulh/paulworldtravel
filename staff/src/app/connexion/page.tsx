import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import LoginForm from './LoginForm';

export const metadata: Metadata = { title: 'Connexion' };

export default async function Page({ searchParams }: { searchParams: Promise<{ erreur?: string }> }) {
  const { erreur } = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase.rpc('staff_login_names');
  const names = ((data ?? []) as { login_name: string }[]).map((r) => r.login_name);
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-10">
      <div className="text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo.png" alt="Paul World Travel" width={800} height={607} className="mx-auto h-28 w-auto" />
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-night">Espace équipe</h1>
        <p className="mt-1 text-slate">Touchez votre nom, puis saisissez votre mot de passe.</p>
      </div>
      {erreur === 'acces' && <p role="alert" className="mt-4 rounded-lg bg-bad-bg px-3 py-2 text-sm text-bad">Ce compte n’a pas accès à l’espace équipe.</p>}
      <LoginForm names={names} />
    </main>
  );
}
