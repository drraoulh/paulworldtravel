'use client';

/**
 * Self-assessment on the CILS marking criteria, each answered no / partly / yes.
 * w: the criterion's share of the mark, as in the CILS grids (writing 3+1+4+3+1, speaking 4+4+3+1).
 */
export type Criterion = { c: string; d: string; w: number };
export const WRITING: Criterion[] = [
  { c: 'Efficacité de la communication', d: 'Tous les points de la consigne sont traités, le message est clair et la longueur respectée.', w: 3 },
  { c: 'Registre', d: 'Le ton convient au destinataire : formules d’ouverture et de fin, tu ou Lei.', w: 1 },
  { c: 'Grammaire', d: 'Accords, conjugaisons et prépositions corrects dans l’ensemble ; les erreurs ne gênent pas la lecture.', w: 4 },
  { c: 'Vocabulaire', d: 'Les mots sont variés, précis et adaptés à la situation.', w: 3 },
  { c: 'Orthographe et ponctuation', d: 'Accents, doubles consonnes et ponctuation à leur place.', w: 1 },
];
export const SPEAKING: Criterion[] = [
  { c: 'Efficacité de la communication', d: 'J’ai fait ce qui était demandé, sans longues pauses, et j’ai répondu aux questions.', w: 4 },
  { c: 'Grammaire', d: 'Phrases correctes dans l’ensemble : verbes, accords, prépositions.', w: 4 },
  { c: 'Vocabulaire', d: 'J’ai trouvé les mots, avec un peu de variété.', w: 3 },
  { c: 'Prononciation et intonation', d: 'On me comprend sans effort : doubles consonnes, accent tonique.', w: 1 },
];
const LEVELS = ['Non', 'En partie', 'Oui'];

export const gridPoints = (marks: (number | null)[], max: number, criteria: Criterion[]) => {
  const total = criteria.reduce((s, k) => s + k.w, 0);
  return (criteria.reduce((s, k, i) => s + ((marks[i] ?? 0) / 2) * k.w, 0) / total) * max;
};

export default function SelfGrid({ criteria, marks, onMark, max }: { criteria: Criterion[]; marks: (number | null)[]; onMark: (i: number, v: number) => void; max: number }) {
  const done = marks.every((m) => m !== null);
  return (
    <div className="rounded-xl border border-rule bg-white p-5">
      <p className="text-sm font-semibold text-navy">Évaluez-vous honnêtement, comme le ferait l’examinateur :</p>
      <ul className="mt-3 space-y-4">
        {criteria.map((k, i) => (
          <li key={k.c}>
            <p className="text-sm font-semibold text-navy-deep">{k.c}</p>
            <p className="text-xs text-slate">{k.d}</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {LEVELS.map((l, v) => (
                <button key={l} type="button" aria-pressed={marks[i] === v} onClick={() => onMark(i, v)} className={`rounded-lg border-2 py-2 text-sm font-medium ${marks[i] === v ? 'border-navy bg-navy text-white' : 'border-rule text-navy hover:border-navy'}`}>{l}</button>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm font-bold text-navy">{done ? `Note estimée : ${Math.round(gridPoints(marks, max, criteria) * 2) / 2} / ${max} points` : `Répondez aux ${criteria.length} critères pour obtenir votre note (sur ${max} points).`}</p>
    </div>
  );
}
