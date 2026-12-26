/*
 * Mock exams ("esami simulati"): complete, unseen exams in the format and timing of the CILS.
 * Original content written for this site; nothing is copied from the CILS centre's past papers.
 */

import type { Exercise } from './types';
import type { ModuleKey, Slug } from './cils';
import { levelBySlug } from './cils';
import { A1_EXAMEN } from './a1/examen';
import { CITT_EXAMEN } from './cittadinanza/examen';
import ascoltoA1 from './a1/ascolto-audio.json';
import ascoltoCitt from './cittadinanza/ascolto-audio.json';

/** One task of the oral exam: what the candidate gets, and phrases or a model to compare with afterwards. */
export interface OralePart {
  teil: number;
  title: string;
  consigne: string;
  /** Speaking time for the task, in minutes. */
  minutes: number;
  /** What the examiner says or shows (Italian). */
  cards?: string[];
  /** Useful phrases, shown after the task. */
  phrases?: string[];
  /** A possible answer, shown after the task. */
  model?: string;
  /** Share of the oral score (points). */
  points: number;
}

export interface ExamModule {
  key: Exclude<ModuleKey, 'orale'>;
  minutes: number;
  parts: Exercise[];
  /** Points of each task, in order. Without it, every item counts the same. */
  weights?: number[];
}

export interface Examen {
  modules: ExamModule[];
  orale: { prep: number; parts: OralePart[] };
}

/** Mock exams online, per level. */
export const EXAMENS: Partial<Record<Slug, Examen>> = { a1: A1_EXAMEN, cittadinanza: CITT_EXAMEN };

const ASCOLTO: Partial<Record<Slug, Record<string, string[]>>> = { a1: ascoltoA1, cittadinanza: ascoltoCitt };

/** Recordings of a mock-exam Ascolto task, stored with the exercises' tracks under the key "esame-<slug>". */
export const examTracks = (level: Slug, slug: string) => (ASCOLTO[level]?.[`esame-${slug}`] ?? []).map((f) => `/audio/${level}/ascolto/${f}`);

/** Points per ability (12 or 20) and the minimum to pass each ability (7 or 11). */
export const moduleMax = (level: Slug) => levelBySlug(level)!.max;
export const passMark = (level: Slug) => levelBySlug(level)!.pass;
