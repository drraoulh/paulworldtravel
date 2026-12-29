import Icon from './Icon';
import { contact } from '@/content/contact';
import { TARIFS, fcfa } from '@/content/tarifs';

const included = [
  'Les quatre niveaux A1, A2, B1 et B2, avec un formateur',
  'Cours en salle à Douala ou à Yaoundé et cours en ligne, les deux compris',
  'Toutes les leçons, exercices et examens blancs du site',
  'Test de niveau offert pour entrer dans le bon groupe',
  'Simulations d’oral et aide à l’inscription à l’examen',
];

/** The course fees: one price for the whole A1 to B2 path, classes in person and online, plus the registration. */
export default function Tarifs({ dark = false }: { dark?: boolean }) {
  const ask = `${contact.whatsapp}?text=${encodeURIComponent('Bonjour, je souhaite m’inscrire au cours d’allemand A1 à B2.')}`;
  return (
    <div className={`grid gap-6 rounded-3xl p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] ${dark ? 'bg-navy text-white' : 'border border-rule bg-white shadow-sm'}`}>
      <div>
        <p className={`text-xs font-bold uppercase tracking-[0.12em] ${dark ? 'text-green' : 'text-green-ink'}`}>Cours d’allemand · A1 à B2</p>
        <p className="mt-4 text-5xl font-extrabold tracking-tight">{fcfa(TARIFS.course)}</p>
        <p className={`mt-2 text-sm ${dark ? 'text-white/80' : 'text-slate'}`}>pour tout le parcours {TARIFS.levels}, en présentiel et en ligne</p>
        <p className={`mt-6 inline-flex rounded-full px-4 py-2 text-sm font-bold ${dark ? 'bg-white/10' : 'bg-mist text-navy'}`}>+ {fcfa(TARIFS.registration)} de frais d’inscription</p>
        <div className="mt-8"><a href={ask} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-green px-6 py-3 text-sm font-bold text-navy-deep hover:bg-green-hover">S’inscrire sur WhatsApp</a></div>
      </div>
      <ul className="space-y-3 self-center text-sm">
        {included.map((t) => <li key={t} className="flex gap-3"><Icon name="check" className={`mt-0.5 h-5 w-5 shrink-0 ${dark ? 'text-green' : 'text-green-ink'}`} />{t}</li>)}
        <li className={`pt-2 text-xs ${dark ? 'text-white/70' : 'text-slate'}`}>Les frais d’examen sont payés au centre d’examen. C1 et C2 : nous contacter.</li>
      </ul>
    </div>
  );
}
