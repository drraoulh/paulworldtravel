import Link from 'next/link';
import { Container } from '@/components/ui';
import { LEVELS } from '@/content/cils';
import { teacher } from '@/lib/teacher';
import { createClass } from './actions';
import { Empty, Panel, field, primary } from './ui';

export const metadata = { title: 'Mes classes' };

type ClassRow = { id: string; name: string; level: string; code: string; archived: boolean; created_at: string; italiano_class_members: { count: number }[] };

export default async function Classes() {
  const { supabase, user } = await teacher();
  const { data } = await supabase
    .from('italiano_classes')
    .select('id, name, level, code, archived, created_at, italiano_class_members(count)')
    .eq('teacher_id', user.id)
    .order('created_at', { ascending: false });
  const rows = (data ?? []) as ClassRow[];
  const active = rows.filter((c) => !c.archived);
  const archived = rows.filter((c) => c.archived);

  const card = (c: ClassRow) => {
    const n = c.italiano_class_members[0]?.count ?? 0;
    const level = LEVELS.find((l) => l.slug === c.level);
    return (
      <li key={c.id}>
        <Link href={`/enseignant/classe/${c.id}/`} className="block rounded-2xl border border-rule bg-white p-5 transition hover:border-navy">
          <span className="flex items-start justify-between gap-3">
            <span className="text-lg font-bold text-navy-deep">{c.name}</span>
            <span className="rounded-full bg-navy px-2.5 py-0.5 text-xs font-bold text-white">{level?.code ?? c.level}</span>
          </span>
          <span className="mt-3 flex items-center justify-between text-sm text-slate">
            <span>{n} élève{n > 1 ? 's' : ''}</span>
            <span>Code <strong className="font-mono tracking-widest text-navy">{c.code}</strong></span>
          </span>
        </Link>
      </li>
    );
  };

  return (
    <Container className="py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-navy-deep sm:text-4xl">Mes classes</h1>
      <p className="mt-2 max-w-2xl text-slate">Créez une classe, donnez son code à vos élèves : ils le saisissent dans leur espace et apparaissent ici avec leur progression, leurs tests et leurs examens blancs.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {active.length ? <ul className="grid gap-4 sm:grid-cols-2">{active.map(card)}</ul> : <Empty>Aucune classe pour l’instant. Créez la première avec le formulaire.</Empty>}
          {archived.length > 0 && (
            <details className="mt-6">
              <summary className="cursor-pointer text-sm font-semibold text-slate">Classes archivées ({archived.length})</summary>
              <ul className="mt-3 grid gap-4 opacity-70 sm:grid-cols-2">{archived.map(card)}</ul>
            </details>
          )}
        </div>

        <Panel title="Nouvelle classe" className="content-start">
          <form action={createClass} className="space-y-4">
            <label className="block text-sm font-semibold text-navy">Nom<input name="name" required maxLength={80} placeholder="A1 soir, Douala, janvier" className={field} /></label>
            <label className="block text-sm font-semibold text-navy">Niveau
              <select name="level" required defaultValue="a1" className={field}>
                {LEVELS.map((l) => <option key={l.slug} value={l.slug}>CILS {l.short}</option>)}
              </select>
            </label>
            <button type="submit" className={`${primary} w-full`}>Créer la classe</button>
          </form>
          <p className="mt-4 text-xs text-slate">Un code à 6 caractères est créé automatiquement.</p>
        </Panel>
      </div>
    </Container>
  );
}
