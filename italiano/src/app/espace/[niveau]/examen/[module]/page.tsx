import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Container, Overline } from '@/components/ui';
import { MODULES, levelBySlug, type ModuleKey } from '@/content/cils';
import { EXAMENS, examTracks, moduleMax, passMark } from '@/content/examen';
import { contentAccess } from '@/lib/access';
import Locked from '../../Locked';
import PreviewBanner from '../../PreviewBanner';
import ExamRunner from '../ExamRunner';
import OraleRunner from '../OraleRunner';

export const dynamic = 'force-dynamic';

const isModule = (m: string): m is ModuleKey => m in MODULES;

export async function generateMetadata({ params }: { params: Promise<{ niveau: string; module: string }> }): Promise<Metadata> {
  const { niveau, module } = await params;
  const level = levelBySlug(niveau);
  return { title: level && isModule(module) ? `Examen blanc ${level.short} · ${MODULES[module].name}` : 'Examen blanc', robots: { index: false } };
}

export default async function ExamModulePage({ params }: { params: Promise<{ niveau: string; module: string }> }) {
  const { niveau, module } = await params;
  const level = levelBySlug(niveau);
  if (!level || !isModule(module)) notFound();
  const exam = EXAMENS[level.slug];
  if (!exam) notFound();
  const written = exam.modules.find((m) => m.key === module);
  if (module !== 'orale' && !written) notFound();
  const { login, allowed, preview } = await contentAccess(level.code);
  if (login) redirect(`/connexion/?suite=/espace/${level.slug}/examen/${module}/`);
  if (!allowed) return <Locked code={level.code} />;

  const info = MODULES[module];
  const max = moduleMax(level.slug);
  const pass = passMark(level.slug);
  return (
    <>
      {preview && <PreviewBanner />}
      <section className="border-b border-rule bg-white py-10">
        <Container className="max-w-3xl">
          <p className="text-sm"><Link href={`/espace/${level.slug}/examen/`} className="font-semibold text-slate hover:text-navy">← Examen blanc {level.short}</Link></p>
          <Overline dot>Examen blanc · CILS {level.short}</Overline>
          <h1 className="mt-3 text-3xl font-extrabold text-navy-deep sm:text-4xl">{info.name} <span className="text-slate">· {info.label}</span></h1>
        </Container>
      </section>
      <article className="bg-mist/40 py-10">
        <Container className="max-w-3xl">
          {written ? (
            <ExamRunner level={level.slug} code={level.short} module={written.key} name={info.name} label={info.label} minutes={written.minutes}
              parts={written.parts} tracks={written.parts.map((p) => (written.key === 'ascolto' ? examTracks(level.slug, p.slug) : []))} weights={written.weights} max={max} pass={pass} />
          ) : (
            <OraleRunner level={level.slug} code={level.short} prep={exam.orale.prep} parts={exam.orale.parts} max={max} pass={pass} />
          )}
        </Container>
      </article>
    </>
  );
}
