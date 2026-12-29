/*
 * The A1 course as units of 8 lessons, each closed by a unit test ("bilan").
 * Lessons are followed in this order; a lesson opens once the previous one's test is passed.
 */
import type { Fiche, Unit } from '../../types';
import { U01 } from './u01';
import { U02 } from './u02';
import { U03 } from './u03';
import { U04 } from './u04';

export const A1_UNITS: Unit[] = [
  { n: 1, title: 'Premiers contacts', it: 'Piacere!', goal: 'Lire l’italien, saluer, tutoyer ou vouvoyer, se présenter, dire d’où l’on vient.', lessons: ['alphabet', 'lire-les-mots', 'salutations', 'tu-ou-lei', 'se-presenter', 'pays-langues', 'en-classe', 'premier-dialogue'], bilan: 'bilan-1' },
  { n: 2, title: 'Nombres et choses', it: 'Numeri e cose', goal: 'Compter, nommer les choses avec leur article, décrire, dire l’heure et la date.', lessons: ['nombres-0-20', 'nombres-20-100', 'article-defini', 'article-indefini-pluriel', 'adjectifs', 'c-e-ci-sono', 'heure', 'jours-mois'], bilan: 'bilan-2' },
  { n: 3, title: 'Famille et maison', it: 'Famiglia e casa', goal: 'Conjuguer au présent, présenter sa famille, décrire son logement et sa journée.', lessons: ['verbes-are', 'verbes-ere-ire', 'famille', 'possessifs', 'maison', 'ou-est', 'journee', 'decrire-personne'], bilan: 'bilan-3' },
  { n: 4, title: 'Au bar et au marché', it: 'Al bar e al mercato', goal: 'Commander, acheter, demander un prix, dire ce qu’on aime.', lessons: ['au-bar', 'nourriture', 'combien', 'verbes-irreguliers', 'prepositions-articulees', 'mi-piace', 'restaurant', 'courses-dialogue'], bilan: 'bilan-4' },
];

export const A1_FICHES: Fiche[] = [...U01, ...U02, ...U03, ...U04];
