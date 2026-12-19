// Lesson illustrations (public/images/lecons). Pictures carry no text: the German stays in the lesson and its audio.
type Picture = { src: string; alt: string; width: number; height: number };

const wide = (key: string, alt: string): [string, Picture] => [
  key,
  { src: `/images/lecons/${key.replace('/', '-')}.jpg`, alt, width: 1200, height: 675 },
];

export const ILLUSTRATIONS: Record<string, Picture> = Object.fromEntries([
  ['a1/se-presenter', { src: '/images/lecons/a1-se-presenter.jpg', alt: 'Deux écolières se saluent dans un parc. Anna : « Hallo, ich heiße Anna. » Lisa : « Freut mich, ich bin Lisa. »', width: 900, height: 900 }],
  wide('a1/alphabet', 'Une fillette empile des cubes colorés en classe, sous le regard de son enseignante.'),
  wide('a1/lire-les-mots', 'Une jeune femme lit à voix haute un livre illustré, un chat sur les genoux, devant une rue allemande.'),
  wide('a1/nombres', 'Au marché, un homme paie ses fruits en pièces à une vendeuse souriante.'),
  wide('a1/heure-dates', 'Un jeune homme regarde l’horloge et montre un jour sur le calendrier.'),
  wide('a1/articles', 'Une enseignante présente trois objets : une lampe en bleu, un vase en rouge et un livre en vert.'),
  wide('a1/present', 'Le matin dans la cuisine : le père cuisine, la mère boit un café, le fils joue de la guitare, la fille lit.'),
  wide('a1/ordre-des-mots', 'Deux amis au café : elle pose une question, il lui répond en souriant.'),
  wide('a1/accusatif', 'Dans un magasin de vélos, une jeune femme achète un vélo rouge.'),
  wide('a1/famille', 'Une famille réunie sur le canapé : grands-parents, parents, enfants et bébé.'),
  wide('a1/courses', 'À la boulangerie, une cliente commande du pain et un bretzel.'),
  wide('a1/verbes-modaux', 'Un adolescent doit faire ses devoirs mais voudrait jouer au football avec ses amis.'),
  wide('a1/en-ville', 'Sur une place de ville allemande, un touriste demande son chemin ; une passante lui indique la direction.'),
  wide('a1/sante', 'Chez le médecin, un jeune homme qui a mal à la gorge se fait examiner.'),
  wide('a1/formulaire', 'À l’accueil d’une école de langues, une jeune femme remplit un formulaire.'),
  wide('a1/ecrire-message', 'Sur un banc dans le parc, un jeune homme écrit un message sur son téléphone.'),
  wide('a2/bases-a1', 'Quatre adultes révisent ensemble avec des cartes illustrées et se tapent dans la main.'),
  wide('a2/parfait', 'Trois amis regardent des photos de vacances sur une tablette ; l’un raconte son voyage.'),
  wide('a2/preterit', 'Une grand-mère montre un vieil album photo à ses petits-enfants.'),
  wide('a2/datif', 'Un jeune homme offre un cadeau à sa mère ; sa sœur offre des fleurs à son père.'),
  wide('a2/ou-ou-aller', 'Un salon : une femme accroche un tableau, un chat dort sous la table, un chien sur le canapé.'),
  wide('a2/subordonnees', 'Il pleut : une jeune femme reste à la maison avec une tasse de thé et une couverture.'),
  wide('a2/comparer', 'Trois amis de tailles différentes, à côté d’un petit chien, d’un chien moyen et d’un très grand chien.'),
  wide('a2/verbes-pronominaux', 'Le matin, un jeune homme se brosse les dents devant le miroir.'),
  wide('a2/adjectifs', 'Dans une boutique, une femme essaie une longue robe jaune ; son amie lui tend un grand chapeau rouge.'),
  wide('a2/futur-projets', 'Un couple prépare un voyage avec une carte, une valise et des rêves de montagnes.'),
  wide('a2/prepositions-temps', 'Le même parc au printemps, en été, en automne et en hiver.'),
  wide('a2/logement', 'Un jeune couple visite un appartement lumineux avec le propriétaire.'),
  wide('a2/travail', 'Entretien d’embauche : une jeune femme serre la main du responsable.'),
  wide('a2/rendez-vous', 'Deux amis au téléphone : il propose de sortir, elle accepte avec le pouce levé.'),
  wide('a2/emails', 'Une jeune femme écrit un e-mail sur son ordinateur portable.'),
] as [string, Picture][]);

export const illustrationFor = (level: string, lesson: string) => ILLUSTRATIONS[`${level}/${lesson}`];
