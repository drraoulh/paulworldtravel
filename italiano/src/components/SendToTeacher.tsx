'use client';

import Link from 'next/link';
import { useState } from 'react';
import { sendWriting } from '@/lib/student';

type Props = { level: string; source: 'exercice' | 'examen'; refId: string; title: string; prompt: string; text: string; min?: number };

/** Sends the student's text to the teachers; the correction then appears in the student space. */
export default function SendToTeacher({ level, source, refId, title, prompt, text, min = 15 }: Props) {
  const [state, setState] = useState<'idle' | 'busy' | 'sent' | 'error'>('idle');
  const [sentText, setSentText] = useState('');
  const n = text.trim().split(/\s+/).filter(Boolean).length;
  const changed = state === 'sent' && sentText !== text;

  const send = async () => {
    setState('busy');
    const ok = await sendWriting({ level, source, ref: refId, title, prompt, content: text });
    setState(ok ? 'sent' : 'error');
    if (ok) setSentText(text);
  };

  return (
    <div className="rounded-xl border border-rule bg-white p-5">
      <p className="text-sm font-semibold text-navy">Faire corriger par un enseignant</p>
      <p className="mt-1 text-sm text-slate">Un enseignant note votre texte sur 100 et vous laisse un commentaire. Vous le retrouvez dans <Link href="/espace/#corrections" className="font-semibold text-navy underline underline-offset-4">Mon espace</Link>.</p>
      {state === 'sent' && !changed ? (
        <p className="mt-3 rounded-lg bg-green-ink/15 p-3 text-sm font-semibold text-green-ink" role="status">Texte envoyé. Vous serez noté dans votre espace.</p>
      ) : (
        <button type="button" onClick={send} disabled={state === 'busy' || n < min} className="mt-3 rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-deep disabled:opacity-50">
          {state === 'busy' ? 'Envoi…' : changed ? 'Renvoyer la nouvelle version' : 'Envoyer à mon enseignant'}
        </button>
      )}
      {n < min && state !== 'sent' && <p className="mt-2 text-xs text-slate">Écrivez au moins {min} mots pour envoyer votre texte.</p>}
      {state === 'error' && <p className="mt-2 text-sm text-red-700" role="alert">L’envoi a échoué. Vérifiez que vous êtes connecté, puis réessayez.</p>}
    </div>
  );
}
