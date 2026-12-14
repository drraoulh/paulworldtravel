/*
 * A2 training exercises, one per exam part. Original texts and recordings written
 * for this site in the format of the Goethe-Zertifikat A2; nothing is copied from
 * the Goethe-Institut's model tests.
 */

import type { Exercise } from '../a1/exercices';

const JN = ['Ja', 'Nein'];
/** Hören part 2: the activities to choose from, and their letters. */
const LENA = ['Kino', 'arbeiten', 'schwimmen', 'Fußball spielen', 'Oma besuchen', 'kochen', 'Deutschkurs', 'zum Arzt gehen', 'einkaufen'];
const AI = LENA.map((_, i) => String.fromCharCode(97 + i));

export const A2_EXERCICES: Exercise[] = [
  {
    slug: 'lesen-1',
    module: 'lesen',
    teil: 1,
    title: 'Un article de journal',
    consigne: 'Lisez l’article, puis choisissez la bonne réponse pour chaque phrase.',
    minutes: 8,
    text: 'Ein Café für alle\n\nIn der Nordstadt von Hannover hat im März ein besonderes Café eröffnet: das „Café Miteinander“. Hier arbeiten junge Menschen aus zwölf Ländern zusammen. Die meisten sind erst seit kurzer Zeit in Deutschland.\n\nIm Café lernen sie nicht nur kochen und bedienen, sondern auch Deutsch: Jeden Vormittag gibt es zwei Stunden Unterricht, danach beginnt die Arbeit. Die Gründerin, Maria Hoffmann, war früher Lehrerin. „Viele junge Leute finden keine Arbeit, weil sie noch nicht gut Deutsch sprechen“, sagt sie. „Bei uns lernen sie beides gleichzeitig.“\n\nAuf der Speisekarte stehen Gerichte aus allen Herkunftsländern. Am beliebtesten ist das Ndolé aus Kamerun. Das Café ist von Dienstag bis Sonntag von 12 bis 20 Uhr geöffnet. Am Montag ist Ruhetag.',
    items: [
      { q: 'Das „Café Miteinander“ …', options: ['gibt es schon viele Jahre.', 'ist seit März geöffnet.', 'liegt im Stadtzentrum.'], answer: 1, why: '« hat im März … eröffnet » : il a ouvert en mars.' },
      { q: 'Die jungen Leute …', options: ['lernen am Vormittag Deutsch.', 'arbeiten den ganzen Tag.', 'haben keinen Unterricht.'], answer: 0, why: '« Jeden Vormittag gibt es zwei Stunden Unterricht ».' },
      { q: 'Maria Hoffmann …', options: ['kommt aus Kamerun.', 'hat früher als Lehrerin gearbeitet.', 'ist Köchin im Café.'], answer: 1, why: '« war früher Lehrerin ».' },
      { q: 'Auf der Speisekarte …', options: ['gibt es nur deutsche Gerichte.', 'ist ein Gericht aus Kamerun sehr beliebt.', 'stehen nur Getränke.'], answer: 1, why: '« Am beliebtesten ist das Ndolé aus Kamerun ».' },
      { q: 'Am Montag …', options: ['ist das Café geschlossen.', 'öffnet das Café um 12 Uhr.', 'gibt es nur Unterricht.'], answer: 0, why: 'Ruhetag = jour de fermeture.' },
    ],
  },
  {
    slug: 'lesen-2',
    module: 'lesen',
    teil: 2,
    title: 'Le panneau d’un grand magasin',
    consigne: 'Lisez le panneau d’orientation. À quel étage allez-vous ? Choisissez a, b ou c. « anderer Stock » veut dire : un autre étage que les deux proposés.',
    minutes: 6,
    text: 'Kaufhaus Becker – Wegweiser\n\nUG (Untergeschoss): Lebensmittel · Getränke · Drogerie\nEG (Erdgeschoss): Taschen · Schmuck · Uhren · Information · Kasse\n1. Stock: Damenmode · Damenschuhe\n2. Stock: Herrenmode · Herrenschuhe · Sportbekleidung und Sportschuhe\n3. Stock: Kinderabteilung · Spielwaren · Schreibwaren\n4. Stock: Elektro · Handys · Computer · Restaurant mit Terrasse',
    items: [
      { q: 'Sie möchten eine Geburtstagskarte und Stifte kaufen.', options: ['EG', '3. Stock', 'anderer Stock'], answer: 1, why: 'Karten et stylos = Schreibwaren, au 3e étage.' },
      { q: 'Sie brauchen ein Ladekabel für Ihr Handy.', options: ['2. Stock', '4. Stock', 'anderer Stock'], answer: 1, why: 'Elektro, Handys : 4e étage.' },
      { q: 'Ihr Mann braucht neue Laufschuhe zum Joggen.', options: ['1. Stock', '2. Stock', 'anderer Stock'], answer: 1, why: 'Sportschuhe : 2e étage.' },
      { q: 'Sie möchten Shampoo und Zahnpasta kaufen.', options: ['UG', 'EG', 'anderer Stock'], answer: 0, why: 'Shampooing et dentifrice = Drogerie, au sous-sol (UG).' },
      { q: 'Sie möchten Ihr Fahrrad reparieren lassen.', options: ['UG', '4. Stock', 'anderer Stock'], answer: 2, why: 'Aucun rayon ne répare les vélos : il faut répondre « anderer Stock ».' },
    ],
  },
  {
    slug: 'lesen-3',
    module: 'lesen',
    teil: 3,
    title: 'Un e-mail d’une amie',
    consigne: 'Lisez l’e-mail, puis choisissez la bonne réponse pour chaque phrase.',
    minutes: 8,
    text: 'Liebe Grace,\n\nvielen Dank für deine Mail! Schön, dass du im Mai nach München kommst. Natürlich kannst du bei uns wohnen. Unser Gästezimmer ist klein, aber es hat ein Bett und einen Schreibtisch.\n\nLeider kann ich dich nicht vom Flughafen abholen, weil ich an dem Tag bis 18 Uhr arbeiten muss. Aber das ist kein Problem: Vom Flughafen fährt die S-Bahn direkt bis zum Ostbahnhof, das dauert ungefähr 40 Minuten. Dort holt dich mein Mann Jonas mit dem Auto ab.\n\nAm Wochenende zeigen wir dir die Stadt. Am Samstag gehen wir auf den Viktualienmarkt, und am Sonntag machen wir einen Ausflug in die Berge, wenn das Wetter schön ist. Bring bitte warme Kleidung mit, in den Bergen ist es im Mai oft noch kalt!\n\nIch freue mich auf dich!\nLiebe Grüße\nSabine',
    items: [
      { q: 'Grace …', options: ['wohnt im Mai im Hotel.', 'kann bei Sabine wohnen.', 'sucht eine Wohnung in München.'], answer: 1, why: '« Natürlich kannst du bei uns wohnen. »' },
      { q: 'Sabine holt Grace nicht ab, weil sie …', options: ['kein Auto hat.', 'arbeiten muss.', 'krank ist.'], answer: 1, why: '« weil ich an dem Tag bis 18 Uhr arbeiten muss ».' },
      { q: 'Wer holt Grace am Ostbahnhof ab?', options: ['Sabine', 'Jonas', 'niemand'], answer: 1, why: '« Dort holt dich mein Mann Jonas mit dem Auto ab. »' },
      { q: 'Am Sonntag …', options: ['gehen sie auf den Markt.', 'machen sie vielleicht einen Ausflug.', 'arbeitet Sabine.'], answer: 1, why: 'L’excursion a lieu « wenn das Wetter schön ist » : seulement s’il fait beau.' },
      { q: 'Grace soll … mitbringen.', options: ['warme Kleidung', 'ein Bett', 'einen Stadtplan'], answer: 0, why: '« Bring bitte warme Kleidung mit ».' },
    ],
  },
  {
    slug: 'lesen-4',
    module: 'lesen',
    teil: 4,
    title: 'Trouver la bonne annonce',
    consigne: 'Lisez les six annonces et les cinq situations. Quelle annonce correspond ? Pour une situation, aucune annonce ne convient : répondez X.',
    minutes: 8,
    ads: [
      'Deutsch lernen am Wochenende!\nIntensivkurse A2–B1, samstags und sonntags 9–15 Uhr.\nSprachschule Dialog',
      'Gebrauchte Fahrräder ab 80 €\nFahrradladen Speiche, Mo–Fr 10–18 Uhr.\nWir reparieren auch Ihr altes Rad!',
      'Suche Babysitter für zwei Kinder (3 und 6 Jahre), dienstags und donnerstags 15–19 Uhr. 12 € pro Stunde.\nFamilie Krause',
      'Restaurant Sonne sucht Küchenhilfe in Teilzeit, auch ohne Erfahrung. Gute Deutschkenntnisse erwünscht.',
      'Online-Deutschkurs am Abend\nMontag und Mittwoch 19–21 Uhr, alle Niveaus.\nKostenlose Probestunde!',
      'Verkaufe Kinderwagen und Kinderbett, kaum gebraucht, zusammen 150 €.',
    ],
    items: [
      { q: 'Ihre Freundin arbeitet am Wochenende und möchte abends von zu Hause Deutsch lernen.', options: ['a', 'b', 'c', 'd', 'e', 'f', 'X'], answer: 4, why: 'e : cours en ligne le soir. a ne va pas, il a lieu le week-end.' },
      { q: 'Sie suchen einen Nebenjob am Nachmittag und mögen Kinder.', options: ['a', 'b', 'c', 'd', 'e', 'f', 'X'], answer: 2, why: 'c : garde d’enfants de 15 h à 19 h.' },
      { q: 'Ihr Fahrrad ist kaputt.', options: ['a', 'b', 'c', 'd', 'e', 'f', 'X'], answer: 1, why: 'b : « Wir reparieren auch Ihr altes Rad! »' },
      { q: 'Sie möchten in einem Restaurant arbeiten, haben aber noch nie in einer Küche gearbeitet.', options: ['a', 'b', 'c', 'd', 'e', 'f', 'X'], answer: 3, why: 'd : « auch ohne Erfahrung ».' },
      { q: 'Sie suchen eine günstige Waschmaschine.', options: ['a', 'b', 'c', 'd', 'e', 'f', 'X'], answer: 6, why: 'Aucune annonce ne vend de machine à laver : X.' },
    ],
  },
  {
    slug: 'horen-1',
    module: 'horen',
    teil: 1,
    title: 'Messages et annonces',
    consigne: 'Écoutez chaque texte (deux fois au maximum) et choisissez la bonne réponse.',
    plays: 2,
    minutes: 6,
    items: [
      { q: 'Wann soll Herr Diallo zum Arzt kommen?', options: ['am Donnerstag', 'am Freitag um 8.30 Uhr', 'am Freitag um 9.30 Uhr'], answer: 1, why: '« am Freitag um halb neun » = vendredi 8 h 30.', script: [
        { v: 'f', text: 'Guten Tag, Herr Diallo, hier ist die Praxis Doktor Seidel. Ihr Termin am Donnerstag muss leider ausfallen, die Ärztin ist krank. Können Sie am Freitag um halb neun kommen? Bitte rufen Sie uns kurz zurück. Vielen Dank.' },
      ] },
      { q: 'Wie ist das Wetter morgen Nachmittag im Süden?', options: ['Es regnet.', 'Die Sonne scheint.', 'Es schneit.'], answer: 1, why: '« am Nachmittag scheint im Süden die Sonne ».', script: [
        { v: 'n', text: 'Und nun das Wetter für morgen: Am Vormittag regnet es im ganzen Land. Am Nachmittag scheint im Süden die Sonne, im Norden bleibt es bewölkt. Die Temperaturen liegen zwischen zwölf und sechzehn Grad.' },
      ] },
      { q: 'Was ist heute billiger?', options: ['Schuhe', 'Winterjacken', 'Hosen'], answer: 1, why: '« alle Winterjacken zum halben Preis ».', script: [
        { v: 'n', text: 'Liebe Kundinnen und Kunden, heute im dritten Stock: alle Winterjacken zum halben Preis. Das Angebot gilt nur bis Samstag.' },
      ] },
      { q: 'Wann treffen sich Julia und Ben?', options: ['um 19 Uhr', 'um 19.30 Uhr', 'um 20 Uhr'], answer: 0, why: '« Wir treffen uns um sieben am Eingang ». 19 h 30, c’est le début du concert.', script: [
        { v: 'm', text: 'Hallo Julia, hier ist Ben. Das Konzert heute Abend beginnt nicht um acht, sondern schon um halb acht. Wir treffen uns also um sieben am Eingang. Bis später!' },
      ] },
      { q: 'Was sollen die Reisenden nach Frankfurt machen?', options: ['auf den ICE warten', 'den Regionalexpress nehmen', 'zur Information gehen'], answer: 1, why: 'Le ICE est supprimé : il faut prendre le Regionalexpress de 10 h 25.', script: [
        { v: 'n', text: 'Information zum ICE 578 nach Frankfurt: Wegen einer Störung fällt der Zug heute aus. Reisende nach Frankfurt nehmen bitte den Regionalexpress um 10 Uhr 25 von Gleis 3.' },
      ] },
    ],
  },
  {
    slug: 'horen-2',
    module: 'horen',
    teil: 2,
    title: 'Une conversation : la semaine de Lena',
    consigne: 'Lisez d’abord les activités a à i. Écoutez ensuite la conversation, une seule fois. Que fait Lena chaque jour ? Choisissez une activité par jour. Chaque lettre ne sert qu’une fois ; quatre activités ne servent pas.',
    plays: 1,
    sharedAudio: true,
    minutes: 5,
    ads: LENA,
    items: [
      { q: 'Montag', options: AI, answer: 6, why: 'g : « Am Montag habe ich meinen Deutschkurs. »', script: [
        { v: 'm', text: 'Lena, wollen wir diese Woche mal zusammen schwimmen gehen?' },
        { v: 'f', text: 'Gern, aber diese Woche ist schwierig. Am Montag habe ich meinen Deutschkurs.' },
        { v: 'm', text: 'Und am Dienstag?' },
        { v: 'f', text: 'Am Dienstag besuche ich meine Oma im Krankenhaus. Und am Mittwoch muss ich lange arbeiten, bis neun Uhr abends.' },
        { v: 'm', text: 'Schade. Und am Donnerstag?' },
        { v: 'f', text: 'Am Donnerstag gehe ich mit meiner Schwester Kleider kaufen. Aber am Freitag habe ich frei. Da können wir schwimmen gehen!' },
        { v: 'm', text: 'Super, dann bis Freitag!' },
      ] },
      { q: 'Dienstag', options: AI, answer: 4, why: 'e : « Am Dienstag besuche ich meine Oma im Krankenhaus. » Elle va à l’hôpital, mais pas chez le médecin (h).' },
      { q: 'Mittwoch', options: AI, answer: 1, why: 'b : « am Mittwoch muss ich lange arbeiten ».' },
      { q: 'Donnerstag', options: AI, answer: 8, why: 'i : « Kleider kaufen » avec sa sœur, elle fait des courses (einkaufen).' },
      { q: 'Freitag', options: AI, answer: 2, why: 'c : « am Freitag habe ich frei. Da können wir schwimmen gehen! »' },
    ],
  },
  {
    slug: 'horen-3',
    module: 'horen',
    teil: 3,
    title: 'Courtes conversations',
    consigne: 'Écoutez chaque conversation une seule fois, comme à l’examen, et choisissez la bonne réponse.',
    plays: 1,
    minutes: 6,
    items: [
      { q: 'Was kauft die Frau?', options: ['Tomaten und Gurken', 'Gurken und Salat', 'nur Tomaten'], answer: 1, why: 'Il n’y a plus de tomates : elle prend les concombres et une salade.', script: [
        { v: 'm', text: 'Guten Tag, was darf es sein?' },
        { v: 'f', text: 'Ich hätte gern ein Kilo Tomaten und zwei Gurken.' },
        { v: 'm', text: 'Tomaten haben wir heute leider nicht mehr.' },
        { v: 'f', text: 'Dann nehme ich nur die Gurken und noch einen Salat.' },
      ] },
      { q: 'Wie fährt der Mann normalerweise zur Arbeit?', options: ['mit dem Auto', 'mit dem Fahrrad', 'mit dem Bus'], answer: 1, why: 'Il prend le vélo ; le bus seulement en hiver, la voiture c’est sa femme.', script: [
        { v: 'f', text: 'Fährst du eigentlich mit dem Auto zur Arbeit?' },
        { v: 'm', text: 'Nein, das Auto nimmt meine Frau. Ich fahre mit dem Fahrrad. Nur im Winter nehme ich den Bus.' },
      ] },
      { q: 'Wo ist das Handy?', options: ['auf dem Tisch', 'im Bad', 'in der Küche'], answer: 1, why: '« es liegt im Bad, neben dem Spiegel ».', script: [
        { v: 'm', text: 'Hast du mein Handy gesehen? Auf dem Tisch ist es nicht.' },
        { v: 'f', text: 'Ich glaube, es liegt im Bad, neben dem Spiegel.' },
      ] },
      { q: 'Wie viel bezahlt die Frau pro Nacht?', options: ['60 Euro', '65 Euro', '75 Euro'], answer: 0, why: 'Elle prend la chambre sans petit-déjeuner : 60 €.', script: [
        { v: 'f', text: 'Guten Abend. Was kostet ein Einzelzimmer?' },
        { v: 'm', text: 'Sechzig Euro pro Nacht. Mit Frühstück sind es fünfundsiebzig Euro.' },
        { v: 'f', text: 'Ohne Frühstück, bitte.' },
      ] },
      { q: 'Was ist das Problem?', options: ['Die Heizung ist kaputt.', 'Es gibt kein Wasser.', 'Das Fenster ist kaputt.'], answer: 0, why: '« meine Heizung funktioniert nicht » : le chauffage ne marche pas.', script: [
        { v: 'm', text: 'Entschuldigung, Frau Wagner, meine Heizung funktioniert nicht.' },
        { v: 'f', text: 'Oh, das tut mir leid. Ich schicke heute Nachmittag den Hausmeister zu Ihnen.' },
      ] },
    ],
  },
  {
    slug: 'horen-4',
    module: 'horen',
    teil: 4,
    title: 'Une interview à la radio',
    consigne: 'Écoutez l’interview (deux fois au maximum). Les phrases sont-elles justes ? Répondez Ja ou Nein.',
    plays: 2,
    sharedAudio: true,
    minutes: 6,
    items: [
      { q: 'Herr Fotso wohnt seit zwei Jahren in Leipzig.', options: JN, answer: 0, why: '« Seit zwei Jahren. »', script: [
        { v: 'n', text: 'Herzlich willkommen zu unserer Sendung „Neu in der Stadt“. Heute ist Herr Fotso bei uns. Herr Fotso, seit wann wohnen Sie in Leipzig?' },
        { v: 'm', text: 'Seit zwei Jahren. Ich bin aus Kamerun gekommen, um hier eine Ausbildung als Elektriker zu machen.' },
        { v: 'n', text: 'Und wie war der Anfang für Sie?' },
        { v: 'm', text: 'Am Anfang war es schwer. Ich habe nicht viel verstanden, weil die Leute sehr schnell sprechen. Aber meine Kollegen haben mir viel geholfen.' },
        { v: 'n', text: 'Was machen Sie in Ihrer Freizeit?' },
        { v: 'm', text: 'Ich spiele in einem Fußballverein. Dort habe ich viele Freunde gefunden. Und am Sonntag koche ich oft für meine Freunde, natürlich kamerunisch.' },
        { v: 'n', text: 'Möchten Sie in Deutschland bleiben?' },
        { v: 'm', text: 'Ja, nach der Ausbildung möchte ich hier arbeiten. Aber im Sommer fliege ich zuerst nach Hause und besuche meine Familie.' },
      ] },
      { q: 'Er macht eine Ausbildung als Koch.', options: JN, answer: 1, why: 'Il fait une formation d’électricien (Elektriker) ; il cuisine seulement pour ses amis.' },
      { q: 'Am Anfang hat er alles gut verstanden.', options: JN, answer: 1, why: '« Ich habe nicht viel verstanden ».' },
      { q: 'Im Fußballverein hat er Freunde gefunden.', options: JN, answer: 0, why: '« Dort habe ich viele Freunde gefunden. »' },
      { q: 'Nach der Ausbildung möchte er in Kamerun arbeiten.', options: JN, answer: 1, why: 'Il veut travailler en Allemagne ; il ira seulement au Cameroun en été pour voir sa famille.' },
    ],
  },
  {
    slug: 'schreiben-1',
    module: 'schreiben',
    teil: 1,
    title: 'Écrire un SMS à un ami',
    consigne: 'Vous êtes dans le bus. Vous avez rendez-vous avec votre ami Felix au cinéma à 20 heures, mais vous serez en retard. Écrivez-lui un SMS.',
    minutes: 10,
    writing: {
      words: '20 à 30 mots',
      points: [
        'Excusez-vous et dites pourquoi vous êtes en retard.',
        'Dites quand vous arrivez.',
        'Demandez-lui d’acheter déjà les billets.',
      ],
      model: 'Hallo Felix,\nes tut mir leid, mein Bus hat Verspätung. Ich komme erst um Viertel nach acht. Kannst du schon die Karten kaufen?\nBis gleich!\nAmadou',
    },
  },
  {
    slug: 'schreiben-2',
    module: 'schreiben',
    teil: 2,
    title: 'Écrire un e-mail formel',
    consigne: 'Votre professeure d’allemand, Frau Lange, organise une visite au musée samedi avec le cours. Vous ne pouvez pas venir. Écrivez-lui un e-mail.',
    minutes: 15,
    writing: {
      words: '30 à 40 mots',
      points: [
        'Remerciez-la pour l’invitation.',
        'Excusez-vous et expliquez pourquoi vous ne pouvez pas venir.',
        'Demandez s’il y aura bientôt une autre sortie.',
      ],
      model: 'Sehr geehrte Frau Lange,\nvielen Dank für die Einladung zum Museumsbesuch am Samstag. Leider kann ich nicht kommen, weil mein Bruder an diesem Tag heiratet. Gibt es vielleicht bald noch einen Ausflug? Ich komme sehr gern mit.\nMit freundlichen Grüßen\nAmadou Bello',
    },
  },
];
