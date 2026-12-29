'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Icon from '@/components/Icon';
import { PROGRESS_EVENT, doneLessons, readStore, resetProgress } from '@/lib/student';

/** The lessons validated in this browser, kept up to date. */
function useDone(level: string) {
  const [done, setDone] = useState<Set<string> | null>(null);
  useEffect(() => {
    const load = () => setDone(doneLessons(level));
    load();
    window.addEventListener(PROGRESS_EVENT, load);
    window.addEventListener('storage', load);
    return () => { window.removeEventListener(PROGRESS_EVENT, load); window.removeEventListener('storage', load); };
  }, [level]);
  return done;
}

/** The round marker of a lesson tile: a tick once validated, the step number otherwise. */
export function LessonBadge({ level, slug, label }: { level: string; slug: string; label: string }) {
  const done = useDone(level)?.has(slug) ?? false;
  return (
    <span className={`flex h-10 min-w-10 shrink-0 items-center justify-center rounded-full px-2 text-sm font-extrabold ${done ? 'bg-navy text-white' : 'bg-green text-navy-deep'}`}>
      {done ? <Icon name="check" className="h-5 w-5" /> : label}<span className="sr-only">{done ? 'Validée' : ''}</span>
    </span>
  );
}

/** « 3 / 9 » for a unit. */
export function UnitCount({ level, steps }: { level: string; steps: string[] }) {
  const done = useDone(level);
  if (!done) return null;
  return <p className="text-sm font-semibold text-navy">{steps.filter((s) => done.has(s)).length} / {steps.length}</p>;
}

/** The level's progress in this browser, with a link back to the last lesson seen. */
export function ProgressSummary({ level, lessons }: { level: string; lessons: { slug: string; title: string }[] }) {
  const done = useDone(level);
  const [last, setLast] = useState<{ slug: string; title: string } | null>(null);
  useEffect(() => {
    const l = readStore().last;
    setLast(l && l.level === level ? lessons.find((x) => x.slug === l.lesson) ?? null : null);
  }, [level, lessons, done]);
  if (!done) return null;
  const n = lessons.filter((l) => done.has(l.slug)).length;
  return (
    <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl bg-white px-4 py-3 text-sm text-slate shadow-sm">
      <span><strong className="text-navy">{n} / {lessons.length} étapes validées.</strong> Votre progression est gardée sur cet appareil, sans compte.</span>
      {last && <Link href={`/espace/${level}/${last.slug}/`} className="font-semibold text-green-ink hover:text-navy">Reprendre : {last.title} →</Link>}
      {(n > 0 || last) && <button type="button" onClick={() => { if (window.confirm('Effacer votre progression sur cet appareil ?')) resetProgress(); }} className="ml-auto text-xs font-semibold text-slate underline underline-offset-4 hover:text-navy">Effacer</button>}
    </div>
  );
}
