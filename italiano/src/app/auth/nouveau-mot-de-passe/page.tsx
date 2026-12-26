'use client';

import { useState, type FormEvent } from 'react';
import { Container } from '@/components/ui';
import { getSupabase } from '@/lib/supabase/client';
import { PasswordInput } from '@/components/PasswordInput';
import { inputCls, submitCls } from '../../inscription/SignupForm';

export default function NouveauMotDePasse() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const supabase = getSupabase();
    if (!supabase) return setError('Le service de comptes n’est pas disponible. Contactez-nous sur WhatsApp.');
    if (password.length < 8) return setError('Le mot de passe doit contenir au moins 8 caractères.');
    setBusy(true);
    const { error: err } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (err) return setError('Le lien a expiré. Demandez un nouveau lien depuis la page de connexion.');
    window.location.assign('/espace/');
  };

  return (
    <section className="bg-mist py-12 sm:py-16">
      <Container className="max-w-lg">
        <form onSubmit={submit} className="rounded-2xl border border-rule bg-white p-6 shadow-sm sm:p-10">
          <h1 className="text-2xl font-extrabold text-navy-deep">Choisir un nouveau mot de passe</h1>
          <p className="mt-2 text-sm text-slate">Il sert aussi pour vos autres espaces Paul World Travel.</p>
          <label className="mt-6 block"><span className="text-sm font-semibold text-navy">Nouveau mot de passe</span><PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} autoComplete="new-password" className={inputCls} /></label>
          {error && <p className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-800" role="alert">{error}</p>}
          <button type="submit" disabled={busy} className={submitCls}>Enregistrer</button>
        </form>
      </Container>
    </section>
  );
}
