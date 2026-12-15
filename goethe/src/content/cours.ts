import { A1_FICHES, type Fiche } from './a1/fiches';
import { A1_EXERCICES, type Exercise } from './a1/exercices';
import horenA1 from './a1/horen-audio.json';
import { A2_FICHES } from './a2/fiches';
import { A2_EXERCICES } from './a2/exercices';
import horenA2 from './a2/horen-audio.json';
import { B1_FICHES } from './b1/fiches';
import { B1_EXERCICES } from './b1/exercices';
import horenB1 from './b1/horen-audio.json';
import { B2_FICHES } from './b2/fiches';
import { B2_EXERCICES } from './b2/exercices';
import horenB2 from './b2/horen-audio.json';

import { OPEN_BY_LINK } from './goethe';

type Slug = 'a1' | 'a2' | 'b1' | 'b2';

/** Course notes available per level slug. Levels without notes yet are absent. */
export const COURS: Partial<Record<Slug, Fiche[]>> = { a1: A1_FICHES, a2: A2_FICHES, b1: B1_FICHES, b2: B2_FICHES };

/** Training exercises per level slug, one per exam part. */
export const EXERCICES: Partial<Record<Slug, Exercise[]>> = { a1: A1_EXERCICES, a2: A2_EXERCICES, b1: B1_EXERCICES, b2: B2_EXERCICES };

/** Recorded Hören tracks: exercise slug → one file per item (or one shared file), under public/audio/<level>/horen/. */
const HOREN: Partial<Record<Slug, Record<string, string[]>>> = { a1: horenA1, a2: horenA2, b1: horenB1, b2: horenB2 };
/** True when a level's course notes are online. */
export const isOnline = (slug: string) => slug in COURS;

/** Where the "back" link of the course pages leads: the level page while the courses are open to anyone with the link, the candidate's space otherwise. */
export const courseHome = (slug: string, code: string) =>
  OPEN_BY_LINK ? { href: `/niveaux/${slug}/`, label: `← Goethe ${code}` } : { href: '/espace/', label: '← Mon espace' };

export const horenTracks = (level: Slug, slug: string) => (HOREN[level]?.[slug] ?? []).map((f) => `/audio/${level}/horen/${f}`);
