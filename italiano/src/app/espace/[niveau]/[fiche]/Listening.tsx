'use client';

import { useState } from 'react';
import Say from '@/components/Say';

export interface ListenItem {
  /** Italian sentence, read aloud (never shown before answering). */
  it: string;
  src?: string;
  options: string[];
  answer: number;
}

/** Lesson listening exercise: hear a Italian sentence, pick what it means. */
export default function Listening({ items }: { items: ListenItem[] }) {
  const [picked, setPicked] = useState<(number | null)[]>(() => items.map(() => null));
  return (
    <ol className="space-y-4">
      {items.map((item, i) => {
        const p = picked[i];
        return (
          <li key={i} className="rounded-xl border border-rule bg-white p-5">
            <p className="flex items-center gap-2 font-semibold text-navy">
              <span>{i + 1}.</span>
              <span className="rounded-full bg-green-ink/20"><Say text={item.it} src={item.src} /></span>
              <span className="text-sm font-normal text-slate">{'Écoutez, puis choisissez le bon sens.'}</span>
            </p>
            <div className="mt-3 grid gap-2">
              {item.options.map((o, j) => {
                const state = p === null ? 'idle' : j === item.answer ? 'right' : j === p ? 'wrong' : 'idle';
                const cls = state === 'right' ? 'border-green-ink bg-green-ink/15 text-navy-deep' : state === 'wrong' ? 'border-red-300 bg-red-50 text-red-800' : 'border-rule hover:border-navy';
                return (
                  <button key={j} type="button" disabled={p !== null} onClick={() => setPicked((prev) => prev.map((v, k) => (k === i ? j : v)))} className={`rounded-lg border-2 px-4 py-2.5 text-left text-sm font-medium transition disabled:cursor-default ${cls}`}>
                    {o}
                  </button>
                );
              })}
            </div>
            {p !== null && <p lang="it" className="mt-3 text-sm text-navy"><strong>{'Vous avez entendu :'}</strong> {item.it}</p>}
          </li>
        );
      })}
    </ol>
  );
}
