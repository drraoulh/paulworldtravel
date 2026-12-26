'use client';

import { useEffect, useState } from 'react';

/** Playback speeds offered to the learner. The recordings are at natural speed; the default slows them down a little. */
const SPEEDS = [
  { rate: 0.7, label: 'Lente' },
  { rate: 0.85, label: 'Moyenne' },
  { rate: 1, label: 'Examen' },
];
const KEY = 'italiano-speed';
const DEFAULT = 0.85;
const EVENT = 'italiano-speed';

export function getSpeed(): number {
  try {
    const v = Number(localStorage.getItem(KEY));
    return SPEEDS.some((s) => s.rate === v) ? v : DEFAULT;
  } catch {
    return DEFAULT;
  }
}

/** Applies the learner's speed to an audio element, keeping the pitch natural. */
export function applySpeed(a: HTMLAudioElement) {
  a.preservesPitch = true;
  a.playbackRate = getSpeed();
  a.defaultPlaybackRate = a.playbackRate;
}

/** Speed picker shared by every player on the site; the choice is remembered on this device. */
export default function Speed({ dark = false }: { dark?: boolean }) {
  const [rate, setRate] = useState(DEFAULT);
  useEffect(() => {
    setRate(getSpeed());
    const on = () => setRate(getSpeed());
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  const pick = (r: number) => {
    try { localStorage.setItem(KEY, String(r)); } catch {}
    setRate(r);
    window.dispatchEvent(new Event(EVENT));
  };
  return (
    <div role="group" aria-label="Vitesse de l’audio" className={`inline-flex items-center gap-1 text-xs ${dark ? 'text-white/80' : 'text-slate'}`}>
      <span className="mr-1 whitespace-nowrap">Vitesse :</span>
      {SPEEDS.map((s) => (
        <button key={s.rate} type="button" onClick={() => pick(s.rate)} aria-pressed={rate === s.rate}
          className={`rounded-full px-2.5 py-1 font-semibold transition ${rate === s.rate
            ? (dark ? 'bg-green text-navy-deep' : 'bg-navy text-white')
            : (dark ? 'bg-white/10 hover:bg-white/20' : 'bg-navy/5 text-navy hover:bg-navy/10')}`}>
          {s.label}
        </button>
      ))}
    </div>
  );
}
