'use client';

import { useEffect, useState } from 'react';

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** Counts down to `endAt` (ms) and calls onEnd once at zero. */
export default function Timer({ endAt, onEnd }: { endAt: number; onEnd: () => void }) {
  const [left, setLeft] = useState(() => Math.max(0, Math.round((endAt - Date.now()) / 1000)));
  useEffect(() => {
    const id = setInterval(() => {
      const s = Math.max(0, Math.round((endAt - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) { clearInterval(id); onEnd(); }
    }, 1000);
    return () => clearInterval(id);
  }, [endAt, onEnd]);
  return <span className={`font-mono text-lg font-bold tabular-nums ${left < 300 ? 'text-red-300' : 'text-green-light'}`} aria-live={left < 60 ? 'polite' : 'off'}>{fmt(left)}</span>;
}
