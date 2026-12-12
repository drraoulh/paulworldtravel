import { A1_FICHES, type Fiche } from './a1/fiches';
import { A1_EXERCICES, type Exercise } from './a1/exercices';
import horenA1 from './a1/horen-audio.json';

/** Course notes available per level slug. Levels without notes yet are absent. */
export const COURS: Partial<Record<'a1' | 'a2' | 'b1' | 'b2', Fiche[]>> = { a1: A1_FICHES };

/** Training exercises per level slug, one per exam part. */
export const EXERCICES: Partial<Record<'a1' | 'a2' | 'b1' | 'b2', Exercise[]>> = { a1: A1_EXERCICES };

/** Recorded Hören tracks: exercise slug → one file per item, under public/audio/<level>/horen/. */
const HOREN: Partial<Record<'a1' | 'a2' | 'b1' | 'b2', Record<string, string[]>>> = { a1: horenA1 };
export const horenTracks = (level: 'a1' | 'a2' | 'b1' | 'b2', slug: string) => (HOREN[level]?.[slug] ?? []).map((f) => `/audio/${level}/horen/${f}`);
