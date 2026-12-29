'use client';

import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { safeRedirectPath } from '@/lib/redirect';
import { getSupabase } from '@/lib/supabase/client';
import { PasswordInput } from '@/components/PasswordInput';
import { inputCls, submitCls } from '../inscription/SignupForm';

export default function LoginForm() {
  const supabase = getSupabase();
  const params = useSearchParams();
  const [mode, setMode] = useState<'login' | 'reset'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: 'error' | 'info'; text: string } | null>(
    params.get('erreur') === 'lien'
      ? { kind: 'error', text: 'Si vous venez de confirmer votre adresse, connectez-vous avec votre mot de passe. Sinon, le lien a expiré : demandez-en un nouveau ci-dessous.' }
      : null
  );

  if (!supabase) return <p className="text-slate">L’espace candidat ouvre très bientôt.</p>;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      setBusy(false);
      if (error) {
        return setMessage({ kind: 'error', text: /confirm/i.test(error.message) ? 'Confirmez d’abord votre adresse avec le lien reçu par email.' : 'Email ou mot de passe incorrect.' });
      }
      // Full navigation: the server must receive the new session cookie with the request.
      window.location.assign(safeRedirectPath(params.get('suite')));
    } else {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/auth/confirm/?suite=/auth/nouveau-mot-de-passe/`,
      });
      setBusy(false);
      setMessage(error
        ? { kind: 'error', text: 'L’envoi a échoué. Réessayez dans quelques minutes.' }
        : { kind: 'info', text: 'Si un compte existe avec cet email, vous allez recevoir un lien pour choisir un nouveau mot de passe.' });
    }
  };

  return (
    <form onSubmit={submit}>
      <h1 className="text-2xl font-extrabold text-navy-deep">{mode === 'login' ? 'Connexion' : 'Mot de passe oublié'}</h1>
      {mode === 'login' && <p className="mt-2 text-sm text-slate">Le compte du site d’italien est indépendant : il ne sert pas pour le TCF Canada ni pour l’allemand.</p>}
      <label className="mt-6 block"><span className="text-sm font-semibold text-navy">Email</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" className={inputCls} /></label>
      {mode === 'login' && (
        <label className="mt-5 block"><span className="text-sm font-semibold text-navy">Mot de passe</span><PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" className={inputCls} /></label>
      )}
      {message && <p className={`mt-6 rounded-lg p-4 text-sm ${message.kind === 'error' ? 'bg-red-50 text-red-800' : 'bg-mist text-navy'}`} role={message.kind === 'error' ? 'alert' : 'status'}>{message.text}</p>}
      <button type="submit" disabled={busy} className={submitCls}>{busy ? 'Un instant…' : mode === 'login' ? 'Me connecter' : 'Recevoir le lien'}</button>
      <button type="button" onClick={() => { setMode(mode === 'login' ? 'reset' : 'login'); setMessage(null); }} className="mt-5 text-sm font-semibold text-navy underline decoration-2 underline-offset-4">
        {mode === 'login' ? 'Mot de passe oublié ?' : 'Retour à la connexion'}
      </button>
    </form>
  );
}
