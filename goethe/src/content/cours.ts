import { A1_FICHES, type Fiche } from './a1/fiches';
import { A1_EXERCICES, type Exercise } from './a1/exercices';
import horenA1 from './a1/horen-audio.json';
import { A2_FICHES } from './a2/fiches';
import { A2_EXERCICES } from './a2/exercices';
import horenA2 from './a2/horen-audio.json';

type Slug = 'a1' | 'a2' | 'b1' | 'b2';

/** Course notes available per level slug. Levels without notes yet are absent. */
export const COURS: Partial<Record<Slug, Fiche[]>> = { a1: A1_FICHES, a2: A2_FICHES };

/** Training exercises per level slug, one per exam part. */
export const EXERCICES: Partial<Record<Slug, Exercise[]>> = { a1: A1_EXERCICES, a2: A2_EXERCICES };

/** Recorded Hören tracks: exercise slug → one file per item (or one shared file), under public/audio/<level>/horen/. */
const HOREN: Partial<Record<Slug, Record<string, string[]>>> = { a1: horenA1, a2: horenA2 };
export const horenTracks = (level: Slug, slug: string) => (HOREN[level]?.[slug] ?? []).map((f) => `/audio/${level}/horen/${f}`);
