import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export type Member = { user_id: string; full_name: string; email: string; role: 'owner' | 'employee'; active: boolean };

/** L'utilisateur connecté et sa fiche équipe. Sans fiche active : retour à la connexion. */
export async function requireStaff() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/connexion/');
  const { data: member } = await supabase.from('staff_members').select('user_id, full_name, email, role, active').eq('user_id', user.id).maybeSingle();
  if (!member || !member.active) redirect('/connexion/?erreur=acces');
  return { supabase, member: member as Member };
}

export async function requireOwner() {
  const ctx = await requireStaff();
  if (ctx.member.role !== 'owner') redirect('/');
  return ctx;
}
