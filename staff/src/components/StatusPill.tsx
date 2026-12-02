import type { Status } from '@/lib/ledger';

const MAP: Record<Status, { label: string; cls: string }> = {
  pending: { label: 'À vérifier', cls: 'bg-warn-bg text-warn' },
  verified: { label: 'Vérifiée', cls: 'bg-ok-bg text-ok' },
  flagged: { label: 'Signalée', cls: 'bg-bad-bg text-bad' },
};
export default function StatusPill({ status }: { status: Status }) {
  const s = MAP[status];
  return <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${s.cls}`}>{s.label}</span>;
}
