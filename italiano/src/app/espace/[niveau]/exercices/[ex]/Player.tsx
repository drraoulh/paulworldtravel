'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import Speed, { applySpeed, getSpeed } from '@/components/Speed';

let current: HTMLAudioElement | null = null;

type Line = { v: 'f' | 'm' | 'n'; text: string };

/** The browser's Italian voices, a different one per speaker when there are several. */
function voicesFor() {
  const all = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('it')) : [];
  const female = all.find((v) => /elsa|alice|federica|paola|isabella|female|donna/i.test(v.name)) ?? all[0];
  const male = all.find((v) => /cosimo|diego|luca|giorgio|male|uomo/i.test(v.name) && v !== female) ?? all.find((v) => v !== female) ?? all[0];
  return { f: female, m: male, n: female };
}

/** Reads a script aloud line by line; resolves when the last line is over or reading is cancelled. */
function speakScript(script: Line[], rate: number, onProgress: (p: number) => void) {
  return new Promise<void>((resolve) => {
    const synth = window.speechSynthesis;
    synth.cancel();
    const voices = voicesFor();
    let i = 0;
    const next = () => {
      if (i >= script.length) return resolve();
      const line = script[i];
      const u = new SpeechSynthesisUtterance(line.text);
      u.lang = 'it-IT';
      u.rate = rate;
      // Without a second voice, a lower pitch still tells the speakers apart.
      u.pitch = line.v === 'm' && voices.m === voices.f ? 0.8 : 1;
      const voice = voices[line.v];
      if (voice) u.voice = voice;
      u.onend = () => { i += 1; onProgress(i / script.length); setTimeout(next, 350); };
      u.onerror = () => resolve();
      synth.speak(u);
    };
    next();
  });
}

/**
 * Plays an Ascolto recording at most `plays` times, as in the exam. exam: natural speed only, as on exam day.
 * Without a recorded file, the script is read by the browser's Italian voice.
 */
export default function Player({ src, script, plays, exam }: { src?: string; script?: Line[]; plays: number; exam?: boolean }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [used, setUsed] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [canSpeak, setCanSpeak] = useState(false);
  useEffect(() => {
    setCanSpeak('speechSynthesis' in window);
    return () => { audio.current?.pause(); if (!src && 'speechSynthesis' in window) window.speechSynthesis.cancel(); };
  }, [src]);
  const left = plays - used;
  if (!src && !(script && canSpeak)) return null;

  const play = () => {
    if (playing || left <= 0) return;
    current?.pause();
    setUsed((u) => u + 1);
    setPlaying(true);
    if (!src) {
      speakScript(script!, (exam ? 1 : getSpeed()) * 0.95, setProgress).then(() => { setPlaying(false); setProgress(0); });
      return;
    }
    const a = new Audio(src);
    if (exam) a.preservesPitch = true; else applySpeed(a);
    audio.current = a;
    current = a;
    a.ontimeupdate = () => setProgress(a.duration ? a.currentTime / a.duration : 0);
    a.onended = a.onpause = () => { setPlaying(false); setProgress(0); };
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
        <p className="text-xs text-white/80">{playing ? 'Écoute en cours…' : left > 0 ? `${left} écoute${left > 1 ? 's' : ''} restante${left > 1 ? 's' : ''}` : 'Plus d’écoute possible, comme à l’examen.'}{!src && !playing && left > 0 ? ' · voix de synthèse du navigateur' : ''}</p>
        {!playing && left > 0 && !exam && src && <Speed dark />}
        </div>
      </div>
    </div>
  );
}
