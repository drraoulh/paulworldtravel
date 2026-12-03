'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { signIn, type FormState } from '../actions';

export default function LoginForm({ names }: { names: string[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(signIn, undefined);
  const [chosen, setChosen] = useState<string | null>(null);
  const [direction, setDirection] = useState(false);
  const pw = useRef<HTMLInputElement>(null);
  useEffect(() => { if (chosen) pw.current?.focus(); }, [chosen]);

  return (
    <form action={action} className="mt-6 space-y-4">
      {!direction ? (
        <fieldset>
          <legend className="sr-only">Votre nom</legend>
          {names.length === 0 && <p className="text-center text-slate">Aucun employé n’est encore enregistré.</p>}
          <div className="grid grid-cols-2 gap-3">
            {names.map((n) => (
              <label key={n} className="block">
                <input type="radio" name="login_name" value={n} checked={chosen === n} onChange={() => setChosen(n)} className="peer sr-only" required />
                <span className="flex min-h-16 cursor-pointer items-center justify-center rounded-xl border border-rule bg-surface px-3 text-lg font-semibold text-night hover:bg-paper peer-checked:border-ocean peer-checked:bg-[#e8f0fd] peer-checked:text-ocean peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-ocean">{n}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <label className="block"><span className="mb-1 block text-sm font-medium">Nom</span>
          <input name="login_name" required autoComplete="username" autoCapitalize="characters" defaultValue="" placeholder="ADMIN" className="field" /></label>
      )}
      {(chosen || direction) && (
        <label className="block"><span className="mb-1 block text-sm font-medium">Mot de passe</span>
          <input ref={pw} name="password" type="password" autoComplete="current-password" required className="field" /></label>
      )}
      {(chosen || direction) && <button disabled={pending} className="btn w-full">{pending ? 'Connexion…' : 'Se connecter'}</button>}
      {state?.error && <p role="alert" className="text-center text-sm font-medium text-bad">{state.error}</p>}
      <p className="pt-2 text-center text-sm">
        <button type="button" onClick={() => { setDirection(!direction); setChosen(null); }} className="text-slate underline underline-offset-2">
          {direction ? '← Retour à la liste des noms' : 'Accès direction'}
        </button>
      </p>
    </form>
  );
}
