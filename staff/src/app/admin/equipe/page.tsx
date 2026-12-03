import { requireOwner } from '@/lib/auth';
import { loadMembers } from '@/lib/queries';
import { setActive } from '@/app/actions';
import Shell from '@/components/Shell';
import { CreateEmployeeForm, ResetPasswordForm } from './Forms';

export const metadata = { title: 'Équipe' };

export default async function Page() {
  const { supabase, member } = await requireOwner();
  const members = await loadMembers(supabase);
  return (
    <Shell member={member}>
      <h1 className="text-2xl font-semibold tracking-tight text-night">Équipe</h1>
      <p className="mb-6 text-sm text-slate">Chaque employé a sa propre caisse et ne voit que celle-ci.</p>
      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        <section aria-labelledby="list">
          <h2 id="list" className="mb-2 font-semibold">Comptes</h2>
          <ul className="divide-y divide-rule rounded-lg border border-rule bg-surface">
            {members.map((m) => (
              <li key={m.user_id} className="px-4 py-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <div className="min-w-0">
                    <p className="font-medium">{m.full_name} {m.role === 'owner' && <span className="ml-1 rounded-full bg-paper px-2 py-0.5 text-xs text-night">Direction</span>}
                      {!m.active && <span className="ml-1 rounded-full bg-bad-bg px-2 py-0.5 text-xs text-bad">Désactivé</span>}</p>
                    <p className="break-all text-sm text-slate">Connexion : <strong className="font-semibold text-ink">{m.login_name ?? m.email}</strong></p>
                  </div>
                  {m.user_id !== member.user_id && (
                    <form action={setActive} className="ml-auto">
                      <input type="hidden" name="id" value={m.user_id} /><input type="hidden" name="active" value={String(!m.active)} />
                      <button className="btn btn-quiet btn-sm">{m.active ? 'Désactiver' : 'Réactiver'}</button>
                    </form>
                  )}
                </div>
                <details className="mt-2"><summary className="cursor-pointer text-sm text-ocean underline underline-offset-2">Changer le mot de passe</summary>
                  <ResetPasswordForm id={m.user_id} /></details>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-slate">Désactiver un compte bloque la connexion et conserve tout l’historique de sa caisse.</p>
        </section>
        <section aria-labelledby="new"><h2 id="new" className="mb-2 font-semibold">Nouveau compte</h2><CreateEmployeeForm /></section>
      </div>
    </Shell>
  );
}
