'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { wordCount, type SpeakingTask, type WritingTask } from '@/content/expression';
import ExamCredits from '@/components/access/ExamCredits';
import { useAccess, refreshAccess } from '@/components/access/useAccess';
import SignInPrompt from '@/components/ai/SignInPrompt';
import { useSignedIn } from '@/components/ai/useSignedIn';
import MonologuePractice from '@/components/simulator/MonologuePractice';
import InteractionPractice from '@/components/simulator/InteractionPractice';
import type { SeriesQuestion } from '@/content/series';
import type { Feedback } from '@/lib/ai/prompts';
import { nclcFor, nclcLabel } from '@/lib/nclc';
import { readResults, saveMockResult, type MockResult } from '@/lib/results';
import { stopSpeaking } from '@/lib/speech';
import { mockName, pickMock } from '@/lib/mock-name';
import AccentKeys, { insertAt } from '@/components/simulator/AccentKeys';
import SeriesRunner from './SeriesRunner';

type Phase = 'intro' | 'co' | 'break-ce' | 'ce' | 'break-ee' | 'ee' | 'break-eo' | 'eo' | 'results';

const EE_SECONDS = 60 * 60;
type Part = 'co' | 'ce' | 'ee' | 'eo';
const average = (xs: (number | null | undefined)[]) => {
  const v = xs.filter((x): x is number => typeof x === 'number');
  return v.length ? Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 10) / 10 : null;
};

/** The scores of the tests already taken, shown during the breaks. */
function ScoreSoFar({ co, ce, tcf, done }: { co: number; ce: number; tcf: { co: number; ce: number }; done: Part[] }) {
  return (
    <div className="rounded-2xl bg-night p-6 text-white sm:p-8">
      <p className="text-sm font-semibold text-blue-200">Votre score jusqu’ici</p>
      <div className="mt-4 grid gap-6 sm:grid-cols-2">
        {done.includes('co') && <div><p className="text-blue-100">Compréhension orale</p><p className="display text-5xl text-container">{co}<span className="text-xl text-blue-200"> / 39</span></p><p className="mt-1 text-sm text-blue-100">Score estimé {tcf.co} / 699, {nclcLabel(nclcFor('co', tcf.co))}</p></div>}
        {done.includes('ce') && <div><p className="text-blue-100">Compréhension écrite</p><p className="display text-5xl text-container">{ce}<span className="text-xl text-blue-200"> / 39</span></p><p className="mt-1 text-sm text-blue-100">Score estimé {tcf.ce} / 699, {nclcLabel(nclcFor('ce', tcf.ce))}</p></div>}
      </div>
      {done.includes('ee') && <p className="mt-4 text-sm text-blue-100">Expression écrite rendue : vos trois textes sont en cours de correction, la note s’affiche dans le bilan.</p>}
    </div>
  );
}
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;

/** The four tests of one mock exam, loaded from /api/examen/[numero]/ when it starts. */
type ExamContent = { co: SeriesQuestion[]; ce: SeriesQuestion[]; writing: WritingTask[]; speaking: SpeakingTask[] };

export default function MockExam({ series }: { series: number[] }) {
  const [phase, setPhase] = useState<Phase>('intro');
  const order = [...series].sort((a, b) => a - b);
  const [content, setContent] = useState<ExamContent | null>(null);
  const [serie, setSerie] = useState(order[0]);
  const [taken, setTaken] = useState<Record<number, string>>({});
  const [choosing, setChoosing] = useState(false);
  useEffect(() => {
    const last: Record<number, string> = {};
    for (const m of readResults().mocks) if (!last[m.serie] || m.date > last[m.serie]) last[m.serie] = m.date;
    setTaken(last);
    const next = pickMock(order, last);
    if (next) setSerie(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const choose = (n: number) => { setSerie(n); requestId.current = null; };
  const [co, setCo] = useState(0);
  const [ce, setCe] = useState(0);
  const [tcf, setTcf] = useState({ co: 0, ce: 0 });
  const [texts, setTexts] = useState(['', '', '']);
  const access = useAccess();
  const [sessionId, setSessionId] = useState('');
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState('');
  const [oralResults, setOralResults] = useState<Record<string, { feedback: Feedback; transcript?: string }>>({});
  const [startedAt, setStartedAt] = useState('');
  const [done, setDone] = useState<Part[]>([]);
  // Saved after every test, so the score is kept even if the exam stops halfway.
  const saved = useRef<Partial<MockResult>>({});
  const persist = (next: Partial<MockResult> & { done?: Part[] }) => {
    const nextDone = next.done ?? (saved.current.done as Part[] | undefined) ?? [];
    saved.current = { ...saved.current, ...next, done: nextDone };
    saveMockResult({ serie, co, ce, total: 39, date: startedAt || new Date().toISOString(), tcfCo: tcf.co, tcfCe: tcf.ce, ...saved.current, done: nextDone });
    setDone(nextDone);
  };
  // The three texts are corrected as soon as the copy is handed in, while the candidate takes the oral.
  const [grades, setGrades] = useState<(Feedback | string | null)[]>([null, null, null]);
  const [grading, setGrading] = useState(false);
  const correctWriting = async (written: string[], current: (Feedback | string | null)[] = [null, null, null]) => {
    setGrading(true);
    const out = [...current];
    for (let i = 0; i < 3; i++) {
      if (out[i] && typeof out[i] !== 'string') continue;
      if (wordCount(written[i]) < 20) { out[i] = 'Texte vide ou trop court (moins de 20 mots) : 0 sur 20, comme à l’examen.'; setGrades([...out]); continue; }
      try {
        const res = await fetch('/api/ai/writing/', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ taskId: subjects[i].id, text: written[i], examSessionId: sessionId }) });
        const data = await res.json();
        out[i] = res.ok ? data.feedback : data.error ?? 'La correction a échoué.';
      } catch {
        out[i] = 'La correction a échoué. Vérifiez votre connexion.';
      }
      setGrades([...out]);
    }
    setGrading(false);
    // Empty or too short texts count 0, as on the exam; a failed correction leaves the note pending.
    if (out.every((g) => g && (typeof g !== 'string' || g.startsWith('Texte vide')))) {
      persist({ ee: Math.round((out.reduce((sum, g) => sum + (g && typeof g !== 'string' ? g.score : 0), 0) / 3) * 10) / 10 });
    }
  };
  const oral = useRef<Record<string, { feedback: Feedback; transcript?: string }>>({});
  const requestId = useRef<string | null>(null);
  const start = async () => {
    if (starting) return;
    setStarting(true); setStartError('');
    requestId.current ??= crypto.randomUUID();
    try {
      const response = await fetch('/api/ai/exam/', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ serie, requestId: requestId.current }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? 'L’examen n’a pas pu démarrer.');
      // The same request id reserves the same exam: a failed download can be retried without a second credit.
      const loaded = await fetch(`/api/examen/${serie}/`);
      const exam = await loaded.json();
      if (!loaded.ok) throw new Error(exam.error ?? 'L’examen n’a pas pu être chargé.');
      setContent(exam);
      setSessionId(data.sessionId); setStartedAt(new Date().toISOString()); refreshAccess(); setPhase('co');
    } catch (e) { setStartError(e instanceof Error ? e.message : 'L’examen n’a pas pu démarrer.'); }
    finally { setStarting(false); }
  };
  const top = useRef<HTMLDivElement>(null);
  const subjects = content?.writing ?? [];

  useEffect(() => { top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, [phase]);
  useEffect(() => () => stopSpeaking(), []);
  // Leaving the page by accident would lose the exam.
  useEffect(() => {
    if (phase === 'intro' || phase === 'results') return;
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [phase]);


  return (
    <div ref={top} className="scroll-mt-24">
      {phase === 'intro' && (
        <div className="space-y-6">
          <ExamCredits />
          <div className="rounded-2xl bg-white p-6 sm:p-8">
            <h2 className="heading text-2xl text-night">Le déroulement</h2>
            <ol className="mt-5 space-y-4">
              {[
                ['Compréhension orale', '39 questions, 35 minutes. Chaque document n’est diffusé qu’une fois ; la question s’affiche après l’écoute.'],
                ['Compréhension écrite', '39 questions, 60 minutes. Vous pouvez naviguer entre les questions.'],
                ['Expression écrite', '3 tâches, 60 minutes au total. Vous gérez votre temps entre les tâches, comme à l’examen.'],
                ['Expression orale', '3 tâches, environ 12 minutes : se présenter, échanger avec un interlocuteur IA après 2 minutes de préparation, puis défendre un point de vue.'],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="display text-3xl text-container" aria-hidden="true">{i + 1}</span>
                  <span><strong className="block text-night">{t}</strong><span className="text-slate">{d}</span></span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-slate">
              Durée totale : environ 2 h 50, avec une pause possible entre les épreuves. Prévoyez des écouteurs, un micro, un endroit calme et ne fermez pas la page.
              Un crédit est réservé au démarrage de l’examen. Il couvre les six productions corrigées pendant 24 heures, tant que le pack reste actif. Gardez cette page ouverte jusqu’à la fin.
            </p>
          </div>
          <fieldset className="rounded-2xl bg-white p-6 sm:p-8">
            <legend className="sr-only">Choisir l’examen</legend>
            <p className="text-sm font-semibold text-slate">Votre examen blanc, tiré parmi ceux que vous n’avez pas encore passés</p>
            <div className="mt-3 rounded-2xl border-2 border-ocean bg-blue-50 p-5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="heading text-2xl text-night">{mockName(serie)}</p>
              </div>
              <p className="mt-1 text-slate">
                39 questions d’écoute, 39 de lecture, 3 textes et 3 tâches orales.
                {taken[serie] ? ` Déjà passé le ${new Date(taken[serie]).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })} : vous avez passé tous les examens.` : ''}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {order.length > 1 && <button type="button" disabled={starting} onClick={() => { const n = pickMock(order, taken, serie); if (n) choose(n); }} className="font-bold text-ocean underline decoration-ocean/30 decoration-2 underline-offset-4 hover:decoration-ocean">Tirer un autre examen</button>}
                <button type="button" disabled={starting} aria-expanded={choosing} onClick={() => setChoosing((v) => !v)} className="font-bold text-ocean underline decoration-ocean/30 decoration-2 underline-offset-4 hover:decoration-ocean">{choosing ? 'Masquer la liste' : 'Choisir moi-même'}</button>
              </div>
            </div>
            {choosing && (
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {order.map((n) => (
                  <li key={n}>
                    <label className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 ${serie === n ? 'border-ocean bg-blue-50' : 'border-rule hover:border-ocean/50'}`}>
                      <input type="radio" name="serie" className="sr-only" checked={serie === n} disabled={starting} onChange={() => choose(n)} />
                      <span className="font-semibold text-night">{mockName(n)}</span>
                      <span className={`text-xs font-semibold ${taken[n] ? 'text-slate' : 'text-emerald-700'}`}>{taken[n] ? 'Déjà passé' : 'Jamais passé'}</span>
                    </label>
                  </li>
                ))}
              </ul>
            )}
            <button onClick={start} disabled={starting || !access?.aiAllowed || !access.exams?.remaining} className="mt-6 rounded-full bg-maple px-6 py-3.5 font-bold text-white hover:bg-red-800 disabled:opacity-50">{starting ? 'Réservation de votre examen…' : 'Commencer l’examen (1 crédit)'}</button>
            {startError && <p role="alert" className="mt-3 text-maple">{startError}</p>}
          </fieldset>
        </div>
      )}

      {phase === 'co' && (
        <section>
          <p className="mb-4 font-semibold text-night">Épreuve 1 sur 4 : compréhension orale</p>
          <SeriesRunner key="co" epreuve="co" number={serie} questions={content?.co ?? []} forceMode="exam" onFinish={(s, t) => { setCo(s); setTcf((x) => ({ ...x, co: t })); persist({ co: s, tcfCo: t, done: ['co'] }); setPhase('break-ce'); }} />
        </section>
      )}

      {(phase === 'break-ce' || phase === 'break-ee' || phase === 'break-eo') && (
        <div className="space-y-5">
          <ScoreSoFar co={co} ce={ce} tcf={tcf} done={done} />
          <div className="rounded-2xl bg-white p-6 text-center sm:p-10">
            <p className="text-slate">Épreuve terminée et enregistrée dans <strong>Mes résultats</strong>. Prenez quelques minutes de pause si vous le souhaitez.</p>
            <p className="heading mt-4 text-2xl text-night">Prochaine épreuve : {phase === 'break-ce' ? 'compréhension écrite, 60 minutes' : phase === 'break-ee' ? 'expression écrite, 60 minutes' : 'expression orale, environ 12 minutes'}</p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button onClick={() => setPhase(phase === 'break-ce' ? 'ce' : phase === 'break-ee' ? 'ee' : 'eo')} className="inline-flex items-center justify-center rounded-lg bg-ocean px-6 py-3.5 font-bold text-white transition hover:bg-night">Commencer l’épreuve suivante</button>
              <button onClick={() => setPhase('results')} className="inline-flex items-center justify-center rounded-lg border-2 border-ocean bg-white px-6 py-3.5 font-bold text-ocean transition hover:bg-ocean hover:text-white">Arrêter ici et voir mon bilan</button>
            </div>
            <p className="mt-3 text-sm text-slate">Vous pourrez repasser un examen blanc complet plus tard avec un nouveau crédit.</p>
          </div>
        </div>
      )}

      {phase === 'ce' && (
        <section>
          <p className="mb-4 font-semibold text-night">Épreuve 2 sur 4 : compréhension écrite</p>
          <SeriesRunner key="ce" epreuve="ce" number={serie} questions={content?.ce ?? []} forceMode="exam" onFinish={(s, t) => { setCe(s); setTcf((x) => ({ ...x, ce: t })); persist({ ce: s, tcfCe: t, done: ['co', 'ce'] }); setPhase('break-ee'); }} />
        </section>
      )}

      {phase === 'ee' && (
        <MockWriting
          subjects={subjects}
          texts={texts}
          setTexts={setTexts}
          onFinish={() => { persist({ done: ['co', 'ce', 'ee'], ee: null }); setPhase('break-eo'); void correctWriting(texts); }}
        />
      )}

      {phase === 'eo' && (
        <MockSpeaking
          tasks={content?.speaking ?? []}
          sessionId={sessionId}
          results={oralResults}
          onResult={(id, result) => {
            // Saved after each task, so the oral counts even if the exam is not closed properly.
            oral.current = { ...oral.current, [id]: result };
            setOralResults(oral.current);
            persist({ done: ['co', 'ce', 'ee', 'eo'], eo: average(Object.values(oral.current).map((r) => r.feedback.score)) });
          }}
          onFinish={() => {
            if (Object.keys(oral.current).length) persist({ done: ['co', 'ce', 'ee', 'eo'], eo: average(Object.values(oral.current).map((r) => r.feedback.score)) });
            setPhase('results');
          }}
        />
      )}

      {phase === 'results' && <MockResults oralResults={oralResults} serie={serie} co={co} ce={ce} tcf={tcf} subjects={subjects} texts={texts} done={done} grades={grades} grading={grading} onRetry={() => void correctWriting(texts, grades)} />}
    </div>
  );
}

function MockWriting({ subjects, texts, setTexts, onFinish }: {
  subjects: WritingTask[];
  texts: string[];
  setTexts: (t: string[]) => void;
  onFinish: () => void;
}) {
  const [tab, setTab] = useState(0);
  const [deadline] = useState(() => Date.now() + EE_SECONDS * 1000);
  const [left, setLeft] = useState(EE_SECONDS);
  const finished = useRef(false);
  const area = useRef<HTMLTextAreaElement>(null);
  const t = subjects[tab];
  const words = wordCount(texts[tab]);
  const insert = (ch: string) => setTexts(texts.map((v, i) => (i === tab ? insertAt(area, v, ch) : v)));

  useEffect(() => {
    const id = setInterval(() => {
      const s = Math.max(0, Math.round((deadline - Date.now()) / 1000));
      setLeft(s);
      if (s === 0 && !finished.current) { finished.current = true; onFinish(); }
    }, 500);
    return () => clearInterval(id);
  }, [deadline, onFinish]);

  return (
    <section className="space-y-4">
      <p className="font-semibold text-night">Épreuve 3 sur 4 : expression écrite</p>
      <div className="sticky top-[4.5rem] z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/95 px-5 py-3 shadow-sm backdrop-blur">
        <div className="flex gap-1" role="tablist">
          {subjects.map((s, i) => (
            <button key={s.id} role="tab" aria-selected={tab === i} onClick={() => setTab(i)} className={`rounded-lg px-4 py-2 text-sm font-semibold ${tab === i ? 'bg-night text-white' : 'bg-paper text-slate hover:text-night'}`}>
              Tâche {i + 1} <span className="font-normal">({wordCount(texts[i])} mots)</span>
            </button>
          ))}
        </div>
        <span className={`font-mono text-lg ${left < 300 ? 'text-maple' : 'text-night'}`} aria-label="Temps restant">{fmt(left)}</span>
      </div>
      <div className="rounded-2xl bg-white p-6 sm:p-8">
        <p className="text-sm font-bold text-ocean">Tâche {tab + 1} : {t.minWords} à {t.maxWords} mots, environ {t.minutes} min conseillées</p>
        <p className="mt-3 text-lg text-ink">{t.prompt}</p>
        {t.documents && <div className="mt-4 space-y-2">{t.documents.map((d) => <blockquote key={d} className="border-l-4 border-sky bg-paper p-4 text-sm">{d}</blockquote>)}</div>}
        <label className="mt-6 block">
          <span className="sr-only">Votre texte pour la tâche {tab + 1}</span>
          <textarea
            ref={area}
            value={texts[tab]}
            onChange={(e) => setTexts(texts.map((v, i) => (i === tab ? e.target.value : v)))}
            rows={12}
            spellCheck={false}
            autoCorrect="off"
            className="w-full rounded-xl border border-rule p-4 text-lg leading-relaxed text-ink focus:border-ocean focus:outline-none"
          />
        </label>
        <p className={`mt-2 text-sm ${words >= t.minWords && words <= t.maxWords ? 'text-green-700' : 'text-slate'}`}>{words} mots</p>
        <div className="mt-4"><AccentKeys onInsert={insert} className="grid-cols-7 sm:grid-cols-10" /></div>
        <div className="mt-6 flex flex-wrap gap-3">
          {tab < 2 && <button onClick={() => setTab(tab + 1)} className="rounded-full bg-night px-6 py-3.5 font-bold text-white hover:bg-ocean">Tâche suivante</button>}
          <button
            onClick={() => { if (confirm('Rendre votre copie maintenant ? Vous ne pourrez plus la modifier.')) { finished.current = true; onFinish(); } }}
            className="rounded-full bg-container px-6 py-3.5 font-bold text-night hover:bg-container-hover"
          >
            Rendre ma copie
          </button>
        </div>
        <p className="mt-4 text-sm text-slate">Correcteur orthographique désactivé, comme le jour de l’examen.</p>
      </div>
    </section>
  );
}

function MockSpeaking({ tasks, onFinish, sessionId, results, onResult }: { tasks: SpeakingTask[]; onFinish: () => void; sessionId: string; results: Record<string, { feedback: Feedback; transcript?: string }>; onResult: (id: string, result: { feedback: Feedback; transcript?: string }) => void }) {
  const signedIn = useSignedIn();
  const [tab, setTab] = useState(0);
  const [busy, setBusy] = useState(false);
  const t = tasks[tab];

  return (
    <section className="space-y-4">
      <p className="font-semibold text-night">Épreuve 4 sur 4 : expression orale</p>
      <div className="flex flex-wrap gap-1 rounded-2xl bg-white p-2" role="tablist">
        {tasks.map((s, i) => (
          <button key={s.id} role="tab" aria-selected={tab === i} disabled={busy} onClick={() => setTab(i)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-60 ${tab === i ? 'bg-night text-white' : 'bg-paper text-slate hover:text-night'}`}>
            Tâche {i + 1}
          </button>
        ))}
      </div>
      <div className="rounded-2xl bg-white p-6 sm:p-8">
        <p className="text-sm font-bold text-ocean">{t.title}</p>
        <p className="mt-3 text-lg text-ink">{t.prompt}</p>
        {signedIn === false && <div className="mt-6"><SignInPrompt next="/examen-blanc/" title="Connectez-vous pour passer l’oral" text="L’expression orale est enregistrée et corrigée par l’IA : elle demande un compte. Vos résultats écrits sont déjà enregistrés sur cet appareil." /></div>}
        {signedIn && (t.mode === 'interaction'
          ? <InteractionPractice key={t.id} task={t} onBusy={setBusy} examSessionId={sessionId} initialResult={results[t.id]} onResult={(result) => onResult(t.id, result)} />
          : <MonologuePractice key={t.id} task={t} onBusy={setBusy} examSessionId={sessionId} initialResult={results[t.id]?.transcript !== undefined ? { transcript: results[t.id].transcript!, feedback: results[t.id].feedback } : undefined} onResult={(result) => onResult(t.id, result)} />)}
        <div className="mt-8 flex flex-wrap gap-3 border-t border-rule pt-5">
          {tab < 2 && <button onClick={() => setTab(tab + 1)} disabled={busy} className="rounded-full bg-night px-6 py-3.5 font-bold text-white hover:bg-ocean disabled:opacity-50">Tâche suivante</button>}
          <button onClick={() => { if (tab === 2 || confirm('Terminer l’examen maintenant ?')) onFinish(); }} disabled={busy}
            className="rounded-full bg-container px-6 py-3.5 font-bold text-night hover:bg-container-hover disabled:opacity-50">
            Terminer l’examen
          </button>
        </div>
      </div>
    </section>
  );
}

function MockResults({ oralResults, serie, co, ce, tcf, subjects, texts, done, grades, grading, onRetry }: { oralResults: Record<string, { feedback: Feedback }>; serie: number; co: number; ce: number; tcf: { co: number; ce: number }; subjects: WritingTask[]; texts: string[]; done: Part[]; grades: (Feedback | string | null)[]; grading: boolean; onRetry: () => void }) {
  const failed = grades.some((g) => typeof g === 'string' && !g.startsWith('Texte vide'));
  const complete = grades.every((g) => g !== null);
  const eeScore = complete && !failed ? Math.round((grades.reduce((sum, g) => sum + (g && typeof g !== 'string' ? g.score : 0), 0) / 3) * 10) / 10 : null;
  const eoScore = average(Object.values(oralResults).map((r) => r.feedback.score));

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-night p-6 text-white sm:p-8">
        <p className="text-sm text-blue-200">{mockName(serie)} : {done.length === 4 ? 'terminé' : `${done.length} épreuve${done.length > 1 ? 's' : ''} sur 4`}</p>
        <h2 className="heading mt-1 text-3xl text-white">Votre bilan</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {done.includes('co') ? <div><p className="text-blue-100">Compréhension orale</p><p className="display text-4xl text-container">{co}<span className="text-xl text-blue-200"> / 39</span></p><p className="mt-1 text-sm text-blue-100">Score estimé {tcf.co} / 699, {nclcLabel(nclcFor('co', tcf.co))}</p></div> : <div><p className="text-blue-100">Compréhension orale</p><p className="mt-2 text-blue-100">Non passée</p></div>}
          {done.includes('ce') ? <div><p className="text-blue-100">Compréhension écrite</p><p className="display text-4xl text-container">{ce}<span className="text-xl text-blue-200"> / 39</span></p><p className="mt-1 text-sm text-blue-100">Score estimé {tcf.ce} / 699, {nclcLabel(nclcFor('ce', tcf.ce))}</p></div> : <div><p className="text-blue-100">Compréhension écrite</p><p className="mt-2 text-blue-100">Non passée</p></div>}
          <div><p className="text-blue-100">Expression écrite</p>{!done.includes('ee') ? <p className="mt-2 text-blue-100">Non passée</p> : eeScore !== null ? <><p className="display text-4xl text-container">{eeScore.toLocaleString('fr-FR')}<span className="text-xl text-blue-200"> / 20</span></p><p className="mt-1 text-sm text-blue-100">Moyenne des 3 tâches</p></> : <p className="mt-2 text-blue-100">{grading ? 'Correction en cours…' : 'Correction à relancer ci-dessous'}</p>}</div>
          <div><p className="text-blue-100">Expression orale</p>{!done.includes('eo') ? <p className="mt-2 text-blue-100">Non passée</p> : eoScore !== null ? <><p className="display text-4xl text-container">{eoScore.toLocaleString('fr-FR')}<span className="text-xl text-blue-200"> / 20</span></p><p className="mt-1 text-sm text-blue-100">{Object.keys(oralResults).length} / 3 tâches corrigées</p></> : <p className="mt-2 text-blue-100">Aucune tâche corrigée</p>}</div>
        </div>
        <p className="mt-6 text-sm text-blue-100">Ce bilan est enregistré dans <strong className="text-white">Mes résultats</strong>. Les scores sur 699 et les NCLC des compréhensions sont des estimations, pas des scores officiels. Le détail de chaque question est dans le tableau de bord de chaque épreuve.</p>
      </div>

      {done.includes('ee') && (
      <div className="rounded-2xl bg-white p-6 sm:p-8">
        <h2 className="heading text-xl text-night">Votre expression écrite</h2>
        <p className="mt-2 text-slate" role="status">{grading ? 'Vos trois textes sont en cours de correction (environ 30 secondes par tâche). Restez sur cette page.' : failed ? 'Une correction n’a pas abouti. Relancez-la : elle reste incluse dans le crédit de cet examen.' : 'Vos trois textes sont corrigés. Les corrections sont incluses dans le crédit de cet examen.'}</p>
        {failed && !grading && (
          <button onClick={onRetry} className="mt-4 rounded-full bg-container px-6 py-3.5 font-bold text-night hover:bg-container-hover">Relancer la correction</button>
        )}
        <div className="mt-6 space-y-4">
          {subjects.map((s, i) => {
            const g = grades[i];
            return (
              <details key={s.id} className="rounded-xl bg-paper p-5">
                <summary className="cursor-pointer font-semibold text-night">
                  Tâche {i + 1} ({wordCount(texts[i])} mots)
                  {g && typeof g !== 'string' && <span className="ml-2 text-ocean">{g.score} / 20</span>}
                </summary>
                <p className="mt-3 text-sm text-slate">{s.prompt}</p>
                <p className="mt-3 whitespace-pre-line text-ink">{texts[i] || '(vide)'}</p>
                {typeof g === 'string' && <p className="mt-3 text-maple">{g}</p>}
                {g && typeof g !== 'string' && (
                  <div className="mt-4 space-y-2 border-t border-rule pt-4 text-sm">
                    <p className="text-ink">{g.summary}</p>
                    <ul className="list-disc pl-5 text-slate">{g.criteria.map((c) => <li key={c.name}>{c.name} : {String(c.score).replace('.', ',')} / {c.max}</li>)}</ul>
                    <p className="text-slate">Estimation indicative, sans valeur officielle. Correction complète dans votre espace.</p>
                  </div>
                )}
              </details>
            );
          })}
        </div>
      </div>
      )}

      <div className="flex flex-wrap gap-3">
        <Link href="/espace/" className="inline-flex items-center rounded-lg bg-ocean px-6 py-3.5 font-bold text-white hover:bg-night">Voir Mes résultats</Link>
        <Link href="/examen-blanc/" onClick={() => window.location.reload()} className="rounded-full border border-rule px-6 py-3.5 font-semibold text-night hover:border-ocean">Passer un autre examen blanc</Link>
      </div>
    </div>
  );
}
