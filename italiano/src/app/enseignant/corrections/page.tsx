import Link from 'next/link';
import { Container } from '@/components/ui';
import { LEVELS } from '@/content/cils';
import { fullName, shortDate, teacher, type Student } from '@/lib/teacher';
import { Empty, Panel, Score } from '../ui';

export const metadata = { title: 'Corrections' };

type Row = { id: number; user_id: string; level: string; source: string; title: string; word_count: number; status: string; teacher_score: number | null; created_at: string; reviewed_at: string | null };

export default async function Corrections({ searchParams }: { searchParams: Promise<{ vue?: string }> }) {
  const { vue } = await searchParams;
  const done = vue === 'corriges';
  const { supabase, user } = await teacher('/enseignant/corrections/');
  const { data } = await supabase
    .from('italiano_writings')
    .select('id, user_id, level, source, title, word_count, status, teacher_score, created_at, reviewed_at')
    .eq('status', done ? 'reviewed' : 'submitted')
    .order(done ? 'reviewed_at' : 'created_at', { ascending: !done })
    .limit(100);
  const rows = (data ?? []) as Row[];
  const ids = [...new Set(rows.map((r) => r.user_id))];
  const none = ['00000000-0000-0000-0000-000000000000'];
  const [{ data: students }, { data: mine }] = await Promise.all([
    supabase.from('italiano_profiles').select('id, first_name, last_name').in('id', ids.length ? ids : none),
    supabase.from('italiano_classes').select('name, italiano_class_members(user_id)').eq('teacher_id', user.id),
  ]);
  const names = new Map(((students ?? []) as Student[]).map((s) => [s.id, fullName(s)]));
  const classOf = new Map<string, string>();
  for (const c of (mine ?? []) as { name: string; italiano_class_members: { user_id: string }[] }[]) for (const m of c.italiano_class_members) classOf.set(m.user_id, c.name);

  const tab = (on: boolean, href: string, label: string) => <Link href={href} aria-current={on ? 'page' : undefined} className={`rounded-full px-4 py-2 text-sm font-semibold ${on ? 'bg-navy text-white' : 'text-slate hover:text-navy'}`}>{label}</Link>;

  return (
    <Container className="py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-navy-deep sm:text-4xl">Corrections</h1>
      <p className="mt-2 max-w-2xl text-slate">Les textes que les élèves envoient depuis les exercices d’écriture (Produzione scritta). Le plus ancien en premier : notez sur 100 et laissez un commentaire, l’élève le lit dans son espace.</p>
      <nav className="mt-6 inline-flex gap-1 rounded-full bg-white p-1 shadow-sm">{tab(!done, '/enseignant/corrections/', 'À corriger')}{tab(done, '/enseignant/corrections/?vue=corriges', 'Corrigés')}</nav>

      <Panel title={done ? 'Derniers textes corrigés' : `${rows.length} texte${rows.length > 1 ? 's' : ''} en attente`} className="mt-6">
        {rows.length ? (
          <ul className="divide-y divide-rule">
            {rows.map((r) => (
              <li key={r.id}>
                <Link href={`/enseignant/corrections/${r.id}/`} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3 text-sm hover:bg-mist/50">
                  <span className="w-14 shrink-0 rounded-full bg-navy py-0.5 text-center text-xs font-bold text-white">{LEVELS.find((l) => l.slug === r.level)?.code}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-navy">{r.title}</span>
                    <span className="block text-xs text-slate">{names.get(r.user_id) ?? 'Élève'}{classOf.has(r.user_id) ? ` · ${classOf.get(r.user_id)}` : ''} · {r.word_count} mots</span>
                  </span>
                  <span className="text-xs text-slate">{shortDate(done ? r.reviewed_at : r.created_at, true)}</span>
                  {done && <Score value={r.teacher_score} />}
                </Link>
              </li>
            ))}
          </ul>
        ) : <Empty>{done ? 'Aucun texte corrigé pour l’instant.' : 'Rien à corriger : tous les textes envoyés ont été notés.'}</Empty>}
      </Panel>
    </Container>
  );
}
