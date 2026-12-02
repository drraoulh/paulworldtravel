'use client';

import { useActionState } from 'react';
import { signIn, type FormState } from '../actions';

export default function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(signIn, undefined);
  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block"><span className="mb-1 block text-sm font-medium">Email</span>
        <input name="email" type="email" autoComplete="username" required className="field" /></label>
      <label className="block"><span className="mb-1 block text-sm font-medium">Mot de passe</span>
        <input name="password" type="password" autoComplete="current-password" required className="field" /></label>
      <button disabled={pending} className="btn w-full">{pending ? 'Connexion…' : 'Se connecter'}</button>
      {state?.error && <p role="alert" className="text-sm font-medium text-bad">{state.error}</p>}
    </form>
  );
}
