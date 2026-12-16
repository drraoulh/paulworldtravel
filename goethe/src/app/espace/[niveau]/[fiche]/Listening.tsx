'use client';

import { useState } from 'react';
import Say from '@/components/Say';

export interface ListenItem {
  /** German sentence, read aloud (never shown before answering). */
  de: string;
  src?: string;
  options: string[];
  answer: number;
}

/** Lesson listening exercise: hear a German sentence, pick what it means. */
export default function Listening({ items, de }: { items: ListenItem[]; de: boolean }) {
  const [picked, setPicked] = useState<(number | null)[]>(() => items.map(() => null));
  return (
    <ol className="space-y-4">
      {items.map((item, i) => {
        const p = picked[i];
        return (
          <li key={i} className="rounded-xl border border-rule bg-white p-5">
            <p className="flex items-center gap-2 font-semibold text-navy">
              <span>{i + 1}.</span>
              <span className="rounded-full bg-green/20"><Say text={item.de} src={item.src} /></span>
              <span className="text-sm font-normal text-slate">{de ? 'Hören Sie und wählen Sie die richtige Bedeutung.' : 'Écoutez, puis choisissez le bon sens.'}</span>
            </p>
            <div className="mt-3 grid gap-2">
              {item.options.map((o, j) => {
                const state = p === null ? 'idle' : j === item.answer ? 'right' : j === p ? 'wrong' : 'idle';
                const cls = state === 'right' ? 'border-green bg-green/15 text-navy-deep' : state === 'wrong' ? 'border-red-300 bg-red-50 text-red-800' : 'border-rule hover:border-navy';
                return (
                  <button key={j} type="button" disabled={p !== null} onClick={() => setPicked((prev) => prev.map((v, k) => (k === i ? j : v)))} className={`rounded-lg border-2 px-4 py-2.5 text-left text-sm font-medium transition disabled:cursor-default ${cls}`}>
                    {o}
                  </button>
                );
              })}
            </div>
            {p !== null && <p lang="de" className="mt-3 text-sm text-navy"><strong>{de ? 'Sie haben gehört:' : 'Vous avez entendu :'}</strong> {item.de}</p>}
          </li>
        );
      })}
    </ol>
  );
}
