import { saveExamResult } from '@/lib/student';

/** The candidate's last mock-exam result per module, kept in this browser only. */
export type Result = { points: number; max: number; date: string };

const key = (level: string) => `italiano-examen-${level}`;

export function loadResults(level: string): Record<string, Result> {
  try {
    return JSON.parse(localStorage.getItem(key(level)) ?? '{}');
  } catch {
    return {};
  }
}

export function saveResult(level: string, module: string, points: number, max: number) {
  try {
    const all = loadResults(level);
    all[module] = { points: Math.round(points * 2) / 2, max, date: new Date().toISOString() };
    localStorage.setItem(key(level), JSON.stringify(all));
  } catch {
    /* private browsing: the result is simply not kept */
  }
  saveExamResult(level, module, points, max).catch(() => {});
}
