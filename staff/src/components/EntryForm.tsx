'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { addEntry, updateEntry, type FormState } from '@/app/actions';
import { CATEGORIES, categoryById, suggestCategory } from '@/lib/categories';
import { today } from '@/lib/ledger';

type Initial = { id: string; date: string; label: string; kind: 'in' | 'out'; amount: number; category: string | null };

export default function EntryForm({ employeeId, initial, minDate }: { employeeId?: string; initial?: Initial; minDate?: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(initial ? updateEntry : addEntry, undefined);
  const [kind, setKind] = useState<'in' | 'out'>(initial?.kind ?? 'out');
  const [label, setLabel] = useState(initial?.label ?? '');
  const ref = useRef<HTMLFormElement>(null);
  const suggestion = label.trim().length > 1 ? categoryById(suggestCategory(label, kind)).label : null;

  useEffect(() => {
    if (state?.ok && !initial) { ref.current?.reset(); setLabel(''); }
  }, [state, initial]);

  return (
    <form ref={ref} action={action} className="space-y-4 rounded-lg border border-rule bg-surface p-4">
      {initial && <input type="hidden" name="id" value={initial.id} />}
      {employeeId && <input type="hidden" name="employee_id" value={employeeId} />}
      <fieldset className="grid grid-cols-2 gap-2" aria-label="Type de ligne">
        {([['out', 'Sortie', 'peer-checked:border-bad peer-checked:bg-bad-bg peer-checked:text-bad'], ['in', 'Entrée', 'peer-checked:border-ok peer-checked:bg-ok-bg peer-checked:text-ok']] as const).map(([v, text, cls]) => (
          <label key={v} className="block">
            <input type="radio" name="kind" value={v} checked={kind === v} onChange={() => setKind(v)} className="peer sr-only" />
            <span className={`flex min-h-12 cursor-pointer items-center justify-center rounded-lg border border-rule font-semibold peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-ocean ${cls}`}>{text}</span>
          </label>
        ))}
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Montant (FCFA)</span>
          <input name="amount" inputMode="decimal" autoComplete="off" required placeholder="1500" defaultValue={initial?.amount ?? ''} className="field num" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Date</span>
          <input type="date" name="date" required defaultValue={initial?.date ?? today()} min={minDate} max={today()} className="field" />
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Libellé</span>
        <input name="label" required minLength={2} maxLength={200} autoComplete="off" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Ex. : TRANSPORT BANQUE, PHOTOCOPIES, ARGENT REÇU DE M. X" className="field uppercase" />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Catégorie</span>
        <select name="category" defaultValue={initial?.category ?? ''} className="field">
          <option value="">{suggestion ? `Automatique : ${suggestion}` : 'Automatique (selon le libellé)'}</option>
          {CATEGORIES.filter((c) => (kind === 'in') === (c.kind === 'income')).map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button disabled={pending} className="btn">{pending ? 'Enregistrement…' : initial ? 'Enregistrer la correction' : 'Ajouter à la caisse'}</button>
        {state?.error && <p role="alert" className="text-sm font-medium text-bad">{state.error}</p>}
        {state?.ok && <p role="status" className="text-sm font-medium text-ok">{state.ok}</p>}
      </div>
    </form>
  );
}
