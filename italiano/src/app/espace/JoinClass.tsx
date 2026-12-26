'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { getSupabase } from '@/lib/supabase/client';

/** The student types the code their teacher gave them to join the class. */
export default function JoinClass({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const supabase = getSupabase();
    if (!supabase) return setError('Connexion impossible pour le moment.');
    setBusy(true);
    const { data, error: err } = await supabase.rpc('italiano_join_class', { join_code: code });
    setBusy(false);
    if (err) return setError('L’inscription a échoué. Réessayez dans un instant.');
    if (!data?.length) return setError('Ce code ne correspond à aucune classe ouverte. Vérifiez-le auprès de votre enseignant.');
    setCode('');
    router.refresh();
  };

  return (
    <form onSubmit={submit} className={compact ? 'mt-4' : ''}>
      <label className="block text-sm font-semibold text-navy" htmlFor="class-code">{compact ? 'Rejoindre une autre classe' : 'Code de la classe'}</label>
      <div className="mt-1.5 flex gap-2">
        <input id="class-code" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} required minLength={6} maxLength={6} autoComplete="off" spellCheck={false} placeholder="ABC234" className="w-full min-w-0 rounded-full border border-rule bg-white px-4 py-2 font-mono tracking-[0.2em] text-navy focus:border-navy focus:outline-none" />
        <button type="submit" disabled={busy} className="shrink-0 rounded-full bg-green px-4 py-2 text-sm font-bold text-navy-deep hover:bg-green-hover disabled:opacity-60">{busy ? '…' : 'Rejoindre'}</button>
      </div>
      {error && <p className="mt-2 text-sm text-red-700" role="alert">{error}</p>}
    </form>
  );
}
