'use client';

/**
 * The learner's progress, kept in this browser only (no account). Each call is best effort:
 * in private browsing or with storage blocked, nothing is saved and the page keeps working.
 */
import { LESSON_PASS } from '@/lib/pass';
export { LESSON_PASS };

const KEY = 'pwt-deutsch-progress';
export const PROGRESS_EVENT = 'pwt-deutsch-progress';

type LessonRow = { score?: number; done?: string; seen: string };
export type Store = {
  lessons: Record<string, Record<string, LessonRow>>;
  last?: { level: string; lesson: string; at: string };
  days: string[];
  exams: { level: string; module: string; points: number; max: number; at: string }[];
  favorites: Record<string, Record<string, string>>;
};

const empty = (): Store => ({ lessons: {}, days: [], exams: [], favorites: {} });

export function readStore(): Store {
  try {
    return { ...empty(), ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return empty();
  }
}

function write(change: (s: Store) => void) {
  try {
    const s = readStore();
    change(s);
    localStorage.setItem(KEY, JSON.stringify(s));
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  } catch {
    /* storage unavailable: nothing is kept */
  }
}

/** The lessons validated in a level. */
export function doneLessons(level: string): Set<string> {
  return new Set(Object.entries(readStore().lessons[level] ?? {}).filter(([, r]) => r.done).map(([k]) => k));
}

export async function studyDay() {
  const day = new Date().toLocaleDateString('en-CA');
  write((s) => { if (!s.days.includes(day)) s.days = [...s.days.slice(-364), day]; });
}

/** Marks the lesson as last seen and counts today as a study day. */
export async function touchLesson(level: string, lesson: string) {
  const at = new Date().toISOString();
  write((s) => {
    const lv = (s.lessons[level] ??= {});
    lv[lesson] = { ...lv[lesson], seen: at };
    s.last = { level, lesson, at };
  });
  await studyDay();
}

/** Records the end-of-lesson test; the lesson is validated when the score reaches the pass mark. */
export async function finishLesson(level: string, lesson: string, score: number) {
  const at = new Date().toISOString();
  write((s) => {
    const lv = (s.lessons[level] ??= {});
    const row = lv[lesson] ?? { seen: at };
    lv[lesson] = { ...row, seen: at, score: Math.max(score, row.score ?? 0), done: row.done ?? (score >= LESSON_PASS ? at : undefined) };
  });
}

export async function saveExamResult(level: string, module: string, points: number, max: number) {
  write((s) => { s.exams = [...s.exams.slice(-99), { level, module, points: Math.round(points * 10) / 10, max, at: new Date().toISOString() }]; });
  await studyDay();
}

export type FavKind = 'lesson' | 'word';
const favKey = (kind: FavKind, level: string) => `${kind}:${level}`;

/** The refs saved for a level. */
export async function loadFavorites(kind: FavKind, level: string): Promise<Set<string> | null> {
  return new Set(Object.keys(readStore().favorites[favKey(kind, level)] ?? {}));
}

/** Saves or removes a favourite; returns the new state. */
export async function setFavorite(kind: FavKind, level: string, ref: string, label: string, on: boolean): Promise<boolean | null> {
  write((s) => {
    const f = (s.favorites[favKey(kind, level)] ??= {});
    if (on) f[ref] = label; else delete f[ref];
  });
  return on;
}

/** Erases everything kept in this browser. */
export function resetProgress() {
  try {
    localStorage.removeItem(KEY);
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  } catch { /* nothing to do */ }
}
