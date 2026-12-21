/*
 * The A2 course as 16 units of 8 lessons, each closed by a unit test ("bilan").
 * Lessons are followed in this order; a lesson opens once the previous one's test is passed.
 * The 15 original A2 notes live in ../fiches.ts; the other lessons in ./uNN.ts.
 */
import type { Fiche } from '../../a1/fiches';
import type { Unit } from '../../a1/unites';
import { A2_BASE } from '../fiches';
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
import { U15 } from './u15';
import { U16 } from './u16';

export const A2_UNITS: Unit[] = [
  { n: 1, title: 'Ma vie, mon parcours', de: 'Lebenslauf', goal: 'Revoir l’A1, parler de soi en détail et raconter sa vie au passé.', lessons: ['bases-a1', 'parler-de-soi', 'parfait', 'participes-irreguliers', 'preterit', 'etapes-de-vie', 'souvenirs-enfance', 'ecrire-cv'], bilan: 'bilan-1' },
  { n: 2, title: 'Famille et relations', de: 'Familie und Beziehungen', goal: 'Parler de sa famille et de ses amis, décrire un caractère, utiliser le datif.', lessons: ['famille-elargie', 'datif', 'verbes-datif', 'possessifs-datif', 'caractere', 'amitie', 'fetes-de-famille', 'raconter-une-fete'], bilan: 'bilan-2' },
  { n: 3, title: 'Habiter', de: 'Wohnen', goal: 'Chercher un logement, situer les objets, vivre avec ses voisins et signaler un problème.', lessons: ['logement', 'ou-ou-aller', 'stellen-stehen', 'demenager', 'voisins', 'reglement-immeuble', 'signaler-panne', 'colocation'], bilan: 'bilan-3' },
  { n: 4, title: 'Cuisine et alimentation', de: 'Essen und Kochen', goal: 'Suivre une recette, parler de ses habitudes, commander et réclamer au restaurant.', lessons: ['cuisiner', 'imperatif', 'habitudes-alimentaires', 'au-marche', 'au-restaurant-a2', 'reclamer-restaurant', 'inviter-a-diner', 'manger-sainement'], bilan: 'bilan-4' },
  { n: 5, title: 'Santé', de: 'Gesundheit', goal: 'Décrire des symptômes, comprendre des conseils et une notice, réagir en cas d’accident.', lessons: ['symptomes', 'chez-le-medecin-a2', 'conseils-sollte', 'notice-medicament', 'a-l-hopital', 'sport-et-sante', 'stress', 'accident'], bilan: 'bilan-5' },
  { n: 6, title: 'Le monde du travail', de: 'Arbeitswelt', goal: 'Parler de son métier, lire une offre d’emploi, passer un entretien, téléphoner au travail.', lessons: ['travail', 'metiers-a2', 'journee-de-travail', 'offre-emploi', 'entretien', 'entre-collegues', 'telephone-pro', 'conditions-travail'], bilan: 'bilan-6' },
  { n: 7, title: 'Apprendre', de: 'Lernen und Weiterbildung', goal: 'Parler de l’école et de ses études, expliquer ses raisons, s’inscrire à un cours.', lessons: ['ecole', 'apprendre-langues', 'subordonnees', 'deshalb-trotzdem', 's-inscrire-cours', 'examens', 'formation-pro', 'conseils-apprendre'], bilan: 'bilan-7' },
  { n: 8, title: 'Loisirs et culture', de: 'Freizeit und Kultur', goal: 'Parler de ses loisirs et de ses sorties, donner son avis sur un film ou un livre.', lessons: ['loisirs-a2', 'verbes-pronominaux', 'sorties', 'cinema', 'lire', 'association', 'sport-equipe', 'raconter-week-end'], bilan: 'bilan-8' },
  { n: 9, title: 'Consommer', de: 'Einkaufen und Konsum', goal: 'Comparer, décrire des produits, acheter en ligne et faire une réclamation.', lessons: ['comparer', 'adjectifs', 'adjectifs-article-indefini', 'vetements-a2', 'acheter-en-ligne', 'reclamation', 'a-la-banque', 'publicite'], bilan: 'bilan-9' },
  { n: 10, title: 'Voyages', de: 'Reisen', goal: 'Préparer un voyage, réserver, se débrouiller à l’aéroport et raconter ses vacances.', lessons: ['types-de-voyage', 'reserver', 'prepositions-voyage', 'a-l-aeroport', 'problemes-voyage', 'meteo-a2', 'raconter-vacances', 'carte-postale-a2'], bilan: 'bilan-10' },
  { n: 11, title: 'Ville et démarches', de: 'Stadt und Behörden', goal: 'Se repérer, comprendre les retards, faire ses démarches à la mairie et à la poste.', lessons: ['prepositions-temps', 'transports-a2', 'retards', 'voiture', 'mairie', 'a-la-poste', 'formulaires-a2', 'ville-ou-campagne'], bilan: 'bilan-11' },
  { n: 12, title: 'Communiquer', de: 'Kommunikation', goal: 'Prendre rendez-vous, écrire messages et e-mails, s’excuser, utiliser le téléphone et Internet.', lessons: ['rendez-vous', 'emails', 'telephone-portable', 'internet', 'messages-informels', 's-excuser', 'demander-un-service', 'donner-son-avis'], bilan: 'bilan-12' },
  { n: 13, title: 'Rêves et projets', de: 'Wünsche und Pläne', goal: 'Parler de l’avenir, exprimer souhaits et conseils au conditionnel.', lessons: ['futur-projets', 'konjunktiv-wuerde', 'souhaits', 'conseils-an-deiner-stelle', 'hypotheses-wenn', 'reves', 'organiser', 'bonnes-resolutions'], bilan: 'bilan-13' },
  { n: 14, title: 'Société et environnement', de: 'Gesellschaft und Umwelt', goal: 'Parler de la nature, de l’environnement, des fêtes et de la vie en société.', lessons: ['nature', 'environnement', 'animaux', 'fetes-allemandes', 'benevolat', 'vivre-ensemble', 'medias-actualites', 'mon-pays'], bilan: 'bilan-14' },
  { n: 15, title: 'Grammaire de l’A2', de: 'Grammatik', goal: 'Consolider les points de grammaire clés de l’A2 avant l’examen.', lessons: ['verbes-prepositions', 'wo-da', 'questions-indirectes', 'superlatif', 'pronoms-indefinis', 'genitif-noms', 'als-wie', 'connecteurs'], bilan: 'bilan-15' },
  { n: 16, title: 'Préparer l’examen A2', de: 'Prüfungstraining', goal: 'Connaître les épreuves du Goethe-Zertifikat A2 et s’entraîner partie par partie.', lessons: ['examen-a2', 'horen-a2', 'lesen-a2', 'schreiben-sms', 'schreiben-mail', 'sprechen-a2-t1', 'sprechen-a2-t2', 'sprechen-a2-t3'], bilan: 'bilan-16' },
];

const ALL = new Map<string, Fiche>(
  [...A2_BASE, ...U01, ...U02, ...U03, ...U04, ...U05, ...U06, ...U07, ...U08, ...U09, ...U10, ...U11, ...U12, ...U13, ...U14, ...U15, ...U16].map((f) => [f.slug, f]),
);

/** Every A2 step in course order: each unit's eight lessons, then its test. */
export const A2_FICHES: Fiche[] = A2_UNITS.flatMap((u) => [...u.lessons, u.bilan].map((slug) => {
  const f = ALL.get(slug);
  if (!f) throw new Error(`A2: missing lesson ${slug}`);
  return f;
}));
