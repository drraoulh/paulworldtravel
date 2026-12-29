'use client';

import { useEffect, useState } from 'react';
import Say from './Say';
import { PAROLE } from '@/content/parole';

/** One word a day, the same for everyone on a given date; the visitor can browse the levels. */
export default function WordOfTheDay() {
  const [day, setDay] = useState<number | null>(null);
  const [level, setLevel] = useState<'A1' | 'A2' | 'B1' | 'B2' | 'C1'>('A1');
  useEffect(() => setDay(Math.floor(Date.now() / 86_400_000)), []);
  const list = PAROLE.filter((p) => p.level === level);
  const w = list[(day ?? 0) % list.length];
  return (
    <aside className="self-start rounded-3xl bg-navy p-6 text-white shadow-lg">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-green-light">Parola del giorno</p>
      <div className="mt-3 flex gap-1.5" role="group" aria-label="Niveau">
        {(['A1', 'A2', 'B1', 'B2', 'C1'] as const).map((l) => (
          <button key={l} type="button" aria-pressed={l === level} onClick={() => setLevel(l)} className={`rounded-full px-3 py-1 text-xs font-bold ${l === level ? 'bg-green text-white' : 'bg-white/10 text-white hover:bg-white/20'}`}>{l}</button>
        ))}
      </div>
      <p className="mt-5 flex items-center gap-2 rounded-full bg-white/95 py-1 pl-1 pr-4 text-2xl font-extrabold text-navy-deep" style={{ visibility: day === null ? 'hidden' : 'visible' }}>
        <Say text={w.it} /><span lang="it">{w.it}</span>
      </p>
      <p className="mt-3 text-white/80">{w.fr}</p>
      <p lang="it" className="mt-4 border-t border-white/15 pt-4 italic">« {w.ex} »</p>
      <p className="mt-1 text-sm text-white/80">{w.exFr}</p>
    </aside>
  );
}
