// Calculs de caisse. Aucune dépendance : testable seul (tests/ledger.test.mjs).
import { categoryById, suggestCategory } from './categories.ts';

export type Status = 'pending' | 'verified' | 'flagged';

export type Entry = {
  id: string;
  employee_id: string;
  entry_date: string; // AAAA-MM-JJ
  seq: number | null;
  label: string;
  category: string | null;
  amount_in: number;
  amount_out: number;
  status: Status;
  boss_note: string | null;
  source: 'app' | 'import';
  created_at: string;
  verified_at: string | null;
};

export type Row = Entry & { balance: number; categoryId: string };

export const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/** Les montants numeric de Postgres peuvent arriver en texte selon le client. */
export function toEntry(raw: Record<string, unknown>): Entry {
  return { ...(raw as Entry), amount_in: Number(raw.amount_in), amount_out: Number(raw.amount_out), seq: raw.seq == null ? null : Number(raw.seq) };
}

/** Ordre du cahier : par date, puis ordre d'origine de l'import, puis heure de saisie. */
export function sortEntries<T extends Pick<Entry, 'entry_date' | 'seq' | 'created_at'>>(list: T[]): T[] {
  return [...list].sort(
    (a, b) =>
      a.entry_date.localeCompare(b.entry_date) ||
      (a.seq ?? Number.MAX_SAFE_INTEGER) - (b.seq ?? Number.MAX_SAFE_INTEGER) ||
      a.created_at.localeCompare(b.created_at),
  );
}

/** Ajoute le solde après chaque ligne (la colonne « SF » du cahier), à partir du report. */
export function withBalances(entries: Entry[], opening: number): Row[] {
  let balance = opening;
  return sortEntries(entries).map((e) => {
    balance = round2(balance + e.amount_in - e.amount_out);
    return { ...e, balance, categoryId: e.category ?? suggestCategory(e.label, e.amount_in > 0 ? 'in' : 'out') };
  });
}

export type Totals = { opening: number; in: number; out: number; closing: number; operatingOut: number; transferOut: number };

export function totals(rows: Row[], opening: number): Totals {
  let tin = 0, tout = 0, transfer = 0;
  for (const r of rows) {
    tin += r.amount_in;
    tout += r.amount_out;
    if (categoryById(r.categoryId).kind === 'transfer') transfer += r.amount_out;
  }
  return {
    opening: round2(opening), in: round2(tin), out: round2(tout), closing: round2(opening + tin - tout),
    transferOut: round2(transfer), operatingOut: round2(tout - transfer),
  };
}

/** Sorties par catégorie, de la plus grosse à la plus petite. */
export function byCategory(rows: Row[], side: 'out' | 'in' = 'out') {
  const map = new Map<string, { id: string; total: number; count: number }>();
  for (const r of rows) {
    const amount = side === 'out' ? r.amount_out : r.amount_in;
    if (!amount) continue;
    const cur = map.get(r.categoryId) ?? { id: r.categoryId, total: 0, count: 0 };
    cur.total = round2(cur.total + amount);
    cur.count += 1;
    map.set(r.categoryId, cur);
  }
  return [...map.values()].sort((a, b) => b.total - a.total);
}

// --- mois ---------------------------------------------------------------------------------

/** Mois courant à Douala (UTC+1, pas d'heure d'été). */
export function currentMonth(now = new Date()): string {
  return new Date(now.getTime() + 3600_000).toISOString().slice(0, 7);
}
export function today(now = new Date()): string {
  return new Date(now.getTime() + 3600_000).toISOString().slice(0, 10);
}
export const isMonth = (s: unknown): s is string => typeof s === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(s);
export const parseMonth = (s: unknown) => (isMonth(s) ? s : currentMonth());

export function shiftMonth(month: string, delta: number): string {
  const [y, m] = month.split('-').map(Number);
  const d = new Date(Date.UTC(y, m - 1 + delta, 1));
  return d.toISOString().slice(0, 7);
}
export const monthStart = (month: string) => `${month}-01`;
export const monthEnd = (month: string) => `${shiftMonth(month, 1)}-01`; // exclusif

const MONTH_NAMES = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const monthLabel = (month: string) => `${MONTH_NAMES[Number(month.slice(5)) - 1]} ${month.slice(0, 4)}`;
export const monthShort = (month: string) => MONTH_NAMES[Number(month.slice(5)) - 1].slice(0, 4) + '.';

// --- affichage ----------------------------------------------------------------------------

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });
/** 1 234 567 (espace insécable standard remplacé par une espace fine pour tenir en colonne). */
export const fmt = (n: number) => nf.format(n).replace(/[  ]/g, ' ');
export const fmtF = (n: number) => `${fmt(n)} F`;
export function fmtDate(iso: string) {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

/** « 1 500 », « 1500,50 », « 1.500 » → nombre ; null si illisible. */
export function parseAmount(raw: string): number | null {
  const s = raw.replace(/[\s   ]/g, '').replace(/F(CFA)?$/i, '');
  if (!/^\d+([.,]\d{1,2})?$/.test(s) && !/^\d{1,3}(\.\d{3})+$/.test(s)) return null;
  const n = /^\d{1,3}(\.\d{3})+$/.test(s) ? Number(s.replace(/\./g, '')) : Number(s.replace(',', '.'));
  return Number.isFinite(n) && n > 0 && n < 1e12 ? round2(n) : null;
}
