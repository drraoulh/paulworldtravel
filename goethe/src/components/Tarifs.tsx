'use client';

import { useState } from 'react';
import Icon from './Icon';
import { contact } from '@/content/contact';
import { TARIFS, fcfa, perMonth } from '@/content/tarifs';

const included = [
  'Cours en salle à Douala ou à Yaoundé et cours en ligne, les deux compris',
  'Un formateur, et toutes les leçons, exercices et examens blancs du site',
  'Test de niveau offert pour entrer dans le bon groupe',
  'Simulations d’oral et aide à l’inscription à l’examen',
];

/** The course fees, with a switch: by month (trimester, semester, year, monthly price shown) or by level. Plus the registration. */
export default function Tarifs() {
  const [mode, setMode] = useState<'mois' | 'niveau'>('mois');
  const tab = (m: 'mois' | 'niveau', label: string) => (
    <button type="button" role="tab" aria-selected={mode === m} onClick={() => setMode(m)}
      className={`rounded-full px-5 py-2 text-sm font-bold transition ${mode === m ? 'bg-navy text-white shadow' : 'text-navy hover:bg-white'}`}>{label}</button>
  );
  return (
    <div>
      <div className="mb-8 flex justify-center">
        <div role="tablist" aria-label="Façon de payer" className="inline-flex gap-1 rounded-full border border-rule bg-mist-strong p-1">
          {tab('mois', 'Par mois')}{tab('niveau', 'Par niveau')}
        </div>
      </div>
      {mode === 'mois' ? (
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
      ) : (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TARIFS.perLevel.map((l) => {
          const onRequest = !l.price;
          const ask = `${contact.whatsapp}?text=${encodeURIComponent(`Bonjour, je souhaite m’inscrire au cours d’allemand, niveau ${l.level}.`)}`;
          return (
            <div key={l.level} className="flex flex-col rounded-3xl border border-rule bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-green-ink">Niveau {l.level}{l.months && ` · environ ${l.months}`}</p>
              <p className="mt-4 text-3xl font-extrabold tracking-tight text-navy">{onRequest ? 'Sur demande' : fcfa(l.price)}</p>
              <p className="mt-2 text-sm text-slate">{onRequest ? 'Programme adapté à votre projet' : `pour tout le niveau ${l.level}`}</p>
              <div className="mt-auto pt-6"><a href={ask} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full border border-navy px-5 py-2.5 text-sm font-bold text-navy hover:bg-mist">{onRequest ? 'Nous contacter' : 'Choisir sur WhatsApp'}</a></div>
            </div>
          );
        })}
      </div>
      )}
      <div className="mt-6 grid gap-6 rounded-3xl border border-rule bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="inline-flex rounded-full bg-mist px-4 py-2 text-sm font-bold text-navy">+ {fcfa(TARIFS.registration)} de frais d’inscription</p>
          <p className="mt-3 text-sm text-slate">Payés une seule fois, à l’entrée, quelle que soit la formule. Présentiel et en ligne : même prix.</p>
        </div>
        <ul className="space-y-3 text-sm">
          {included.map((t) => <li key={t} className="flex gap-3"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-green-ink" />{t}</li>)}
          <li className="pt-1 text-xs text-slate">Les frais d’examen sont payés au centre d’examen.</li>
        </ul>
      </div>
    </div>
  );
}
