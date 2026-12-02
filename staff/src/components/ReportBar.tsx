import Link from 'next/link';
import MonthNav from './MonthNav';
import PrintButton from './PrintButton';

/** Barre d'actions au-dessus du relevé (masquée à l'impression). */
export default function ReportBar({ back, base, month, extra }: { back: string; base: string; month: string; extra?: string }) {
  return (
    <div className="no-print mx-auto mb-4 flex max-w-4xl flex-wrap items-center gap-3 px-4 pt-4">
      <Link href={back} className="text-sm text-ocean underline underline-offset-2">← Retour</Link>
      <div className="mx-auto"><MonthNav base={base} month={month} extra={extra} /></div>
      <PrintButton label="Imprimer / Enregistrer en PDF" />
    </div>
  );
}
