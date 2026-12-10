import { A1_FICHES, type Fiche } from './a1/fiches';

/** Course notes available per level slug. Levels without notes yet are absent. */
export const COURS: Partial<Record<'a1' | 'a2' | 'b1' | 'b2', Fiche[]>> = { a1: A1_FICHES };
