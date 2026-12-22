/*
 * The B1 course as 18 units of 8 lessons, each closed by a unit test ("bilan").
 * Lessons are followed in this order; a lesson opens once the previous one's test is passed.
 * The 15 original B1 notes live in ../fiches.ts; the other lessons in ./uNN.ts.
 */
import type { Fiche } from '../../a1/fiches';
import type { Unit } from '../../a1/unites';
import { B1_BASE } from '../fiches';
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
import { U17 } from './u17';
import { U18 } from './u18';

export const B1_UNITS: Unit[] = [
  { n: 1, title: 'Parcours de vie', de: 'Lebenswege', goal: 'Revoir l’A2, raconter sa vie et ses souvenirs au passé, parler de migration et de langues.', lessons: ['bases-a2', 'temps-recit', 'souvenirs', 'biographie', 'migration', 'langues-identite', 'raconter-anecdote', 'ecrire-recit'], bilan: 'bilan-1' },
  { n: 2, title: 'Relations', de: 'Beziehungen', goal: 'Parler d’amitié, de couple et de famille, utiliser les relatives et gérer un conflit.', lessons: ['amitie-b1', 'couple', 'familles-modernes', 'generations', 'relatives', 'relatives-was-wo', 'einander', 'conflits-dispute'], bilan: 'bilan-2' },
  { n: 3, title: 'Habiter', de: 'Wohnen', goal: 'Chercher un logement, comprendre un bail, déménager et régler un problème de voisinage.', lessons: ['recherche-logement', 'bail', 'demenagement-b1', 'quartier', 'n-declinaison', 'lassen', 'plainte-voisinage', 'habitat-futur'], bilan: 'bilan-3' },
  { n: 4, title: 'Consommer', de: 'Konsum', goal: 'Décrire et comparer des produits, consommer durablement et réclamer par écrit.', lessons: ['declinaison-adjectifs', 'comparatifs-declines', 'je-desto', 'consommation-durable', 'gaspillage', 'critique-restaurant', 'reclamation-ecrite', 'publicite-b1'], bilan: 'bilan-4' },
  { n: 5, title: 'Santé', de: 'Gesundheit', goal: 'Parler de prévention, du système de santé et du stress, utiliser le passif.', lessons: ['prevention', 'assurance-maladie', 'chez-medecin-b1', 'passif', 'passif-etat', 'stress-b1', 'sport-b1', 'medecines-douces'], bilan: 'bilan-5' },
  { n: 6, title: 'Travail', de: 'Arbeitswelt', goal: 'Postuler, passer un entretien, parler du quotidien au bureau et de ses droits.', lessons: ['ausbildung', 'candidature', 'entretien-b1', 'vie-au-bureau', 'teletravail', 'droits-travail', 'conflits-travail', 'reunion'], bilan: 'bilan-6' },
  { n: 7, title: 'Apprendre', de: 'Bildung', goal: 'Parler d’école, d’études et de formation, utiliser zu + infinitif, statt et ohne.', lessons: ['systeme-scolaire', 'etudes-b1', 'formation-continue', 'infinitif-zu', 'statt-ohne-zu', 'apprendre-numerique', 'reconnaissance-diplomes', 'demander-infos-formation'], bilan: 'bilan-7' },
  { n: 8, title: 'Médias', de: 'Medien', goal: 'Comprendre l’actualité, commenter en ligne, repérer les fausses infos et rapporter des propos.', lessons: ['verbes-prepositions', 'medias-b1', 'reseaux-sociaux', 'fake-news', 'lire-article', 'commenter-forum', 'radio-podcast', 'rapporter-propos'], bilan: 'bilan-8' },
  { n: 9, title: 'Loisirs et culture', de: 'Freizeit und Kultur', goal: 'Parler de musique, de cinéma, de lecture et de fêtes, recommander et inviter.', lessons: ['loisirs-b1', 'musique', 'cinema-b1', 'lecture-b1', 'musee-expo', 'fetes-traditions', 'recommander', 'invitation-sortie'], bilan: 'bilan-9' },
  { n: 10, title: 'Voyages et mobilité', de: 'Reisen und Mobilität', goal: 'Voyager, réclamer à l’hôtel, régler un problème et raconter un voyage.', lessons: ['voyager-b1', 'reclamation-hotel', 'probleme-voyage-b1', 'mobilite-durable', 'genitif', 'prepositions-lieu-b1', 'recit-voyage', 'tourisme'], bilan: 'bilan-10' },
  { n: 11, title: 'Environnement', de: 'Umwelt', goal: 'Parler du climat, de l’énergie et du tri, relier ses idées et débattre d’une mesure.', lessons: ['climat', 'energie', 'recyclage-b1', 'connecteurs', 'indem', 'protection-animaux', 'initiative-verte', 'debattre-environnement'], bilan: 'bilan-11' },
  { n: 12, title: 'Société', de: 'Gesellschaft', goal: 'Parler d’intégration, d’égalité et d’engagement, exprimer souhaits et regrets au Konjunktiv II.', lessons: ['vivre-ensemble-b1', 'integration', 'egalite', 'benevolat-engagement', 'politique-b1', 'subjonctif', 'irreel-passe', 'souhaits-regrets'], bilan: 'bilan-12' },
  { n: 13, title: 'Technique et avenir', de: 'Technik und Zukunft', goal: 'Parler de technique, d’IA et de données, faire des prévisions avec le futur.', lessons: ['futur-1', 'technologie', 'intelligence-artificielle', 'smartphone-b1', 'previsions', 'inventions', 'participes-adjectifs', 'donnees-protection'], bilan: 'bilan-13' },
  { n: 14, title: 'Argent et quotidien', de: 'Geld und Alltag', goal: 'Gérer banque, budget, assurances et contrats, construire des phrases longues.', lessons: ['banque-b1', 'budget', 'assurances', 'administration-b1', 'contrats', 'ordre-phrase', 'nicht-nur-sondern-auch', 'entweder-weder'], bilan: 'bilan-14' },
  { n: 15, title: 'Émotions', de: 'Gefühle und Persönlichkeit', goal: 'Exprimer ses émotions, nuancer son avis, réagir, s’excuser et féliciter.', lessons: ['emotions', 'caractere-b1', 'opinion', 'nuancer', 'reagir-b1', 'compromis', 'excuses-b1', 'feliciter'], bilan: 'bilan-15' },
  { n: 16, title: 'Écrire', de: 'Schriftliche Kommunikation', goal: 'Écrire e-mails et messages, décrire une statistique, structurer et relire un texte.', lessons: ['lettres', 'email-formel-b1', 'email-semi-formel', 'message-court', 'decrire-graphique', 'structurer-texte', 'mots-de-liaison-ecrit', 'relire-erreurs'], bilan: 'bilan-16' },
  { n: 17, title: 'Parler', de: 'Sprechen', goal: 'Présenter, planifier, proposer, raconter, argumenter et tenir une conversation.', lessons: ['presentation', 'planifier-ensemble', 'proposer-b1', 'structurer-expose', 'questions-expose', 'parler-experiences', 'opinion-orale', 'tenir-conversation'], bilan: 'bilan-17' },
  { n: 18, title: 'Préparer l’examen B1', de: 'Prüfungstraining', goal: 'Connaître les épreuves de l’examen B1 et s’entraîner module par module.', lessons: ['examen-b1', 'lesen-b1', 'horen-b1', 'schreiben-b1-t1', 'schreiben-b1-t2', 'schreiben-b1-t3', 'sprechen-b1', 'jour-examen'], bilan: 'bilan-18' },
];

const ALL = new Map<string, Fiche>(
  [...B1_BASE, ...U01, ...U02, ...U03, ...U04, ...U05, ...U06, ...U07, ...U08, ...U09, ...U10, ...U11, ...U12, ...U13, ...U14, ...U15, ...U16, ...U17, ...U18].map((f) => [f.slug, f]),
);

/** Every B1 step in course order: each unit's eight lessons, then its test. */
export const B1_FICHES: Fiche[] = B1_UNITS.flatMap((u) => [...u.lessons, u.bilan].map((slug) => {
  const f = ALL.get(slug);
  if (!f) throw new Error(`B1: missing lesson ${slug}`);
  return f;
}));
