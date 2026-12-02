import { NextResponse, type NextRequest } from 'next/server';
import { requireOwner } from '@/lib/auth';
import { csvCell } from '@/lib/csv';
import { categoryById } from '@/lib/categories';
import { fmtDate, parseMonth, withBalances } from '@/lib/ledger';
import { loadEntries, loadMembers, loadSummaries } from '@/lib/queries';

const STATUS = { pending: 'À vérifier', verified: 'Vérifiée', flagged: 'Signalée' } as const;

export async function GET(req: NextRequest) {
  const { supabase } = await requireOwner();
  const month = parseMonth(req.nextUrl.searchParams.get('mois'));
  const only = req.nextUrl.searchParams.get('employe');
  const [members, entries, summaries] = await Promise.all([loadMembers(supabase), loadEntries(supabase, month, only && /^[0-9a-f-]{36}$/i.test(only) ? only : undefined), loadSummaries(supabase, month)]);
  const lines = [['Employé', 'Date', 'Libellé', 'Catégorie', 'Entrée', 'Sortie', 'Solde', 'Statut', 'Note direction'].map(csvCell).join(';')];
  for (const m of members.filter((x) => x.role === 'employee' && (!only || x.user_id === only))) {
    const opening = summaries.find((s) => s.employee_id === m.user_id)?.opening ?? 0;
    lines.push([m.full_name, '', 'SOLDE INITIAL', '', '', '', opening, '', ''].map(csvCell).join(';'));
    for (const r of withBalances(entries.filter((e) => e.employee_id === m.user_id), opening)) {
      lines.push([m.full_name, fmtDate(r.entry_date), r.label, categoryById(r.categoryId).label, r.amount_in || '', r.amount_out || '', r.balance, STATUS[r.status], r.boss_note ?? ''].map((v) => csvCell(v)).join(';'));
    }
  }
  return new NextResponse('﻿' + lines.join('\r\n'), {
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="caisse-${month}.csv"`, 'Cache-Control': 'private, no-store' },
  });
}
