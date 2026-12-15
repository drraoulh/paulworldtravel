'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import Speed, { applySpeed } from '@/components/Speed';

let current: HTMLAudioElement | null = null;

/** Plays a Hören track at most `plays` times, as in the exam. exam: natural speed only, as on exam day. */
export default function Player({ src, plays, exam }: { src: string; plays: number; exam?: boolean }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [used, setUsed] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => () => audio.current?.pause(), []);
  const left = plays - used;

  const play = () => {
    if (playing || left <= 0) return;
    current?.pause();
    const a = new Audio(src);
    if (exam) a.preservesPitch = true; else applySpeed(a);
    audio.current = a;
    current = a;
    a.ontimeupdate = () => setProgress(a.duration ? a.currentTime / a.duration : 0);
    a.onended = a.onpause = () => { setPlaying(false); setProgress(0); };
    setUsed((u) => u + 1);
    setPlaying(true);
    a.play().catch(() => { setPlaying(false); setUsed((u) => u - 1); });
  };

  return (
    <div className="flex items-center gap-3 rounded-xl bg-navy p-3 text-white">
      <button type="button" onClick={play} disabled={playing || left <= 0} aria-label="Écouter l’enregistrement" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green text-navy-deep transition hover:bg-green-hover disabled:bg-white/20 disabled:text-white/60">
        <Icon name="sound" className="h-5 w-5" />
      </button>
      <div className="min-w-0 flex-1">
        <div className="h-1.5 overflow-hidden rounded-full bg-white/20"><div className="h-full bg-green transition-[width]" style={{ width: `${progress * 100}%` }} /></div>
        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-white/80">{playing ? 'Écoute en cours…' : left > 0 ? `${left} écoute${left > 1 ? 's' : ''} restante${left > 1 ? 's' : ''}` : 'Plus d’écoute possible, comme à l’examen.'}</p>
        {!playing && left > 0 && !exam && <Speed dark />}
        </div>
      </div>
    </div>
  );
}
