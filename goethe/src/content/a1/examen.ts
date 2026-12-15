/*
 * A1 mock exam (Start Deutsch 1): a complete, unseen exam in the official format.
 * Hören 15 items, Lesen 15 items, Schreiben form + short message, Sprechen 3 parts.
 */

import type { Examen } from '../examen';

const RF = ['Richtig', 'Falsch'];

export const A1_EXAMEN: Examen = {
  modules: [
    {
      key: 'horen',
      minutes: 20,
      parts: [
        {
          slug: 'horen-1', module: 'horen', teil: 1, title: 'Courtes conversations', minutes: 8, plays: 2,
          consigne: 'Vous entendez six courtes conversations, chacune deux fois. Choisissez la bonne réponse a, b ou c.',
          items: [
            { q: 'Wie viel kosten die Bananen?', options: ['1,19 €', '1,90 €', '9,10 €'], answer: 1, why: '« einen Euro neunzig » = 1,90 €.', script: [
              { v: 'm', text: 'Entschuldigung, was kosten die Bananen?' },
              { v: 'f', text: 'Ein Kilo kostet einen Euro neunzig.' },
              { v: 'm', text: 'Gut, dann nehme ich ein Kilo.' },
            ] },
            { q: 'Wohin fährt die Frau am Wochenende?', options: ['nach Hamburg', 'nach München', 'nach Berlin'], answer: 2, why: 'Elle ne va pas à Hambourg cette fois : elle va voir sa sœur à Berlin.', script: [
              { v: 'm', text: 'Fährst du am Wochenende wieder nach Hamburg?' },
              { v: 'f', text: 'Nein, diesmal nicht. Ich besuche meine Schwester in Berlin.' },
            ] },
            { q: 'Wann beginnt der Film?', options: ['um 19.15 Uhr', 'um 19.45 Uhr', 'um 20.15 Uhr'], answer: 2, why: '« Viertel nach acht » = 20 h 15.', script: [
              { v: 'f', text: 'Wann fängt der Film an? Um halb acht?' },
              { v: 'm', text: 'Nein, erst um Viertel nach acht. Wir haben noch Zeit.' },
            ] },
            { q: 'Was möchte der Mann trinken?', options: ['einen Kaffee', 'einen Tee', 'ein Wasser'], answer: 1, why: 'Il ne boit pas de café le soir : il prend un thé.', script: [
              { v: 'f', text: 'Möchten Sie einen Kaffee?' },
              { v: 'm', text: 'Nein danke, am Abend trinke ich keinen Kaffee. Haben Sie einen Tee?' },
              { v: 'f', text: 'Ja, natürlich.' },
            ] },
            { q: 'Wo wohnt Frau Ngo?', options: ['im zweiten Stock', 'im dritten Stock', 'im Erdgeschoss'], answer: 1, why: '« im dritten Stock » : au troisième étage.', script: [
              { v: 'm', text: 'Guten Tag, ich habe ein Paket für Frau Ngo. Wohnt sie im zweiten Stock?' },
              { v: 'f', text: 'Nein, Frau Ngo wohnt im dritten Stock. Ich bin ihre Nachbarin.' },
            ] },
            { q: 'Welche Hausnummer hat die Apotheke?', options: ['16', '60', '66'], answer: 0, why: '« Nummer sechzehn » = 16, pas sechzig (60).', script: [
              { v: 'f', text: 'Wo ist hier die Apotheke, bitte?' },
              { v: 'm', text: 'In der Goethestraße, Nummer sechzehn. Neben der Bank.' },
            ] },
          ],
        },
        {
          slug: 'horen-2', module: 'horen', teil: 2, title: 'Annonces', minutes: 4, plays: 1,
          consigne: 'Vous entendez quatre annonces, une seule fois chacune. Les phrases sont-elles justes (richtig) ou fausses (falsch) ?',
          items: [
            { q: 'Der Zug nach Frankfurt hat Verspätung.', options: RF, answer: 0, why: 'Il a environ dix minutes de retard.', script: [
              { v: 'n', text: 'Achtung an Gleis drei: Der Regionalexpress nach Frankfurt hat heute etwa zehn Minuten Verspätung.' },
            ] },
            { q: 'Im Kaufhaus gibt es heute billige Schuhe.', options: RF, answer: 1, why: 'L’offre du jour concerne les vestes au deuxième étage, pas les chaussures.', script: [
              { v: 'n', text: 'Liebe Kundinnen und Kunden, heute im zweiten Stock: alle Jacken zum halben Preis!' },
            ] },
            { q: 'Die Fluggäste nach Paris sollen zu Ausgang B 12 gehen.', options: RF, answer: 0, why: '« bitte sofort zum Ausgang B zwölf ».', script: [
              { v: 'n', text: 'Letzter Aufruf für die Passagiere des Fluges LH 2230 nach Paris. Bitte kommen Sie sofort zum Ausgang B zwölf.' },
            ] },
            { q: 'Das Schwimmbad ist heute bis 20 Uhr geöffnet.', options: RF, answer: 1, why: 'Aujourd’hui, la piscine ferme exceptionnellement à 18 h.', script: [
              { v: 'n', text: 'Liebe Badegäste, heute schließt unser Schwimmbad schon um achtzehn Uhr. Morgen sind wir wieder bis zwanzig Uhr für Sie da.' },
            ] },
          ],
        },
        {
          slug: 'horen-3', module: 'horen', teil: 3, title: 'Messages sur répondeur', minutes: 8, plays: 2,
          consigne: 'Vous entendez cinq messages, chacun deux fois. Choisissez la bonne réponse a, b ou c.',
          items: [
            { q: 'Wann soll Herr Diallo kommen?', options: ['am Montag', 'am Dienstag', 'am Mittwoch'], answer: 1, why: '« nicht am Montag, sondern am Dienstag ».', script: [
              { v: 'f', text: 'Guten Tag, Herr Diallo, hier ist die Praxis Doktor Weber. Ihr Termin ist nicht am Montag, sondern am Dienstag um neun Uhr. Auf Wiederhören.' },
            ] },
            { q: 'Was soll Julia kaufen?', options: ['Eier', 'Brot', 'Milch'], answer: 2, why: 'Il y a du pain et des œufs ; il manque du lait.', script: [
              { v: 'm', text: 'Hallo Julia, hier ist Papa. Wir haben noch Brot und Eier, aber keine Milch mehr. Kannst du bitte zwei Liter mitbringen? Danke!' },
            ] },
            { q: 'Wo trifft Lisa ihre Freundin?', options: ['am Bahnhof', 'im Café', 'vor dem Kino'], answer: 0, why: '« am Bahnhof, nicht im Café ».', script: [
              { v: 'f', text: 'Hallo Anna, hier ist Lisa. Treffen wir uns heute um drei am Bahnhof, nicht im Café? Das ist besser für mich. Bis dann!' },
            ] },
            { q: 'Welche Telefonnummer hat das Hotel?', options: ['47 28 19', '47 82 19', '74 28 91'], answer: 0, why: '« siebenundvierzig, achtundzwanzig, neunzehn ».', script: [
              { v: 'm', text: 'Guten Abend, hier ist das Hotel Sonne. Bitte rufen Sie uns zurück. Unsere Nummer ist siebenundvierzig, achtundzwanzig, neunzehn. Vielen Dank.' },
            ] },
            { q: 'Was macht Paul am Samstag?', options: ['Er arbeitet.', 'Er spielt Fußball.', 'Er hat Geburtstag.'], answer: 0, why: '« Am Samstag muss ich leider arbeiten ».', script: [
              { v: 'm', text: 'Hi Sara, hier ist Paul. Danke für die Einladung! Am Samstag muss ich leider arbeiten, aber am Sonntag habe ich Zeit. Ruf mich an!' },
            ] },
          ],
        },
      ],
    },
    {
      key: 'lesen',
      minutes: 25,
      parts: [
        {
          slug: 'lesen-1', module: 'lesen', teil: 1, title: 'Deux courts messages', minutes: 8,
          consigne: 'Lisez les deux textes. Les phrases 1 à 5 sont-elles justes (richtig) ou fausses (falsch) ?',
          text: 'Text 1\nHallo Moritz,\nich bin am Freitag nicht im Büro. Meine Tochter hat Geburtstag und wir fahren zu meinen Eltern nach Stuttgart. Kannst du bitte um 11 Uhr mit Frau Koch telefonieren? Ihre Nummer liegt auf meinem Tisch. Am Montag bin ich wieder da.\nDanke und viele Grüße\nEsther\n\nText 2\nLiebe Mieterinnen und Mieter,\nam Mittwoch, den 12. März, kommt der Techniker. Er kontrolliert die Heizung in allen Wohnungen zwischen 8 und 12 Uhr. Wenn Sie an diesem Tag nicht zu Hause sind, geben Sie Ihren Schlüssel bitte bis Dienstag bei Herrn Yilmaz im Erdgeschoss ab.\nIhre Hausverwaltung',
          items: [
            { q: 'Esther arbeitet am Freitag nicht.', options: RF, answer: 0, why: '« ich bin am Freitag nicht im Büro ».' },
            { q: 'Esther fährt mit ihrer Tochter nach Stuttgart.', options: RF, answer: 0, why: '« wir fahren zu meinen Eltern nach Stuttgart ».' },
            { q: 'Moritz soll Frau Koch eine E-Mail schreiben.', options: RF, answer: 1, why: 'Il doit lui téléphoner à 11 h.' },
            { q: 'Der Techniker kommt am Nachmittag.', options: RF, answer: 1, why: 'Entre 8 h et 12 h : le matin.' },
            { q: 'Herr Yilmaz wohnt im Erdgeschoss.', options: RF, answer: 0, why: '« bei Herrn Yilmaz im Erdgeschoss ».' },
          ],
        },
        {
          slug: 'lesen-2', module: 'lesen', teil: 2, title: 'Trouver la bonne information', minutes: 9,
          consigne: 'Lisez les situations 1 à 5 et les deux annonces. Où trouvez-vous l’information : a ou b ?',
          items: [
            { q: 'Sie möchten am Abend schwimmen gehen.', docs: ['Hallenbad Nord\nMo–Fr 6–14 Uhr', 'Freizeitbad Aqualand\ntäglich 10–22 Uhr'], options: ['a', 'b'], answer: 1, why: 'Aqualand ouvre jusqu’à 22 h.' },
            { q: 'Sie suchen eine Wohnung mit Balkon.', docs: ['2-Zimmer-Wohnung, 55 m², Balkon, 650 € warm', '2-Zimmer-Wohnung, 60 m², Garten, 700 € warm'], options: ['a', 'b'], answer: 0, why: 'L’annonce a mentionne un balcon.' },
            { q: 'Sie möchten Ihr Fahrrad reparieren lassen.', docs: ['Radhaus Meyer\nVerkauf und Reparatur', 'Autowerkstatt Klein\nReparatur aller Marken'], options: ['a', 'b'], answer: 0, why: 'Radhaus = magasin de vélos, qui fait aussi les réparations.' },
            { q: 'Sie möchten am Sonntag frühstücken gehen.', docs: ['Café Rosa\nSonntag Frühstücksbuffet 9–13 Uhr', 'Restaurant Adler\nMittagstisch Mo–Sa 12–15 Uhr'], options: ['a', 'b'], answer: 0, why: 'Brunch le dimanche au Café Rosa.' },
            { q: 'Sie möchten Deutsch online lernen.', docs: ['www.deutsch-im-netz.de\nKurse am Computer, A1 bis B1', 'Sprachschule Berlitz\nKurse im Zentrum, Montag bis Freitag'], options: ['a', 'b'], answer: 0, why: 'im Netz / am Computer = en ligne.' },
          ],
        },
        {
          slug: 'lesen-3', module: 'lesen', teil: 3, title: 'Panneaux et affiches', minutes: 8,
          consigne: 'Lisez les textes. Les phrases sont-elles justes (richtig) ou fausses (falsch) ?',
          items: [
            { notice: 'Bürgerbüro\nNeue Öffnungszeiten ab 1. Mai:\nMontag bis Donnerstag 8–16 Uhr\nFreitag 8–12 Uhr', q: 'Am Freitagnachmittag ist das Bürgerbüro geschlossen.', options: RF, answer: 0, why: 'Le vendredi, ouvert seulement jusqu’à 12 h.' },
            { notice: 'Bitte nicht rauchen!\nAuch nicht auf dem Balkon.', q: 'Auf dem Balkon darf man rauchen.', options: RF, answer: 1, why: '« Auch nicht auf dem Balkon » : pas non plus sur le balcon.' },
            { notice: 'Zahnarztpraxis Dr. Sommer\nWir sind umgezogen!\nSie finden uns jetzt in der Bergstraße 4, 2. Stock.', q: 'Die Praxis hat eine neue Adresse.', options: RF, answer: 0, why: 'umgezogen = a déménagé.' },
            { notice: 'Stadtbibliothek\nBücher bitte hier zurückgeben.\nDVDs bitte an der Information.', q: 'DVDs gibt man am Automaten zurück.', options: RF, answer: 1, why: 'Les DVD se rendent à l’accueil (Information).' },
            { notice: 'Kinderflohmarkt\nSamstag, 14 Uhr, im Hof der Grundschule\nEintritt frei!', q: 'Man muss für den Flohmarkt bezahlen.', options: RF, answer: 1, why: 'Eintritt frei = entrée gratuite.' },
          ],
        },
      ],
    },
    {
      key: 'schreiben',
      minutes: 20,
      weights: [5, 10],
      parts: [
        {
          slug: 'schreiben-1', module: 'schreiben', teil: 1, title: 'Remplir un formulaire', minutes: 8,
          consigne: 'Lisez le texte et remplissez les cinq cases du formulaire.',
          text: 'Ihre Freundin Grace Mensah fährt mit ihrem Mann Kofi und ihren zwei Kindern in den Ferien nach München. Sie möchten vom 3. bis zum 10. August im Hotel Isar übernachten. Sie brauchen ein Familienzimmer. Grace wohnt in Accra, in Ghana, und ihre E-Mail-Adresse ist grace.mensah@mail.com. Sie bezahlt mit Kreditkarte.',
          form: {
            intro: 'Hotel Isar – Reservierung\nName: Grace Mensah',
            fields: [
              { label: 'Wohnort, Land', accept: ['Accra, Ghana', 'Accra Ghana'] },
              { label: 'Anzahl der Personen', accept: ['4', 'vier'] },
              { label: 'Ankunft (Datum)', accept: ['3. August', '3.8.', '03.08.', '3.08.', 'am 3. August'] },
              { label: 'Zimmer (Einzel / Doppel / Familie)', accept: ['Familie', 'Familienzimmer'] },
              { label: 'Zahlung (bar / Kreditkarte)', accept: ['Kreditkarte', 'mit Kreditkarte'] },
            ],
          },
        },
        {
          slug: 'schreiben-2', module: 'schreiben', teil: 2, title: 'Écrire un court message', minutes: 12,
          consigne: 'Vous êtes malade et ne pouvez pas aller au cours d’allemand demain. Écrivez à votre professeure, Frau Becker. Écrivez une ou deux phrases pour chaque point, avec une formule d’appel et une formule de fin.',
          writing: {
            words: 'environ 30 mots',
            points: ['Dites pourquoi vous ne venez pas.', 'Demandez les devoirs.', 'Dites quand vous revenez.'],
            model: 'Liebe Frau Becker,\nich kann morgen leider nicht zum Deutschkurs kommen. Ich bin krank und muss zum Arzt gehen. Können Sie mir bitte die Hausaufgaben schicken? Am Montag bin ich wieder da.\nViele Grüße\nAïcha',
          },
        },
      ],
    },
  ],
  sprechen: {
    prep: 0,
    parts: [
      {
        teil: 1, title: 'Se présenter', minutes: 2, points: 3,
        consigne: 'Présentez-vous à l’aide des mots-clés. Ensuite, l’examinateur vous demande d’épeler un mot et de donner un numéro (téléphone ou code postal).',
        cards: ['Name?', 'Alter?', 'Land?', 'Wohnort?', 'Sprachen?', 'Beruf?', 'Hobby?'],
        phrases: ['Ich heiße … / Mein Name ist …', 'Ich bin … Jahre alt.', 'Ich komme aus …', 'Ich wohne in …', 'Ich spreche … und ein bisschen Deutsch.', 'Ich bin … von Beruf.', 'Mein Hobby ist … / In meiner Freizeit …'],
        model: 'Guten Tag! Ich heiße Paul Ndongo. Ich bin 28 Jahre alt. Ich komme aus Kamerun und wohne in Douala. Ich spreche Französisch, Englisch und ein bisschen Deutsch. Ich bin Mechaniker von Beruf. Mein Hobby ist Fußball. Mein Name: N – D – O – N – G – O.',
      },
      {
        teil: 2, title: 'Poser des questions et répondre', minutes: 4, points: 6,
        consigne: 'Thème : « Essen und Trinken ». Tirez une carte (ici : prenez-les dans l’ordre), posez une question à votre partenaire avec le mot de la carte, puis répondez à sa question.',
        cards: ['Thema: Essen und Trinken\nFrühstück', 'Thema: Essen und Trinken\nLieblingsessen', 'Thema: Essen und Trinken\nKaffee', 'Thema: Essen und Trinken\nRestaurant'],
        phrases: ['Was isst du zum Frühstück? – Ich esse Brot und trinke Tee.', 'Was ist dein Lieblingsessen? – Mein Lieblingsessen ist Ndolé.', 'Trinkst du gern Kaffee? – Ja, jeden Morgen.', 'Gehst du oft ins Restaurant? – Nein, nur am Wochenende.'],
      },
      {
        teil: 3, title: 'Formuler une demande', minutes: 4, points: 6,
        consigne: 'Pour chaque carte, formulez une demande ou une prière à votre partenaire, qui y répond. Les cartes montrent un objet ou une action.',
        cards: ['Fenster öffnen', 'Kuli', 'Wasser', 'langsam sprechen', 'Uhrzeit', 'Taxi rufen'],
        phrases: ['Können Sie bitte das Fenster öffnen? – Ja, gern.', 'Hast du einen Kuli für mich? – Ja, hier bitte.', 'Ein Glas Wasser, bitte. – Gern.', 'Können Sie bitte langsam sprechen? – Natürlich.', 'Wie spät ist es, bitte? – Es ist halb drei.', 'Kannst du mir bitte ein Taxi rufen? – Ja, sofort.'],
      },
    ],
  },
};
