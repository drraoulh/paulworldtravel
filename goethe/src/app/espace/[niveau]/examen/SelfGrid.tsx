'use client';

/** Self-assessment on the four criteria the examiners use, each marked 0, 1 or 2. */
export const WRITING = [
  { c: 'Réalisation de la tâche', d: 'Tous les points de la consigne sont traités, la longueur est respectée.' },
  { c: 'Cohérence', d: 'Le texte est organisé, les idées sont reliées, les formules d’ouverture et de fin conviennent.' },
  { c: 'Vocabulaire', d: 'Les mots sont variés, précis et adaptés à la situation.' },
  { c: 'Grammaire', d: 'Peu d’erreurs ; elles ne gênent pas la compréhension.' },
];
export const SPEAKING = [
  { c: 'Réalisation de la tâche', d: 'J’ai fait ce qui était demandé, sans sortir du sujet.' },
  { c: 'Aisance et interaction', d: 'J’ai parlé sans longues pauses et j’ai réagi à mon partenaire.' },
  { c: 'Vocabulaire', d: 'J’ai trouvé les mots, avec un peu de variété.' },
  { c: 'Grammaire et prononciation', d: 'Phrases correctes dans l’ensemble, prononciation compréhensible.' },
];
const LEVELS = ['Non', 'En partie', 'Oui'];

export const gridPoints = (marks: (number | null)[], max: number) => (marks.reduce<number>((s, m) => s + (m ?? 0), 0) / (marks.length * 2)) * max;

export default function SelfGrid({ criteria, marks, onMark, max }: { criteria: { c: string; d: string }[]; marks: (number | null)[]; onMark: (i: number, v: number) => void; max: number }) {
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
      <p className="mt-4 text-sm font-bold text-navy">{done ? `Note estimée : ${Math.round(gridPoints(marks, max))} / ${max} points` : `Répondez aux ${criteria.length} critères pour obtenir votre note (sur ${max} points).`}</p>
    </div>
  );
}
