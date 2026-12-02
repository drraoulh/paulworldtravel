'use client';

import { useActionState, useEffect, useRef } from 'react';
import { createEmployee, resetPassword, type FormState } from '@/app/actions';

export function CreateEmployeeForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(createEmployee, undefined);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => { if (state?.ok) ref.current?.reset(); }, [state]);
  return (
    <form ref={ref} action={action} className="space-y-3 rounded-lg border border-rule bg-surface p-4">
      <label className="block"><span className="mb-1 block text-sm font-medium">Nom complet</span><input name="full_name" required className="field" placeholder="Guilaine Irma Mbegham" /></label>
      <label className="block"><span className="mb-1 block text-sm font-medium">Email de connexion</span><input name="email" type="email" required className="field" autoComplete="off" /></label>
      <label className="block"><span className="mb-1 block text-sm font-medium">Mot de passe provisoire</span><input name="password" type="text" required minLength={10} className="field" autoComplete="off" placeholder="10 caractères minimum" /></label>
      <label className="block"><span className="mb-1 block text-sm font-medium">Rôle</span>
        <select name="role" className="field" defaultValue="employee"><option value="employee">Employé (sa caisse seulement)</option><option value="owner">Direction (voit tout)</option></select></label>
      <button disabled={pending} className="btn w-full">{pending ? 'Création…' : 'Créer le compte'}</button>
      {state?.error && <p role="alert" className="text-sm font-medium text-bad">{state.error}</p>}
      {state?.ok && <p role="status" className="text-sm font-medium text-ok">{state.ok}</p>}
    </form>
  );
}

export function ResetPasswordForm({ id }: { id: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(resetPassword, undefined);
  return (
    <form action={action} className="mt-2 flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <input name="password" type="text" required minLength={10} autoComplete="off" placeholder="Nouveau mot de passe" aria-label="Nouveau mot de passe" className="field !min-h-9 w-56 !py-1.5 text-sm" />
      <button disabled={pending} className="btn btn-sm">Changer</button>
      {state?.error && <span role="alert" className="text-sm text-bad">{state.error}</span>}
      {state?.ok && <span role="status" className="text-sm text-ok">{state.ok}</span>}
    </form>
  );
}
