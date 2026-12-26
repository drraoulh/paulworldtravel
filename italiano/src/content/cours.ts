import type { Fiche, Unit, Exercise } from './types';
import type { Slug } from './cils';
import { A1_FICHES, A1_UNITS } from './a1/unites';
import { A1_EXERCICES } from './a1/exercices';
import { CITT_EXERCICES } from './cittadinanza/exercices';
import ascoltoA1 from './a1/ascolto-audio.json';
import ascoltoCitt from './cittadinanza/ascolto-audio.json';

import { OPEN_BY_LINK } from './cils';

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

/** Course lessons per level slug. Levels without lessons yet are absent. */
export const COURS: Partial<Record<Slug, Fiche[]>> = Object.fromEntries(
  Object.entries({ a1: A1_FICHES }).map(([k, v]) => [k, v.map(mixed)]),
);

/** Levels organised in units: the lessons of COURS grouped by eight, each closed by a unit test. */
export const UNITS: Partial<Record<Slug, Unit[]>> = { a1: A1_UNITS };
export type { Unit };

/** The unit a lesson belongs to, and its place in it (1 to 8, or 0 for the unit test). */
export function unitOf(level: string, slug: string) {
  const unit = UNITS[level as Slug]?.find((u) => u.bilan === slug || u.lessons.includes(slug));
  return unit ? { unit, step: unit.lessons.indexOf(slug) + 1 } : null;
}

/** Training exercises per level slug, one per exam task. */
export const EXERCICES: Partial<Record<Slug, Exercise[]>> = { a1: A1_EXERCICES, cittadinanza: CITT_EXERCICES };

/** Recorded Ascolto tracks: exercise slug → one file per item (or one shared file), under public/audio/<level>/ascolto/. */
const ASCOLTO: Partial<Record<Slug, Record<string, string[]>>> = { a1: ascoltoA1, cittadinanza: ascoltoCitt };
/** True when a level's course lessons are online. */
export const isOnline = (slug: string) => slug in COURS;

/** Where the "back" link of the course pages leads: the level page while the courses are open to anyone with the link, the candidate's space otherwise. */
export const courseHome = (slug: string, short: string) =>
  OPEN_BY_LINK ? { href: `/niveaux/${slug}/`, label: `← CILS ${short}` } : { href: '/espace/', label: '← Mon espace' };

export const ascoltoTracks = (level: Slug, slug: string) => (ASCOLTO[level]?.[slug] ?? []).map((f) => `/audio/${level}/ascolto/${f}`);
