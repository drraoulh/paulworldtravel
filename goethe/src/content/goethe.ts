/*
 * The Goethe-Zertifikat levels prepared on this site and the format of each exam.
 * Durations and parts follow the Goethe-Institut's published model tests; the
 * institute can change them, so the pages also send candidates to goethe.de.
 */

export type ModuleKey = 'lesen' | 'horen' | 'schreiben' | 'sprechen';

export interface ExamModule {
  key: ModuleKey;
  name: string;      // German name used on the certificate
  label: string;     // French name
  duration: string;
  parts: string;
  detail: string;
}

export interface Level {
  slug: 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2';
  code: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  exam: string;
  tagline: string;
  /** What candidates usually need this level for. */
  uses: string[];
  /** Whether the four modules can be taken and passed separately. */
  modular: boolean;
  pass: string;
  modules: ExamModule[];
}

export const MODULES: Record<ModuleKey, { name: string; label: string; icon: string }> = {
  lesen: { name: 'Lesen', label: 'Compréhension écrite', icon: 'book' },
  horen: { name: 'Hören', label: 'Compréhension orale', icon: 'headphones' },
  schreiben: { name: 'Schreiben', label: 'Expression écrite', icon: 'pen' },
  sprechen: { name: 'Sprechen', label: 'Expression orale', icon: 'mic' },
};

const mod = (key: ModuleKey, duration: string, parts: string, detail: string): ExamModule => ({ key, name: MODULES[key].name, label: MODULES[key].label, duration, parts, detail });

export const LEVELS: Level[] = [
  {
    slug: 'a1',
    code: 'A1',
    exam: 'Goethe-Zertifikat A1 : Start Deutsch 1',
    tagline: 'Le premier diplôme d’allemand, demandé pour rejoindre son conjoint en Allemagne.',
    uses: ['Visa de regroupement familial', 'Premier pas avant un cours de langue en Allemagne'],
    modular: false,
    pass: 'Au moins 60 points sur 100 au total.',
    modules: [
      mod('horen', 'environ 20 min', '3 parties', 'Comprendre des annonces, des messages sur répondeur et de courtes conversations du quotidien.'),
      mod('lesen', 'environ 25 min', '3 parties', 'Lire de petites annonces, des panneaux et des messages courts pour y trouver une information précise.'),
      mod('schreiben', 'environ 20 min', '2 parties', 'Remplir un formulaire et écrire un court message personnel.'),
      mod('sprechen', 'environ 15 min, en groupe', '3 parties', 'Se présenter, poser des questions et répondre, formuler une demande simple.'),
    ],
  },
  {
    slug: 'a2',
    code: 'A2',
    exam: 'Goethe-Zertifikat A2',
    tagline: 'Les échanges simples de la vie quotidienne, à l’écrit comme à l’oral.',
    uses: ['Certaines démarches de séjour', 'Préparation à un emploi ou à une formation'],
    modular: false,
    pass: 'Au moins 60 points sur 100 au total.',
    modules: [
      mod('lesen', 'environ 30 min', '4 parties', 'Articles courts, annonces, e-mails et informations pratiques.'),
      mod('horen', 'environ 30 min', '4 parties', 'Annonces, conversations et petits reportages du quotidien.'),
      mod('schreiben', 'environ 30 min', '2 parties', 'Un SMS ou un message court, puis un e-mail plus formel.'),
      mod('sprechen', 'environ 15 min, en binôme', '3 parties', 'Poser et répondre à des questions, parler de soi, convenir d’un rendez-vous.'),
    ],
  },
  {
    slug: 'b1',
    code: 'B1',
    exam: 'Goethe-Zertifikat B1',
    tagline: 'Le niveau le plus demandé pour l’Ausbildung, le travail et la naturalisation.',
    uses: ['Ausbildung et emploi en Allemagne', 'Titre de séjour durable et naturalisation'],
    modular: true,
    pass: 'Au moins 60 points sur 100 dans chaque module.',
    modules: [
      mod('lesen', '65 min', '5 parties', 'Blogs, articles, annonces, règlements et avis : trouver l’essentiel et le détail.'),
      mod('horen', '40 min', '4 parties', 'Annonces, conversations, émission de radio et débat.'),
      mod('schreiben', '60 min', '3 parties', 'Un e-mail personnel, un avis sur un forum et un e-mail formel court.'),
      mod('sprechen', 'environ 15 min, en binôme (+ 15 min de préparation)', '3 parties', 'Organiser quelque chose à deux, présenter un sujet, réagir aux questions.'),
    ],
  },
  {
    slug: 'b2',
    code: 'B2',
    exam: 'Goethe-Zertifikat B2',
    tagline: 'Pour les études, les métiers qualifiés et la reconnaissance des diplômes.',
    uses: ['Études supérieures en Allemagne', 'Professions qualifiées (santé, ingénierie…)'],
    modular: true,
    pass: 'Au moins 60 points sur 100 dans chaque module.',
    modules: [
      mod('lesen', '65 min', '5 parties', 'Articles de presse, textes argumentatifs et documents professionnels.'),
      mod('horen', '40 min', '4 parties', 'Interviews, conférences, débats et messages professionnels.'),
      mod('schreiben', '75 min', '2 parties', 'Une contribution argumentée sur un forum et un message formel.'),
      mod('sprechen', 'environ 15 min, en binôme (+ 15 min de préparation)', '2 parties', 'Présenter un sujet, puis en discuter et défendre son point de vue.'),
    ],
  },
  {
    slug: 'c1',
    code: 'C1',
    exam: 'Goethe-Zertifikat C1',
    tagline: 'Un allemand autonome : études exigeantes, médecine, enseignement, postes à responsabilité.',
    uses: ['Admission dans de nombreuses universités et facultés de médecine', 'Professions réglementées et postes de cadre'],
    modular: true,
    pass: 'Au moins 60 points sur 100 dans chaque module.',
    modules: [
      mod('lesen', '65 min', '4 parties', 'Texte à trous, article, commentaire à phrases manquantes et opinions d’experts.'),
      mod('horen', '40 min', '4 parties', 'Podcast, interview, discussion et conférence : certains textes ne passent qu’une fois.'),
      mod('schreiben', '75 min', '2 parties', 'Une contribution argumentée d’environ 230 mots et un message formel d’environ 120 mots.'),
      mod('sprechen', 'environ 20 min, en binôme (+ 15 min de préparation)', '2 parties', 'Un exposé de 3 à 4 minutes avec questions, puis une discussion argumentée.'),
    ],
  },
  {
    slug: 'c2',
    code: 'C2',
    exam: 'Goethe-Zertifikat C2 : Großes Deutsches Sprachdiplom',
    tagline: 'Le niveau le plus élevé : une maîtrise proche de celle d’un locuteur natif cultivé.',
    uses: ['Enseignement de l’allemand et métiers de la langue', 'Preuve de maîtrise pour toute université ou employeur'],
    modular: true,
    pass: 'Au moins 60 points sur 100 dans chaque module.',
    modules: [
      mod('lesen', '80 min', '4 parties', 'Commentaire, texte à phrases manquantes, reportage et annonces.'),
      mod('horen', 'environ 35 min', '3 parties', 'Extraits radio entendus une seule fois, conversation et interview d’expert.'),
      mod('schreiben', '80 min', '2 parties', 'Reformuler les passages d’un exposé, puis un texte d’environ 350 mots (lettre de lecteur…).'),
      mod('sprechen', 'environ 15 min, individuel (+ 15 min de préparation)', '2 parties', 'Un exposé d’environ 5 minutes avec questions, puis une discussion pour ou contre.'),
    ],
  },
];

export const levelBySlug = (slug: string) => LEVELS.find((l) => l.slug === slug);

/** Mentions on the certificate, for the modular levels. */
export const MENTIONS = [
  { range: '90 à 100', label: 'sehr gut (très bien)' },
  { range: '80 à 89', label: 'gut (bien)' },
  { range: '70 à 79', label: 'befriedigend (satisfaisant)' },
  { range: '60 à 69', label: 'ausreichend (suffisant)' },
];

/** Official source to check dates, fees and the latest format. */
export const GOETHE_URL = 'https://www.goethe.de/de/spr/prf.html';

/**
 * Course content open to every signed-in candidate, per level. While a level is
 * closed, only staff accounts (the trainer proofreading it) can read it.
 */
export const CONTENT_OPEN: Record<Level['code'], boolean> = { A1: false, A2: false, B1: false, B2: false, C1: false, C2: false };

/**
 * true: the course notes and exercises open for anyone who has the link, without an
 * account (pages stay out of search engines). A level not yet in CONTENT_OPEN shows a
 * "version en relecture" banner. false: back to signed-in access as described above.
 */
export const OPEN_BY_LINK = false;
