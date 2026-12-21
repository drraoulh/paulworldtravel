/*
 * The A1 course as 14 units of 8 lessons, each closed by a unit test ("bilan").
 * Lessons are followed in this order; a lesson opens once the previous one's test is passed.
 */
import { A1_BASE, type Fiche } from '../fiches';
import { U01 } from './u01';
import { U02 } from './u02';
import { U03 } from './u03';
import { U04 } from './u04';
import { U05 } from './u05';
import { U06 } from './u06';
import { U07 } from './u07';
import { U08 } from './u08';
import { U09 } from './u09';
import { U10 } from './u10';
import { U11 } from './u11';
import { U12 } from './u12';
import { U13 } from './u13';
import { U14 } from './u14';

export interface Unit {
  n: number;
  title: string;
  de: string;
  goal: string;
  /** The eight lesson slugs, in order. */
  lessons: string[];
  /** Slug of the unit test that closes the unit. */
  bilan: string;
}

export const A1_UNITS: Unit[] = [
  { n: 1, title: 'Premiers contacts', de: 'Hallo!', goal: 'Lire l’allemand, saluer, se présenter, dire d’où l’on vient.', lessons: ['alphabet', 'lire-les-mots', 'salutations', 'du-ou-sie', 'se-presenter', 'pays-langues', 'en-classe', 'premier-dialogue'], bilan: 'bilan-1' },
  { n: 2, title: 'Nombres et coordonnées', de: 'Zahlen und Kontakte', goal: 'Compter, donner ses coordonnées, poser des questions, remplir un formulaire.', lessons: ['nombres', 'grands-nombres', 'coordonnees', 'ordre-des-mots', 'questions-w', 'ja-nein-doch', 'formulaire', 'au-secretariat'], bilan: 'bilan-2' },
  { n: 3, title: 'Les gens autour de moi', de: 'Menschen', goal: 'Conjuguer au présent, nommer les objets, présenter sa famille, ses amis, son métier.', lessons: ['present', 'articles', 'objets', 'famille', 'amis-voisins', 'professions', 'decrire-personne', 'parler-de-soi'], bilan: 'bilan-3' },
  { n: 4, title: 'Le temps et la journée', de: 'Zeit und Alltag', goal: 'Dire l’heure, raconter sa journée, lire des horaires, fixer un rendez-vous.', lessons: ['heure-dates', 'quelle-heure', 'routine', 'verbes-separables', 'semaine', 'saisons', 'horaires-ouverture', 'proposer-rdv'], bilan: 'bilan-4' },
  { n: 5, title: 'Manger et boire', de: 'Essen und Trinken', goal: 'Faire ses courses, dire ses goûts, commander et payer au restaurant.', lessons: ['aliments', 'repas', 'gern-moegen', 'accusatif', 'negation', 'courses', 'quantites', 'au-restaurant'], bilan: 'bilan-5' },
  { n: 6, title: 'Le logement', de: 'Wohnen', goal: 'Décrire son logement, lire une annonce, situer les objets.', lessons: ['pieces', 'meubles', 'couleurs', 'es-gibt', 'decrire-logement', 'annonces-logement', 'ou-sont-les-choses', 'ecrire-chez-soi'], bilan: 'bilan-6' },
  { n: 7, title: 'Loisirs', de: 'Freizeit', goal: 'Parler de ses loisirs, inviter, accepter ou refuser, écrire un message.', lessons: ['loisirs', 'frequence', 'sport', 'verbes-modaux', 'musique-medias', 'inviter', 'ecrire-message', 'week-end'], bilan: 'bilan-7' },
  { n: 8, title: 'En ville', de: 'In der Stadt', goal: 'Trouver son chemin, prendre les transports, comprendre annonces et panneaux.', lessons: ['en-ville', 'demander-chemin', 'moyens-transport', 'billets', 'a-la-gare', 'annonces', 'panneaux', 'services'], bilan: 'bilan-8' },
  { n: 9, title: 'Travail et formation', de: 'Arbeit und Lernen', goal: 'Parler de son travail, téléphoner, écrire un e-mail formel, raconter au passé.', lessons: ['au-travail', 'cours-de-langue', 'rdv-pro', 'telephoner', 'mail-formel', 'collegues-pause', 'parfait-haben', 'parfait-sein'], bilan: 'bilan-9' },
  { n: 10, title: 'Corps et santé', de: 'Gesundheit', goal: 'Dire où l’on a mal, aller chez le médecin et à la pharmacie, gérer une urgence.', lessons: ['corps', 'sante', 'chez-le-medecin', 'pharmacie', 'urgences', 'rester-en-forme', 'assurance-maladie', 'excuser-absence'], bilan: 'bilan-10' },
  { n: 11, title: 'Vêtements et achats', de: 'Kleidung und Einkaufen', goal: 'Acheter des vêtements, dire ce qui plaît, payer, offrir un cadeau.', lessons: ['vetements', 'au-magasin', 'essayer', 'gefallen', 'dieser-welcher', 'payer', 'cadeaux', 'soldes'], bilan: 'bilan-11' },
  { n: 12, title: 'Voyages et météo', de: 'Reisen und Wetter', goal: 'Parler du temps, réserver un hôtel, raconter ses vacances.', lessons: ['meteo', 'destinations', 'hotel', 'a-l-hotel', 'war-hatte', 'carte-postale', 'valise', 'office-tourisme'], bilan: 'bilan-12' },
  { n: 13, title: 'Fêtes et relations', de: 'Feste und Freunde', goal: 'Féliciter, dire une date, inviter et répondre, relier ses phrases.', lessons: ['fetes', 'feliciter', 'ordinaux', 'pronoms-accusatif', 'conjonctions', 'invitation-fete', 'repondre-invitation', 'amis-sortir'], bilan: 'bilan-13' },
  { n: 14, title: 'Préparer l’examen A1', de: 'Prüfungstraining', goal: 'Connaître les épreuves et s’entraîner partie par partie.', lessons: ['examen-format', 'strategies-horen', 'strategies-lesen', 'schreiben-formulaire', 'schreiben-message', 'sprechen-teil1', 'sprechen-teil2', 'sprechen-teil3'], bilan: 'bilan-14' },
];

const ALL = new Map<string, Fiche>(
  [...A1_BASE, ...U01, ...U02, ...U03, ...U04, ...U05, ...U06, ...U07, ...U08, ...U09, ...U10, ...U11, ...U12, ...U13, ...U14].map((f) => [f.slug, f]),
);

/** Every A1 step in course order: each unit's eight lessons, then its test. */
export const A1_FICHES: Fiche[] = A1_UNITS.flatMap((u) => [...u.lessons, u.bilan].map((slug) => {
  const f = ALL.get(slug);
  if (!f) throw new Error(`A1: missing lesson ${slug}`);
  return f;
}));
