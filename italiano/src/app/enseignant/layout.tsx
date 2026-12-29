import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Container } from '@/components/ui';
import { teacher } from '@/lib/teacher';

export const metadata: Metadata = { title: { default: 'Espace enseignant', template: '%s · Espace enseignant' }, robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function TeacherLayout({ children }: { children: ReactNode }) {
  const { supabase } = await teacher();
  const { count } = await supabase.from('italiano_writings').select('id', { count: 'exact', head: true }).eq('status', 'submitted');
  return (
    <div className="min-h-[70vh] bg-mist/60">
      <div className="border-b border-rule bg-white">
        <Container className="flex flex-wrap items-center gap-x-6 gap-y-2 py-3 text-sm font-semibold">
          <span className="rounded-full bg-navy px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">Enseignant</span>
          <Link href="/enseignant/" className="text-navy hover:text-green-ink">Mes classes</Link>
          <Link href="/enseignant/corrections/" className="inline-flex items-center gap-2 text-navy hover:text-green-ink">
            Corrections
            {count ? <span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">{count}</span> : null}
          </Link>
          <Link href="/espace/" className="ml-auto text-slate hover:text-navy">Vue élève →</Link>
        </Container>
      </div>
      {children}
    </div>
  );
}
