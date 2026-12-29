'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';
import { applySpeed, getSpeed } from './Speed';

let current: HTMLAudioElement | null = null;

/** Plays the recorded clip, or reads the text with the browser's Italian voice when there is none. */
export default function Say({ text, src }: { text: string; src?: string }) {
  const [canSpeak, setCanSpeak] = useState(false);
  useEffect(() => { setCanSpeak('speechSynthesis' in window); }, []);
  if (!src && !canSpeak) return null;
  const play = () => {
    current?.pause();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (src) {
      current = new Audio(src);
      applySpeed(current);
      current.play().catch(() => {});
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'it-IT';
    u.rate = 0.85 * getSpeed();
    const voice = window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith('it'));
    if (voice) u.voice = voice;
    window.speechSynthesis.speak(u);
  };
  return (
    <button type="button" onClick={play} aria-label={`Écouter : ${text}`} title="Écouter" className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-green-ink transition hover:bg-green-ink/20">
      <Icon name="sound" className="h-4 w-4" />
    </button>
  );
}
