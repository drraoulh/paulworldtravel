import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Container } from '@/components/ui';
import { LEVELS, levelByTarget } from '@/content/cils';
import { supabaseConfigured } from '@/lib/supabase/config';
import { createClient } from '@/lib/supabase/server';
import CompleteProfile from './CompleteProfile';
import Dashboard, { type Assignment, type ClassInfo, type ExamRow, type Fav, type Notice, type Payment, type Progress, type Purchase, type Session, type WritingRow } from './Dashboard';

export const metadata: Metadata = { title: 'Mon espace', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function Espace({ searchParams }: { searchParams: Promise<{ niveau?: string }> }) {
  if (!supabaseConfigured) redirect('/');
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/connexion/?suite=/espace/');

  const { data: profile } = await supabase.from('italiano_profiles').select('first_name, last_name, phone, city, target_level').eq('id', user.id).maybeSingle();

  // First visit with an account created on the TCF site: create the Italian profile.
  if (!profile) {
    const { data: tcf } = await supabase.from('profiles').select('first_name, last_name, phone, city').eq('id', user.id).maybeSingle();
    return (
      <section className="bg-mist py-12 sm:py-16">
        <Container className="max-w-2xl">
          <div className="rounded-2xl border border-rule bg-white p-6 shadow-sm sm:p-10">
            <CompleteProfile email={user.email ?? ''} initial={{ firstName: tcf?.first_name ?? '', lastName: tcf?.last_name ?? '', phone: tcf?.phone ?? '', city: tcf?.city ?? '' }} />
          </div>
        </Container>
      </section>
    );
  }

  const level = levelByTarget(profile.target_level) ?? LEVELS[0];
  const { niveau } = await searchParams;
  const current = LEVELS.find((l) => l.slug === niveau) ?? level;

  // Each list is empty when its table is missing or unreadable: the page still renders.
  const rows = async <T,>(q: PromiseLike<{ data: unknown }>) => ((await q).data as T[] | null) ?? [];
  const since = new Date(Date.now() - 400 * 86400000).toLocaleDateString('en-CA');
  const [progress, days, exams, favorites, notices, reads, purchases, payments, sessions, memberships, writings, staff] = await Promise.all([
    rows<Progress>(supabase.from('italiano_progress').select('level, lesson, last_seen, score, completed_at').eq('user_id', user.id)),
    rows<{ day: string }>(supabase.from('italiano_activity').select('day').eq('user_id', user.id).gte('day', since)),
    rows<ExamRow>(supabase.from('italiano_exam_results').select('level, module, points, max, created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(200)),
    rows<Fav>(supabase.from('italiano_favorites').select('kind, level, ref, label').eq('user_id', user.id).order('created_at', { ascending: false })),
    rows<Omit<Notice, 'read'>>(supabase.from('italiano_notifications').select('id, title, body, link, created_at').order('created_at', { ascending: false }).limit(20)),
    rows<{ notification_id: number }>(supabase.from('italiano_notification_reads').select('notification_id').eq('user_id', user.id)),
    rows<Purchase>(supabase.from('italiano_purchases').select('id, title, level, starts_on, ends_on').eq('user_id', user.id).order('created_at', { ascending: false })),
    rows<Payment>(supabase.from('italiano_payments').select('id, label, amount, currency, method, status, paid_at').eq('user_id', user.id).order('paid_at', { ascending: false })),
    rows<Session>(supabase.from('italiano_sessions').select('id, teacher, title, starts_at, minutes, link').eq('user_id', user.id).order('starts_at')),
    rows<{ italiano_classes: ClassInfo | null }>(supabase.from('italiano_class_members').select('italiano_classes(id, name, level, teacher_name, archived)').eq('user_id', user.id)),
    rows<WritingRow>(supabase.from('italiano_writings').select('id, title, status, teacher_score, teacher_comment, created_at, reviewed_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(20)),
    supabase.rpc('is_staff').then((r) => r.data === true),
  ]);
  const classes = memberships.map((m) => m.italiano_classes).filter((c): c is ClassInfo => Boolean(c && !c.archived));
  const assignments = classes.length
    ? await rows<Assignment>(supabase.from('italiano_assignments').select('id, class_id, level, lesson, due_on, note').in('class_id', classes.map((c) => c.id)).order('due_on', { ascending: true, nullsFirst: false }))
    : [];
  const read = new Set(reads.map((r) => r.notification_id));

  return (
    <Dashboard
      current={current}
      data={{
        firstName: profile.first_name ?? '',
        level,
        info: [['Nom', `${profile.first_name ?? ''} ${profile.last_name ?? ''}`.trim()], ['Email', user.email ?? ''], ['Téléphone', profile.phone ?? ''], ['Ville', profile.city ?? ''], ['Niveau préparé', level.exam]],
        progress, days: days.map((d) => d.day), exams, favorites, purchases, payments, sessions, classes, assignments, writings, teacher: staff,
        notices: notices.map((n) => ({ ...n, read: read.has(n.id) })),
      }}
    />
  );
}
