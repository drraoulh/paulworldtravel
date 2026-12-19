/*
 * Recorded audio for the course notes (ElevenLabs, eleven_multilingual_v2).
 * Each level's audio.json maps a spoken line to its clip in public/audio/<level>/.
 * A line with no clip falls back to the browser's German voice.
 */
import a1 from './audio.json';
import a2 from '../a2/audio.json';
import b1 from '../b1/audio.json';
import b2 from '../b2/audio.json';
import c1 from '../c1/audio.json';
import c2 from '../c2/audio.json';

const CLIPS: Record<string, Record<string, string>> = { a1, a2, b1, b2, c1, c2 };

/** The text actually read aloud: drops plural marks (", -e") and French notes in brackets; reads an arrow as a pause. */
export const spoken = (s: string) => s.split(/\s*\(/)[0].replace(/,\s*(¨?-\w*|-|¨)$/, '').replace(/([,.!?])\n/g, '$1 ').replace(/\n/g, ', ').replace(/\s*→\s*/g, ', ').trim();

export function audioFor(text: string, level = 'a1'): { say: string; src?: string } {
  const say = spoken(text);
  const file = CLIPS[level]?.[say];
  return { say, src: file ? `/audio/${level}/${file}` : undefined };
}
