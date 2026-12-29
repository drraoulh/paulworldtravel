'use client';

import { useEffect, useState } from 'react';
import Icon from '@/components/Icon';
import Say from '@/components/Say';
import { loadFavorites, setFavorite, touchLesson } from '@/lib/student';

/** Records the visit (last lesson, study day) and offers a "favourite" toggle. */
export function LessonTrack({ level, lesson, title }: { level: string; lesson: string; title: string }) {
  const [fav, setFav] = useState<boolean | null>(null);
  useEffect(() => {
    touchLesson(level, lesson).catch(() => {});
    loadFavorites('lesson', level).then((s) => setFav(s ? s.has(lesson) : null)).catch(() => {});
  }, [level, lesson]);
  if (fav === null) return null;
  const toggle = async () => {
    const next = await setFavorite('lesson', level, lesson, title, !fav).catch(() => null);
    if (next !== null) setFav(next);
  };
  return (
    <button type="button" onClick={toggle} aria-pressed={fav} className={`inline-flex items-center gap-1.5 rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition ${fav ? 'border-green-ink bg-green-ink/20 text-navy-deep' : 'border-rule text-navy hover:border-navy'}`}>
      <Icon name="star" className="h-4 w-4" /> {fav ? 'Dans mes favoris' : 'Ajouter aux favoris'}
    </button>
  );
}

export type Word = { it: string; fr: string; pron?: string; text?: string; src?: string };

/** The lesson's vocabulary, each word with a "save" button for the student's word list. */
export function VocabList({ level, words }: { level: string; words: Word[] }) {
  const [saved, setSaved] = useState<Set<string> | null>(null);
  useEffect(() => { loadFavorites('word', level).then(setSaved).catch(() => {}); }, [level]);
  const toggle = async (w: Word) => {
    if (!saved) return;
    const on = !saved.has(w.it);
    const res = await setFavorite('word', level, w.it, w.fr, on).catch(() => null);
    if (res === null) return;
    setSaved((prev) => { const n = new Set(prev); if (on) n.add(w.it); else n.delete(w.it); return n; });
  };
  return (
    <ul className="grid gap-px overflow-hidden rounded-xl border border-rule bg-rule sm:grid-cols-2">
      {words.map((w) => {
        const on = saved?.has(w.it) ?? false;
        return (
          <li key={w.it} className="flex items-center gap-2 bg-white px-4 py-2.5">
            <Say text={w.text ?? w.it} src={w.src} />
            <span><span lang="it" className="block font-semibold text-navy">{w.it}</span>{w.pron && <span className="block text-xs italic text-slate">« {w.pron} »</span>}</span>
            <span className="ml-auto text-right text-sm text-slate">{w.fr}</span>
            {saved && (
              <button type="button" onClick={() => toggle(w)} aria-pressed={on} aria-label={on ? `Retirer « ${w.it} » de mon vocabulaire` : `Garder « ${w.it} » dans mon vocabulaire`} className={`shrink-0 rounded-full p-1.5 transition ${on ? 'text-green-ink' : 'text-slate/50 hover:text-navy'}`}>
                <Icon name="bookmark" className="h-4 w-4" />
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
