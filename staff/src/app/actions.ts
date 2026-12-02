'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { requireOwner, requireStaff } from '@/lib/auth';
import { CATEGORIES } from '@/lib/categories';
import { isMonth, parseAmount, today } from '@/lib/ledger';
import { loginEmail, loginSlug } from '@/lib/login';

export type FormState = { error?: string; ok?: string } | undefined;

const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const CATEGORY_IDS = new Set(CATEGORIES.map((c) => c.id));

// --- connexion ----------------------------------------------------------------------------

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  const name = str(form, 'login_name');
  if (!name || !loginSlug(name)) return { error: 'Choisissez votre nom.' };
  const email = loginEmail(name);
  const password = String(form.get('password') ?? '');
  if (!password) return { error: 'Saisissez votre mot de passe.' };
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: 'Nom ou mot de passe incorrect.' };
  const { data: { user } } = await supabase.auth.getUser();
  const { data: member } = await supabase.from('staff_members').select('role, active').eq('user_id', user?.id ?? '').maybeSingle();
  if (!member || !member.active) {
    await supabase.auth.signOut();
    return { error: 'Ce compte n’a pas accès à l’espace équipe.' };
  }
  redirect(member.role === 'owner' ? '/admin/' : '/');
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/connexion/');
}

// --- lignes de caisse ---------------------------------------------------------------------

function readEntry(form: FormData) {
  const kind = str(form, 'kind');
  const amount = parseAmount(str(form, 'amount'));
  const label = str(form, 'label').replace(/\s+/g, ' ');
  const date = str(form, 'date');
  const category = str(form, 'category');
  if (kind !== 'in' && kind !== 'out') return { error: 'Choisissez Entrée ou Sortie.' } as const;
  if (amount === null) return { error: 'Montant invalide : saisissez un nombre positif, par exemple 1500.' } as const;
  if (label.length < 2 || label.length > 200) return { error: 'Le libellé doit faire entre 2 et 200 caractères.' } as const;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) return { error: 'Date invalide.' } as const;
  if (date > today(new Date(Date.now() + 86_400_000))) return { error: 'La date ne peut pas être dans le futur.' } as const;
  return {
    row: {
      entry_date: date, label: label.toUpperCase(),
      amount_in: kind === 'in' ? amount : 0, amount_out: kind === 'out' ? amount : 0,
      category: CATEGORY_IDS.has(category) ? category : null,
    },
  } as const;
}

export async function addEntry(_: FormState, form: FormData): Promise<FormState> {
  const { supabase, member } = await requireStaff();
  const parsed = readEntry(form);
  if ('error' in parsed) return { error: parsed.error };
  const employeeId = member.role === 'owner' && str(form, 'employee_id') ? str(form, 'employee_id') : member.user_id;
  const { error } = await supabase.from('staff_entries').insert({ ...parsed.row, employee_id: employeeId, created_by: member.user_id });
  if (error) {
    return { error: /row-level security/.test(error.message) ? 'Saisie refusée : la date doit être récente (45 jours maximum).' : 'Enregistrement impossible, réessayez.' };
  }
  revalidatePath('/', 'layout');
  return { ok: `Ligne enregistrée : ${parsed.row.label}` };
}

export async function updateEntry(_: FormState, form: FormData): Promise<FormState> {
  const { supabase, member } = await requireStaff();
  const id = str(form, 'id');
  const parsed = readEntry(form);
  if ('error' in parsed) return { error: parsed.error };
  const { data, error } = await supabase.from('staff_entries').update(parsed.row).eq('id', id).select('employee_id').maybeSingle();
  if (error || !data) return { error: 'Modification refusée : cette ligne a déjà été vérifiée par la direction. Demandez-lui de la corriger.' };
  revalidatePath('/', 'layout');
  redirect(member.role === 'owner' ? `/admin/employes/${data.employee_id}/?mois=${parsed.row.entry_date.slice(0, 7)}` : `/?mois=${parsed.row.entry_date.slice(0, 7)}`);
}

export async function deleteEntry(form: FormData) {
  const { supabase } = await requireStaff();
  await supabase.from('staff_entries').delete().eq('id', str(form, 'id'));
  revalidatePath('/', 'layout');
}

// --- vérification par le patron -----------------------------------------------------------

export async function setStatus(form: FormData) {
  const { supabase } = await requireOwner();
  const status = str(form, 'status');
  if (!['pending', 'verified', 'flagged'].includes(status)) return;
  const note = str(form, 'note').slice(0, 500) || null;
  await supabase.from('staff_entries').update({ status, boss_note: status === 'flagged' ? note : null }).eq('id', str(form, 'id'));
  revalidatePath('/admin', 'layout');
}

/** Valide d'un coup toutes les lignes « à vérifier » (non signalées) d'un employé pour un mois. */
export async function verifyMonth(form: FormData) {
  const { supabase } = await requireOwner();
  const month = str(form, 'month');
  const employee = str(form, 'employee_id');
  if (!isMonth(month) || !employee) return;
  const [y, m] = month.split('-').map(Number);
  const next = new Date(Date.UTC(y, m, 1)).toISOString().slice(0, 10);
  await supabase.from('staff_entries').update({ status: 'verified' })
    .eq('employee_id', employee).eq('status', 'pending').gte('entry_date', `${month}-01`).lt('entry_date', next);
  revalidatePath('/admin', 'layout');
}

// --- équipe -------------------------------------------------------------------------------

export async function createEmployee(_: FormState, form: FormData): Promise<FormState> {
  await requireOwner();
  const fullName = str(form, 'full_name').replace(/\s+/g, ' ');
  const loginName = str(form, 'login_name').replace(/\s+/g, ' ');
  const password = String(form.get('password') ?? '');
  if (fullName.length < 2) return { error: 'Saisissez le nom complet.' };
  if (loginName.length < 2 || loginName.length > 30 || !loginSlug(loginName)) return { error: 'Choisissez un nom de connexion court (2 à 30 caractères), par exemple le prénom.' };
  if (password.length < 10) return { error: 'Le mot de passe provisoire doit faire au moins 10 caractères.' };
  const email = loginEmail(loginName);
  const admin = createAdminClient();
  if (!admin) return { error: 'La clé SUPABASE_SECRET_KEY n’est pas configurée sur le serveur.' };
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { full_name: fullName } });
  if (error || !data.user) return { error: /already|registered/i.test(error?.message ?? '') ? 'Ce nom de connexion est déjà pris.' : 'Création du compte impossible.' };
  const { error: memberError } = await admin.from('staff_members').insert({ user_id: data.user.id, full_name: fullName, email, role: 'employee', login_name: loginName });
  if (memberError) {
    await admin.auth.admin.deleteUser(data.user.id);
    return { error: 'Création de la fiche impossible (nom déjà utilisé ?).' };
  }
  revalidatePath('/admin/equipe', 'page');
  return { ok: `Compte créé : ${loginName} se connecte en choisissant son nom, avec le mot de passe provisoire.` };
}

export async function setActive(form: FormData) {
  const { supabase, member } = await requireOwner();
  const id = str(form, 'id');
  if (id === member.user_id) return; // on ne se désactive pas soi-même
  await supabase.from('staff_members').update({ active: str(form, 'active') === 'true' }).eq('user_id', id);
  revalidatePath('/admin/equipe', 'page');
}

export async function resetPassword(_: FormState, form: FormData): Promise<FormState> {
  await requireOwner();
  const id = str(form, 'id');
  const password = String(form.get('password') ?? '');
  if (password.length < 10) return { error: 'Au moins 10 caractères.' };
  const admin = createAdminClient();
  if (!admin) return { error: 'SUPABASE_SECRET_KEY manquante.' };
  const { error } = await admin.auth.admin.updateUserById(id, { password });
  return error ? { error: 'Changement impossible.' } : { ok: 'Mot de passe changé.' };
}
