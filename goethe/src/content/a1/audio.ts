/*
 * Recorded audio for the A1 course notes (ElevenLabs voice "Toni", eleven_multilingual_v2).
 * audio.json maps each spoken line to its clip in public/audio/a1/. A line with
 * no clip falls back to the browser's German voice.
 */
import clips from './audio.json';

/** The text actually read aloud: drops plural marks (", -e") and French notes in brackets. */
export const spoken = (s: string) => s.split(/\s*\(/)[0].replace(/,\s*(¨?-\w*|-|¨)$/, '').replace(/\n/g, ', ').trim();

export function audioFor(text: string): { say: string; src?: string } {
  const say = spoken(text);
  const file = (clips as Record<string, string>)[say];
  return { say, src: file ? `/audio/a1/${file}` : undefined };
}
