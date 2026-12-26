'use client';

import { useEffect, useState } from 'react';
import { loadResults, type Result } from './store';

/** The last result of one module, read from this browser. */
export default function LastResult({ level, module }: { level: string; module: string }) {
  const [r, setR] = useState<Result | null>(null);
  useEffect(() => setR(loadResults(level)[module] ?? null), [level, module]);
  if (!r) return null;
  return <span className="text-sm font-semibold text-green-ink">Dernier résultat : {String(r.points).replace('.', ',')} / {r.max} · {new Date(r.date).toLocaleDateString('fr-FR')}</span>;
}

/** Total of the mock exam, once every ability has been taken: passed when each one reaches the minimum. */
export function Total({ level, modules, max, pass }: { level: string; modules: string[]; max: number; pass: number }) {
  const [all, setAll] = useState<Record<string, Result>>({});
  useEffect(() => setAll(loadResults(level)), [level]);
  const got = modules.filter((m) => all[m]);
  if (got.length < modules.length) return null;
  const total = got.reduce((s, m) => s + all[m].points, 0);
  const weak = got.filter((m) => all[m].points < pass);
  return (
    <div className="rounded-2xl bg-navy p-6 text-white">
      <p className="text-sm uppercase tracking-wide text-blue-100">Total de votre examen blanc</p>
      <p className="mt-2 text-4xl font-extrabold">{String(total).replace('.', ',')} <span className="text-xl font-bold text-blue-100">/ {max * modules.length}</span></p>
      <p className="mt-2 text-sm text-blue-100">{weak.length === 0 ? `Réussi : chaque épreuve atteint au moins ${pass} sur ${max}.` : `Pas encore : il faut au moins ${pass} sur ${max} dans chaque épreuve. ${weak.length > 1 ? `${weak.length} épreuves sont` : 'Une épreuve est'} en dessous : retravaillez-la.`}</p>
    </div>
  );
}
