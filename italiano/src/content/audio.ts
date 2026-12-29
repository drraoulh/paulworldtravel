/*
 * Recorded audio for the course notes.
 * Each level's audio.json maps a spoken line to its clip in public/audio/<level>/.
 * A line with no clip falls back to the browser's Italian voice.
 */
import a1 from './a1/audio.json';

const CLIPS: Record<string, Record<string, string>> = { a1 };

/** The text actually read aloud: drops French notes in brackets; reads an arrow or a line break as a pause. */
export const spoken = (s: string) => s.split(/\s*\(/)[0].replace(/([,.!?])\n/g, '$1 ').replace(/\n/g, ', ').replace(/\s*→\s*/g, ', ').trim();

export function audioFor(text: string, level = 'a1'): { say: string; src?: string } {
  const say = spoken(text);
  const file = CLIPS[level]?.[say];
  return { say, src: file ? `/audio/${level}/${file}` : undefined };
}
