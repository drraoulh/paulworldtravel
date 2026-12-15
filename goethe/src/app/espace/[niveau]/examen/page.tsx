import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import Icon from '@/components/Icon';
import { Container, Overline } from '@/components/ui';
import { MODULES, levelBySlug } from '@/content/goethe';
import { courseHome } from '@/content/cours';
import { EXAMENS, moduleMax } from '@/content/examen';
import { contentAccess } from '@/lib/access';
import Locked from '../Locked';
import PreviewBanner from '../PreviewBanner';
import LastResult, { Total } from './Results';

export const metadata: Metadata = { title: 'Examen blanc', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function Examen({ params }: { params: Promise<{ niveau: string }> }) {
  const { niveau } = await params;
  const level = levelBySlug(niveau);
  if (!level) notFound();
  const exam = EXAMENS[level.slug];
  const { login, allowed, preview } = await contentAccess(level.code);
  if (login) redirect(`/connexion/?suite=/espace/${level.slug}/examen/`);
  if (!allowed) return <Locked code={level.code} />;

  const back = courseHome(level.slug, level.code);
  const max = moduleMax(level.slug);
  const minutes = (key: string) => key === 'sprechen' ? null : exam.modules.find((m) => m.key === key)?.minutes;
  return (
    <>
      {preview && <PreviewBanner />}
      <section className="border-b border-rule bg-white py-12">
        <Container>
          <p className="flex flex-wrap justify-between gap-3 text-sm"><Link href={back.href} className="font-semibold text-slate hover:text-navy">{back.label}</Link><Link href={`/espace/${level.slug}/exercices/`} className="font-semibold text-green-ink hover:text-navy">Exercices par épreuve →</Link></p>
          <Overline dot>Goethe {level.code}</Overline>
          <h1 className="mt-3 text-3xl font-extrabold text-navy-deep sm:text-4xl">Examen blanc {level.code}</h1>
          <p className="mt-3 max-w-2xl text-slate">Un examen complet et inédit, au format et au minutage du {level.exam}. Les textes et les enregistrements sont nouveaux : vous ne les avez pas vus dans les exercices.</p>
          <p className="mt-3 max-w-2xl text-slate">{level.modular ? `Chaque module est noté sur 100 et se réussit à partir de 60 points, comme à l’examen. Vous pouvez passer les modules séparément.` : `Chaque module est noté sur 25 ; il faut 60 points sur 100 au total. Pour vous mettre en situation, passez Lesen, Hören et Schreiben à la suite, puis l’oral.`}</p>
        </Container>
      </section>
      <section className="bg-mist py-12">
        <Container className="space-y-6">
          {!level.modular && <Total level={level.slug} modules={level.modules.map((m) => m.key)} />}
          <ul className="grid gap-4 md:grid-cols-2">
            {level.modules.map((m) => (
              <li key={m.key}>
                <Link href={`/espace/${level.slug}/examen/${m.key}/`} className="flex h-full gap-4 rounded-2xl border border-rule bg-white p-5 shadow-sm transition hover:border-navy">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green text-navy-deep"><Icon name={MODULES[m.key].icon} className="h-5 w-5" /></span>
                  <span className="flex flex-col gap-1">
                    <span className="font-bold text-navy-deep">{m.name} <span className="font-normal text-slate">· {m.label}</span></span>
                    <span className="text-sm text-slate">{minutes(m.key) ? `${minutes(m.key)} minutes` : m.duration} · {m.parts} · noté sur {max}</span>
                    <LastResult level={level.slug} module={m.key} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-sm text-slate">Vos résultats restent dans ce navigateur. Les textes et l’oral sont évalués avec la grille des examinateurs : c’est une estimation. Pour une correction par un formateur, écrivez-nous sur WhatsApp.</p>
        </Container>
      </section>
    </>
  );
}
