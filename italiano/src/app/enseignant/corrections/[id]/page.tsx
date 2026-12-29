import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui';
import { LEVELS } from '@/content/cils';
import { fullName, shortDate, teacher, type Student } from '@/lib/teacher';
import { gradeWriting } from '../../actions';
import { Panel, field, primary } from '../../ui';

export const metadata = { title: 'Correction' };

export default async function Correction({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await teacher(`/enseignant/corrections/${id}/`);
  if (!/^\d+$/.test(id)) notFound();
  const { data: w } = await supabase.from('italiano_writings').select('*').eq('id', Number(id)).maybeSingle();
  if (!w) notFound();
  const { data: student } = await supabase.from('italiano_profiles').select('id, first_name, last_name').eq('id', w.user_id).maybeSingle<Student>();
  const level = LEVELS.find((l) => l.slug === w.level);

  return (
    <Container className="max-w-4xl py-10">
      <p className="text-sm"><Link href="/enseignant/corrections/" className="font-semibold text-slate hover:text-navy">← Corrections</Link></p>
      <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-navy-deep sm:text-3xl">{w.title}</h1>
      <p className="mt-1 text-slate">
        <Link href={`/enseignant/eleve/${w.user_id}/`} className="font-semibold text-navy hover:underline">{fullName(student ?? undefined)}</Link>
        {' · '}{level?.code} · {w.source === 'examen' ? 'Examen blanc' : 'Exercice'} · envoyé le {shortDate(w.created_at, true)}
      </p>

      {w.prompt && (
        <Panel title="Consigne" className="mt-6">
          <p lang="it" className="whitespace-pre-line text-sm leading-relaxed text-navy">{w.prompt}</p>
        </Panel>
      )}

      <Panel title="Texte de l’élève" className="mt-6" action={<span className="text-sm text-slate">{w.word_count} mots</span>}>
        <p lang="it" className="whitespace-pre-line rounded-2xl bg-mist p-5 leading-relaxed text-navy-deep">{w.content}</p>
      </Panel>

      <Panel title={w.status === 'reviewed' ? `Corrigé le ${shortDate(w.reviewed_at, true)}` : 'Votre correction'} className="mt-6">
        <form action={gradeWriting} className="space-y-4">
          <input type="hidden" name="id" value={w.id} />
          <label className="block max-w-48 text-sm font-semibold text-navy">Note sur 100<input type="number" name="score" min={0} max={100} required defaultValue={w.teacher_score ?? undefined} className={field} /></label>
          <label className="block text-sm font-semibold text-navy">Commentaire pour l’élève
            <textarea name="comment" rows={8} maxLength={4000} defaultValue={w.teacher_comment ?? ''} placeholder={'Points forts, erreurs à revoir, version corrigée des phrases fautives…'} className={field} />
          </label>
          <p className="text-xs text-slate">Repères CILS : une épreuve est réussie à partir de 7 sur 12 (A1, A2, B1 Cittadinanza) ou 11 sur 20 (UNO-B1 et au-delà). Notez le respect de la consigne (tous les points traités), la cohérence, le vocabulaire et la correction grammaticale.</p>
          <button type="submit" className={primary}>{w.status === 'reviewed' ? 'Mettre à jour la correction' : 'Envoyer la correction'}</button>
        </form>
      </Panel>
    </Container>
  );
}
