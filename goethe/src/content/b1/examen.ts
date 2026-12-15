/*
 * B1 mock exam: a complete, unseen exam in the format of the Goethe-Zertifikat B1.
 * Lesen 30 items (65 min), Hören 30 items (40 min), Schreiben 3 texts (60 min), Sprechen 3 parts.
 */

import type { Examen } from '../examen';

const RF = ['Richtig', 'Falsch'];
const JN = ['Ja', 'Nein'];
const AJ = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'];
const WHO = ['Moderatorin', 'Frau Schäfer', 'Herr Kamga'];

export const B1_EXAMEN: Examen = {
  modules: [
    {
      key: 'lesen',
      minutes: 65,
      parts: [
        {
          slug: 'lesen-1', module: 'lesen', teil: 1, title: 'Un blog', minutes: 10,
          consigne: 'Lisez le texte. Les phrases 1 à 6 sont-elles justes (richtig) ou fausses (falsch) ?',
          text: 'Mein Abenteuer: Ein Jahr Freiwilligendienst\n\nNach dem Abitur wusste ich nicht, was ich studieren sollte. Meine Eltern wollten, dass ich sofort an die Uni gehe, aber ich wollte erst einmal etwas Praktisches machen. So bin ich für ein Jahr als Freiwilliger in ein Seniorenheim in Leipzig gekommen.\n\nAm Anfang war ich ziemlich unsicher. Ich hatte vorher nie mit alten Menschen gearbeitet, und manche Bewohner waren auch nicht besonders freundlich zu mir. Aber nach ein paar Wochen hatte ich mich an die Arbeit gewöhnt. Ich helfe beim Essen, begleite die Bewohner zum Arzt und organisiere Spielenachmittage.\n\nAm meisten Spaß macht mir die Musikgruppe, die ich selbst gegründet habe. Jeden Freitag singen wir alte Lieder, und ich spiele dazu Gitarre. Eine Bewohnerin, Frau Lehmann, ist 94 Jahre alt und kennt alle Texte auswendig!\n\nGeld verdiene ich kaum: Ich bekomme 400 Euro im Monat, aber das Zimmer im Wohnheim ist kostenlos. Für mich war dieses Jahr trotzdem die beste Entscheidung. Jetzt weiß ich, was ich will: Im Herbst beginne ich eine Ausbildung zum Pflegefachmann.',
          items: [
            { q: 'Der Autor ist nach dem Abitur direkt an die Universität gegangen.', options: RF, answer: 1, why: 'Il a d’abord fait un an de service volontaire.' },
            { q: 'Seine Eltern fanden den Freiwilligendienst eine gute Idee.', options: RF, answer: 1, why: 'Ils voulaient qu’il aille tout de suite à l’université.' },
            { q: 'Am Anfang war nicht alles einfach.', options: RF, answer: 0, why: '« Am Anfang war ich ziemlich unsicher ».' },
            { q: 'Der Autor hat die Musikgruppe selbst ins Leben gerufen.', options: RF, answer: 0, why: '« die ich selbst gegründet habe ».' },
            { q: 'Er muss für sein Zimmer bezahlen.', options: RF, answer: 1, why: '« das Zimmer im Wohnheim ist kostenlos ».' },
            { q: 'Er möchte später in der Pflege arbeiten.', options: RF, answer: 0, why: 'Il commence un apprentissage d’infirmier (Pflegefachmann).' },
          ],
        },
        {
          slug: 'lesen-2', module: 'lesen', teil: 2, title: 'Deux articles de presse', minutes: 20,
          consigne: 'Lisez les deux articles et choisissez la bonne réponse a, b ou c.',
          text: 'Text 1 – Mit dem Lastenrad zum Einkaufen\n\nIn Freiburg kann man seit dem Frühjahr kostenlos Lastenräder ausleihen. Die Räder mit einer großen Kiste vorne stehen an zwölf Stationen in der Stadt, zum Beispiel vor Supermärkten und Baumärkten. Reservieren kann man sie über eine App, für maximal drei Stunden. Finanziert wird das Projekt von der Stadt und einigen Geschäften. „Viele Familien haben kein Auto mehr und transportieren damit ihre Einkäufe oder sogar die Kinder“, sagt Projektleiterin Jana Roth. Ein Problem gibt es noch: Am Samstag sind die Räder fast immer ausgebucht. Deshalb sollen im Herbst zwanzig weitere Räder dazukommen.\n\nText 2 – Schüler kochen für die Nachbarschaft\n\nJeden Donnerstag riecht es in der Gesamtschule Nord nach frischem Essen. Dann kochen zwölf Schülerinnen und Schüler der neunten Klasse für ältere Menschen aus dem Viertel. Die Idee hatte die Lehrerin Sabine Arslan: „Viele Senioren leben allein und essen nicht regelmäßig warm.“ Für drei Euro bekommen die Gäste ein Menü mit Suppe, Hauptgericht und Nachtisch. Die Zutaten kommen teilweise aus dem Schulgarten. Das Geld geht in die Klassenkasse, für einen Ausflug am Ende des Schuljahres. Inzwischen kommen jede Woche über dreißig Gäste – so viele, dass man jetzt anmelden muss.',
          items: [
            { q: 'Text 1: Die Lastenräder …', options: ['kosten pro Stunde zwei Euro.', 'kann man kostenlos benutzen.', 'kann man nur am Wochenende ausleihen.'], answer: 1, why: '« kostenlos Lastenräder ausleihen ».' },
            { q: 'Text 1: Man kann ein Rad …', options: ['höchstens drei Stunden behalten.', 'einen ganzen Tag behalten.', 'nur vor dem Rathaus abholen.'], answer: 0, why: '« für maximal drei Stunden ».' },
            { q: 'Text 1: Im Herbst …', options: ['wird das Projekt beendet.', 'gibt es mehr Räder.', 'muss man für die Räder bezahlen.'], answer: 1, why: 'Vingt vélos supplémentaires.' },
            { q: 'Text 2: Die Schüler kochen …', options: ['für ihre Lehrer.', 'für ältere Menschen aus der Umgebung.', 'für ein Restaurant.'], answer: 1, why: '« für ältere Menschen aus dem Viertel ».' },
            { q: 'Text 2: Mit dem Geld …', options: ['kaufen sie neue Töpfe.', 'bezahlen sie einen Klassenausflug.', 'unterstützen sie ein Altenheim.'], answer: 1, why: '« für einen Ausflug am Ende des Schuljahres ».' },
            { q: 'Text 2: Heute muss man sich anmelden, weil …', options: ['so viele Gäste kommen.', 'das Essen teurer geworden ist.', 'die Schule es verlangt.'], answer: 0, why: 'Plus de trente invités par semaine.' },
          ],
        },
        {
          slug: 'lesen-3', module: 'lesen', teil: 3, title: 'Trouver la bonne annonce', minutes: 12,
          consigne: 'Lisez les sept situations et les dix annonces a à j. Quelle annonce correspond ? Chaque annonce ne sert qu’une fois. Pour une situation, aucune annonce ne convient : répondez 0.',
          ads: [
            'Schwimmkurs für Erwachsene ohne Vorkenntnisse – Hallenbad Ost, dienstags 19 Uhr, nur Frauen',
            'Computerkurs 60 plus: E-Mails, Videotelefonie, Online-Banking – langsam und mit Geduld',
            'Stadtführung auf Englisch und Französisch – jeden Samstag 11 Uhr ab Rathaus',
            'Gebrauchte Kindersachen günstig: Kleiderbörse im Familienzentrum, 1. Sonntag im Monat',
            'Hausaufgabenhilfe für Grundschüler – montags bis donnerstags 14–16 Uhr, kostenlos',
            'Erste-Hilfe-Kurs für den Führerschein – Samstag 8–16 Uhr, Rotes Kreuz',
            'Mieterberatung: Probleme mit dem Vermieter? Wir helfen – Mieterverein, Termin nach Vereinbarung',
            'Fotokurs für Smartphone-Nutzer – bessere Bilder in drei Abenden',
            'Theatergruppe sucht Mitspieler/innen – keine Erfahrung nötig, Proben mittwochs',
            'Lebensmittel retten: Foodsharing-Treffpunkt, Abholung Di und Fr 18 Uhr',
          ],
          items: [
            { q: 'Ihr Großvater möchte mit seinen Enkeln in Kanada per Video sprechen.', options: AJ, answer: 1, why: 'b : cours d’informatique pour seniors, avec la visiophonie.' },
            { q: 'Eine Kollegin möchte schwimmen lernen.', options: AJ, answer: 0, why: 'a : cours de natation pour adultes débutantes.' },
            { q: 'Sie brauchen für die Fahrschule einen Kurs.', options: AJ, answer: 5, why: 'f : premiers secours pour le permis.' },
            { q: 'Ihr Vermieter will die Kaution nicht zurückzahlen.', options: AJ, answer: 6, why: 'g : conseil aux locataires.' },
            { q: 'Ihre Tochter (8 Jahre) braucht nachmittags Unterstützung bei den Schulaufgaben.', options: AJ, answer: 4, why: 'e : aide aux devoirs pour l’école primaire.' },
            { q: 'Besuch aus Frankreich möchte die Stadt kennenlernen.', options: AJ, answer: 2, why: 'c : visite guidée en français.' },
            { q: 'Ein Freund sucht einen Tanzkurs.', options: AJ, answer: 10, why: '0 : aucune annonce de danse. Le théâtre (i) n’en est pas une.' },
          ],
        },
        {
          slug: 'lesen-4', module: 'lesen', teil: 4, title: 'Des avis de lecteurs', minutes: 15,
          consigne: 'Dans un magazine, des lecteurs répondent à la question : « Faut-il interdire les téléphones portables à l’école ? » La personne est-elle pour l’interdiction ? Répondez Ja ou Nein.',
          items: [
            { notice: 'Birgit, 45: Als Lehrerin sehe ich jeden Tag, wie die Schüler in den Pausen nur auf ihre Handys schauen. Sie reden kaum noch miteinander. Ein Verbot würde allen guttun.', q: 'Ist Birgit für ein Handyverbot?', options: JN, answer: 0, why: '« Ein Verbot würde allen guttun ».' },
            { notice: 'Yannick, 16: Ich brauche mein Handy für den Schulweg. Wenn der Bus ausfällt, muss ich meine Eltern anrufen können. Außerdem nutzen wir es im Unterricht für Recherchen.', q: 'Ist Yannick für ein Handyverbot?', options: JN, answer: 1, why: 'Il en a besoin pour le trajet et en classe.' },
            { notice: 'Ömer, 52: Mein Sohn war früher immer müde und hatte schlechte Noten. Seit seine Schule die Handys verbietet, konzentriert er sich viel besser. Ich kann das nur empfehlen.', q: 'Ist Ömer für ein Handyverbot?', options: JN, answer: 0, why: 'Il recommande l’interdiction.' },
            { notice: 'Lea, 38: Verbieten bringt nichts. Die Kinder müssen lernen, vernünftig mit dem Smartphone umzugehen. Das ist die Aufgabe der Schule und der Eltern.', q: 'Ist Lea für ein Handyverbot?', options: JN, answer: 1, why: '« Verbieten bringt nichts ».' },
            { notice: 'Hans, 70: Zu meiner Zeit gab es keine Handys, und wir haben trotzdem viel gelernt. In der Schule sollen die Kinder lernen und nicht spielen. Also: Handys weg!', q: 'Ist Hans für ein Handyverbot?', options: JN, answer: 0, why: '« Handys weg! »' },
            { notice: 'Aminata, 41: Ein generelles Verbot ist übertrieben. Aber im Unterricht sollten die Handys ausgeschaltet in der Tasche bleiben. In der Pause kann jeder selbst entscheiden.', q: 'Ist Aminata für ein Handyverbot?', options: JN, answer: 1, why: 'Elle refuse l’interdiction générale.' },
            { notice: 'Florian, 29: Cybermobbing ist an vielen Schulen ein großes Problem. Wenn die Handys während der Schulzeit im Schließfach bleiben, passiert das wenigstens dort nicht.', q: 'Ist Florian für ein Handyverbot?', options: JN, answer: 0, why: 'Il veut les téléphones au casier pendant l’école.' },
          ],
        },
        {
          slug: 'lesen-5', module: 'lesen', teil: 5, title: 'Un règlement', minutes: 8,
          consigne: 'Lisez le règlement de la résidence étudiante et choisissez la bonne réponse a, b ou c.',
          text: 'Studentenwohnheim Lindenhof – Hausordnung\n\n1. Ruhezeiten: Von 22 bis 7 Uhr und sonntags ganztägig ist auf Ruhe zu achten. Partys in den Gemeinschaftsräumen müssen eine Woche vorher beim Hausmeister angemeldet werden und enden spätestens um 24 Uhr.\n2. Gäste: Besucher dürfen höchstens drei Nächte hintereinander im Wohnheim übernachten. Längere Besuche sind nur mit Erlaubnis der Verwaltung möglich.\n3. Küche: Jede Etage teilt sich eine Küche. Geschirr ist sofort nach Benutzung zu spülen. Lebensmittel im Kühlschrank müssen mit Namen beschriftet sein.\n4. Müll: Der Müll wird getrennt. Die Container befinden sich im Hof. Sperrmüll darf nicht im Keller abgestellt werden.',
          items: [
            { q: 'Eine Party im Gemeinschaftsraum …', options: ['ist verboten.', 'muss vorher angemeldet werden.', 'darf bis 2 Uhr dauern.'], answer: 1, why: 'Une semaine à l’avance chez le concierge, fin à minuit.' },
            { q: 'Ein Freund möchte eine Woche bei Ihnen schlafen. Dafür …', options: ['brauchen Sie eine Erlaubnis.', 'müssen Sie bezahlen.', 'gibt es keine Regel.'], answer: 0, why: 'Plus de trois nuits : autorisation de l’administration.' },
            { q: 'In der Küche …', options: ['darf man nur bis 22 Uhr kochen.', 'soll man sein Essen im Kühlschrank beschriften.', 'spült der Hausmeister das Geschirr.'], answer: 1, why: '« mit Namen beschriftet ».' },
            { q: 'Alte Möbel …', options: ['darf man in den Keller stellen.', 'darf man nicht im Keller abstellen.', 'stellt man in den Hof.'], answer: 1, why: 'Sperrmüll (encombrants) interdit à la cave.' },
          ],
        },
      ],
    },
    {
      key: 'horen',
      minutes: 40,
      parts: [
        {
          slug: 'horen-1', module: 'horen', teil: 1, title: 'Messages et annonces', minutes: 12, plays: 2,
          consigne: 'Vous entendez cinq textes courts, deux fois chacun. Pour chaque texte, répondez à deux questions : richtig / falsch, puis a, b ou c.',
          items: [
            { q: 'Herr Sommer hat sein Auto in die Werkstatt gebracht.', options: RF, answer: 0, why: 'Le garage l’appelle au sujet de sa voiture.', script: [
              { v: 'm', text: 'Guten Tag, Herr Sommer, hier ist die Autowerkstatt Becker. Ihr Wagen ist fertig, aber wir mussten auch die Bremsen erneuern. Die Reparatur kostet deshalb 380 Euro statt 250. Sie können das Auto heute bis 18 Uhr abholen.' },
            ] },
            { q: 'Warum ist die Reparatur teurer?', options: ['Die Bremsen wurden auch repariert.', 'Das Auto war länger in der Werkstatt.', 'Die Ersatzteile waren teuer.'], answer: 0, why: '« wir mussten auch die Bremsen erneuern ».', sameAudio: true },
            { q: 'Die Durchsage richtet sich an Autofahrer.', options: RF, answer: 0, why: 'Message radio sur la circulation.', script: [
              { v: 'n', text: 'Und hier die Verkehrsmeldungen: Auf der A3 zwischen Köln und Frankfurt gibt es nach einem Unfall fünf Kilometer Stau. Fahren Sie bitte ab Limburg über die Bundesstraße. Die Polizei rechnet mit Wartezeiten von einer Stunde.' },
            ] },
            { q: 'Was empfiehlt die Polizei?', options: ['zu warten', 'eine andere Straße zu nehmen', 'mit dem Zug zu fahren'], answer: 1, why: '« Fahren Sie bitte ab Limburg über die Bundesstraße ».', sameAudio: true },
            { q: 'Clara hat ein Konzert verpasst.', options: RF, answer: 1, why: 'Elle a des billets et invite son amie.', script: [
              { v: 'f', text: 'Hallo Mira, hier ist Clara. Stell dir vor, ich habe zwei Karten für das Konzert am Freitag gewonnen! Hast du Lust mitzukommen? Das Konzert beginnt um acht, wir könnten vorher zusammen essen. Ruf mich an!' },
            ] },
            { q: 'Was schlägt Clara vor?', options: ['vor dem Konzert essen zu gehen', 'mit dem Fahrrad zu fahren', 'die Karten zu verkaufen'], answer: 0, why: '« wir könnten vorher zusammen essen ».', sameAudio: true },
            { q: 'Im Kaufhaus gibt es heute eine Modenschau.', options: RF, answer: 1, why: 'Il s’agit d’une dégustation de café.', script: [
              { v: 'n', text: 'Liebe Kundinnen und Kunden, heute stellen wir im Erdgeschoss neue Kaffeesorten aus Äthiopien und Kolumbien vor. Probieren Sie kostenlos! Und wer heute eine Kaffeemaschine kauft, bekommt ein Paket Kaffee gratis dazu.' },
            ] },
            { q: 'Was bekommt man beim Kauf einer Kaffeemaschine?', options: ['eine Tasse', 'Kaffee gratis', 'zehn Prozent Rabatt'], answer: 1, why: '« ein Paket Kaffee gratis ».', sameAudio: true },
            { q: 'Herr Mbappe soll einen neuen Termin vereinbaren.', options: RF, answer: 0, why: '« Bitte vereinbaren Sie einen neuen Termin ».', script: [
              { v: 'f', text: 'Guten Morgen, Herr Mbappe, hier ist das Bürgeramt. Für Ihren neuen Reisepass fehlt noch ein aktuelles Foto. Bitte vereinbaren Sie einen neuen Termin online und bringen Sie das Foto mit. Ihr alter Pass ist noch bis Juni gültig.' },
            ] },
            { q: 'Was fehlt für den Reisepass?', options: ['ein Foto', 'die Geburtsurkunde', 'die Gebühr'], answer: 0, why: '« fehlt noch ein aktuelles Foto ».', sameAudio: true },
          ],
        },
        {
          slug: 'horen-2', module: 'horen', teil: 2, title: 'Une visite guidée', minutes: 8, plays: 1, sharedAudio: true,
          consigne: 'Vous participez à une visite guidée d’une entreprise. Vous entendez le texte une seule fois. Choisissez la bonne réponse a, b ou c.',
          items: [
            { q: 'Die Firma produziert …', options: ['Schokolade.', 'Spielzeug.', 'Möbel.'], answer: 0, why: 'Une chocolaterie.', script: [
              { v: 'f', text: 'Herzlich willkommen in der Schokoladenfabrik Sommerfeld! Mein Name ist Petra Hahn, und ich zeige Ihnen heute, wie unsere Schokolade entsteht. Die Firma wurde 1925 gegründet und ist bis heute ein Familienunternehmen. Wir beginnen im Lager. Hier kommen die Kakaobohnen an, vor allem aus Ghana und Ecuador. Danach gehen wir in die Produktion. Bitte setzen Sie dort die Haube auf, die Sie am Eingang bekommen haben, und fotografieren Sie nicht. Am Ende der Führung kommen wir in unseren Laden. Dort dürfen Sie alle Sorten probieren, und mit Ihrer Eintrittskarte bekommen Sie zehn Prozent Rabatt. Die Führung dauert ungefähr neunzig Minuten. Wenn Sie zwischendurch Fragen haben, sprechen Sie mich einfach an.' },
            ] },
            { q: 'Die Kakaobohnen kommen …', options: ['nur aus Europa.', 'vor allem aus Ghana und Ecuador.', 'aus der eigenen Plantage.'], answer: 1, why: '« vor allem aus Ghana und Ecuador ».' },
            { q: 'In der Produktion …', options: ['darf man fotografieren.', 'muss man eine Haube tragen.', 'darf man probieren.'], answer: 1, why: '« setzen Sie dort die Haube auf ».' },
            { q: 'Im Laden bekommt man …', options: ['eine kostenlose Tafel.', 'zehn Prozent Rabatt.', 'einen Gutschein.'], answer: 1, why: 'Avec le billet d’entrée.' },
            { q: 'Die Führung dauert …', options: ['etwa eine Stunde.', 'etwa anderthalb Stunden.', 'etwa zwei Stunden.'], answer: 1, why: '90 minutes = une heure et demie.' },
          ],
        },
        {
          slug: 'horen-3', module: 'horen', teil: 3, title: 'Une conversation', minutes: 8, plays: 1, sharedAudio: true,
          consigne: 'Vous êtes à un arrêt de bus et vous entendez une conversation. Vous entendez le texte une seule fois. Les phrases sont-elles justes (richtig) ou fausses (falsch) ?',
          items: [
            { q: 'Esra und Malte kennen sich von der Arbeit.', options: RF, answer: 1, why: 'Ils se connaissent du cours de yoga.', script: [
              { v: 'f', text: 'Malte? Hallo! Dich habe ich ja lange nicht mehr beim Yoga gesehen.' },
              { v: 'm', text: 'Hallo Esra! Ja, ich habe im Moment keine Zeit. Ich bin umgezogen, und die neue Wohnung braucht viel Arbeit.' },
              { v: 'f', text: 'Ach, wohin bist du denn gezogen?' },
              { v: 'm', text: 'In die Altstadt, direkt am Markt. Die Wohnung ist schön groß, aber die Küche ist sehr alt. Ich baue gerade eine neue ein, mit meinem Bruder.' },
              { v: 'f', text: 'Selbst? Respekt! Und wie kommst du jetzt zur Arbeit?' },
              { v: 'm', text: 'Mit dem Bus, wie du siehst. Früher bin ich mit dem Auto gefahren, aber das habe ich verkauft. In der Altstadt findet man sowieso nie einen Parkplatz.' },
              { v: 'f', text: 'Und kommst du bald wieder zum Yoga?' },
              { v: 'm', text: 'Ab nächstem Monat bestimmt. Aber dann nehme ich den Kurs am Dienstag, nicht mehr am Montag.' },
              { v: 'f', text: 'Wie schade, ich gehe immer montags. Aber wir könnten mal zusammen einen Kaffee trinken, wenn deine Küche fertig ist!' },
              { v: 'm', text: 'Gern, du bist die erste Besucherin!' },
            ] },
            { q: 'Malte war in letzter Zeit nicht beim Yoga.', options: RF, answer: 0, why: '« Dich habe ich lange nicht mehr beim Yoga gesehen ».' },
            { q: 'Maltes neue Wohnung ist klein.', options: RF, answer: 1, why: '« schön groß ».' },
            { q: 'Malte baut die Küche mit seinem Bruder ein.', options: RF, answer: 0, why: '« mit meinem Bruder ».' },
            { q: 'Malte fährt jetzt mit dem Auto zur Arbeit.', options: RF, answer: 1, why: 'Il a vendu sa voiture et prend le bus.' },
            { q: 'Malte möchte in Zukunft am Dienstag zum Yoga gehen.', options: RF, answer: 0, why: '« dann nehme ich den Kurs am Dienstag ».' },
            { q: 'Esra möchte Malte in seiner neuen Wohnung besuchen.', options: RF, answer: 0, why: 'Elle propose un café quand la cuisine sera finie.' },
          ],
        },
        {
          slug: 'horen-4', module: 'horen', teil: 4, title: 'Une discussion à la radio', minutes: 12, plays: 2, sharedAudio: true,
          consigne: 'La modératrice discute avec Frau Schäfer et Herr Kamga du thème « Faut-il acheter des vêtements d’occasion ? ». Vous entendez la discussion deux fois. Qui dit quoi ?',
          items: [
            { q: 'Viele Menschen kaufen heute mehr Kleidung als früher.', options: WHO, answer: 0, why: 'La modératrice introduit le thème avec ce chiffre.', script: [
              { v: 'n', text: 'Willkommen bei „Thema am Abend“. Heute kaufen die Deutschen im Durchschnitt doppelt so viele Kleidungsstücke wie vor zwanzig Jahren. Gleichzeitig werden Secondhand-Läden immer beliebter. Bei mir sind Frau Schäfer, die einen Secondhand-Laden hat, und Herr Kamga, Student und Modeblogger. Frau Schäfer, warum sollte man gebrauchte Kleidung kaufen?' },
              { v: 'f', text: 'Ganz einfach: weil es gut für die Umwelt ist. Für ein einziges T-Shirt braucht man über zweitausend Liter Wasser. Wenn wir Kleidung länger tragen, sparen wir enorm viele Ressourcen.' },
              { v: 'n', text: 'Herr Kamga, Sie sind Modeblogger. Kaufen Sie auch Secondhand?' },
              { v: 'm', text: 'Ja, fast nur noch. Ehrlich gesagt aber nicht wegen der Umwelt, sondern wegen des Geldes. Als Student habe ich nicht viel, und im Secondhand-Laden finde ich Markenkleidung für ein Drittel des Preises.' },
              { v: 'f', text: 'Das ist ja auch ein guter Grund. Viele junge Leute kommen deshalb zu uns.' },
              { v: 'n', text: 'Gibt es auch Nachteile?' },
              { v: 'm', text: 'Man braucht Zeit. Man findet nicht sofort das, was man sucht, und nicht jede Größe ist da. Online geht es schneller, auf Apps zum Beispiel.' },
              { v: 'f', text: 'Da muss ich widersprechen. Bei uns kann man die Sachen anprobieren. Online bestellt man oft und schickt dann wieder zurück, und die vielen Pakete sind auch schlecht für die Umwelt.' },
              { v: 'n', text: 'Zum Schluss: Was raten Sie unseren Hörern?' },
              { v: 'm', text: 'Probieren Sie es einfach aus! Man kann auch Kleidertauschpartys mit Freunden machen. Das macht Spaß und kostet gar nichts.' },
              { v: 'f', text: 'Und bevor Sie etwas Neues kaufen, fragen Sie sich: Brauche ich das wirklich?' },
            ] },
            { q: 'Gebrauchte Kleidung schont die Umwelt.', options: WHO, answer: 1, why: 'Frau Schäfer : l’eau nécessaire pour un T-shirt.' },
            { q: 'Ich kaufe Secondhand vor allem, um Geld zu sparen.', options: WHO, answer: 2, why: 'Herr Kamga : « wegen des Geldes ».' },
            { q: 'Viele junge Kunden kommen wegen der günstigen Preise.', options: WHO, answer: 1, why: 'Frau Schäfer : « Viele junge Leute kommen deshalb zu uns ».' },
            { q: 'Secondhand einkaufen dauert manchmal lange.', options: WHO, answer: 2, why: 'Herr Kamga : « Man braucht Zeit ».' },
            { q: 'Online-Bestellungen haben auch Nachteile für die Umwelt.', options: WHO, answer: 1, why: 'Frau Schäfer : les colis et les retours.' },
            { q: 'Man kann Kleidung auch mit Freunden tauschen.', options: WHO, answer: 2, why: 'Herr Kamga : soirées d’échange de vêtements.' },
            { q: 'Vor jedem Kauf sollte man überlegen, ob man das Kleidungsstück braucht.', options: WHO, answer: 1, why: 'Frau Schäfer : « Brauche ich das wirklich? »' },
          ],
        },
      ],
    },
    {
      key: 'schreiben',
      minutes: 60,
      weights: [40, 40, 20],
      parts: [
        {
          slug: 'schreiben-1', module: 'schreiben', teil: 1, title: 'Un e-mail à une amie', minutes: 20,
          consigne: 'Vous avez passé le week-end dernier chez des amis dans une autre ville. Écrivez un e-mail à votre amie Nora, qui n’a pas pu venir.',
          writing: {
            words: 'environ 80 mots',
            points: ['Racontez ce que vous avez fait.', 'Dites ce qui vous a le plus plu.', 'Proposez-lui de venir la prochaine fois.'],
            model: 'Liebe Nora,\nschade, dass du am Wochenende nicht dabei warst! Wir waren bei Lukas und Ines in Hamburg. Am Samstag haben wir eine Hafenrundfahrt gemacht und abends auf dem Fischmarkt gegessen. Am Sonntag sind wir an der Elbe spazieren gegangen. Am besten hat mir die Hafenrundfahrt gefallen, weil man die großen Schiffe ganz nah sehen konnte. Lukas hat uns im Oktober wieder eingeladen. Kommst du dann mit? Wir könnten zusammen mit dem Zug fahren.\nLiebe Grüße\nKarim',
          },
        },
        {
          slug: 'schreiben-2', module: 'schreiben', teil: 2, title: 'Donner son avis sur un forum', minutes: 25,
          consigne: 'Dans une émission de radio, on discute du thème : « Faut-il faire ses courses en ligne plutôt qu’en magasin ? » Vous écrivez votre avis sur le forum de l’émission.',
          writing: {
            words: 'environ 80 mots',
            points: ['Donnez votre avis.', 'Donnez des arguments et un exemple.', 'Concluez.'],
            model: 'Ich kaufe manche Dinge online, aber Lebensmittel und Kleidung kaufe ich lieber im Geschäft. Online ist es natürlich bequem, weil man Zeit spart und die Preise vergleichen kann. Aber im Geschäft kann ich die Kleidung anprobieren und das Obst sehen. Außerdem möchte ich die kleinen Läden in meinem Viertel unterstützen. Letzten Monat habe ich Schuhe online bestellt, und sie waren zu klein. Das Zurückschicken hat zwei Wochen gedauert. Deshalb finde ich: Online-Shopping ist praktisch, aber nicht für alles.',
          },
        },
        {
          slug: 'schreiben-3', module: 'schreiben', teil: 3, title: 'Un message formel court', minutes: 15,
          consigne: 'Votre propriétaire, Herr Wagner, veut visiter votre appartement jeudi à 10 h pour vérifier les fenêtres. Vous ne serez pas là. Écrivez-lui : excusez-vous et proposez une autre date.',
          writing: {
            words: 'environ 40 mots',
            points: ['Excusez-vous poliment.', 'Proposez une autre date.'],
            model: 'Sehr geehrter Herr Wagner,\nleider bin ich am Donnerstag um 10 Uhr nicht zu Hause, weil ich arbeiten muss. Wäre es möglich, am Samstagvormittag zu kommen? Ab 9 Uhr bin ich da.\nMit freundlichen Grüßen\nNadia Benali',
          },
        },
      ],
    },
  ],
  sprechen: {
    prep: 15,
    parts: [
      {
        teil: 1, title: 'Organiser quelque chose ensemble', minutes: 3, points: 28,
        consigne: 'Une collègue part à la retraite. Avec votre partenaire, vous organisez une petite fête pour elle. Parlez des points de la feuille, faites des propositions et réagissez à celles de votre partenaire.',
        cards: ['Wann und wo feiern?', 'Essen und Getränke?', 'Geschenk?', 'Wer hilft bei der Organisation?'],
        phrases: ['Wie wäre es, wenn wir die Feier am Freitag im Büro machen?', 'Ich schlage vor, dass jeder etwas zum Essen mitbringt.', 'Was hältst du davon, wenn wir ihr einen Gutschein schenken?', 'Gute Idee! / Das finde ich nicht so gut, weil …', 'Dann machen wir es so: …'],
        model: 'Wie wäre es, wenn wir am Freitagnachmittag im Konferenzraum feiern? – Gute Idee, dann haben alle Zeit. Was machen wir mit dem Essen? – Ich schlage vor, dass jeder etwas mitbringt. Ich kann einen Kuchen backen. – Super. Und als Geschenk? Sie reist doch so gern. – Dann schenken wir ihr einen Reisegutschein. Ich sammle das Geld. – Und ich kümmere mich um die Dekoration. Dann machen wir es so!',
      },
      {
        teil: 2, title: 'Présenter un sujet', minutes: 4, points: 40,
        consigne: 'Présentez le thème « Lebensmittel online bestellen? » en suivant les cinq diapositives, pendant environ trois minutes.',
        cards: ['1. Thema vorstellen: Lebensmittel online bestellen?', '2. Meine persönlichen Erfahrungen', '3. Die Situation in meinem Heimatland', '4. Vor- und Nachteile & meine Meinung', '5. Abschluss & Dank'],
        phrases: ['Ich möchte heute über das Thema … sprechen.', 'Ich habe selbst schon … / Ich habe noch nie …', 'In meinem Heimatland ist es so, dass …', 'Ein Vorteil ist … Ein Nachteil ist … Meiner Meinung nach …', 'Damit komme ich zum Schluss. Vielen Dank fürs Zuhören.'],
        model: 'Ich möchte heute über die Frage sprechen, ob man Lebensmittel online bestellen sollte. Ich habe das selbst einmal während einer Krankheit gemacht, und das war sehr praktisch. In Kamerun kaufen die meisten Leute auf dem Markt, online bestellt man dort nur selten. Ein Vorteil ist, dass man Zeit spart. Ein Nachteil ist, dass man das Obst und Gemüse nicht selbst aussuchen kann. Meiner Meinung nach ist es eine gute Lösung für ältere oder kranke Menschen. Damit komme ich zum Schluss. Vielen Dank fürs Zuhören!',
      },
      {
        teil: 3, title: 'Réagir à la présentation du partenaire', minutes: 2, points: 16,
        consigne: 'Après la présentation de votre partenaire (thème : « Mit dem Fahrrad zur Arbeit? »), donnez-lui un retour et posez-lui une question. Répondez ensuite à sa question sur votre présentation.',
        phrases: ['Vielen Dank für deine Präsentation. Besonders interessant fand ich …', 'Ich habe eine Frage: Wie ist das bei dir, wenn es regnet?', 'Das ist eine gute Frage. Ich denke, …'],
      },
    ],
  },
};
