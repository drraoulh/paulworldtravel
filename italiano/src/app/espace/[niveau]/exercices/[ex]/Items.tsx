'use client';

import { useState } from 'react';
import type { Choice } from '@/content/types';
import Player from './Player';

const WHO = { f: 'Femme', m: 'Homme', n: 'Annonce' } as const;

/** Multiple-choice items for Lettura, Strutture and Ascolto, with feedback and, for Ascolto, the transcript once answered. */
type Line = { v: 'f' | 'm' | 'n'; text: string };

function Transcript({ script }: { script: Line[] }) {
  return (
    <details className="mt-3 rounded-lg bg-mist/60 p-3 text-sm">
      <summary className="cursor-pointer font-semibold text-navy">Lire la transcription</summary>
      <ul className="mt-2 space-y-1.5">
        {script.map((l, k) => <li key={k}><span className="mr-2 text-xs font-bold uppercase text-slate">{WHO[l.v]}</span><span lang="it" className="text-navy">{l.text}</span></li>)}
      </ul>
    </details>
  );
}

/** shared: one recording for every item, played above the questions; its transcript shows once all are answered. */
export default function Items({ items, tracks, plays, shared }: { items: Choice[]; tracks?: string[]; plays?: number; shared?: boolean }) {
  const [picked, setPicked] = useState<(number | null)[]>(() => items.map(() => null));
  const [round, setRound] = useState(0);
  const done = picked.filter((p) => p !== null).length;
  const score = picked.filter((p, i) => p === items[i].answer).length;
  // A sameAudio item reuses the recording (and transcript) of the item before it.
  const trackOf: number[] = [];
  const scriptOf: (Line[] | undefined)[] = [];
  items.forEach((it, i) => {
    trackOf.push(it.sameAudio ? trackOf[i - 1] : items.slice(0, i).filter((x) => !x.sameAudio).length);
    scriptOf.push(it.script ?? (it.sameAudio ? scriptOf[i - 1] : undefined));
  });
  const restart = () => { setPicked(items.map(() => null)); setRound((r) => r + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <div className="space-y-5">
      {shared && <div key={`p${round}`} className="sticky top-20 z-10"><Player src={tracks?.[0]} script={items.flatMap((it) => it.script ?? [])} plays={plays ?? 2} /></div>}
      {items.map((item, i) => {
        const p = picked[i];
        // Answers that are just a letter (a–i, X) sit on one compact row, as on the answer sheet.
        const letters = item.options.every((o) => o.length === 1);
        return (
          <fieldset key={`${round}-${i}`} className="rounded-xl border border-rule bg-white p-5">
            <legend className="sr-only">Question {i + 1}</legend>
            {!shared && !item.sameAudio && (tracks?.[trackOf[i]] || scriptOf[i]) && <div className="mb-4"><Player src={tracks?.[trackOf[i]]} script={scriptOf[i]} plays={plays ?? 2} /></div>}
            {!shared && item.sameAudio && <p className="mb-3 text-sm text-slate">Même enregistrement que la question précédente.</p>}
            {item.notice && <p lang="it" className="mb-4 whitespace-pre-line rounded-lg border-2 border-dashed border-navy/30 bg-mist/60 p-4 text-center text-sm font-semibold text-navy">{item.notice}</p>}
            <p lang="it" className="font-semibold text-navy">{i + 1}. {item.q}</p>
            {item.docs && (
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {item.docs.map((d, j) => (
                  <div key={j} className="rounded-lg border border-rule bg-mist/50 p-3 text-sm">
                    <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">{String.fromCharCode(97 + j)}</span>
                    <span lang="it" className="text-navy"><strong>{d.split('\n')[0]}</strong>{d.includes('\n') && <span className="mt-1 block whitespace-pre-line">{d.slice(d.indexOf('\n') + 1)}</span>}</span>
                  </div>
                ))}
              </div>
            )}
            <div className={`mt-3 grid gap-2 ${letters ? 'grid-cols-5 sm:grid-cols-10' : item.options.length === 2 ? 'grid-cols-2' : ''}`}>
              {item.options.map((o, j) => {
                const state = p === null ? 'idle' : j === item.answer ? 'right' : j === p ? 'wrong' : 'idle';
                const cls = state === 'right' ? 'border-green-ink bg-green-ink/15 text-navy-deep' : state === 'wrong' ? 'border-red-300 bg-red-50 text-red-800' : 'border-rule hover:border-navy';
                return (
                  <button key={j} type="button" lang="it" disabled={p !== null} onClick={() => setPicked((prev) => prev.map((v, k) => (k === i ? j : v)))} className={`rounded-lg border-2 py-2.5 text-sm font-medium transition disabled:cursor-default ${letters ? 'px-0 text-center' : 'px-4 text-left'} ${cls}`}>
                    {o}
                  </button>
                );
              })}
            </div>
            {p !== null && <p className={`mt-3 text-sm ${p === item.answer ? 'text-green-ink' : 'text-red-700'}`}><strong>{p === item.answer ? 'Bonne réponse.' : 'Pas tout à fait.'}</strong> {item.why}</p>}
            {p !== null && !shared && (item.script ?? scriptOf[i]) && <Transcript script={(item.script ?? scriptOf[i])!} />}
          </fieldset>
        );
      })}
      {shared && done === items.length && <Transcript script={items.flatMap((it) => it.script ?? [])} />}
      {done === items.length && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-navy p-5 text-white">
          <p className="font-bold">Score : {score} / {items.length}</p>
          <button type="button" onClick={restart} className="rounded-full bg-green px-5 py-2 text-sm font-bold text-white hover:bg-green-hover">Recommencer</button>
        </div>
      )}
    </div>
  );
}
