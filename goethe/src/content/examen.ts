/*
 * Mock exams ("examens blancs"): one complete, unseen exam per level, in the
 * format and timing of the Goethe-Zertifikat. Original content written for this
 * site; nothing is copied from the Goethe-Institut's model tests.
 */

import type { Exercise } from './a1/exercices';
import type { ModuleKey } from './goethe';
import { A1_EXAMEN } from './a1/examen';
import { A2_EXAMEN } from './a2/examen';
import { B1_EXAMEN } from './b1/examen';
import { B2_EXAMEN } from './b2/examen';
import { C1_EXAMEN } from './c1/examen';
import { C2_EXAMEN } from './c2/examen';
import horenA1 from './a1/horen-audio.json';
import horenA2 from './a2/horen-audio.json';
import horenB1 from './b1/horen-audio.json';
import horenB2 from './b2/horen-audio.json';
import horenC1 from './c1/horen-audio.json';
import horenC2 from './c2/horen-audio.json';

/** One part of the oral exam: what the candidate gets, and phrases or a model to compare with afterwards. */
export interface SprechenPart {
  teil: number;
  title: string;
  consigne: string;
  /** Speaking time for the part, in minutes. */
  minutes: number;
  /** What is printed on the candidate's sheet or cards (German). */
  cards?: string[];
  /** Useful phrases, shown after the part. */
  phrases?: string[];
  /** A possible answer, shown after the part. */
  model?: string;
  /** Share of the Sprechen score (points). */
  points: number;
}

export interface ExamModule {
  key: Exclude<ModuleKey, 'sprechen'>;
  minutes: number;
  parts: Exercise[];
  /** Schreiben: points for each part, in order (a form is marked automatically, a text by self-assessment). */
  weights?: number[];
}

export interface Examen {
  modules: ExamModule[];
  sprechen: { prep: number; parts: SprechenPart[] };
}

type Slug = 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2';

export const EXAMENS: Record<Slug, Examen> = { a1: A1_EXAMEN, a2: A2_EXAMEN, b1: B1_EXAMEN, b2: B2_EXAMEN, c1: C1_EXAMEN, c2: C2_EXAMEN };

const HOREN: Record<Slug, Record<string, string[]>> = { a1: horenA1, a2: horenA2, b1: horenB1, b2: horenB2, c1: horenC1, c2: horenC2 };

/** Recordings of a mock-exam Hören part, stored with the exercises' tracks under the key "examen-<slug>". */
export const examTracks = (level: Slug, slug: string) => (HOREN[level][`examen-${slug}`] ?? []).map((f) => `/audio/${level}/horen/${f}`);

/**
 * Points per module. A1 and A2: one exam out of 100, each module out of 25, pass at 60 in total.
 * B1 to C2: each module out of 100, pass at 60 per module.
 */
export const moduleMax = (level: Slug) => (level === 'a1' || level === 'a2' ? 25 : 100);
export const passMark = (level: Slug) => (level === 'a1' || level === 'a2' ? null : 60);
