import Link from 'next/link';
import { requireOwner } from '@/lib/auth';
import { entryAlerts, LEVEL_ORDER, type Alert } from '@/lib/alerts';
import { byCategory, currentMonth, fmtF, fmtDate, parseMonth, shiftMonth, totals, withBalances, type Row } from '@/lib/ledger';
import { loadEntries, loadMembers, loadSeries, loadSummaries } from '@/lib/queries';
import Shell from '@/components/Shell';
import MonthNav from '@/components/MonthNav';
import Summary from '@/components/Summary';
import { CategoryBars, MonthlyChart } from '@/components/Bars';

export const metadata = { title: 'Tableau de bord' };

export default async function Page({ searchParams }: { searchParams: Promise<{ mois?: string }> }) {
  const { supabase, member } = await requireOwner();
  const month = parseMonth((await searchParams).mois);
  const [members, summaries, entries, series] = await Promise.all([
    loadMembers(supabase), loadSummaries(supabase, month), loadEntries(supabase, month), loadSeries(supabase, shiftMonth(currentMonth(), -5)),
  ]);
  const staff = members.filter((m) => m.role === 'employee');
  const perEmployee = staff.map((m) => {
    const s = summaries.find((x) => x.employee_id === m.user_id);
    const opening = s?.opening ?? 0;
    const rows = withBalances(entries.filter((e) => e.employee_id === m.user_id), opening);
    const alerts = entryAlerts(rows);
    return { m, s, opening, rows, alerts, t: totals(rows, opening) };
  });
  const allRows: Row[] = perEmployee.flatMap((p) => p.rows);
  const sum = (f: (p: (typeof perEmployee)[number]) => number) => perEmployee.reduce((a, p) => a + f(p), 0);
  const grand = {
    opening: sum((p) => p.t.opening), in: sum((p) => p.t.in), out: sum((p) => p.t.out), closing: sum((p) => p.t.closing),
    operatingOut: sum((p) => p.t.operatingOut), transferOut: sum((p) => p.t.transferOut),
  };
  const pendingTotal = sum((p) => p.s?.pending ?? 0);
  const flaggedTotal = sum((p) => p.s?.flagged ?? 0);
  const cats = byCategory(allRows.filter((r) => r.categoryId !== 'versement'), 'out');
  const catTotal = cats.reduce((a, c) => a + c.total, 0) || 1;
  const attention = perEmployee.flatMap((p) => p.rows.flatMap((r) => (p.alerts.get(r.id) ?? []).map((a) => ({ a, r, name: p.m.full_name, id: p.m.user_id }))))
    .filter((x) => x.a.level !== 'low').sort((x, y) => LEVEL_ORDER[x.a.level] - LEVEL_ORDER[y.a.level]).slice(0, 12);
  const exportHref = `/admin/export/?mois=${month}`;

  return (
    <Shell member={member}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-2xl font-semibold tracking-tight text-night">Tableau de bord</h1>
          <p className="text-sm text-slate">Toutes les caisses de l’équipe, mois par mois.</p></div>
        <MonthNav base="/admin/" month={month} />
      </div>

      <Summary t={{ ...grand, operatingOut: grand.operatingOut, transferOut: grand.transferOut }}
        extra={<p className="mt-2 text-sm text-slate">Sur les sorties de {fmtF(grand.out)}, <strong className="font-semibold text-ink">{fmtF(grand.operatingOut)}</strong> sont des dépenses et <strong className="font-semibold text-ink">{fmtF(grand.transferOut)}</strong> des dépôts et versements.</p>} />

      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        <span className={`rounded-full px-3 py-1 font-medium ${pendingTotal ? 'bg-warn-bg text-warn' : 'bg-ok-bg text-ok'}`}>{pendingTotal} ligne{pendingTotal > 1 ? 's' : ''} à vérifier</span>
        {flaggedTotal > 0 && <span className="rounded-full bg-bad-bg px-3 py-1 font-medium text-bad">{flaggedTotal} signalée{flaggedTotal > 1 ? 's' : ''}</span>}
        <a href={exportHref} className="btn btn-quiet btn-sm ml-auto">Exporter le mois (Excel)</a>
      </div>

      <section className="mt-8" aria-labelledby="emp">
        <h2 id="emp" className="mb-2 font-semibold">Par employé</h2>
        {staff.length === 0 ? (
          <p className="rounded-lg border border-dashed border-rule bg-surface p-6 text-slate">Aucun employé pour l’instant. <Link className="text-ocean underline" href="/admin/equipe/">Créer un compte</Link>.</p>
        ) : (
          <>
          <div className="hidden overflow-x-auto rounded-lg border border-rule bg-surface md:block">
            <table className="w-full min-w-[40rem] text-sm">
              <thead className="border-b border-rule bg-paper text-left text-xs text-slate">
                <tr><th className="px-4 py-2 font-medium">Employé</th><th className="px-3 py-2 text-right font-medium">Début</th><th className="px-3 py-2 text-right font-medium">Entrées</th><th className="px-3 py-2 text-right font-medium">Sorties</th><th className="px-3 py-2 text-right font-medium">Solde</th><th className="px-4 py-2 text-right font-medium">À vérifier</th></tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {perEmployee.map(({ m, s, t }) => (
                  <tr key={m.user_id} className={m.active ? '' : 'text-slate'}>
                    <td className="px-4 py-3"><Link href={`/admin/employes/${m.user_id}/?mois=${month}`} className="font-medium text-ocean underline underline-offset-2">{m.full_name}</Link>{!m.active && <span className="ml-2 text-xs">(désactivé)</span>}</td>
                    <td className="num px-3 py-3 text-right">{fmtF(t.opening)}</td>
                    <td className="num px-3 py-3 text-right text-ok">{fmtF(t.in)}</td>
                    <td className="num px-3 py-3 text-right text-bad">{fmtF(t.out)}</td>
                    <td className={`num px-3 py-3 text-right font-semibold ${t.closing < 0 ? 'text-bad' : ''}`}>{fmtF(t.closing)}</td>
                    <td className="num px-4 py-3 text-right">{(s?.pending ?? 0) + (s?.flagged ?? 0) || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="space-y-3 md:hidden">
            {perEmployee.map(({ m, s, t }) => (
              <li key={m.user_id}>
                <Link href={`/admin/employes/${m.user_id}/?mois=${month}`} className="block rounded-lg border border-rule bg-surface p-4 active:bg-paper">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold text-ocean">{m.full_name}{!m.active && <span className="ml-2 text-xs font-normal text-slate">(désactivé)</span>}</p>
                    {(s?.pending ?? 0) + (s?.flagged ?? 0) > 0 && <span className="shrink-0 rounded-full bg-warn-bg px-2 py-0.5 text-xs font-medium text-warn">{(s?.pending ?? 0) + (s?.flagged ?? 0)} à vérifier</span>}
                  </div>
                  <p className="mt-2 text-xs text-slate">Solde en caisse</p>
                  <p className={`num text-xl font-semibold ${t.closing < 0 ? 'text-bad' : ''}`}>{fmtF(t.closing)}</p>
                  <dl className="mt-2 grid grid-cols-3 gap-2 text-xs">
                    <div><dt className="text-slate">Début</dt><dd className="num whitespace-nowrap font-medium">{fmtF(t.opening)}</dd></div>
                    <div><dt className="text-slate">Entrées</dt><dd className="num whitespace-nowrap font-medium text-ok">{fmtF(t.in)}</dd></div>
                    <div><dt className="text-slate">Sorties</dt><dd className="num whitespace-nowrap font-medium text-bad">{fmtF(t.out)}</dd></div>
                  </dl>
                </Link>
              </li>
            ))}
          </ul>
          </>
        )}
      </section>

      {attention.length > 0 && (
        <section className="mt-8" aria-labelledby="att">
          <h2 id="att" className="mb-2 font-semibold">À regarder en premier</h2>
          <ul className="divide-y divide-rule rounded-lg border border-rule bg-surface">
            {attention.map(({ a, r, name, id }, i) => <AttentionItem key={i} a={a} r={r} name={name} id={id} month={month} />)}
          </ul>
        </section>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="cat" className="min-w-0"><h2 id="cat" className="mb-3 font-semibold">Où part l’argent <span className="font-normal text-slate">· hors dépôts</span></h2>
          <div className="rounded-lg border border-rule bg-surface p-4"><CategoryBars data={cats} total={catTotal} /></div></section>
        <section aria-labelledby="ser" className="min-w-0"><h2 id="ser" className="mb-3 font-semibold">Six derniers mois <span className="font-normal text-slate">· <span className="text-ok">entrées</span> / <span className="text-bad">sorties</span></span></h2>
          <div className="rounded-lg border border-rule bg-surface p-4"><MonthlyChart series={series} current={month} /></div></section>
      </div>
    </Shell>
  );
}

function AttentionItem({ a, r, name, id, month }: { a: Alert; r: Row; name: string; id: string; month: string }) {
  return (
    <li className="px-4 py-3 text-sm">
      <Link href={`/admin/employes/${id}/?mois=${month}`} className="block">
        <span className={a.level === 'high' ? 'font-semibold text-bad' : 'font-medium text-warn'}>▲ {a.text}</span>
        <span className="block text-slate">{name} · {fmtDate(r.entry_date)} · {r.label}</span>
      </Link>
    </li>
  );
}
