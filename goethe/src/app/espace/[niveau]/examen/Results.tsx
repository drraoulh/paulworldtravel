'use client';

import { useEffect, useState } from 'react';
import { loadResults, type Result } from './store';

/** The last result of one module, read from this browser. */
export default function LastResult({ level, module }: { level: string; module: string }) {
  const [r, setR] = useState<Result | null>(null);
  useEffect(() => setR(loadResults(level)[module] ?? null), [level, module]);
  if (!r) return null;
  return <span className="text-sm font-semibold text-green-ink">Dernier résultat : {r.points} / {r.max} · {new Date(r.date).toLocaleDateString('fr-FR')}</span>;
}

/** A1 / A2: total of the four modules out of 100, once all four have been taken. */
export function Total({ level, modules }: { level: string; modules: string[] }) {
  const [all, setAll] = useState<Record<string, Result>>({});
  useEffect(() => setAll(loadResults(level)), [level]);
  const got = modules.filter((m) => all[m]);
  if (got.length < modules.length) return null;
  const total = got.reduce((s, m) => s + all[m].points, 0);
  return (
    <div className="rounded-2xl bg-navy p-6 text-white">
      <p className="text-sm uppercase tracking-wide text-blue-100">Total de votre examen blanc</p>
      <p className="mt-2 text-4xl font-extrabold">{total} <span className="text-xl font-bold text-blue-100">/ 100</span></p>
      <p className="mt-2 text-sm text-blue-100">{total >= 60 ? 'Réussi : il faut 60 points sur 100.' : 'Il faut 60 points sur 100 pour réussir. Retravaillez les modules les plus faibles.'}</p>
    </div>
  );
}
