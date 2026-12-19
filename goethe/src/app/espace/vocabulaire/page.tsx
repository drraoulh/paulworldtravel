import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Container, Overline } from '@/components/ui';
import { LEVELS } from '@/content/goethe';
import { audioFor } from '@/content/a1/audio';
import { supabaseConfigured } from '@/lib/supabase/config';
import { createClient } from '@/lib/supabase/server';
import { VocabList } from '../[niveau]/[fiche]/Track';

export const metadata: Metadata = { title: 'Mon vocabulaire', robots: { index: false } };
export const dynamic = 'force-dynamic';

/** Every word the student kept, by level, with its recording. */
export default async function Vocabulaire() {
  if (!supabaseConfigured) redirect('/');
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/connexion/?suite=/espace/vocabulaire/');
  const { data } = await supabase.from('goethe_favorites').select('level, ref, label').eq('user_id', user.id).eq('kind', 'word').order('created_at');
  const words = (data ?? []) as { level: string; ref: string; label: string | null }[];

  return (
    <section className="bg-mist/60 py-12">
      <Container className="max-w-3xl">
        <p className="text-sm"><Link href="/espace/" className="font-semibold text-slate hover:text-navy">← Mon espace</Link></p>
        <Overline dot>Vocabulaire sauvegardé</Overline>
        <h1 className="mt-3 text-3xl font-extrabold text-navy-deep">Mon vocabulaire</h1>
        <p className="mt-2 text-slate">{words.length} mot{words.length > 1 ? 's' : ''}. Touchez le marque-page pour retirer un mot de la liste.</p>
        {words.length === 0 && <p className="mt-8 rounded-2xl border-2 border-dashed border-rule bg-white p-6 text-slate">Aucun mot pour l’instant. Dans une leçon, touchez le marque-page à côté d’un mot pour le garder ici.</p>}
        {LEVELS.map((l) => {
          const list = words.filter((w) => w.level === l.slug);
          if (!list.length) return null;
          return (
            <div key={l.slug} className="mt-8">
              <h2 className="mb-3 text-xl font-bold text-navy-deep">Goethe {l.code}</h2>
              <VocabList level={l.slug} words={list.map((w) => { const a = audioFor(w.ref, l.slug); return { de: w.ref, fr: w.label ?? '', text: a.say, src: a.src }; })} />
            </div>
          );
        })}
      </Container>
    </section>
  );
}
