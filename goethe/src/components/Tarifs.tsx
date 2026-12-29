import Icon from './Icon';
import { contact } from '@/content/contact';
import { TARIFS, fcfa, perMonth } from '@/content/tarifs';

const included = [
  'Cours en salle à Douala ou à Yaoundé et cours en ligne, les deux compris',
  'Un formateur, et toutes les leçons, exercices et examens blancs du site',
  'Test de niveau offert pour entrer dans le bon groupe',
  'Simulations d’oral et aide à l’inscription à l’examen',
];

/** The course fees: payment by trimester, semester or year (3 months minimum), monthly price shown, plus the registration. */
export default function Tarifs() {
  return (
    <div>
      <div className="grid gap-5 md:grid-cols-3">
        {TARIFS.plans.map((p) => {
          const best = 'best' in p && p.best;
          const ask = `${contact.whatsapp}?text=${encodeURIComponent(`Bonjour, je souhaite m’inscrire au cours d’allemand (formule ${p.name.toLowerCase()}).`)}`;
          return (
            <div key={p.id} className={`relative flex flex-col rounded-3xl p-6 sm:p-8 ${best ? 'bg-navy text-white shadow-lg' : 'border border-rule bg-white shadow-sm'}`}>
              {best && <span className="absolute -top-3 left-6 rounded-full bg-green px-3 py-1 text-xs font-bold text-navy-deep">Le plus avantageux</span>}
              <p className={`text-xs font-bold uppercase tracking-[0.12em] ${best ? 'text-green' : 'text-green-ink'}`}>{p.name} · {p.months} mois</p>
              <p className="mt-4 text-4xl font-extrabold tracking-tight">{fcfa(perMonth(p))}<span className={`text-base font-semibold ${best ? 'text-white/70' : 'text-slate'}`}> / mois</span></p>
              <p className={`mt-2 text-sm ${best ? 'text-white/80' : 'text-slate'}`}>soit {fcfa(p.price)} pour {p.months} mois</p>
              {'note' in p && p.note && <p className="mt-1 text-sm font-semibold">{p.note}</p>}
              <div className="mt-auto pt-6"><a href={ask} target="_blank" rel="noopener noreferrer" className={`inline-flex rounded-full px-5 py-2.5 text-sm font-bold ${best ? 'bg-green text-navy-deep hover:bg-green-hover' : 'border border-navy text-navy hover:bg-mist'}`}>Choisir sur WhatsApp</a></div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 rounded-3xl border border-rule bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-xl font-bold text-navy">Ou payez par niveau</h3>
          <p className="text-sm text-slate">Mois par mois aussi possible : <strong className="text-navy">{fcfa(TARIFS.monthly)} / mois</strong>, {TARIFS.minMonths} mois minimum.</p>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          {TARIFS.perLevel.map((l) => (
            <div key={l.level} className="rounded-2xl bg-mist p-4">
              <p className="text-sm font-bold text-green-ink">Niveau {l.level}</p>
              <p className="mt-1 text-2xl font-extrabold text-navy">{fcfa(l.price)}</p>
              <p className="text-xs text-slate">environ {l.months}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 grid gap-6 rounded-3xl border border-rule bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="inline-flex rounded-full bg-mist px-4 py-2 text-sm font-bold text-navy">+ {fcfa(TARIFS.registration)} de frais d’inscription</p>
          <p className="mt-3 text-sm text-slate">Payés une seule fois, à l’entrée, quelle que soit la formule. Présentiel et en ligne : même prix.</p>
        </div>
        <ul className="space-y-3 text-sm">
          {included.map((t) => <li key={t} className="flex gap-3"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-green-ink" />{t}</li>)}
          <li className="pt-1 text-xs text-slate">Les frais d’examen sont payés au centre d’examen. C1 et C2 : nous contacter.</li>
        </ul>
      </div>
    </div>
  );
}
