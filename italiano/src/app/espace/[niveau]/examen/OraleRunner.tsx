'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { OralePart } from '@/content/examen';
import SelfGrid, { SPEAKING, gridPoints } from './SelfGrid';
import Timer from './Timer';
import { saveResult } from './store';

/** Records the candidate's voice for one part, to listen back afterwards. Nothing leaves the browser. */
function Recorder({ onDone, url }: { onDone: (url: string) => void; url?: string }) {
  const rec = useRef<MediaRecorder | null>(null);
  const [on, setOn] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => () => rec.current?.stream.getTracks().forEach((t) => t.stop()), []);

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => { stream.getTracks().forEach((t) => t.stop()); onDone(URL.createObjectURL(new Blob(chunks, { type: r.mimeType }))); };
      r.start();
      rec.current = r;
      setOn(true);
    } catch {
      setError('Micro indisponible : autorisez le micro dans votre navigateur, ou parlez sans enregistrer.');
    }
  };
  const stop = () => { rec.current?.stop(); setOn(false); };

  return (
    <div className="rounded-xl border border-rule bg-white p-4">
      <div className="flex flex-wrap items-center gap-3">
        {on
          ? <button type="button" onClick={stop} className="rounded-full bg-red-600 px-5 py-2 text-sm font-bold text-white">■ Arrêter l’enregistrement</button>
          : <button type="button" onClick={start} className="rounded-full bg-navy px-5 py-2 text-sm font-bold text-white hover:bg-navy-deep">● {url ? 'Recommencer l’enregistrement' : 'M’enregistrer'}</button>}
        {on && <span className="text-sm font-semibold text-red-700">Enregistrement en cours…</span>}
      </div>
      {url && !on && <audio controls src={url} className="mt-3 w-full" />}
      {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
      <p className="mt-2 text-xs text-slate">L’enregistrement reste sur votre appareil. Réécoutez-vous pour vous évaluer.</p>
    </div>
  );
}

function Cards({ cards }: { cards: string[] }) {
  return (
    <ul className={`grid gap-3 ${cards.every((c) => c.length < 40) ? 'grid-cols-2 sm:grid-cols-3' : ''}`}>
      {cards.map((c) => <li key={c} lang="it" className="whitespace-pre-line rounded-xl border-2 border-navy/20 bg-white p-4 text-sm font-semibold text-navy">{c}</li>)}
    </ul>
  );
}

/** The oral module: preparation time, then each part with a speaking timer and a recorder, then a self-assessment. */
export default function OraleRunner({ level, code, prep, parts, max, pass }: { level: string; code: string; prep: number; parts: OralePart[]; max: number; pass: number }) {
  const [step, setStep] = useState(-2); // -2 intro, -1 preparation, 0..n-1 parts, n results
  const [endAt, setEndAt] = useState(0);
  const [urls, setUrls] = useState<(string | undefined)[]>(() => parts.map(() => undefined));
  const [marks, setMarks] = useState(() => parts.map(() => SPEAKING.map(() => null as number | null)));
  const total = parts.reduce((s, p) => s + p.points, 0);
  const graded = marks.every((m) => m.every((v) => v !== null));
  const points = (parts.reduce((s, p, i) => s + gridPoints(marks[i], p.points, SPEAKING), 0) / total) * max;
  const done = step >= parts.length;

  useEffect(() => { if (done && graded) saveResult(level, 'orale', points, max); }, [done, graded, points, level, max]);

  const go = (s: number) => {
    setStep(s);
    if (s === -1) setEndAt(Date.now() + prep * 60_000);
    else if (s >= 0 && s < parts.length) setEndAt(Date.now() + parts[s].minutes * 60_000);
    window.scrollTo({ top: 0 });
  };

  if (step === -2) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-rule bg-white p-6">
          <h2 className="text-xl font-bold text-navy-deep">Comment se déroule cet oral blanc</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate">
            {prep > 0 ? <li>{prep} minutes de préparation pour toutes les parties, comme à l’examen. Vous pouvez prendre des notes sur papier, pas rédiger un texte entier.</li> : <li>Pas de temps de préparation à ce niveau : on lit la consigne et on parle.</li>}
            <li>Puis chaque partie, avec un chronomètre indiquant le temps de parole prévu.</li>
            <li>À la CILS, l’oral se passe face à un examinateur et il est enregistré. Idéalement, faites-vous poser les questions par quelqu’un ; seul, lisez-les puis répondez à voix haute.</li>
            <li>Enregistrez-vous (facultatif), puis évaluez-vous avec la grille des examinateurs.</li>
          </ul>
          <ol className="mt-5 space-y-2 border-t border-rule pt-4 text-sm">
            {parts.map((p) => <li key={p.teil} className="flex gap-3"><span className="font-bold text-green-ink">Prova {p.teil}</span><span className="text-navy">{p.title}<span className="text-slate"> · environ {p.minutes} min</span></span></li>)}
          </ol>
        </div>
        <button type="button" onClick={() => go(prep > 0 ? -1 : 0)} className="rounded-full bg-green px-8 py-3 font-bold text-white hover:bg-green-hover">{prep > 0 ? `Commencer la préparation (${prep} min)` : 'Commencer'}</button>
      </div>
    );
  }

  if (step === -1) {
    return (
      <div className="space-y-8">
        <div className="sticky top-16 z-20 flex items-center justify-between gap-3 rounded-xl bg-navy-deep px-4 py-3 text-white shadow-lg">
          <span className="text-sm font-semibold">Préparation · Produzione orale {code}</span>
          <span className="flex items-center gap-2 text-sm">Temps restant <Timer endAt={endAt} onEnd={() => go(0)} /></span>
        </div>
        {parts.map((p) => (
          <section key={p.teil} className="space-y-3">
            <h2 className="text-xl font-bold text-navy-deep">Prova {p.teil} · {p.title}</h2>
            <p className="rounded-xl bg-mist p-4 text-sm text-navy">{p.consigne}</p>
            {p.cards && <Cards cards={p.cards} />}
          </section>
        ))}
        <div className="flex justify-end"><button type="button" onClick={() => go(0)} className="rounded-full bg-green px-8 py-3 font-bold text-white hover:bg-green-hover">Je suis prêt : commencer l’oral</button></div>
      </div>
    );
  }

  if (!done) {
    const p = parts[step];
    return (
      <div className="space-y-6">
        <div className="sticky top-16 z-20 flex items-center justify-between gap-3 rounded-xl bg-navy-deep px-4 py-3 text-white shadow-lg">
          <span className="text-sm font-semibold">Prova {p.teil} sur {parts.length}</span>
          <span className="flex items-center gap-2 text-sm">Temps de parole <Timer key={step} endAt={endAt} onEnd={() => {}} /></span>
        </div>
        <h2 className="text-2xl font-bold text-navy-deep">Prova {p.teil} · {p.title}</h2>
        <p className="rounded-xl bg-mist p-4 text-navy">{p.consigne}</p>
        {p.cards && <Cards cards={p.cards} />}
        <Recorder url={urls[step]} onDone={(u) => setUrls((all) => all.map((x, i) => (i === step ? u : x)))} />
        <div className="flex justify-end"><button type="button" onClick={() => go(step + 1)} className="rounded-full bg-green px-8 py-3 font-bold text-white hover:bg-green-hover">{step + 1 < parts.length ? 'Partie suivante →' : 'Terminer et m’évaluer'}</button></div>
      </div>
    );
  }

  const rounded = Math.round(points * 2) / 2;
  return (
    <div className="space-y-10">
      <div className="rounded-2xl bg-navy p-6 text-white">
        <p className="text-sm uppercase tracking-wide text-white/80">Résultat · Produzione orale (expression orale)</p>
        {graded ? (
          <>
            <p className="mt-2 text-4xl font-extrabold">{rounded.toString().replace('.', ',')} <span className="text-xl font-bold text-white/80">/ {max} points</span></p>
            <p className="mt-2 text-sm text-white/80">{points >= pass ? `Épreuve réussie (au moins ${pass} sur ${max}).` : `Il faut au moins ${pass} sur ${max} pour réussir cette épreuve.`} Une auto-évaluation reste une estimation : faites-vous écouter par un formateur pour une note fiable.</p>
          </>
        ) : <p className="mt-2 text-lg font-bold">Réécoutez-vous et évaluez chaque partie ci-dessous pour obtenir votre note.</p>}
        <p className="mt-4 text-sm"><Link href={`/espace/${level}/examen/`} className="font-semibold text-green-light underline-offset-2 hover:underline">← Retour à l’examen blanc {code}</Link></p>
      </div>
      {parts.map((p, i) => (
        <section key={p.teil} className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-deep">Prova {p.teil} · {p.title}</h2>
          {urls[i] && <audio controls src={urls[i]} className="w-full" />}
          {p.phrases && (
            <div className="rounded-xl border border-rule bg-white p-5">
              <p className="text-sm font-semibold text-navy">Formules utiles :</p>
              <ul className="mt-2 space-y-1 text-sm">{p.phrases.map((x) => <li key={x} lang="it" className="text-navy">• {x}</li>)}</ul>
            </div>
          )}
          {p.model && (
            <div className="rounded-xl border-l-4 border-green-ink bg-green-ink/10 p-5">
              <p className="text-sm font-semibold text-navy">Exemple de ce qu’on peut dire :</p>
              <p lang="it" className="mt-2 whitespace-pre-line leading-relaxed text-navy">{p.model}</p>
            </div>
          )}
          <SelfGrid criteria={SPEAKING} max={p.points} marks={marks[i]} onMark={(k, v) => setMarks((all) => all.map((a, x) => (x === i ? a.map((m, y) => (y === k ? v : m)) : a)))} />
        </section>
      ))}
    </div>
  );
}
