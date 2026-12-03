'use client';
export default function PrintButton({ label = 'Imprimer' }: { label?: string }) {
  return <button type="button" onClick={() => window.print()} className="btn btn-quiet btn-sm">{label}</button>;
}
