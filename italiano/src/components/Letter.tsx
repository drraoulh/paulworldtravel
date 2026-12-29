'use client';

import { applySpeed } from './Speed';

let current: HTMLAudioElement | null = null;

/** One letter of the alphabet: touching it plays the recorded letter name. */
export default function Letter({ l, fr, src, say }: { l: string; fr: string; src?: string; say: string }) {
  const play = () => {
    current?.pause();
    if (src) {
      current = new Audio(src);
      applySpeed(current);
      current.play().catch(() => {});
    } else if ('speechSynthesis' in window) {
      const u = new SpeechSynthesisUtterance(say);
      u.lang = 'it-IT';
      window.speechSynthesis.speak(u);
    }
  };
  return (
    <button type="button" onClick={play} aria-label={`Écouter la lettre ${l}`} className="flex flex-col items-center rounded-xl border border-rule bg-white px-1 py-2.5 transition hover:border-green-ink hover:bg-green-ink/10">
      <span lang="it" className="text-2xl font-extrabold text-navy-deep">{l}</span>
      <span className="text-xs text-slate">{fr}</span>
    </button>
  );
}
