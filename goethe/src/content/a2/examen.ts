/*
 * A2 mock exam: a complete, unseen exam in the format of the Goethe-Zertifikat A2.
 * Lesen 20 items, Hören 20 items, Schreiben 2 texts, Sprechen 3 parts.
 */

import type { Examen } from '../examen';

const JN = ['Ja', 'Nein'];
const AF = ['a', 'b', 'c', 'd', 'e', 'f', 'X'];
/** Hören part 2: the gifts to choose from. */
const GIFTS = ['Buch', 'Blumen', 'Konzertkarten', 'Kuchen', 'Pullover', 'Spiel', 'Kaffeemaschine', 'Fotoalbum', 'Gutschein'];
const AI = GIFTS.map((_, i) => String.fromCharCode(97 + i));

export const A2_EXAMEN: Examen = {
  modules: [
    {
      key: 'lesen',
      minutes: 30,
      parts: [
        {
          slug: 'lesen-1', module: 'lesen', teil: 1, title: 'Un article de journal', minutes: 8,
          consigne: 'Lisez l’article, puis choisissez la bonne réponse a, b ou c.',
          text: 'Ein Bus voller Bücher\n\nJeden Dienstag hält ein besonderer Bus vor der Grundschule im Dorf Hellenthal: der Bücherbus. Seit zwölf Jahren fährt er durch die kleinen Orte in der Eifel, denn dort gibt es keine Bibliothek. Im Bus stehen etwa 4.000 Bücher, Zeitschriften und Hörbücher.\n\nFahrerin Monika Brandt kennt fast alle Leserinnen und Leser mit Namen. „Die Kinder warten schon an der Haltestelle, wenn ich komme“, erzählt sie lachend. Am meisten leihen die Kinder Comics aus, die Erwachsenen lieber Krimis und Kochbücher.\n\nDie Ausleihe ist kostenlos. Man braucht nur einen Ausweis, den man direkt im Bus bekommt. Wer ein Buch nicht findet, kann es bestellen: Eine Woche später bringt Frau Brandt es mit.\n\nIm nächsten Jahr bekommt der Bücherbus einen Computer mit Internet. Dann können die Leute im Bus auch E-Mails schreiben oder Formulare ausdrucken.',
          items: [
            { q: 'Der Bücherbus …', options: ['fährt seit zwölf Jahren.', 'kommt jeden Tag.', 'fährt nur in große Städte.'], answer: 0, why: '« Seit zwölf Jahren fährt er durch die kleinen Orte ».' },
            { q: 'In Hellenthal …', options: ['gibt es eine große Bibliothek.', 'gibt es keine Bibliothek.', 'kann man Bücher kaufen.'], answer: 1, why: '« denn dort gibt es keine Bibliothek ».' },
            { q: 'Die Kinder lesen am liebsten …', options: ['Krimis.', 'Kochbücher.', 'Comics.'], answer: 2, why: '« Am meisten leihen die Kinder Comics aus ».' },
            { q: 'Für die Ausleihe …', options: ['muss man bezahlen.', 'braucht man einen Ausweis.', 'muss man in die Stadt fahren.'], answer: 1, why: '« Man braucht nur einen Ausweis ».' },
            { q: 'Nächstes Jahr …', options: ['gibt es im Bus Internet.', 'fährt der Bus nicht mehr.', 'kommt ein zweiter Bus.'], answer: 0, why: '« bekommt der Bücherbus einen Computer mit Internet ».' },
          ],
        },
        {
          slug: 'lesen-2', module: 'lesen', teil: 2, title: 'Le plan d’un centre de santé', minutes: 6,
          consigne: 'Lisez le panneau. Où allez-vous ? Choisissez a, b ou c. « anderes Stockwerk » veut dire : un autre étage que les deux proposés.',
          text: 'Gesundheitszentrum am Park – Wegweiser\n\nEG (Erdgeschoss): Anmeldung · Apotheke · Café\n1. Stock: Dr. Kaya, Allgemeinmedizin · Labor (Blutabnahme)\n2. Stock: Dr. Wolff, Kinderärztin · Dr. Seidel, Frauenärztin\n3. Stock: Zahnarztpraxis Dr. Lorenz · Physiotherapie Bewegt\n4. Stock: Augenarzt Dr. Haas · Optiker',
          items: [
            { q: 'Ihre Tochter hat Fieber.', options: ['1. Stock', '2. Stock', 'anderes Stockwerk'], answer: 1, why: 'Kinderärztin (pédiatre) au 2e étage.' },
            { q: 'Sie brauchen eine neue Brille.', options: ['3. Stock', '4. Stock', 'anderes Stockwerk'], answer: 1, why: 'Optiker au 4e étage.' },
            { q: 'Sie haben Zahnschmerzen.', options: ['EG', '3. Stock', 'anderes Stockwerk'], answer: 1, why: 'Zahnarzt au 3e étage.' },
            { q: 'Sie möchten ein Medikament kaufen.', options: ['EG', '1. Stock', 'anderes Stockwerk'], answer: 0, why: 'La pharmacie est au rez-de-chaussée.' },
            { q: 'Sie möchten Ihren Hund impfen lassen.', options: ['1. Stock', '2. Stock', 'anderes Stockwerk'], answer: 2, why: 'Il n’y a pas de vétérinaire ici : « anderes Stockwerk ».' },
          ],
        },
        {
          slug: 'lesen-3', module: 'lesen', teil: 3, title: 'Un e-mail', minutes: 8,
          consigne: 'Lisez l’e-mail, puis choisissez la bonne réponse a, b ou c.',
          text: 'Liebe Fatou,\n\nendlich habe ich Zeit, dir zu schreiben! Seit drei Wochen mache ich meine Ausbildung als Köchin im Hotel „Seeblick“ in Konstanz. Die Arbeit ist anstrengend, weil ich oft am Abend und am Wochenende arbeiten muss. Aber die Kollegen sind sehr nett, und mein Chef erklärt mir alles ganz genau.\n\nIch wohne in einem kleinen Zimmer im Personalhaus, nur fünf Minuten vom Hotel entfernt. Das ist praktisch, aber ein bisschen laut, weil die Wände dünn sind.\n\nIn meiner Freizeit gehe ich oft am See spazieren. Letzten Sonntag bin ich mit dem Schiff in die Schweiz gefahren – nur eine Stunde! Hast du Lust, mich im Juli zu besuchen? Dann habe ich zwei Wochen Urlaub, und wir können zusammen eine Fahrradtour machen.\n\nSchreib mir bald!\nDeine Mariama',
          items: [
            { q: 'Mariama …', options: ['arbeitet schon drei Jahre im Hotel.', 'lernt im Hotel den Beruf Köchin.', 'sucht eine Ausbildung.'], answer: 1, why: 'Elle fait son apprentissage de cuisinière depuis trois semaines.' },
            { q: 'Die Arbeit ist anstrengend, weil …', options: ['die Kollegen unfreundlich sind.', 'der Chef wenig erklärt.', 'sie oft abends und am Wochenende arbeitet.'], answer: 2, why: '« weil ich oft am Abend und am Wochenende arbeiten muss ».' },
            { q: 'Ihr Zimmer …', options: ['ist weit vom Hotel.', 'ist nicht ruhig.', 'ist sehr groß.'], answer: 1, why: '« ein bisschen laut, weil die Wände dünn sind ».' },
            { q: 'Am letzten Sonntag …', options: ['war Mariama in der Schweiz.', 'hat Mariama gearbeitet.', 'ist Mariama Fahrrad gefahren.'], answer: 0, why: 'Elle a pris le bateau pour la Suisse.' },
            { q: 'Mariama möchte, dass Fatou …', options: ['im Juli kommt.', 'ihr ein Fahrrad leiht.', 'in Konstanz arbeitet.'], answer: 0, why: '« Hast du Lust, mich im Juli zu besuchen? »' },
          ],
        },
        {
          slug: 'lesen-4', module: 'lesen', teil: 4, title: 'Trouver la bonne annonce', minutes: 8,
          consigne: 'Lisez les six annonces et les cinq situations. Quelle annonce correspond ? Chaque annonce ne sert qu’une fois. Pour une situation, aucune annonce ne convient : répondez X.',
          ads: [
            'Nachhilfe in Mathe und Englisch für Schüler der Klassen 5–10. Studentin, 15 € pro Stunde. Tel. 0176 48 22 91',
            'Verkaufe Waschmaschine, 3 Jahre alt, funktioniert sehr gut. 120 €, nur Abholung.',
            'Tanzkurs für Anfänger: Salsa und Afro-Dance, freitags 19–20.30 Uhr, Gemeindezentrum Süd.',
            'Wir suchen Fahrer/innen mit Führerschein für Lieferungen am Wochenende. Pizzeria Napoli.',
            'Kostenlose Beratung für Ausländer: Aufenthalt, Arbeit, Wohnung. Jeden Mittwoch 14–17 Uhr im Rathaus.',
            'Nachmieter gesucht! 1-Zimmer-Wohnung, 32 m², ab 1. Oktober, 420 € warm.',
          ],
          items: [
            { q: 'Ihr Sohn hat Probleme in Mathematik.', options: AF, answer: 0, why: 'a : cours particuliers de maths.' },
            { q: 'Sie möchten am Wochenende Geld verdienen und haben einen Führerschein.', options: AF, answer: 3, why: 'd : livraisons le week-end.' },
            { q: 'Sie haben Fragen zu Ihrem Visum.', options: AF, answer: 4, why: 'e : conseil gratuit sur le séjour (Aufenthalt).' },
            { q: 'Sie suchen eine kleine Wohnung.', options: AF, answer: 5, why: 'f : studio de 32 m².' },
            { q: 'Sie möchten einen gebrauchten Kühlschrank kaufen.', options: AF, answer: 6, why: 'X : on vend une machine à laver, pas un réfrigérateur.' },
          ],
        },
      ],
    },
    {
      key: 'horen',
      minutes: 30,
      parts: [
        {
          slug: 'horen-1', module: 'horen', teil: 1, title: 'Messages et annonces', minutes: 8, plays: 2,
          consigne: 'Vous entendez cinq courts textes, chacun deux fois. Choisissez la bonne réponse a, b ou c.',
          items: [
            { q: 'Wann fährt der nächste Bus?', options: ['um 10.20 Uhr', 'um 10.40 Uhr', 'um 11.20 Uhr'], answer: 1, why: 'Le bus de 10 h 20 est supprimé ; le prochain part à 10 h 40.', script: [
              { v: 'n', text: 'Liebe Fahrgäste, der Bus der Linie 5 um zehn Uhr zwanzig fällt heute leider aus. Der nächste Bus fährt um zehn Uhr vierzig.' },
            ] },
            { q: 'Was soll Frau Okeke mitbringen?', options: ['ihren Pass', 'ein Foto', 'ihre Versichertenkarte'], answer: 2, why: '« Bringen Sie bitte Ihre Versichertenkarte mit » (carte d’assurance maladie).', script: [
              { v: 'f', text: 'Guten Tag, Frau Okeke, hier ist die Praxis Doktor Simon. Ihr Termin ist morgen um halb neun. Bringen Sie bitte Ihre Versichertenkarte mit. Danke.' },
            ] },
            { q: 'Wie wird das Wetter am Wochenende?', options: ['sonnig und warm', 'kalt und Regen', 'Schnee'], answer: 0, why: 'Pluie jusqu’à vendredi, puis soleil et 25 degrés le week-end.', script: [
              { v: 'n', text: 'Und nun das Wetter: Bis Freitag regnet es noch viel. Aber am Wochenende scheint überall die Sonne, bei Temperaturen bis fünfundzwanzig Grad.' },
            ] },
            { q: 'Wohin sollen die Kunden gehen?', options: ['zur Kasse 1', 'zur Kasse 3', 'zur Information'], answer: 1, why: '« Kasse drei ist jetzt geöffnet ».', script: [
              { v: 'n', text: 'Liebe Kundinnen und Kunden, Kasse eins ist jetzt geschlossen. Bitte gehen Sie zu Kasse drei. Vielen Dank.' },
            ] },
            { q: 'Was macht Ali heute Abend?', options: ['Er geht ins Kino.', 'Er hilft Tarek beim Umzug.', 'Er arbeitet.'], answer: 0, why: 'Il ne peut pas aider ce soir car il va au cinéma ; il aidera demain.', script: [
              { v: 'm', text: 'Hallo Tarek, hier ist Ali. Heute Abend kann ich dir leider nicht helfen, ich gehe mit meiner Freundin ins Kino. Aber morgen früh komme ich gern und helfe dir beim Umzug.' },
            ] },
          ],
        },
        {
          slug: 'horen-2', module: 'horen', teil: 2, title: 'Une conversation : les cadeaux', minutes: 6, plays: 1, sharedAudio: true,
          consigne: 'Lisez d’abord les cadeaux a à i. Écoutez ensuite la conversation, une seule fois. Qu’offre-t-on à chaque personne ? Chaque lettre ne sert qu’une fois ; quatre lettres ne servent pas.',
          ads: GIFTS,
          items: [
            { q: 'Mutter', options: AI, answer: 7, why: 'h : un album photo avec les photos des vacances.', script: [
              { v: 'f', text: 'Jan, wir brauchen noch Geschenke für Weihnachten. Was schenken wir Mama?' },
              { v: 'm', text: 'Ich habe eine Idee: ein Fotoalbum mit den Bildern aus unserem Urlaub in Spanien.' },
              { v: 'f', text: 'Super! Und Papa? Bücher hat er schon genug.' },
              { v: 'm', text: 'Er hört doch so gern Jazz. Wir kaufen zwei Konzertkarten für ihn und Mama.' },
              { v: 'f', text: 'Gute Idee. Und für Oma? Sie hat ja immer kalt.' },
              { v: 'm', text: 'Dann stricke ich ihr einen Pullover. Nein, Spaß, wir kaufen einen schönen warmen Pullover.' },
              { v: 'f', text: 'Okay. Und für Tante Rita? Sie trinkt so viel Kaffee, aber ihre Maschine hat sie gerade neu gekauft.' },
              { v: 'm', text: 'Dann schenken wir ihr einen Gutschein für ihr Lieblingscafé.' },
              { v: 'f', text: 'Perfekt. Und der kleine Leo? Er ist jetzt sechs.' },
              { v: 'm', text: 'Ein Spiel! Er spielt doch so gern mit uns.' },
            ] },
            { q: 'Vater', options: AI, answer: 2, why: 'c : des places de concert de jazz.' },
            { q: 'Oma', options: AI, answer: 4, why: 'e : un pull chaud.' },
            { q: 'Tante Rita', options: AI, answer: 8, why: 'i : un bon pour son café préféré. Elle a déjà une nouvelle machine à café (g).' },
            { q: 'Leo', options: AI, answer: 5, why: 'f : un jeu.' },
          ],
        },
        {
          slug: 'horen-3', module: 'horen', teil: 3, title: 'Courtes conversations', minutes: 8, plays: 1,
          consigne: 'Vous entendez cinq courtes conversations, une seule fois chacune. Choisissez la bonne réponse a, b ou c.',
          items: [
            { q: 'Was kauft die Frau?', options: ['eine Hose', 'ein Kleid', 'eine Jacke'], answer: 1, why: 'Le pantalon est trop petit ; elle prend la robe.', script: [
              { v: 'm', text: 'Passt die Hose?' },
              { v: 'f', text: 'Nein, leider zu klein. Aber das Kleid gefällt mir sehr. Das nehme ich.' },
            ] },
            { q: 'Wann ist die Party?', options: ['am Freitag', 'am Samstag', 'am Sonntag'], answer: 1, why: 'La fête est déplacée au samedi.', script: [
              { v: 'f', text: 'Ist deine Party immer noch am Freitag?' },
              { v: 'm', text: 'Nein, ich habe sie auf Samstag verschoben. Am Freitag arbeiten zu viele Freunde.' },
            ] },
            { q: 'Wie kommt der Mann zur Arbeit?', options: ['mit dem Auto', 'mit dem Fahrrad', 'mit der U-Bahn'], answer: 2, why: 'Son vélo est cassé, il prend le métro.', script: [
              { v: 'f', text: 'Fährst du heute mit dem Fahrrad zur Arbeit?' },
              { v: 'm', text: 'Nein, das ist kaputt. Ich nehme die U-Bahn. Ein Auto habe ich ja nicht.' },
            ] },
            { q: 'Wie viel kostet das Zimmer?', options: ['65 €', '75 €', '85 €'], answer: 1, why: '65 € sans petit-déjeuner, 75 € avec ; il le prend avec.', script: [
              { v: 'm', text: 'Was kostet ein Einzelzimmer für eine Nacht?' },
              { v: 'f', text: 'Fünfundsechzig Euro ohne Frühstück, mit Frühstück fünfundsiebzig.' },
              { v: 'm', text: 'Dann bitte mit Frühstück.' },
            ] },
            { q: 'Was ist das Problem?', options: ['Die Heizung ist kaputt.', 'Das Licht funktioniert nicht.', 'Das Fenster ist kaputt.'], answer: 0, why: '« die Heizung funktioniert nicht ».', script: [
              { v: 'f', text: 'Hausmeister Schulz, guten Tag.' },
              { v: 'm', text: 'Guten Tag, hier ist Mensah aus Wohnung 4. Bei uns funktioniert die Heizung nicht. Es ist sehr kalt.' },
              { v: 'f', text: 'Ich komme in einer Stunde vorbei.' },
            ] },
          ],
        },
        {
          slug: 'horen-4', module: 'horen', teil: 4, title: 'Une interview à la radio', minutes: 8, plays: 2, sharedAudio: true,
          consigne: 'Vous entendez une interview deux fois. Les phrases sont-elles justes ? Répondez Ja ou Nein.',
          items: [
            { q: 'Herr Tchamba arbeitet als Krankenpfleger.', options: JN, answer: 0, why: '« Ich bin Krankenpfleger ».', script: [
              { v: 'f', text: 'Herzlich willkommen zu „Menschen in unserer Stadt“. Heute ist Herr Tchamba bei uns. Herr Tchamba, was machen Sie beruflich?' },
              { v: 'm', text: 'Ich bin Krankenpfleger im Sankt-Josef-Krankenhaus. Ich arbeite dort seit drei Jahren, meistens in der Nacht.' },
              { v: 'f', text: 'Und wie sind Sie nach Deutschland gekommen?' },
              { v: 'm', text: 'Ich habe in Kamerun Krankenpflege gelernt. Dann habe ich zwei Jahre lang Deutsch gelernt, in Yaoundé. Das war nicht leicht, aber sehr wichtig.' },
              { v: 'f', text: 'Was machen Sie in Ihrer Freizeit?' },
              { v: 'm', text: 'Ich koche sehr gern, für meine Kollegen und meine Nachbarn. Und am Wochenende spiele ich Basketball in einem Verein.' },
              { v: 'f', text: 'Und was vermissen Sie?' },
              { v: 'm', text: 'Meine Familie natürlich. Und die Sonne! Aber im Sommer fliege ich nach Hause.' },
            ] },
            { q: 'Er arbeitet meistens am Tag.', options: JN, answer: 1, why: '« meistens in der Nacht ».' },
            { q: 'Er hat in Kamerun Deutsch gelernt.', options: JN, answer: 0, why: 'Deux ans d’allemand à Yaoundé.' },
            { q: 'Er spielt am Wochenende Fußball.', options: JN, answer: 1, why: 'Il joue au basket.' },
            { q: 'Im Sommer besucht er seine Familie.', options: JN, answer: 0, why: '« im Sommer fliege ich nach Hause ».' },
          ],
        },
      ],
    },
    {
      key: 'schreiben',
      minutes: 30,
      weights: [10, 15],
      parts: [
        {
          slug: 'schreiben-1', module: 'schreiben', teil: 1, title: 'Un SMS à une amie', minutes: 12,
          consigne: 'Vous deviez aller au marché avec votre amie Clara samedi matin. Écrivez-lui un SMS.',
          writing: {
            words: '20 à 30 mots',
            points: ['Dites que vous ne pouvez pas venir.', 'Expliquez pourquoi.', 'Proposez un autre jour.'],
            model: 'Hallo Clara, leider kann ich am Samstag nicht mit dir zum Markt gehen. Meine Schwester kommt mit dem Zug und ich hole sie ab. Hast du am Sonntag Zeit? Liebe Grüße, Sali',
          },
        },
        {
          slug: 'schreiben-2', module: 'schreiben', teil: 2, title: 'Un e-mail formel', minutes: 18,
          consigne: 'Vous avez vu l’annonce d’un cours de cuisine à l’université populaire (Volkshochschule). Écrivez un e-mail à Frau Schubert.',
          writing: {
            words: '30 à 40 mots',
            points: ['Dites que vous voulez participer au cours.', 'Demandez le prix.', 'Demandez s’il faut apporter quelque chose.'],
            model: 'Sehr geehrte Frau Schubert,\nich habe Ihre Anzeige gelesen und möchte gern am Kochkurs teilnehmen. Wie viel kostet der Kurs? Muss ich etwas mitbringen, zum Beispiel ein Messer oder eine Schürze?\nVielen Dank und freundliche Grüße\nOusmane Diop',
          },
        },
      ],
    },
  ],
  sprechen: {
    prep: 0,
    parts: [
      {
        teil: 1, title: 'Questions sur la personne', minutes: 4, points: 4,
        consigne: 'Avec les quatre cartes, posez quatre questions à votre partenaire et répondez aux siennes.',
        cards: ['Geburtstag?', 'Wohnen?', 'Arbeit / Studium?', 'Lieblingsessen?'],
        phrases: ['Wann hast du Geburtstag? – Am 12. Mai.', 'Wo wohnst du? – In einer kleinen Wohnung in Bonn.', 'Was machst du beruflich? – Ich arbeite als Verkäuferin.', 'Was isst du am liebsten? – Reis mit Hähnchen.'],
      },
      {
        teil: 2, title: 'Parler de soi', minutes: 4, points: 8,
        consigne: 'Parlez de votre « Freizeit » à l’aide des quatre questions de la carte. Ensuite, l’examinateur vous pose une ou deux questions.',
        cards: ['Was machen Sie in Ihrer Freizeit?', 'Mit wem?', 'Wie oft?', 'Was haben Sie letztes Wochenende gemacht?'],
        phrases: ['In meiner Freizeit gehe ich gern …', 'Meistens mit meinen Freunden / meiner Familie.', 'Zweimal pro Woche / jeden Samstag.', 'Letztes Wochenende habe ich … gemacht / bin ich … gegangen.'],
        model: 'In meiner Freizeit spiele ich gern Fußball und ich höre viel Musik. Fußball spiele ich mit meinen Kollegen, zweimal pro Woche, am Dienstag und am Samstag. Letztes Wochenende bin ich mit meiner Familie in den Park gegangen. Wir haben gegrillt und viel gelacht.',
      },
      {
        teil: 3, title: 'Organiser quelque chose ensemble', minutes: 4, points: 8,
        consigne: 'Vous voulez aller ensemble au cinéma samedi. Voici votre agenda. Votre partenaire a un autre agenda. Trouvez une heure où vous êtes libres tous les deux.',
        cards: ['Samstag – Ihr Kalender\n8–10 Uhr: joggen\n10–12 Uhr: einkaufen\n13 Uhr: Mittagessen bei Tante Ama\n15–17 Uhr: frei\n18 Uhr: Fußball im Fernsehen\n20 Uhr: frei'],
        phrases: ['Hast du am Samstag um … Uhr Zeit?', 'Da kann ich leider nicht, da muss ich …', 'Wie wäre es mit … Uhr?', 'Ja, das passt mir gut.', 'Dann treffen wir uns um … vor dem Kino.'],
        model: 'Hast du am Samstagnachmittag Zeit? Um drei Uhr bin ich frei. – Um drei kann ich nicht, da bin ich beim Friseur. Und am Abend? – Um sechs Uhr sehe ich Fußball, aber um acht Uhr habe ich Zeit. – Super, das passt mir auch. Dann treffen wir uns um acht vor dem Kino.',
      },
    ],
  },
};
