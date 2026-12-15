import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import Icon from '@/components/Icon';
import { Container, Overline } from '@/components/ui';
import { LEVELS, MODULES } from '@/content/goethe';
import { contact } from '@/content/contact';
import { COURS, EXERCICES, isOnline } from '@/content/cours';
import { contentAccess } from '@/lib/access';
import { supabaseConfigured } from '@/lib/supabase/config';
import { createClient } from '@/lib/supabase/server';
import CompleteProfile from './CompleteProfile';
import SignOut from './SignOut';

export const metadata: Metadata = { title: 'Mon espace', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function Espace() {
  if (!supabaseConfigured) redirect('/');
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/connexion/?suite=/espace/');

  const { data: profile } = await supabase.from('goethe_profiles').select('first_name, last_name, phone, city, target_level').eq('id', user.id).maybeSingle();

  // First visit with an account created on the TCF site: create the Goethe profile.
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

  const level = LEVELS.find((l) => l.code === profile.target_level) ?? LEVELS[0];
  const fiches = COURS[level.slug];
  const exercices = EXERCICES[level.slug];
  const { allowed } = fiches ? await contentAccess(level.code) : { allowed: false };
  return (
    <>
      <section className="border-b border-rule bg-white py-12">
        <Container className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Overline dot>Mon espace Goethe</Overline>
            <h1 className="mt-3 text-3xl font-extrabold text-navy-deep sm:text-4xl">Bonjour {profile.first_name || ''} !</h1>
            <p className="mt-2 text-slate">Vous préparez le <strong className="text-navy">{level.exam}</strong>.</p>
          </div>
          <SignOut />
        </Container>
      </section>

      <section className="bg-mist py-12">
        <Container>
          <div className="rounded-2xl border border-rule bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-navy-deep">Votre préparation {level.code}</h2>
            {fiches && allowed ? (
              <Link href={`/espace/${level.slug}/`} className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-navy p-5 text-white transition hover:bg-navy-deep">
                <span><span className="block text-lg font-bold">Fiches de cours {level.code}</span><span className="text-sm text-white/80">{fiches.length} fiches, avec vocabulaire audio et petits tests</span></span>
                <span className="rounded-full bg-green px-5 py-2 text-sm font-bold text-navy-deep">Commencer</span>
              </Link>
            ) : null}
            {fiches && allowed && (
              <Link href={`/espace/${level.slug}/examen/`} className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border-2 border-green bg-white p-5 transition hover:border-navy">
                <span><span className="block text-lg font-bold text-navy-deep">Examen blanc {level.code}</span><span className="text-sm text-slate">Les 4 épreuves du Goethe {level.code}, chronométrées et notées comme le jour J</span></span>
                <span className="rounded-full bg-navy px-5 py-2 text-sm font-bold text-white">Passer l’examen</span>
              </Link>
            )}
            {fiches && allowed ? null : (
              <p className="mt-2 text-slate">Les fiches de cours, les exercices et les examens blancs ouvrent très bientôt. Vous serez prévenu par email et sur WhatsApp.</p>
            )}
            <p className="mt-6 text-sm font-semibold text-navy">Entraînement par épreuve</p>
            <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {level.modules.map((m) => {
                const n = allowed ? exercices?.filter((e) => e.module === m.key).length ?? 0 : 0;
                const body = (
                  <>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mist text-navy"><Icon name={MODULES[m.key].icon} className="h-5 w-5" /></span>
                    <p className="mt-3 font-bold text-navy">{m.name}</p>
                    <p className="text-sm text-slate">{m.label}</p>
                    <p className="mt-3 text-xs font-bold uppercase tracking-wide text-green-ink">{n ? `${n} exercice${n > 1 ? 's' : ''} →` : 'Bientôt disponible'}</p>
                  </>
                );
                return (
                  <li key={m.key}>
                    {n ? <Link href={`/espace/${level.slug}/exercices/#${m.key}`} className="block h-full rounded-xl border border-rule p-5 transition hover:border-navy">{body}</Link> : <div className="h-full rounded-xl border border-rule p-5">{body}</div>}
                  </li>
                );
              })}
            </ul>
          </div>

          {LEVELS.some((l) => l.slug !== level.slug && isOnline(l.slug)) && (
            <p className="mt-4 text-sm text-slate">Aussi en ligne : {LEVELS.filter((l) => l.slug !== level.slug && isOnline(l.slug)).map((l, i) => <span key={l.slug}>{i > 0 && ' · '}<Link href={`/espace/${l.slug}/`} className="font-semibold text-navy underline underline-offset-4">cours Goethe {l.code}</Link></span>)}</p>
          )}

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-rule bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-lg font-bold text-navy-deep">Mes informations</h2>
              <dl className="mt-4 divide-y divide-rule text-sm">
                {[['Nom', `${profile.first_name ?? ''} ${profile.last_name ?? ''}`.trim()], ['Email', user.email ?? ''], ['Téléphone', profile.phone ?? ''], ['Ville', profile.city ?? ''], ['Niveau préparé', level.code]].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-2.5"><dt className="text-slate">{k}</dt><dd className="text-right font-semibold text-navy">{v || '—'}</dd></div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-slate">Une correction ? Écrivez-nous sur WhatsApp.</p>
            </div>
            <div className="rounded-2xl bg-navy p-6 text-white sm:p-8">
              <h2 className="text-lg font-bold">Une question sur votre préparation ?</h2>
              <p className="mt-2 text-sm text-white/80">Un conseiller vous répond sur WhatsApp : choix du niveau, cours en salle à Douala et Yaoundé, inscription à l’examen.</p>
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex rounded-full bg-green px-6 py-3 text-sm font-bold text-navy-deep hover:bg-green-hover">Écrire sur WhatsApp</a>
              <p className="mt-6 text-sm"><Link href={`/niveaux/${level.slug}/`} className="font-semibold underline underline-offset-4">Revoir le format du {level.code}</Link></p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
