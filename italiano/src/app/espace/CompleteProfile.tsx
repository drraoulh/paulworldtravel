'use client';

import Link from 'next/link';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { getSupabase } from '@/lib/supabase/client';
import { LEGAL_VERSION } from '@/content/legal';
import { TARGETS } from '@/content/cils';
import { inputCls, submitCls } from '../inscription/SignupForm';

type Initial = { firstName: string; lastName: string; phone: string; city: string };

/** Creates the Italian profile of someone who signed up on the TCF site first. */
export default function CompleteProfile({ email, initial }: { email: string; initial: Initial }) {
  const [form, setForm] = useState({ ...initial, level: '' });
  const [accepted, setAccepted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const set = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!accepted) return setError('Acceptez les conditions pour ouvrir votre espace d’italien.');
    const supabase = getSupabase();
    const { data: { user } } = (await supabase?.auth.getUser()) ?? { data: { user: null } };
    if (!supabase || !user) return setError('Votre session a expiré. Reconnectez-vous.');
    setBusy(true);
    const { error: err } = await supabase.from('italiano_profiles').insert({
      id: user.id, email, first_name: form.firstName.trim(), last_name: form.lastName.trim(),
      phone: form.phone.trim(), city: form.city.trim(), target_level: form.level, legal_version: LEGAL_VERSION,
    });
    setBusy(false);
    if (err) return setError('L’enregistrement a échoué. Réessayez dans un instant.');
    window.location.reload();
  };

  return (
    <form onSubmit={submit}>
      <h1 className="text-2xl font-extrabold text-navy-deep">Ouvrir mon espace d’italien</h1>
      <p className="mt-2 text-sm text-slate">Vous êtes connecté avec <strong className="text-navy">{email}</strong>. Votre espace d’italien est séparé de votre préparation au TCF Canada : vérifiez vos informations et choisissez votre niveau.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block"><span className="text-sm font-semibold text-navy">Prénom</span><input name="firstName" value={form.firstName} onChange={set} required className={inputCls} /></label>
        <label className="block"><span className="text-sm font-semibold text-navy">Nom</span><input name="lastName" value={form.lastName} onChange={set} required className={inputCls} /></label>
        <label className="block"><span className="text-sm font-semibold text-navy">Téléphone WhatsApp</span><input type="tel" name="phone" value={form.phone} onChange={set} required className={inputCls} /></label>
        <label className="block"><span className="text-sm font-semibold text-navy">Ville</span><input name="city" value={form.city} onChange={set} className={inputCls} /></label>
        <label className="block sm:col-span-2"><span className="text-sm font-semibold text-navy">Niveau que vous préparez</span>
          <select name="level" value={form.level} onChange={set} required className={inputCls}>
            <option value="" disabled>Choisir…</option>
            {TARGETS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </label>
      </div>
      <label className="mt-6 flex gap-3 text-sm text-slate">
        <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#4d6a00]" />
        <span>J’accepte que Paul World Travel utilise ces informations pour gérer mon compte et me contacter au sujet de ma préparation (voir les <Link href="/mentions-legales/#donnees" className="font-semibold text-navy underline">mentions légales</Link>).</span>
      </label>
      {error && <p className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-800" role="alert">{error}</p>}
      <button type="submit" disabled={busy} className={submitCls}>{busy ? 'Un instant…' : 'Ouvrir mon espace'}</button>
    </form>
  );
}
