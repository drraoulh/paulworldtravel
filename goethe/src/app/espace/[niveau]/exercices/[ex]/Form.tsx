'use client';

import { useState } from 'react';
import type { FormField } from '@/content/a1/exercices';

/** Lower case, no accents, no spaces or punctuation: "Per Überweisung." → "peruberweisung". */
const norm = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/ß/g, 'ss').replace(/[^a-z0-9]/g, '');

/** Schreiben Teil 1: fill in the form, then check each box. */
export default function Form({ intro, fields }: { intro: string; fields: FormField[] }) {
  const [values, setValues] = useState(() => fields.map(() => ''));
  const [checked, setChecked] = useState(false);
  const ok = fields.map((f, i) => f.accept.some((a) => norm(a) === norm(values[i])));
  const score = ok.filter(Boolean).length;

  return (
    <form onSubmit={(e) => { e.preventDefault(); setChecked(true); }} className="rounded-xl border border-rule bg-white p-5 sm:p-6">
      <p lang="de" className="whitespace-pre-line border-b border-rule pb-3 font-semibold text-navy-deep">{intro}</p>
      <div className="mt-4 space-y-4">
        {fields.map((f, i) => (
          <label key={f.label} className="block">
            <span lang="de" className="text-sm font-semibold text-navy">{i + 1}. {f.label}</span>
            <input lang="de" value={values[i]} autoComplete="off" spellCheck={false} onChange={(e) => { setChecked(false); setValues((v) => v.map((x, k) => (k === i ? e.target.value : x))); }} className={`mt-1 w-full rounded-lg border-2 px-3 py-2 text-navy outline-none focus:border-navy ${checked ? (ok[i] ? 'border-green bg-green/10' : 'border-red-300 bg-red-50') : 'border-rule'}`} />
            {checked && !ok[i] && <span className="mt-1 block text-sm text-red-700">Réponse attendue : <strong lang="de">{f.accept[0]}</strong>{f.hint ? ` (${f.hint})` : ''}</span>}
          </label>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <button type="submit" className="rounded-full bg-green px-6 py-2.5 text-sm font-bold text-navy-deep hover:bg-green-hover">Vérifier</button>
        {checked && <p className="font-bold text-navy">Score : {score} / {fields.length}</p>}
      </div>
    </form>
  );
}
