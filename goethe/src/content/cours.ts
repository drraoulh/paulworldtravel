import type { Fiche } from './a1/fiches';
import { A1_FICHES, A1_UNITS, type Unit } from './a1/unites';
import { A1_EXERCICES, type Exercise } from './a1/exercices';
import horenA1 from './a1/horen-audio.json';
import { A2_FICHES, A2_UNITS } from './a2/unites';
import { A2_EXERCICES } from './a2/exercices';
import horenA2 from './a2/horen-audio.json';
import { B1_FICHES, B1_UNITS } from './b1/unites';
import { B1_EXERCICES } from './b1/exercices';
import horenB1 from './b1/horen-audio.json';
import { B2_FICHES } from './b2/fiches';
import { B2_EXERCICES } from './b2/exercices';
import horenB2 from './b2/horen-audio.json';
import { C1_FICHES } from './c1/fiches';
import { C1_EXERCICES } from './c1/exercices';
import horenC1 from './c1/horen-audio.json';
import { C2_FICHES } from './c2/fiches';
import { C2_EXERCICES } from './c2/exercices';
import horenC2 from './c2/horen-audio.json';

import { OPEN_BY_LINK } from './goethe';

type Slug = 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2';

/** Course notes available per level slug. Levels without notes yet are absent. */
/*
 * Quiz options are written with the right answer mostly first or second. Mix them once, the same way on every
 * render (seeded by lesson and question), so the answer's position gives nothing away.
 */
function mixed(f: Fiche): Fiche {
  const quiz = f.quiz.map((x) => {
    let seed = 0;
    for (const c of f.slug + x.q) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
    const order = x.options.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      seed = (seed * 1103515245 + 12345) >>> 0;
      const j = (seed >>> 16) % (i + 1);
      [order[i], order[j]] = [order[j], order[i]];
    }
    return { ...x, options: order.map((i) => x.options[i]), answer: order.indexOf(x.answer) };
  });
  return { ...f, quiz };
}

export const COURS: Partial<Record<Slug, Fiche[]>> = Object.fromEntries(
  Object.entries({ a1: A1_FICHES, a2: A2_FICHES, b1: B1_FICHES, b2: B2_FICHES, c1: C1_FICHES, c2: C2_FICHES }).map(([k, v]) => [k, v.map(mixed)]),
);

/** Levels organised in units (A1, A2 and B1 for now): the lessons of COURS grouped by eight, each closed by a unit test. */
export const UNITS: Partial<Record<Slug, Unit[]>> = { a1: A1_UNITS, a2: A2_UNITS, b1: B1_UNITS };
export type { Unit };

/** The unit a lesson belongs to, and its place in it (1 to 8, or 0 for the unit test). */
export function unitOf(level: string, slug: string) {
  const unit = UNITS[level as Slug]?.find((u) => u.bilan === slug || u.lessons.includes(slug));
  return unit ? { unit, step: unit.lessons.indexOf(slug) + 1 } : null;
}

/** Training exercises per level slug, one per exam part. */
export const EXERCICES: Partial<Record<Slug, Exercise[]>> = { a1: A1_EXERCICES, a2: A2_EXERCICES, b1: B1_EXERCICES, b2: B2_EXERCICES, c1: C1_EXERCICES, c2: C2_EXERCICES };

/** Recorded Hören tracks: exercise slug → one file per item (or one shared file), under public/audio/<level>/horen/. */
const HOREN: Partial<Record<Slug, Record<string, string[]>>> = { a1: horenA1, a2: horenA2, b1: horenB1, b2: horenB2, c1: horenC1, c2: horenC2 };
/** True when a level's course notes are online. */
export const isOnline = (slug: string) => slug in COURS;

/** Where the "back" link of the course pages leads: the level page while the courses are open to anyone with the link, the candidate's space otherwise. */
export const courseHome = (slug: string, code: string) =>
  OPEN_BY_LINK ? { href: `/niveaux/${slug}/`, label: `← Goethe ${code}` } : { href: '/espace/', label: '← Mon espace' };

export const horenTracks = (level: Slug, slug: string) => (HOREN[level]?.[slug] ?? []).map((f) => `/audio/${level}/horen/${f}`);
