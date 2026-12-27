'use client';

import type { Choice } from '@/content/types';
import Player from '../exercices/[ex]/Player';

const WHO = { f: 'Femme', m: 'Homme', n: 'Annonce' } as const;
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

/**
 * The items of one exam part. While the exam runs, answers can be changed and nothing is marked;
 * once it is over (reveal), each item shows the right answer, the explanation and the transcript.
 * start: number of the first item in the module, so items are numbered across parts as on the answer sheet.
 */
export default function ExamItems({ items, tracks, plays, shared, answers, onAnswer, reveal, start }: {
  items: Choice[]; tracks?: string[]; plays?: number; shared?: boolean;
  answers: (number | null)[]; onAnswer: (i: number, j: number) => void; reveal: boolean; start: number;
}) {
  const trackOf: number[] = [];
  const scriptOf: (Line[] | undefined)[] = [];
  items.forEach((it, i) => {
    trackOf.push(it.sameAudio ? trackOf[i - 1] : items.slice(0, i).filter((x) => !x.sameAudio).length);
    scriptOf.push(it.script ?? (it.sameAudio ? scriptOf[i - 1] : undefined));
  });
  // After the exam, the recordings can be replayed freely to check the answers.
  const n = reveal ? 99 : plays ?? 2;

  return (
    <div className="space-y-4">
      {shared && <div key={String(reveal)} className="sticky top-32 z-10"><Player src={tracks?.[0]} script={items.flatMap((it) => it.script ?? [])} plays={n} exam /></div>}
      {items.map((item, i) => {
        const p = answers[i];
        const letters = item.options.every((o) => o.length === 1);
        return (
          <fieldset key={i} className="rounded-xl border border-rule bg-white p-5">
            <legend className="sr-only">Question {start + i}</legend>
            {!shared && !item.sameAudio && (tracks?.[trackOf[i]] || scriptOf[i]) && <div key={String(reveal)} className="mb-4"><Player src={tracks?.[trackOf[i]]} script={scriptOf[i]} plays={n} exam /></div>}
            {!shared && item.sameAudio && <p className="mb-3 text-sm text-slate">Même enregistrement que la question précédente.</p>}
            {item.notice && <p lang="it" className="mb-4 whitespace-pre-line rounded-lg border-2 border-dashed border-navy/30 bg-mist/60 p-4 text-center text-sm font-semibold text-navy">{item.notice}</p>}
            <p lang="it" className="font-semibold text-navy">{start + i}. {item.q}</p>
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
                const cls = reveal
                  ? j === item.answer ? 'border-green-ink bg-green-ink/15 text-navy-deep' : j === p ? 'border-red-300 bg-red-50 text-red-800' : 'border-rule text-slate'
                  : j === p ? 'border-navy bg-navy text-white' : 'border-rule hover:border-navy';
                return (
                  <button key={j} type="button" lang="it" disabled={reveal} aria-pressed={j === p} onClick={() => onAnswer(i, j)} className={`rounded-lg border-2 py-2.5 text-sm font-medium transition disabled:cursor-default ${letters ? 'px-0 text-center' : 'px-4 text-left'} ${cls}`}>
                    {o}
                  </button>
                );
              })}
            </div>
            {reveal && <p className={`mt-3 text-sm ${p === item.answer ? 'text-green-ink' : 'text-red-700'}`}><strong>{p === item.answer ? 'Bonne réponse.' : p === null ? 'Sans réponse.' : 'Erreur.'}</strong> {item.why}</p>}
            {reveal && !shared && (item.script ?? scriptOf[i]) && <Transcript script={(item.script ?? scriptOf[i])!} />}
          </fieldset>
        );
      })}
      {reveal && shared && <Transcript script={items.flatMap((it) => it.script ?? [])} />}
    </div>
  );
}
