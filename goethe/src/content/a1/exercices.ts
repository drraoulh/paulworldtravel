/*
 * A1 training exercises, one per exam part. Original texts and recordings written
 * for this site in the format of the Goethe-Zertifikat A1; nothing is copied from
 * the Goethe-Institut's model tests.
 */

import type { ModuleKey } from '../goethe';

export interface Choice {
  /** Statement or question (German). */
  q: string;
  options: string[];
  answer: number;
  why: string;
  /** Hören: who says what, in order. f = female voice, m = male voice, n = announcer. */
  script?: { v: 'f' | 'm' | 'n'; text: string }[];
  /** Hören B1 part 1: second question on the previous item's recording (no player of its own). */
  sameAudio?: boolean;
  /** Lesen part 2: the two short texts to choose from (a, b). */
  docs?: string[];
  /** Lesen part 3: the notice the statement is about. */
  notice?: string;
}

export interface FormField {
  label: string;
  /** Accepted answers, compared without case, accents or spacing mattering. */
  accept: string[];
  hint?: string;
}

export interface Exercise {
  slug: string;
  module: ModuleKey;
  teil: number;
  title: string;
  /** What the candidate does, in French. */
  consigne: string;
  /** Hören: how many times each recording may be played. */
  plays?: number;
  /** Lesen part 1 / Schreiben part 1: the text to read. */
  text?: string;
  items?: Choice[];
  form?: { intro: string; fields: FormField[] };
  /** Lesen (A2 part 4): the ads to choose from, lettered a, b, c… */
  ads?: string[];
  /** Hören: one recording for all items instead of one per item. */
  sharedAudio?: boolean;
  /** Schreiben (free text): the points to cover, the expected length and a model answer. */
  writing?: { points: string[]; words: string; model: string };
  minutes: number;
}

const RF = ['Richtig', 'Falsch'];

export const A1_EXERCICES: Exercise[] = [
  {
    slug: 'lesen-1',
    module: 'lesen',
    teil: 1,
    title: 'Lire un e-mail personnel',
    consigne: 'Lisez l’e-mail, puis dites si chaque phrase est juste (richtig) ou fausse (falsch).',
    minutes: 6,
    text: 'Liebe Sandra,\n\nwie geht es dir? Ich bin jetzt seit zwei Wochen in Köln. Ich wohne bei meiner Tante, aber nächsten Monat suche ich eine eigene Wohnung. Mein Deutschkurs beginnt jeden Morgen um neun Uhr und endet um eins. Am Nachmittag arbeite ich drei Stunden in einem Café. Die Arbeit ist gut, aber am Samstag muss ich auch arbeiten. Am Sonntag habe ich frei.\n\nMöchtest du mich im Mai besuchen? Ich zeige dir die Stadt!\n\nViele Grüße\nAmina',
    items: [
      { q: 'Amina wohnt seit zwei Monaten in Köln.', options: RF, answer: 1, why: '« seit zwei Wochen » : depuis deux semaines, pas deux mois.' },
      { q: 'Amina hat noch keine eigene Wohnung.', options: RF, answer: 0, why: 'Elle habite chez sa tante et cherche un appartement le mois prochain.' },
      { q: 'Der Deutschkurs ist am Vormittag.', options: RF, answer: 0, why: 'De 9 h à 13 h : c’est le matin.' },
      { q: 'Amina arbeitet am Wochenende nicht.', options: RF, answer: 1, why: '« am Samstag muss ich auch arbeiten » : elle travaille le samedi.' },
      { q: 'Sandra soll im Mai nach Köln kommen.', options: RF, answer: 0, why: '« Möchtest du mich im Mai besuchen? »' },
    ],
  },
  {
    slug: 'lesen-2',
    module: 'lesen',
    teil: 2,
    title: 'Choisir la bonne annonce',
    consigne: 'Lisez chaque situation et les deux annonces. Quelle annonce correspond : a ou b ?',
    minutes: 7,
    items: [
      { q: 'Sie möchten am Sonntag Brot kaufen.', docs: ['Bäckerei Krüger\nMontag bis Samstag 6–18 Uhr', 'Bäckerei am Markt\ntäglich 7–13 Uhr, auch sonntags'], options: ['a', 'b'], answer: 1, why: '« täglich … auch sonntags » : tous les jours, même le dimanche.' },
      { q: 'Sie suchen einen Deutschkurs am Abend.', docs: ['Volkshochschule\nDeutsch A1, Montag und Mittwoch, 18.30–20.45 Uhr', 'Sprachschule Lingua\nIntensivkurs Deutsch A1, Montag bis Freitag, 9–13 Uhr'], options: ['a', 'b'], answer: 0, why: 'Le cours de la Volkshochschule commence à 18 h 30.' },
      { q: 'Sie brauchen ein günstiges Zimmer für eine Woche.', docs: ['Hotel Kaiserhof ★★★★\nZimmer ab 140 € pro Nacht', 'Jugendherberge am Rhein\nZimmer ab 28 € pro Nacht, auch für Erwachsene'], options: ['a', 'b'], answer: 1, why: 'günstig = bon marché : 28 € la nuit.' },
      { q: 'Sie möchten mit dem Zug von Berlin nach Hamburg fahren und wissen, wann der nächste Zug fährt.', docs: ['www.bahn.de\nFahrplan und Fahrkarten online', 'www.flughafen-berlin.de\nAbflug und Ankunft aller Flüge'], options: ['a', 'b'], answer: 0, why: 'der Fahrplan = les horaires des trains.' },
      { q: 'Ihr Kind ist krank. Sie suchen am Samstag einen Arzt.', docs: ['Dr. med. Lange, Kinderärztin\nSprechzeiten Montag bis Freitag 8–12 Uhr', 'Kinderärztlicher Notdienst\nSamstag und Sonntag 9–20 Uhr'], options: ['a', 'b'], answer: 1, why: 'Le Notdienst (service de garde) est ouvert le samedi.' },
    ],
  },
  {
    slug: 'lesen-3',
    module: 'lesen',
    teil: 3,
    title: 'Comprendre des panneaux et des affiches',
    consigne: 'Lisez chaque affiche, puis dites si la phrase est juste (richtig) ou fausse (falsch).',
    minutes: 6,
    items: [
      { notice: 'Liebe Patienten,\ndie Praxis ist vom 2. bis 13. August geschlossen. In dringenden Fällen gehen Sie bitte zu Dr. Hoffmann, Bahnhofstraße 5.', q: 'Sie können im August zwei Wochen nicht in diese Praxis gehen.', options: RF, answer: 0, why: 'Du 2 au 13 août : le cabinet est fermé environ deux semaines.' },
      { notice: 'Heute alle Getränke 20 % billiger!', q: 'Heute kostet das Obst weniger.', options: RF, answer: 1, why: 'La promotion concerne les boissons (Getränke), pas les fruits.' },
      { notice: 'Der Deutschkurs B ist heute in Raum 12, nicht in Raum 21.', q: 'Der Kurs ist heute in einem anderen Raum.', options: RF, answer: 0, why: 'Aujourd’hui salle 12 au lieu de 21.' },
      { notice: 'Hallenbad\nMontag Ruhetag\nDienstag bis Freitag 10–21 Uhr\nSamstag und Sonntag 9–18 Uhr', q: 'Am Montag kann man schwimmen.', options: RF, answer: 1, why: 'Ruhetag = jour de fermeture.' },
      { notice: 'Fahrkarten bitte vor der Fahrt am Automaten kaufen. Kein Verkauf im Bus.', q: 'Man kann die Fahrkarte im Bus kaufen.', options: RF, answer: 1, why: '« Kein Verkauf im Bus » : pas de vente dans le bus.' },
    ],
  },
  {
    slug: 'horen-1',
    module: 'horen',
    teil: 1,
    title: 'Courtes conversations',
    consigne: 'Écoutez chaque conversation (deux fois au maximum) et choisissez la bonne réponse.',
    plays: 2,
    minutes: 6,
    items: [
      { q: 'Wann ist Frau Klein in der Praxis?', options: ['um Viertel nach zehn', 'um halb elf', 'um elf Uhr'], answer: 1, why: '« Ich glaube, um halb elf » : 10 h 30.', script: [
        { v: 'f', text: 'Guten Tag, hier ist Klein. Ich habe heute um zehn einen Termin bei Doktor Braun, aber mein Bus hat Verspätung.' },
        { v: 'm', text: 'Kein Problem, Frau Klein. Wann sind Sie hier?' },
        { v: 'f', text: 'Ich glaube, um halb elf.' },
        { v: 'm', text: 'Gut, dann bis halb elf.' },
      ] },
      { q: 'Was kauft der Mann?', options: ['Äpfel und Milch', 'Brot und Käse', 'Tomaten und Reis'], answer: 1, why: 'Il a acheté le lait hier ; aujourd’hui il achète du pain et du fromage.', script: [
        { v: 'f', text: 'Gehst du zum Supermarkt? Wir brauchen Milch.' },
        { v: 'm', text: 'Milch habe ich gestern gekauft. Ich kaufe heute Brot und Käse.' },
        { v: 'f', text: 'Und Äpfel?' },
        { v: 'm', text: 'Äpfel haben wir noch genug.' },
      ] },
      { q: 'Wo ist die Toilette?', options: ['im ersten Stock', 'neben dem Eingang', 'im Keller'], answer: 0, why: '« im ersten Stock, rechts » : au premier étage, à droite.', script: [
        { v: 'm', text: 'Entschuldigung, wo ist hier die Toilette?' },
        { v: 'f', text: 'Gehen Sie die Treppe hoch. Die Toilette ist im ersten Stock, rechts.' },
      ] },
      { q: 'Wie viel kostet die Fahrkarte?', options: ['2,80 €', '3,20 €', '8,20 €'], answer: 2, why: '« acht Euro zwanzig » = 8,20 €.', script: [
        { v: 'm', text: 'Eine Fahrkarte nach Bonn, bitte.' },
        { v: 'f', text: 'Einfach oder hin und zurück?' },
        { v: 'm', text: 'Einfach, bitte.' },
        { v: 'f', text: 'Das macht acht Euro zwanzig.' },
      ] },
      { q: 'Welches Zimmer hat Herr Okafor?', options: ['Zimmer 14', 'Zimmer 40', 'Zimmer 44'], answer: 0, why: '« vierzehn » = 14. Ne confondez pas avec vierzig (40).', script: [
        { v: 'm', text: 'Guten Abend, ich habe ein Zimmer reserviert. Mein Name ist Okafor.' },
        { v: 'f', text: 'Guten Abend, Herr Okafor. Sie haben Zimmer vierzehn, im ersten Stock. Das Frühstück ist von sieben bis zehn Uhr.' },
        { v: 'm', text: 'Vielen Dank.' },
      ] },
      { q: 'Was macht die Frau am Samstag?', options: ['Sie geht ins Kino.', 'Sie besucht ihre Eltern.', 'Sie arbeitet.'], answer: 1, why: 'Samedi, elle rend visite à ses parents ; le cinéma, ce sera dimanche.', script: [
        { v: 'm', text: 'Was machst du am Wochenende? Gehen wir zusammen ins Kino?' },
        { v: 'f', text: 'Am Samstag kann ich nicht, da besuche ich meine Eltern in Hamburg. Aber am Sonntag gern!' },
      ] },
    ],
  },
  {
    slug: 'horen-2',
    module: 'horen',
    teil: 2,
    title: 'Annonces publiques',
    consigne: 'Écoutez chaque annonce une seule fois, puis dites si la phrase est juste (richtig) ou fausse (falsch).',
    plays: 1,
    minutes: 4,
    items: [
      { q: 'Der Zug nach Köln fährt heute von Gleis 4.', options: RF, answer: 1, why: 'Il part aujourd’hui de la voie 6.', script: [
        { v: 'n', text: 'Achtung an Gleis 4: Der Regionalexpress nach Köln, Abfahrt 14 Uhr 12, fährt heute von Gleis 6. Ich wiederhole: Der Zug nach Köln fährt heute von Gleis 6.' },
      ] },
      { q: 'Der Supermarkt ist bald geschlossen.', options: RF, answer: 0, why: '« schließt in fünfzehn Minuten » : il ferme dans un quart d’heure.', script: [
        { v: 'n', text: 'Liebe Kundinnen und Kunden, unser Supermarkt schließt in fünfzehn Minuten. Bitte kommen Sie jetzt zur Kasse. Vielen Dank für Ihren Einkauf.' },
      ] },
      { q: 'Der Flug nach Douala startet pünktlich.', options: RF, answer: 1, why: 'Le vol a une heure de retard.', script: [
        { v: 'n', text: 'Eine Information für die Fluggäste nach Douala: Ihr Flug hat eine Stunde Verspätung. Die neue Abflugzeit ist 22 Uhr 40.' },
      ] },
      { q: 'Der Bus hält heute am Marktplatz.', options: RF, answer: 1, why: 'À cause de travaux, le bus ne s’arrête pas au Marktplatz aujourd’hui : il faut descendre à l’arrêt Rathaus.', script: [
        { v: 'n', text: 'Liebe Fahrgäste, wegen Bauarbeiten hält die Linie 5 heute nicht am Marktplatz. Bitte steigen Sie an der Haltestelle Rathaus aus.' },
      ] },
    ],
  },
  {
    slug: 'horen-3',
    module: 'horen',
    teil: 3,
    title: 'Messages sur répondeur',
    consigne: 'Écoutez chaque message (deux fois au maximum) et choisissez la bonne réponse.',
    plays: 2,
    minutes: 4,
    items: [
      { q: 'Was soll Herr Mbida mitbringen?', options: ['seinen Pass', 'ein Foto', 'sein Handy'], answer: 0, why: '« Bitte bringen Sie Ihren Pass mit. »', script: [
        { v: 'f', text: 'Guten Tag, Herr Mbida, hier ist die Sprachschule Lingua. Ihr Kurs beginnt am Montag um neun Uhr. Bitte bringen Sie Ihren Pass mit. Danke und bis Montag!' },
      ] },
      { q: 'Wann möchte Tom ins Kino gehen?', options: ['heute Abend', 'morgen Abend', 'am Samstag'], answer: 1, why: '« Hast du morgen Abend Zeit? »', script: [
        { v: 'm', text: 'Hallo Lisa, hier ist Tom. Hast du morgen Abend Zeit? Ich möchte ins Kino gehen. Der Film beginnt um acht. Ruf mich bitte an!' },
      ] },
      { q: 'Wann ist der Termin?', options: ['um 10 Uhr', 'um 11 Uhr', 'um 12 Uhr'], answer: 1, why: '« nicht um zehn Uhr, sondern um elf Uhr » : c’est la deuxième heure qui compte.', script: [
        { v: 'f', text: 'Hallo Herr Schulz, hier ist Andrea Krämer von der Firma Hansen. Unser Termin morgen ist nicht um zehn Uhr, sondern um elf Uhr. Bis morgen!' },
      ] },
      { q: 'Wo ist Daniel jetzt?', options: ['zu Hause', 'in der Schule', 'bei einem Freund'], answer: 2, why: '« Ich bin noch bei Paul » : il est chez un ami.', script: [
        { v: 'm', text: 'Hallo Mama, ich bin’s, Daniel. Ich komme heute später nach Hause, so um acht. Ich bin noch bei Paul, wir lernen zusammen für den Test. Tschüss!' },
      ] },
      { q: 'Wann ist die Bibliothek am Samstag geöffnet?', options: ['von 10 bis 14 Uhr', 'von 10 bis 19 Uhr', 'gar nicht'], answer: 0, why: '« samstags von zehn bis vierzehn Uhr ». C’est le dimanche qu’elle est fermée.', script: [
        { v: 'n', text: 'Guten Tag, hier ist die Stadtbibliothek. Unsere Öffnungszeiten: Montag bis Freitag von zehn bis neunzehn Uhr, samstags von zehn bis vierzehn Uhr. Sonntags ist die Bibliothek geschlossen.' },
      ] },
    ],
  },
  {
    slug: 'schreiben-1',
    module: 'schreiben',
    teil: 1,
    title: 'Remplir un formulaire',
    consigne: 'Lisez le texte et remplissez les cinq cases du formulaire d’inscription.',
    minutes: 8,
    text: 'Ihr Freund Samuel Etoga möchte einen Deutschkurs an der Volkshochschule machen. Er ist 26 Jahre alt und kommt aus Kamerun. Seit einem Jahr wohnt er mit seiner Frau in Bonn, in der Lindenstraße 8, 53111 Bonn. Er arbeitet tagsüber in einem Hotel und möchte deshalb am Abend lernen. Er bezahlt den Kurs nicht bar, sondern per Überweisung.',
    form: {
      intro: 'Anmeldung – Deutschkurs A1\nName: Samuel Etoga',
      fields: [
        { label: 'Familienstand', accept: ['verheiratet'] },
        { label: 'Herkunftsland', accept: ['Kamerun'] },
        { label: 'PLZ, Wohnort', accept: ['53111 Bonn', '53111, Bonn'] },
        { label: 'Kurszeit (vormittags / abends)', accept: ['abends', 'am Abend'] },
        { label: 'Zahlungsweise (bar / Überweisung)', accept: ['Überweisung', 'per Überweisung'] },
      ],
    },
  },
  {
    slug: 'schreiben-2',
    module: 'schreiben',
    teil: 2,
    title: 'Écrire un court message',
    consigne: 'Samedi, c’est votre anniversaire et vous faites une fête. Écrivez un e-mail à votre ami Jonas. Écrivez une ou deux phrases pour chaque point, avec une formule d’appel et une formule de fin.',
    minutes: 12,
    writing: {
      words: 'environ 30 mots',
      points: [
        'Invitez Jonas à votre fête.',
        'Dites quand et où a lieu la fête.',
        'Demandez-lui d’apporter quelque chose.',
      ],
      model: 'Lieber Jonas,\nam Samstag habe ich Geburtstag und mache eine Party. Kommst du auch? Die Party beginnt um 19 Uhr bei mir zu Hause, in der Gartenstraße 3. Kannst du bitte Musik mitbringen?\nViele Grüße\nAmina',
    },
  },
];

export const exerciceBySlug = (slug: string) => A1_EXERCICES.find((e) => e.slug === slug);
