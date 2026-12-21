'use client';

import { useState } from 'react';
import SendToTeacher from '@/components/SendToTeacher';

const count = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

/** Free writing: the candidate writes, ticks the points covered, then compares with a model answer. */
type Send = { level: string; refId: string; title: string; prompt: string };

export default function Writing({ points, words, model, send }: { points: string[]; words: string; model: string; send?: Send }) {
  const [text, setText] = useState('');
  const [ticked, setTicked] = useState<boolean[]>(() => points.map(() => false));
  const [shown, setShown] = useState(false);
  const n = count(text);

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-rule bg-white p-5">
        <p className="text-sm font-semibold text-navy">Dans votre texte ({words}) :</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate">{points.map((pt) => <li key={pt}>{pt}</li>)}</ol>
      </div>

      <label className="block">
        <span className="text-sm font-semibold text-navy">Votre texte</span>
        <textarea lang="de" value={text} onChange={(e) => setText(e.target.value)} rows={8} spellCheck={false} className="mt-1 w-full rounded-xl border-2 border-rule bg-white p-4 text-navy outline-none focus:border-navy" placeholder="Schreiben Sie hier…" />
        <span className="mt-1 block text-right text-xs text-slate">{n} mot{n > 1 ? 's' : ''}</span>
      </label>

      <fieldset className="rounded-xl border border-rule bg-white p-5">
        <legend className="px-1 text-sm font-semibold text-navy">Relisez-vous : avez-vous…</legend>
        <ul className="space-y-2 text-sm">
          {[...points, 'commencé et terminé par une formule adaptée (Liebe… / Sehr geehrte… ; Viele Grüße / Mit freundlichen Grüßen) ?'].map((pt, i) => (
            <li key={pt}>
              <label className="flex items-start gap-2 text-slate">
                <input type="checkbox" className="mt-1 accent-[#a0c814]" checked={ticked[i] ?? false} onChange={() => setTicked((t) => { const c = [...t]; c[i] = !c[i]; return c; })} />
                <span>{i < points.length ? `traité le point ${i + 1} : ${pt.charAt(0).toLowerCase()}${pt.slice(1)}` : pt}</span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      {send && <SendToTeacher source="exercice" text={text} {...send} />}

      <div>
        <button type="button" onClick={() => setShown((s) => !s)} className="rounded-full bg-green px-6 py-2.5 text-sm font-bold text-navy-deep hover:bg-green-hover">{shown ? 'Masquer le modèle' : 'Voir un modèle de réponse'}</button>
        {shown && (
          <div className="mt-4 rounded-xl border-l-4 border-green bg-green/10 p-5">
            <p lang="de" className="whitespace-pre-line leading-relaxed text-navy">{model}</p>
            <p className="mt-3 text-xs text-slate">Un modèle parmi d’autres : votre texte peut être différent et tout aussi juste. Pour un avis sur votre texte, envoyez-le à un enseignant.</p>
          </div>
        )}
      </div>
    </div>
  );
}
