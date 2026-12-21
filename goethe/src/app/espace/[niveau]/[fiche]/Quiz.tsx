'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { LESSON_PASS, finishLesson } from '@/lib/student';
import type { QuizItem } from '@/content/a1/fiches';

export default function Quiz({ items, level, lesson, next }: { items: QuizItem[]; level?: string; lesson?: string; next?: { href: string; title: string } }) {
  const [saved, setSaved] = useState(false);
  const [picked, setPicked] = useState<(number | null)[]>(() => items.map(() => null));
  const done = picked.filter((p) => p !== null).length;
  const score = picked.filter((p, i) => p === items[i].answer).length;
  const pct = items.length ? Math.round((score / items.length) * 100) : 0;
  const finished = done === items.length;
  useEffect(() => {
    if (!finished || !level || !lesson) return;
    // The next lesson opens on the server once the pass is saved, so its link waits for the write.
    finishLesson(level, lesson, pct).then(() => setSaved(true), () => {});
  }, [finished, level, lesson, pct]);
  return (
    <div className="space-y-5">
      {items.map((item, i) => {
        const p = picked[i];
        return (
          <fieldset key={i} className="rounded-xl border border-rule bg-white p-5">
            <legend className="sr-only">Question {i + 1}</legend>
            <p className="font-semibold text-navy">{i + 1}. {item.q}</p>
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
            {p !== null && <p className={`mt-3 text-sm ${p === item.answer ? 'text-green-ink' : 'text-red-700'}`}><strong>{p === item.answer ? 'Bonne réponse.' : 'Pas tout à fait.'}</strong> {item.why}</p>}
          </fieldset>
        );
      })}
      {done === items.length && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-navy p-5 text-white">
          <div><p className="font-bold">Score : {score} / {items.length}</p>{level && <p className="text-sm text-white/80">{pct >= LESSON_PASS ? 'Leçon validée : elle compte dans votre progression.' : `Il faut ${LESSON_PASS} % de bonnes réponses pour valider la leçon. Relisez-la et recommencez.`}</p>}</div>
          {next && pct >= LESSON_PASS && (saved
            ? <Link href={next.href} className="rounded-full bg-green px-5 py-2 text-sm font-bold text-navy-deep hover:bg-green-hover">Leçon suivante débloquée : {next.title} →</Link>
            : <span className="text-sm text-white/80">Enregistrement…</span>)}
          <button type="button" onClick={() => { setPicked(items.map(() => null)); setSaved(false); }} className={pct >= LESSON_PASS && next ? 'rounded-full border border-white/40 px-5 py-2 text-sm font-bold text-white hover:bg-white/10' : 'rounded-full bg-green px-5 py-2 text-sm font-bold text-navy-deep hover:bg-green-hover'}>Recommencer</button>
        </div>
      )}
    </div>
  );
}
