'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';

/** Reads a German text aloud with the browser's own voice. Hidden when the browser has none. */
export default function Say({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  useEffect(() => { setOk(typeof window !== 'undefined' && 'speechSynthesis' in window); }, []);
  if (!ok) return null;
  const speak = () => {
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/\n/g, '. '));
    u.lang = 'de-DE';
    u.rate = 0.85;
    const voice = synth.getVoices().find((v) => v.lang.toLowerCase().startsWith('de'));
    if (voice) u.voice = voice;
    synth.speak(u);
  };
  return (
    <button type="button" onClick={speak} aria-label={`Écouter : ${text}`} title="Écouter" className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-green-ink transition hover:bg-green/20">
      <Icon name="sound" className="h-4 w-4" />
    </button>
  );
}
