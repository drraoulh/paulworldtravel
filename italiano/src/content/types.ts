/*
 * Shapes of the course and exam content. Explanations are in French, examples in Italian.
 * Original content written for this site: nothing is taken from the CILS centre's
 * past papers or from a textbook. In text, **double asterisks** mark bold words.
 */

import type { ModuleKey } from './cils';

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'table'; head: string[]; rows: string[][]; note?: string; /** Columns in Italian, given a sound button. */ say?: number[] }
  | { type: 'letters'; items: { l: string; say: string; fr: string }[] }
  | { type: 'examples'; items: { it: string; fr: string }[] }
  | { type: 'tip'; title: string; text: string };

export interface QuizItem {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

export interface Fiche {
  slug: string;
  title: string;
  /** The lesson title in Italian. */
  it: string;
  goal: string;
  /** Exam abilities this lesson prepares for. */
  modules: ModuleKey[];
  blocks: Block[];
  /** pron: how a French speaker can read the word aloud (approximate). */
  vocab: { it: string; fr: string; pron?: string }[];
  quiz: QuizItem[];
}

export interface Unit {
  n: number;
  title: string;
  it: string;
  goal: string;
  /** The eight lesson slugs, in order. */
  lessons: string[];
  /** Slug of the unit test that closes the unit. */
  bilan: string;
}

export interface Choice {
  /** Statement or question (Italian). */
  q: string;
  options: string[];
  answer: number;
  why: string;
  /** Ascolto: who says what, in order. f = female voice, m = male voice, n = announcer. */
  script?: { v: 'f' | 'm' | 'n'; text: string }[];
  /** Second question on the previous item's recording (no player of its own). */
  sameAudio?: boolean;
  /** The two short texts to choose from (a, b). */
  docs?: string[];
  /** The notice the statement is about. */
  notice?: string;
}

export interface FormField {
  label: string;
  /** Accepted answers, compared without case, accents or spacing mattering. */
  accept: string[];
  hint?: string;
}

export interface Exercise {
  slug: string;
  module: ModuleKey;
  /** Number of the task ("prova") within its ability. */
  teil: number;
  title: string;
  /** What the candidate does, in French. */
  consigne: string;
  /** Ascolto: how many times each recording may be played. */
  plays?: number;
  /** The text to read; in a cloze, gaps are written (1) ____, (2) ____… */
  text?: string;
  items?: Choice[];
  form?: { intro: string; fields: FormField[] };
  /** The ads to choose from, lettered a, b, c… */
  ads?: string[];
  /** Ascolto: one recording for all items instead of one per item. */
  sharedAudio?: boolean;
  /** Free text: the points to cover, the expected length and a model answer. */
  writing?: { points: string[]; words: string; model: string };
  minutes: number;
}

export const VF = ['Vero', 'Falso'];
