'use client';

import Link from 'next/link';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { getSupabase } from '@/lib/supabase/client';
import { safeRedirectPath } from '@/lib/redirect';
import { PasswordInput } from '@/components/PasswordInput';
import { LEGAL_VERSION } from '@/content/legal';
import { TARGETS } from '@/content/cils';

export const inputCls = 'mt-1.5 w-full rounded-lg border border-rule bg-white px-4 py-3 text-navy focus:border-navy focus:outline-none';
export const submitCls = 'mt-8 inline-flex w-full items-center justify-center rounded-full bg-green px-6 py-3.5 font-bold text-navy-deep hover:bg-green-hover disabled:opacity-60';
const LEVEL_CODES: readonly string[] = TARGETS.map((t) => t.value);

const empty = { firstName: '', lastName: '', email: '', phone: '', city: '', level: '', password: '', password2: '', website: '' };

export default function SignupForm() {
  const params = useSearchParams();
  const supabase = getSupabase();
  const wantedLevel = params.get('niveau')?.toUpperCase() ?? '';
  const [form, setForm] = useState({ ...empty, level: LEVEL_CODES.includes(wantedLevel) ? wantedLevel : '' });
  const [accepted, setAccepted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState<'sent' | 'exists' | null>(null);

  if (!supabase) {
    return <p className="text-slate">Les inscriptions ouvrent très bientôt. Écrivez-nous sur WhatsApp pour être prévenu.</p>;
  }

  const set = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.website) return; // Honeypot filled: a robot.
    if (!accepted) return setError('Acceptez les conditions pour créer votre compte.');
    if (form.password.length < 8) return setError('Le mot de passe doit contenir au moins 8 caractères.');
    if (form.password !== form.password2) return setError('Les deux mots de passe ne correspondent pas.');
    setBusy(true);
    const suite = safeRedirectPath(params.get('suite'));
    const { data, error: err } = await supabase.auth.signUp({
      email: form.email.trim(),
      password: form.password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/confirm/?suite=${encodeURIComponent(suite)}`,
        data: {
          site: 'italiano',
          legal_acceptance: { version: LEGAL_VERSION, accepted: true, accepted_at: new Date().toISOString() },
          first_name: form.firstName.trim(),
          last_name: form.lastName.trim(),
          phone: form.phone.trim(),
          city: form.city.trim(),
          target_level: form.level,
        },
      },
    });
    setBusy(false);
    if (err) {
      return setError(/registered|already/i.test(err.message)
        ? 'Un compte existe déjà avec cet email. Connectez-vous avec votre mot de passe.'
        : 'La création du compte a échoué. Vérifiez votre email et réessayez.');
    }
    // Supabase hides existing accounts: an empty identity list means the email is already used.
    setDone(data.user && data.user.identities?.length === 0 ? 'exists' : 'sent');
  };

  if (done === 'sent') {
    return (
      <div role="status">
        <h1 className="text-2xl font-extrabold text-navy-deep">Vérifiez votre boîte mail</h1>
        <p className="mt-4 text-slate">Un lien de confirmation a été envoyé à <strong className="text-navy">{form.email}</strong>. Cliquez dessus pour activer votre compte, puis connectez-vous.</p>
        <p className="mt-4 text-sm text-slate">Rien reçu après quelques minutes ? Regardez dans les courriers indésirables.</p>
      </div>
    );
  }
  if (done === 'exists') {
    return (
      <div role="status">
        <h1 className="text-2xl font-extrabold text-navy-deep">Vous avez déjà un compte</h1>
        <p className="mt-4 text-slate">Un compte Paul World Travel existe déjà avec <strong className="text-navy">{form.email}</strong>, par exemple pour la préparation au TCF Canada. Connectez-vous avec le même mot de passe : votre espace d’italien sera créé à la première connexion.</p>
        <Link href="/connexion/" className={submitCls}>Me connecter</Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate={false}>
      <h1 className="text-2xl font-extrabold text-navy-deep">Créer mon compte</h1>
      <p className="mt-2 text-sm text-slate">Gratuit. Votre compte d’italien est séparé de la préparation au TCF Canada.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block"><span className="text-sm font-semibold text-navy">Prénom</span><input name="firstName" value={form.firstName} onChange={set} required autoComplete="given-name" className={inputCls} /></label>
        <label className="block"><span className="text-sm font-semibold text-navy">Nom</span><input name="lastName" value={form.lastName} onChange={set} required autoComplete="family-name" className={inputCls} /></label>
        <label className="block sm:col-span-2"><span className="text-sm font-semibold text-navy">Email</span><input type="email" name="email" value={form.email} onChange={set} required autoComplete="email" className={inputCls} /></label>
        <label className="block"><span className="text-sm font-semibold text-navy">Téléphone WhatsApp</span><input type="tel" name="phone" value={form.phone} onChange={set} required autoComplete="tel" placeholder="+237 6…" className={inputCls} /></label>
        <label className="block"><span className="text-sm font-semibold text-navy">Ville</span><input name="city" value={form.city} onChange={set} autoComplete="address-level2" className={inputCls} /></label>
        <label className="block sm:col-span-2"><span className="text-sm font-semibold text-navy">Niveau que vous préparez</span>
          <select name="level" value={form.level} onChange={set} required className={inputCls}>
            <option value="" disabled>Choisir…</option>
            {TARGETS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </label>
        <label className="block"><span className="text-sm font-semibold text-navy">Mot de passe</span><PasswordInput name="password" value={form.password} onChange={set} required minLength={8} autoComplete="new-password" className={inputCls} /></label>
        <label className="block"><span className="text-sm font-semibold text-navy">Confirmer le mot de passe</span><PasswordInput name="password2" value={form.password2} onChange={set} required minLength={8} autoComplete="new-password" className={inputCls} /></label>
      </div>
      <input name="website" value={form.website} onChange={set} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="mt-6 flex gap-3 text-sm text-slate">
        <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#4d6a00]" />
        <span>J’accepte que Paul World Travel utilise ces informations pour gérer mon compte et me contacter au sujet de ma préparation (voir les <Link href="/mentions-legales/#donnees" className="font-semibold text-navy underline">mentions légales</Link>).</span>
      </label>
      {error && <p className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-800" role="alert">{error}</p>}
      <button type="submit" disabled={busy} className={submitCls}>{busy ? 'Un instant…' : 'Créer mon compte'}</button>
    </form>
  );
}
