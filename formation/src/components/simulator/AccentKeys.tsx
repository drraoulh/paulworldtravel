'use client';

import type { RefObject } from 'react';

export const ACCENTS = ['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'ù', 'û', 'œ', 'É', 'À', 'Ç', '«', '»', '’'];

/** Inserts `ch` at the cursor of the textarea and returns the new text. */
export function insertAt(area: RefObject<HTMLTextAreaElement | null>, value: string, ch: string) {
  const el = area.current;
  const [a, b] = el ? [el.selectionStart, el.selectionEnd] : [value.length, value.length];
  requestAnimationFrame(() => { if (el) { el.focus(); el.setSelectionRange(a + ch.length, a + ch.length); } });
  return value.slice(0, a) + ch + value.slice(b);
}

/** The accent keys shown next to the writing tests: not every keyboard has them. */
export default function AccentKeys({ onInsert, className = 'grid-cols-6 lg:grid-cols-4' }: { onInsert: (ch: string) => void; className?: string }) {
  return (
    <div className="rounded-2xl border border-rule bg-white p-4">
      <p className="text-sm font-bold text-night">Accents</p>
      <div className={`mt-2 grid gap-1.5 ${className}`}>
        {ACCENTS.map((c) => (
          <button key={c} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => onInsert(c)} aria-label={`Insérer ${c}`}
            className="rounded-lg border border-rule bg-paper py-2 text-lg text-night hover:border-ocean">{c}</button>
        ))}
      </div>
    </div>
  );
}
