import Link from 'next/link';
import { LEVELS } from '@/content/cils';
import { contact, offices } from '@/content/contact';
import { publisher } from '@/content/legal';

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-sm text-blue-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-lg font-bold text-white">Paul World Travel · Italiano</p>
          <p className="mt-2 max-w-sm">Apprendre l’italien et préparer la CILS, de l’A1 au B1 Cittadinanza, en ligne ou dans nos bureaux de Douala et de Yaoundé.</p>
          <p className="mt-4">{offices.slice(0, 2).map((o) => `${o.name} : ${o.detail}`).join(' · ')}</p>
        </div>
        <nav aria-label="Niveaux"><p className="font-bold text-white">Préparations</p><ul className="mt-3 space-y-2">{LEVELS.map((l) => <li key={l.slug}><Link href={`/niveaux/${l.slug}/`} className="hover:text-white">CILS {l.short}</Link></li>)}</ul></nav>
        <nav aria-label="Liens utiles"><p className="font-bold text-white">Contact</p><ul className="mt-3 space-y-2">
          <li><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp {contact.phone}</a></li>
          <li><a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a></li>
          <li><Link href="/guide/" className="hover:text-white">Guide des examens</Link></li>
          <li><Link href="/mentions-legales/" className="hover:text-white">Mentions légales</Link></li>
          <li><a href="https://tcfcanada.paulworldtravel.com" className="hover:text-white">Préparation TCF Canada</a></li>
          <li><a href={contact.mainSite} className="hover:text-white">Paul World Travel</a></li>
        </ul></nav>
      </div>
      <div className="border-t border-white/10"><p className="mx-auto max-w-6xl px-5 py-5 text-xs text-blue-200 sm:px-8">© {new Date().getFullYear()} {publisher.shortName}. Site d’apprentissage complémentaire, non affilié à l’Università per Stranieri di Siena. La CILS est une certification de l’Università per Stranieri di Siena ; Paul World Travel est un centre de préparation indépendant, sans lien avec elle. Les examens blancs du site sont écrits pour lui et ne reprennent aucun sujet officiel.</p></div>
    </footer>
  );
}
