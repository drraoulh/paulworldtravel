'use client';

import { contact } from '@/content/contact';

type Props = { level: string; source: 'exercice' | 'examen'; refId: string; title: string; prompt: string; text: string; min?: number };

/** Without accounts, texts are sent to a trainer on WhatsApp (copied into the message). */
export default function SendToTeacher({ title, text, min = 15 }: Props) {
  const n = text.trim().split(/\s+/).filter(Boolean).length;
  const href = `${contact.whatsapp}?text=${encodeURIComponent(`Bonjour, voici mon texte à corriger (${title}) :\n\n${text.trim().slice(0, 3000)}`)}`;
  return (
    <div className="rounded-xl border border-rule bg-white p-5">
      <p className="text-sm font-semibold text-navy">Faire corriger par un formateur</p>
      <p className="mt-1 text-sm text-slate">Les élèves inscrits au cours envoient leur texte à leur formateur sur WhatsApp.</p>
      {n >= min
        ? <a href={href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-deep">Envoyer sur WhatsApp</a>
        : <p className="mt-2 text-xs text-slate">Écrivez au moins {min} mots pour envoyer votre texte.</p>}
    </div>
  );
}
