'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Exercise } from '@/content/a1/exercices';
import SendToTeacher from '@/components/SendToTeacher';
import ExamItems from './ExamItems';
import SelfGrid, { WRITING, gridPoints } from './SelfGrid';
import Timer from './Timer';
import { saveResult } from './store';

const norm = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/ß/g, 'ss').replace(/[^a-z0-9]/g, '');
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

type Props = {
  level: string; code: string; module: 'lesen' | 'horen' | 'schreiben'; name: string; label: string;
  minutes: number; parts: Exercise[]; tracks: string[][]; weights?: number[]; max: number; pass: number | null;
};

/** A timed written module (Lesen, Hören or Schreiben) of the mock exam, marked at the end. */
export default function ExamRunner({ level, code, module, name, label, minutes, parts, tracks, weights, max, pass }: Props) {
  const [phase, setPhase] = useState<'intro' | 'run' | 'done'>('intro');
  const [endAt, setEndAt] = useState(0);
  const [answers, setAnswers] = useState(() => parts.map((p) => (p.items ?? []).map(() => null as number | null)));
  const [texts, setTexts] = useState(() => parts.map(() => ''));
  const [forms, setForms] = useState(() => parts.map((p) => (p.form?.fields ?? []).map(() => '')));
  const [marks, setMarks] = useState(() => parts.map(() => WRITING.map(() => null as number | null)));

  // Item numbers run on across the parts, as on the answer sheet.
  const starts = parts.reduce<number[]>((acc, p, i) => [...acc, i ? acc[i - 1] + (parts[i - 1].items?.length ?? 0) : 1], []);
  const w = weights ?? parts.map(() => 1);

  const partScore = useMemo(() => parts.map((p, i) => {
    if (p.items) return { got: answers[i].filter((a, k) => a === p.items![k].answer).length, of: p.items.length };
    if (p.form) return { got: p.form.fields.filter((f, k) => f.accept.some((a) => norm(a) === norm(forms[i][k]))).length, of: p.form.fields.length };
    return null;
  }), [parts, answers, forms]);

  const graded = parts.every((p, i) => !p.writing || marks[i].every((m) => m !== null));
  const points = useMemo(() => {
    if (module !== 'schreiben') {
      const got = partScore.reduce((s, x) => s + (x?.got ?? 0), 0);
      const of = partScore.reduce((s, x) => s + (x?.of ?? 0), 0);
      return (got / of) * max;
    }
    const total = w.reduce((s, x) => s + x, 0);
    const raw = parts.reduce((s, p, i) => s + (p.writing ? gridPoints(marks[i], w[i]) : ((partScore[i]?.got ?? 0) / (partScore[i]?.of || 1)) * w[i]), 0);
    return (raw / total) * max;
  }, [module, partScore, parts, marks, w, max]);

  const finish = useCallback(() => { setPhase('done'); window.scrollTo({ top: 0 }); }, []);

  useEffect(() => {
    if (phase === 'done' && (module !== 'schreiben' || graded)) saveResult(level, module, points, max);
  }, [phase, graded, points, level, module, max]);

  useEffect(() => {
    if (phase !== 'run') return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [phase]);

  if (phase === 'intro') {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-rule bg-white p-6">
          <h2 className="text-xl font-bold text-navy-deep">Avant de commencer</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate">
            <li>Durée : <strong className="text-navy">{minutes} minutes</strong>. Le chronomètre démarre dès que vous cliquez et l’épreuve se termine automatiquement.</li>
            <li>{parts.length} parties, à faire dans l’ordre de votre choix. Vous pouvez modifier vos réponses jusqu’à la fin.</li>
            {module === 'horen' && <li>Chaque enregistrement ne s’écoute que le nombre de fois indiqué, à vitesse réelle. Lisez les questions avant d’écouter.</li>}
            {module === 'schreiben' && <li>Écrivez directement dans les cadres. Le nombre de mots s’affiche sous chaque texte.</li>}
            <li>Pas de dictionnaire, pas de traducteur : mettez-vous dans les conditions du jour de l’examen.</li>
            <li>À la fin : votre note sur {max}{module === 'schreiben' ? ' (avec une auto-évaluation guidée pour vos textes)' : ''}, puis la correction détaillée.</li>
          </ul>
          <ol className="mt-5 space-y-2 border-t border-rule pt-4 text-sm">
            {parts.map((p) => <li key={p.slug} className="flex gap-3"><span className="font-bold text-green-ink">Teil {p.teil}</span><span className="text-navy">{p.title}<span className="text-slate"> · {p.items ? `${p.items.length} questions` : p.form ? `formulaire, ${p.form.fields.length} cases` : p.writing?.words}</span></span></li>)}
          </ol>
        </div>
        <button type="button" onClick={() => { setEndAt(Date.now() + minutes * 60_000); setPhase('run'); window.scrollTo({ top: 0 }); }} className="rounded-full bg-green px-8 py-3 font-bold text-navy-deep hover:bg-green-hover">Commencer l’épreuve ({minutes} min)</button>
      </div>
    );
  }

  const reveal = phase === 'done';
  const rounded = Math.round(points);
  return (
    <div className="space-y-10">
      {phase === 'run' ? (
        <div className="sticky top-16 z-20 -mx-1 flex items-center justify-between gap-3 rounded-xl bg-navy-deep px-4 py-3 text-white shadow-lg">
          <span className="text-sm font-semibold">{name} · {code}</span>
          <span className="flex items-center gap-2 text-sm">Temps restant <Timer endAt={endAt} onEnd={finish} /></span>
        </div>
      ) : (
        <div className="rounded-2xl bg-navy p-6 text-white">
          <p className="text-sm uppercase tracking-wide text-blue-100">Résultat · {name} ({label})</p>
          {module === 'schreiben' && !graded ? (
            <p className="mt-2 text-lg font-bold">Évaluez vos textes ci-dessous pour obtenir votre note.{parts.some((p) => p.form) && ` Formulaire : ${partScore.find(Boolean)?.got} / ${partScore.find(Boolean)?.of}.`}</p>
          ) : (
            <>
              <p className="mt-2 text-4xl font-extrabold">{rounded} <span className="text-xl font-bold text-blue-100">/ {max} points</span></p>
              <p className="mt-2 text-sm text-blue-100">
                {pass !== null
                  ? rounded >= pass ? `Module réussi : il faut ${pass} points sur 100. Bravo !` : `Il faut ${pass} points sur 100 pour réussir ce module. Revoyez les corrections ci-dessous.`
                  : `À l’examen ${code}, il faut 60 points sur 100 au total des quatre modules (chacun sur 25). Visez au moins 15 sur 25 ici.`}
              </p>
            </>
          )}
          <ul className="mt-4 flex flex-wrap gap-2 text-sm">
            {parts.map((p, i) => partScore[i] && <li key={p.slug} className="rounded-full bg-white/10 px-3 py-1">Teil {p.teil} : {partScore[i]!.got}/{partScore[i]!.of}</li>)}
          </ul>
          <p className="mt-4 text-sm"><Link href={`/espace/${level}/examen/`} className="font-semibold text-green underline-offset-2 hover:underline">← Retour à l’examen blanc {code}</Link></p>
        </div>
      )}

      {parts.map((p, i) => (
        <section key={p.slug} className="space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-green-ink">{name} · Teil {p.teil}</p>
            <h2 className="mt-1 text-2xl font-bold text-navy-deep">{p.title}</h2>
            <p className="mt-2 rounded-xl bg-mist p-4 text-sm text-navy"><strong>Consigne :</strong> {p.consigne}</p>
          </div>
          {p.text && <div lang="de" className="whitespace-pre-line rounded-xl border border-rule bg-white p-5 leading-relaxed text-navy sm:p-6">{p.text}</div>}
          {p.ads && (
            <ul className={`grid gap-3 ${p.ads.every((a) => a.length < 25) ? 'grid-cols-2 sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
              {p.ads.map((a, j) => (
                <li key={j} className="flex gap-3 rounded-xl border border-rule bg-white p-4 text-sm">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">{String.fromCharCode(97 + j)}</span>
                  <span lang="de" className="whitespace-pre-line text-navy">{a}</span>
                </li>
              ))}
            </ul>
          )}
          {p.items && (
            <ExamItems items={p.items} tracks={tracks[i]} plays={p.plays} shared={p.sharedAudio} answers={answers[i]} start={starts[i]} reveal={reveal}
              onAnswer={(k, j) => setAnswers((all) => all.map((a, x) => (x === i ? a.map((v, y) => (y === k ? j : v)) : a)))} />
          )}
          {p.form && (
            <div className="rounded-xl border border-rule bg-white p-5 sm:p-6">
              <p lang="de" className="whitespace-pre-line border-b border-rule pb-3 font-semibold text-navy-deep">{p.form.intro}</p>
              <div className="mt-4 space-y-4">
                {p.form.fields.map((f, k) => {
                  const ok = f.accept.some((a) => norm(a) === norm(forms[i][k]));
                  return (
                    <label key={f.label} className="block">
                      <span lang="de" className="text-sm font-semibold text-navy">{k + 1}. {f.label}</span>
                      <input lang="de" value={forms[i][k]} disabled={reveal} autoComplete="off" spellCheck={false} onChange={(e) => setForms((all) => all.map((a, x) => (x === i ? a.map((v, y) => (y === k ? e.target.value : v)) : a)))} className={`mt-1 w-full rounded-lg border-2 px-3 py-2 text-navy outline-none focus:border-navy ${reveal ? (ok ? 'border-green bg-green/10' : 'border-red-300 bg-red-50') : 'border-rule'}`} />
                      {reveal && !ok && <span className="mt-1 block text-sm text-red-700">Réponse attendue : <strong lang="de">{f.accept[0]}</strong>{f.hint ? ` (${f.hint})` : ''}</span>}
                    </label>
                  );
                })}
              </div>
            </div>
          )}
          {p.writing && (
            <div className="space-y-4">
              <div className="rounded-xl border border-rule bg-white p-5">
                <p className="text-sm font-semibold text-navy">Dans votre texte ({p.writing.words}) :</p>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate">{p.writing.points.map((pt) => <li key={pt}>{pt}</li>)}</ol>
              </div>
              <label className="block">
                <span className="text-sm font-semibold text-navy">Votre texte</span>
                <textarea lang="de" value={texts[i]} readOnly={reveal} onChange={(e) => setTexts((t) => t.map((v, x) => (x === i ? e.target.value : v)))} rows={10} spellCheck={false} className="mt-1 w-full rounded-xl border-2 border-rule bg-white p-4 text-navy outline-none focus:border-navy" placeholder="Schreiben Sie hier…" />
                <span className="mt-1 block text-right text-xs text-slate">{words(texts[i])} mots</span>
              </label>
              {reveal && (
                <>
                  <div className="rounded-xl border-l-4 border-green bg-green/10 p-5">
                    <p className="text-sm font-semibold text-navy">Un modèle de réponse :</p>
                    <p lang="de" className="mt-2 whitespace-pre-line leading-relaxed text-navy">{p.writing.model}</p>
                  </div>
                  <SendToTeacher source="examen" level={level} refId={`${level}/examen/${module}/${i + 1}`} title={`${code} · Examen blanc ${name} · Teil ${p.teil}`} prompt={[p.consigne, p.text, ...p.writing.points.map((pt, k) => `${k + 1}. ${pt}`)].filter(Boolean).join('\n\n')} text={texts[i]} />
                  <SelfGrid criteria={WRITING} max={w[i]} marks={marks[i]} onMark={(k, v) => setMarks((all) => all.map((a, x) => (x === i ? a.map((m, y) => (y === k ? v : m)) : a)))} />
                </>
              )}
            </div>
          )}
        </section>
      ))}

      {phase === 'run' && (
        <div className="flex justify-end">
          <button type="button" onClick={() => { if (window.confirm('Terminer l’épreuve maintenant ? Vous ne pourrez plus modifier vos réponses.')) finish(); }} className="rounded-full bg-green px-8 py-3 font-bold text-navy-deep hover:bg-green-hover">Terminer et voir ma note</button>
        </div>
      )}
    </div>
  );
}
