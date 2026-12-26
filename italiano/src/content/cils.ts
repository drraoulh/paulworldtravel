/*
 * The CILS levels prepared on this site (Certificazione di Italiano come Lingua Straniera,
 * Università per Stranieri di Siena) and the format of each exam.
 * Durations and scores follow the university's published instructions and marking criteria;
 * they can change, so the pages also send candidates to the CILS centre's site.
 */

export type ModuleKey = 'ascolto' | 'lettura' | 'strutture' | 'scritta' | 'orale';

export interface ExamModule {
  key: ModuleKey;
  name: string;      // Italian name used by the CILS centre
  label: string;     // French name
  duration: string;
  parts: string;
  detail: string;
}

export type Slug = 'a1' | 'a2' | 'cittadinanza' | 'b1' | 'b2' | 'c1' | 'c2';

export interface Level {
  slug: Slug;
  /** CEFR level of the exam (B1 Cittadinanza is a B1). */
  code: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  /** Short name shown in titles and menus. */
  short: string;
  /** Value stored as the student's target level (profile and sign-up). */
  target: 'A1' | 'A2' | 'B1C' | 'B1' | 'B2' | 'C1' | 'C2';
  exam: string;
  tagline: string;
  /** What candidates usually need this level for. */
  uses: string[];
  /** Points per ability, and the minimum to pass each ability. */
  max: number;
  pass: number;
  /** Whether failed abilities can be kept and retaken alone (capitalizzazione). */
  capitalize: boolean;
  passText: string;
  /** The course this exam builds on (B1 Cittadinanza uses the B1 course). */
  course: 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2';
  modules: ExamModule[];
}

export const MODULES: Record<ModuleKey, { name: string; label: string; icon: string }> = {
  ascolto: { name: 'Ascolto', label: 'Compréhension orale', icon: 'headphones' },
  lettura: { name: 'Lettura', label: 'Compréhension écrite', icon: 'book' },
  strutture: { name: 'Strutture', label: 'Grammaire et vocabulaire', icon: 'puzzle' },
  scritta: { name: 'Produzione scritta', label: 'Expression écrite', icon: 'pen' },
  orale: { name: 'Produzione orale', label: 'Expression orale', icon: 'mic' },
};

const mod = (key: ModuleKey, duration: string, parts: string, detail: string): ExamModule => ({ key, name: MODULES[key].name, label: MODULES[key].label, duration, parts, detail });

export const LEVELS: Level[] = [
  {
    slug: 'a1',
    code: 'A1',
    short: 'A1',
    target: 'A1',
    exam: 'CILS A1',
    tagline: 'Le premier diplôme d’italien : se présenter et se débrouiller dans les situations les plus simples.',
    uses: ['Premier pas avant un séjour ou des études en Italie', 'Base pour préparer le B1 Cittadinanza'],
    max: 12,
    pass: 7,
    capitalize: true,
    passText: 'Chaque épreuve est notée sur 12 ; il faut au moins 7 dans chacune (60 points au total).',
    course: 'a1',
    modules: [
      mod('ascolto', '30 min', '2 prove', 'Comprendre des annonces, des messages et de courtes conversations du quotidien.'),
      mod('lettura', '30 min', '2 prove', 'Lire des panneaux, des petites annonces et des messages courts.'),
      mod('strutture', '30 min', '2 prove', 'Compléter des phrases et de courts textes : articles, verbes, prépositions.'),
      mod('scritta', '30 min', '2 prove', 'Remplir un formulaire et écrire un message très simple.'),
      mod('orale', 'environ 10 min', '2 prove', 'Se présenter, puis un petit dialogue avec l’examinateur.'),
    ],
  },
  {
    slug: 'a2',
    code: 'A2',
    short: 'A2',
    target: 'A2',
    exam: 'CILS A2',
    tagline: 'Les échanges simples de la vie quotidienne, à l’écrit comme à l’oral.',
    uses: ['Titre de séjour UE de longue durée (A2 demandé)', 'Préparation au B1 Cittadinanza'],
    max: 12,
    pass: 7,
    capitalize: true,
    passText: 'Chaque épreuve est notée sur 12 ; il faut au moins 7 dans chacune (60 points au total).',
    course: 'a2',
    modules: [
      mod('ascolto', '30 min', '2 prove', 'Annonces, conversations et messages du quotidien.'),
      mod('lettura', '40 min', '3 prove', 'Articles courts, annonces, e-mails et informations pratiques.'),
      mod('strutture', '40 min', '3 prove', 'Textes à trous : temps du passé, pronoms, prépositions.'),
      mod('scritta', '40 min', '2 prove', 'Un message court et une lettre ou un e-mail simple.'),
      mod('orale', 'environ 10 min', '2 prove', 'Parler de soi et jouer une situation du quotidien.'),
    ],
  },
  {
    slug: 'cittadinanza',
    code: 'B1',
    short: 'B1 Cittadinanza',
    target: 'B1C',
    exam: 'CILS B1 Cittadinanza',
    tagline: 'L’examen demandé pour la nationalité italienne, par mariage ou par résidence.',
    uses: ['Demande de nationalité italienne (loi 132/2018)', 'Le niveau B1 exigé par les préfectures'],
    max: 12,
    pass: 7,
    capitalize: false,
    passText: 'Quatre épreuves notées sur 12 ; il faut au moins 7 dans chacune. Une épreuve ratée oblige à repasser tout l’examen.',
    course: 'b1',
    modules: [
      mod('ascolto', '30 min', '2 prove', 'Un choix multiple sur des dialogues (6 questions), puis 12 phrases vrai ou faux.'),
      mod('lettura', '40 min', '2 prove', '12 phrases vrai ou faux sur des textes pratiques, puis un texte à trous à choix multiple (6 trous).'),
      mod('scritta', '40 min', '1 prova', 'Un e-mail de 80 à 120 mots pour demander une information ou régler un problème.'),
      mod('orale', 'environ 10 min', '2 prove', 'Se présenter, puis un dialogue avec l’examinateur sur une situation de la vie en Italie.'),
    ],
  },
  {
    slug: 'b1',
    code: 'B1',
    short: 'UNO-B1',
    target: 'B1',
    exam: 'CILS UNO-B1',
    tagline: 'Le B1 complet : travail, études et vie en Italie.',
    uses: ['Inscription dans certaines universités et formations', 'Emploi et titre de séjour'],
    max: 20,
    pass: 11,
    capitalize: true,
    passText: 'Cinq épreuves notées sur 20 ; il faut au moins 11 dans chacune. Une épreuve ratée se repasse seule pendant 18 mois.',
    course: 'b1',
    modules: [
      mod('ascolto', '30 min', '3 prove', 'Annonces, conversations, émission de radio.'),
      mod('lettura', '50 min', '3 prove', 'Articles, règlements, e-mails : l’essentiel et le détail.'),
      mod('strutture', '60 min', '4 prove', 'Textes à trous : temps, pronoms, connecteurs, vocabulaire.'),
      mod('scritta', '70 min', '2 prove', 'Un texte sur un sujet donné et une lettre ou un e-mail.'),
      mod('orale', 'environ 10 min', '2 prove', 'Un dialogue avec l’examinateur, puis un monologue à partir d’une image ou d’un sujet.'),
    ],
  },
  {
    slug: 'b2',
    code: 'B2',
    short: 'DUE-B2',
    target: 'B2',
    exam: 'CILS DUE-B2',
    tagline: 'Pour les études universitaires et les métiers qualifiés.',
    uses: ['Admission à l’université en Italie', 'Professions qualifiées et reconnaissance des diplômes'],
    max: 20,
    pass: 11,
    capitalize: true,
    passText: 'Cinq épreuves notées sur 20 ; il faut au moins 11 dans chacune.',
    course: 'b2',
    modules: [
      mod('ascolto', '30 min', '3 prove', 'Interviews, reportages et débats.'),
      mod('lettura', '50 min', '3 prove', 'Articles de presse et textes argumentatifs.'),
      mod('strutture', '60 min', '4 prove', 'Subjonctif, concordance des temps, connecteurs.'),
      mod('scritta', '70 min', '2 prove', 'Un texte argumenté et une lettre formelle.'),
      mod('orale', '10 à 15 min', '2 prove', 'Un dialogue puis un exposé sur un thème.'),
    ],
  },
  {
    slug: 'c1',
    code: 'C1',
    short: 'TRE-C1',
    target: 'C1',
    exam: 'CILS TRE-C1',
    tagline: 'Un italien autonome : études exigeantes, postes à responsabilité.',
    uses: ['Médecine et professions réglementées', 'Postes de cadre et enseignement'],
    max: 20,
    pass: 11,
    capitalize: true,
    passText: 'Cinq épreuves notées sur 20 ; il faut au moins 11 dans chacune.',
    course: 'c1',
    modules: [
      mod('ascolto', '40 min', '3 prove', 'Conférences, émissions et conversations entre natifs.'),
      mod('lettura', '70 min', '3 prove', 'Textes littéraires, essais et articles spécialisés.'),
      mod('strutture', '75 min', '4 prove', 'Registres, reformulation et structures complexes.'),
      mod('scritta', '90 min', '2 prove', 'Un texte argumentatif et un texte formel.'),
      mod('orale', 'environ 15 min', '2 prove', 'Une discussion puis un exposé argumenté.'),
    ],
  },
  {
    slug: 'c2',
    code: 'C2',
    short: 'QUATTRO-C2',
    target: 'C2',
    exam: 'CILS QUATTRO-C2',
    tagline: 'Le niveau le plus élevé : une maîtrise proche de celle d’un locuteur natif cultivé.',
    uses: ['Enseignement de l’italien et métiers de la langue', 'Preuve de maîtrise pour toute université ou employeur'],
    max: 20,
    pass: 11,
    capitalize: true,
    passText: 'Cinq épreuves notées sur 20 ; il faut au moins 11 dans chacune.',
    course: 'c2',
    modules: [
      mod('ascolto', '50 min', '3 prove', 'Extraits radio, débats et conférences.'),
      mod('lettura', '80 min', '3 prove', 'Textes littéraires et essais.'),
      mod('strutture', '90 min', '4 prove', 'Nuances de registre et structures rares.'),
      mod('scritta', '90 min', '2 prove', 'Un essai et un texte professionnel.'),
      mod('orale', 'environ 15 min', '2 prove', 'Un exposé puis une discussion approfondie.'),
    ],
  },
];

export const levelBySlug = (slug: string) => LEVELS.find((l) => l.slug === slug);
export const levelByTarget = (target: string | null | undefined) => LEVELS.find((l) => l.target === target);
/** Target levels a student can choose, in order. */
export const TARGETS = LEVELS.map((l) => ({ value: l.target, label: l.exam }));

/** Official source to check dates, fees and the latest format. */
export const CILS_URL = 'https://cils.unistrasi.it/';

/**
 * Course content open to every signed-in candidate, per level. While a level is
 * closed, signed-in students see it with the "being proofread" banner.
 */
export const CONTENT_OPEN: Record<Level['code'], boolean> = { A1: false, A2: false, B1: false, B2: false, C1: false, C2: false };

/**
 * Whether the courses can be read by anyone with the link, without an account.
 * False: an account is required.
 */
export const OPEN_BY_LINK = false;
