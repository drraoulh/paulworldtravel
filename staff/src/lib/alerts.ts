// Points d'attention pour le patron : ce qu'il faut regarder en premier.
import { type Row, fmtF, today } from './ledger.ts';

export const LARGE_AMOUNT = 1_000_000;
export const STALE_DAYS = 7;

export type Alert = { id: string; level: 'high' | 'medium' | 'low'; text: string };

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/\s+/g, ' ').trim();

/** Alertes par ligne, à partir des lignes triées avec leur solde (une seule caisse). */
export function entryAlerts(rows: Row[], now = new Date()): Map<string, Alert[]> {
  const out = new Map<string, Alert[]>();
  const add = (id: string, a: Omit<Alert, 'id'>) => out.set(id, [...(out.get(id) ?? []), { id, ...a }]);
  const seen = new Map<string, string>();
  const t = today(now);
  const ageDays = (date: string) => (Date.parse(t) - Date.parse(date)) / 86_400_000;
  let wasNegative = false;
  for (const r of rows) {
    const amount = r.amount_in || r.amount_out;
    if (r.balance < 0 && !wasNegative) add(r.id, { level: 'high', text: `Caisse négative après cette ligne (${fmtF(r.balance)})` });
    wasNegative = r.balance < 0;
    if (amount >= LARGE_AMOUNT) add(r.id, { level: 'medium', text: `Gros montant : ${fmtF(amount)}` });
    if (Math.round(amount) !== amount) add(r.id, { level: 'low', text: 'Montant avec centimes, probable faute de frappe' });
    const key = `${r.entry_date}|${norm(r.label)}|${r.amount_in}|${r.amount_out}`;
    const first = seen.get(key);
    if (first) add(r.id, { level: 'medium', text: 'Même date, libellé et montant qu’une autre ligne' });
    else seen.set(key, r.id);
    if (r.entry_date > t) add(r.id, { level: 'medium', text: 'Date dans le futur' });
    if (r.status === 'pending' && r.source === 'app' && ageDays(r.entry_date) > STALE_DAYS) add(r.id, { level: 'low', text: `Pas vérifiée depuis plus de ${STALE_DAYS} jours` });
  }
  return out;
}

export const LEVEL_ORDER = { high: 0, medium: 1, low: 2 } as const;
