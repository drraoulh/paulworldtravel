/*
 * C1 mock exam: a complete, unseen exam in the format of the Goethe-Zertifikat C1 (revised 2024).
 * Lesen 30 items (65 min), Hören 30 items (40 min), Schreiben 2 texts (75 min), Sprechen 2 parts.
 */

import type { Examen } from '../examen';

const AJ = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
const SNK = ['stimmt', 'stimmt nicht', 'Text sagt dazu nichts'];
const SHOWS = ['„Tiefsee“', '„Die Erbschaft“', '„Stadt der Zukunft“'];
const WHO4 = ['Dr. Morales', 'Prof. Haas', 'Dr. Mensah', 'Prof. Weber'];

export const C1_EXAMEN: Examen = {
  modules: [
    {
      key: 'lesen',
      minutes: 65,
      parts: [
        {
          slug: 'lesen-1', module: 'lesen', teil: 1, title: 'Ein Text mit Lücken', minutes: 10,
          consigne: 'Lesen Sie den Text. Welches Wort passt in die Lücken 1 bis 8? Wählen Sie die richtige Lösung a, b, c oder d.',
          text: 'Langeweile – besser als ihr Ruf\n\nKaum ein Gefühl ist so unbeliebt wie die Langeweile. Sobald wir eine Minute warten müssen, (1) ___ wir zum Smartphone. Dabei kommt die Psychologie zunehmend zu dem Schluss, dass Langeweile eine wichtige Funktion (2) ___.\n\nIn einem viel zitierten Experiment mussten Versuchspersonen zunächst eine äußerst monotone Aufgabe (3) ___: Sie schrieben eine Viertelstunde lang Telefonnummern ab. Anschließend sollten sie möglichst viele Verwendungsmöglichkeiten für zwei Plastikbecher finden. Die gelangweilte Gruppe hatte deutlich mehr und originellere Ideen (4) ___ die Vergleichsgruppe.\n\nDie Forschenden erklären das so: Langeweile signalisiert, dass die aktuelle Tätigkeit uns nicht ausreichend fordert. Das Gehirn beginnt daraufhin, nach Alternativen zu (5) ___, und lässt die Gedanken schweifen. Genau in diesem Zustand (6) ___ häufig neue Verbindungen zwischen Ideen.\n\nProblematisch wird Langeweile erst, wenn sie zum Dauerzustand wird. Chronische Langeweile steht in (7) ___ mit Unzufriedenheit und riskantem Verhalten. Die Empfehlung der Fachleute lautet deshalb nicht, Langeweile um jeden Preis zu vermeiden, (8) ___ sie gelegentlich bewusst zuzulassen.',
          items: [
            { q: 'Lücke 1', options: ['greifen', 'fassen', 'nehmen', 'halten'], answer: 0, why: 'zu etwas greifen = etwas schnell nehmen.' },
            { q: 'Lücke 2', options: ['erfüllt', 'führt', 'trägt', 'hält'], answer: 0, why: 'eine Funktion erfüllen.' },
            { q: 'Lücke 3', options: ['erledigen', 'erlauben', 'ergeben', 'erfahren'], answer: 0, why: 'eine Aufgabe erledigen.' },
            { q: 'Lücke 4', options: ['wie', 'als', 'denn', 'so'], answer: 1, why: 'Komparativ + als.' },
            { q: 'Lücke 5', options: ['fragen', 'suchen', 'denken', 'schauen'], answer: 1, why: 'nach etwas suchen.' },
            { q: 'Lücke 6', options: ['entstehen', 'bestehen', 'verstehen', 'gestehen'], answer: 0, why: 'Verbindungen entstehen = bilden sich.' },
            { q: 'Lücke 7', options: ['Beziehung', 'Zusammenhang', 'Verhältnis', 'Verbindung'], answer: 1, why: 'Feste Wendung: in Zusammenhang stehen mit.' },
            { q: 'Lücke 8', options: ['aber', 'sondern', 'jedoch', 'dennoch'], answer: 1, why: 'nicht …, sondern …' },
          ],
        },
        {
          slug: 'lesen-2', module: 'lesen', teil: 2, title: 'Ein informativer Artikel', minutes: 20,
          consigne: 'Lesen Sie den Artikel. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
          text: 'Wenn Ärzte fehlen: Die Gemeindeschwester kehrt zurück\n\nIn vielen ländlichen Regionen Deutschlands wird es immer schwieriger, einen Hausarzt zu finden. Wenn eine Praxis schließt, weil der Arzt in den Ruhestand geht, findet sich oft niemand, der sie übernimmt. Junge Medizinerinnen und Mediziner zieht es in die Städte, wo sie in Gemeinschaftspraxen arbeiten und feste Arbeitszeiten haben.\n\nEinige Landkreise setzen deshalb auf ein Modell, das es in der DDR bereits gab: die Gemeindeschwester. Speziell weitergebildete Pflegefachkräfte besuchen chronisch kranke und ältere Menschen zu Hause, messen Blutdruck, wechseln Verbände und kontrollieren die Einnahme von Medikamenten. Über ein Tablet stehen sie in direktem Kontakt mit der zuständigen Arztpraxis, die bei Bedarf per Video zugeschaltet wird.\n\n„Etwa die Hälfte der Hausbesuche, die früher ein Arzt gemacht hat, können wir übernehmen“, sagt Katrin Mehnert, die seit zwei Jahren als Gemeindeschwester in der Uckermark arbeitet. Die Ärzte gewinnen so Zeit für komplizierte Fälle. Für die Patienten bedeutet das vor allem, dass sie nicht mehr stundenlang mit dem Bus zur nächsten Praxis fahren müssen.\n\nDoch das Modell hat auch Kritiker. Die Ärztekammern warnen davor, ärztliche Aufgaben auf Pflegekräfte zu übertragen. Eine Diagnose könne nur ein Arzt stellen, und wer das vergesse, gefährde die Patienten. Mehnert widerspricht: „Wir stellen keine Diagnosen. Aber wir sehen früher, wenn sich etwas verschlechtert, weil wir regelmäßig kommen.“\n\nDas größte Hindernis ist jedoch die Finanzierung. Bisher werden die meisten Projekte als zeitlich begrenzte Modellversuche bezahlt. Ob die Krankenkassen die Kosten dauerhaft übernehmen, ist offen. Zudem fehlen auch in der Pflege Fachkräfte – ein Problem, das sich durch neue Aufgaben eher verschärfen dürfte. Fachleute fordern deshalb, die Weiterbildung attraktiver zu machen und besser zu bezahlen.',
          items: [
            { q: 'Viele Landarztpraxen schließen, weil …', options: ['die Patienten in die Städte ziehen.', 'sich keine Nachfolger finden.', 'die Krankenkassen nicht zahlen.'], answer: 1, why: 'Niemand übernimmt die Praxis.' },
            { q: 'Junge Ärztinnen und Ärzte bevorzugen …', options: ['regelmäßige Arbeitszeiten in der Stadt.', 'eigene Praxen auf dem Land.', 'Arbeit im Krankenhaus im Ausland.'], answer: 0, why: 'Gemeinschaftspraxen und feste Arbeitszeiten in der Stadt.' },
            { q: 'Die Gemeindeschwestern …', options: ['ersetzen die Hausärzte vollständig.', 'arbeiten eng mit einer Arztpraxis zusammen.', 'arbeiten nur im Krankenhaus.'], answer: 1, why: 'Direkter Kontakt mit der Praxis per Tablet und Video.' },
            { q: 'Für die Patienten ist ein wichtiger Vorteil, dass …', options: ['die Behandlung billiger ist.', 'lange Fahrten wegfallen.', 'sie schneller einen Facharzt sehen.'], answer: 1, why: 'Sie müssen nicht mehr stundenlang mit dem Bus fahren.' },
            { q: 'Die Ärztekammern kritisieren, dass …', options: ['Pflegekräfte zu wenig verdienen.', 'ärztliche Aufgaben an Pflegekräfte gehen.', 'zu viele Hausbesuche stattfinden.'], answer: 1, why: 'Warnung vor der Übertragung ärztlicher Aufgaben.' },
            { q: 'Frau Mehnert sieht einen Vorteil ihrer Arbeit darin, dass …', options: ['sie Diagnosen stellen darf.', 'Verschlechterungen früher erkannt werden.', 'sie mehr verdient als in der Klinik.'], answer: 1, why: '„wir sehen früher, wenn sich etwas verschlechtert“.' },
            { q: 'Die Zukunft des Modells ist unsicher, weil …', options: ['die Patienten es ablehnen.', 'die dauerhafte Finanzierung ungeklärt ist.', 'die Technik oft nicht funktioniert.'], answer: 1, why: 'Ob die Kassen dauerhaft zahlen, ist offen.' },
          ],
        },
        {
          slug: 'lesen-3', module: 'lesen', teil: 3, title: 'Ein Kommentar mit Satzlücken', minutes: 20,
          consigne: 'Lesen Sie den Kommentar. Welcher Satz passt in die Lücken 1 bis 8? Zwei Sätze passen nicht.',
          text: 'Die Vier-Tage-Woche ist kein Allheilmittel\n\nKaum eine arbeitspolitische Idee wird derzeit so leidenschaftlich diskutiert wie die Vier-Tage-Woche. (1) ___ Die Befürworter versprechen gesündere, motiviertere und ebenso produktive Beschäftigte.\n\nDie ersten Pilotprojekte scheinen ihnen recht zu geben. (2) ___ Kaum ein teilnehmendes Unternehmen wollte zum alten Modell zurückkehren.\n\nDoch bei genauerem Hinsehen zeigen sich Grenzen. (3) ___ Wer in einer Klinik, einer Kita oder einem Supermarkt arbeitet, kann seine Aufgaben nicht einfach verdichten.\n\nHinzu kommt ein demografisches Argument. (4) ___ Wenn alle weniger arbeiten, verschärft sich dieser Mangel weiter.\n\nKritiker übersehen allerdings einen wichtigen Punkt. (5) ___ Gerade Fachkräfte entscheiden sich heute bewusst für Arbeitgeber, die ihnen Zeit für Familie und Freizeit lassen.\n\nAuch die Frage des Lohns ist entscheidend. (6) ___ Für Geringverdiener wäre ein Modell mit gekürztem Gehalt schlicht nicht finanzierbar.\n\nStatt eines einheitlichen Modells für alle braucht es deshalb Flexibilität. (7) ___ Manche wollen vier lange Tage, andere fünf kurze, wieder andere arbeiten lieber in bestimmten Lebensphasen mehr.\n\n(8) ___ Die Arbeitszeit sollte sich am Menschen orientieren – nicht umgekehrt.',
          ads: [
            'Gewerkschaften, Unternehmen und Politik streiten darüber, ob vier Arbeitstage bei vollem Lohn die Zukunft sind.',
            'Die Krankheitstage sanken, die Zufriedenheit stieg, und die Umsätze blieben stabil.',
            'In vielen Berufen ist die Anwesenheit nicht verhandelbar.',
            'Schon heute fehlen in Deutschland Hunderttausende Arbeitskräfte.',
            'Eine kürzere Woche kann helfen, Personal zu gewinnen und zu halten.',
            'Bei vollem Lohnausgleich steigen die Kosten für die Betriebe erheblich.',
            'Beschäftigte sollten mitentscheiden können, wie sie ihre Stunden verteilen.',
            'Die Debatte zeigt vor allem eines.',
            'In Island wird seit Jahren nur noch drei Tage pro Woche gearbeitet.',
            'Homeoffice hat sich in der Industrie nie durchgesetzt.',
          ],
          items: [
            { q: 'Lücke 1', options: AJ, answer: 0, why: 'Leidenschaftliche Debatte → wer streitet worüber.' },
            { q: 'Lücke 2', options: AJ, answer: 1, why: 'Pilotprojekte geben recht → positive Ergebnisse.' },
            { q: 'Lücke 3', options: AJ, answer: 2, why: 'Grenzen → Berufe mit Anwesenheitspflicht (Klinik, Kita).' },
            { q: 'Lücke 4', options: AJ, answer: 3, why: 'Demografie → Arbeitskräftemangel; „dieser Mangel“.' },
            { q: 'Lücke 5', options: AJ, answer: 4, why: 'Übersehener Punkt → Personal gewinnen; Fachkräfte wählen solche Arbeitgeber.' },
            { q: 'Lücke 6', options: AJ, answer: 5, why: 'Lohn → Kosten bei vollem Lohnausgleich; danach die Alternative mit gekürztem Gehalt.' },
            { q: 'Lücke 7', options: AJ, answer: 6, why: 'Flexibilität → Beschäftigte entscheiden mit; Beispiele folgen.' },
            { q: 'Lücke 8', options: AJ, answer: 7, why: 'Schluss: „Die Debatte zeigt vor allem eines.“ → Doppelpunkt-Gedanke. i und j passen nicht.' },
          ],
        },
        {
          slug: 'lesen-4', module: 'lesen', teil: 4, title: 'Meinungen in Fachbeiträgen', minutes: 15,
          consigne: 'Vier Fachleute äußern sich zum Thema „Sollte Fleisch höher besteuert werden?“. Zu welcher Person passen die Aussagen 1 bis 7? Die Personen können mehrmals gewählt werden.',
          text: 'Dr. Morales, Agrarökonomin\nEine höhere Steuer auf Fleisch würde den Konsum senken, das zeigen Erfahrungen mit Tabak und Zucker. Entscheidend ist aber, was mit den Einnahmen geschieht. Fließen sie in den allgemeinen Haushalt, wird die Steuer als Strafe empfunden. Werden sie dagegen genutzt, um Landwirte beim Umbau ihrer Ställe zu unterstützen, kann die Maßnahme breite Zustimmung finden.\n\nProf. Haas, Sozialwissenschaftler\nMich stört an der Debatte, dass sie die soziale Frage ausblendet. Haushalte mit geringem Einkommen geben einen größeren Teil ihres Geldes für Lebensmittel aus. Eine Fleischsteuer träfe sie also besonders hart, während Wohlhabende ihr Verhalten kaum ändern würden. Ohne einen Ausgleich, etwa höhere Sozialleistungen, halte ich die Steuer für ungerecht.\n\nDr. Mensah, Ernährungsmedizinerin\nAus gesundheitlicher Sicht essen die meisten Menschen in Deutschland etwa doppelt so viel Fleisch wie empfohlen. Allerdings glaube ich nicht, dass Verbote oder Steuern Ernährungsgewohnheiten dauerhaft ändern. Viel wirksamer wäre es, in Schulen und Kantinen gute vegetarische Gerichte anzubieten. Wer früh erlebt, dass Gemüse schmeckt, braucht keine Steuer.\n\nProf. Weber, Klimaforscher\nDie Tierhaltung verursacht einen erheblichen Teil der Treibhausgase in der Landwirtschaft. Wir können die Klimaziele nicht erreichen, wenn wir diesen Bereich ausklammern. Ich halte eine Steuer deshalb für notwendig, allerdings nicht als einzige Maßnahme. Ebenso wichtig ist eine ehrliche Kennzeichnung, damit Verbraucher wissen, unter welchen Bedingungen ein Produkt entstanden ist.',
          items: [
            { q: 'Die Akzeptanz hängt davon ab, wofür das Geld verwendet wird.', options: WHO4, answer: 0, why: 'Dr. Morales: Einnahmen für den Umbau der Ställe.' },
            { q: 'Ärmere Menschen würden durch die Steuer besonders belastet.', options: WHO4, answer: 1, why: 'Prof. Haas: Geringverdiener geben mehr für Lebensmittel aus.' },
            { q: 'Positive Erfahrungen in jungen Jahren prägen das Essverhalten.', options: WHO4, answer: 2, why: 'Dr. Mensah: Wer früh erlebt, dass Gemüse schmeckt …' },
            { q: 'Ohne Maßnahmen in der Tierhaltung sind Umweltziele nicht erreichbar.', options: WHO4, answer: 3, why: 'Prof. Weber: Klimaziele.' },
            { q: 'Ähnliche Steuern auf andere Produkte haben gewirkt.', options: WHO4, answer: 0, why: 'Dr. Morales: Tabak und Zucker.' },
            { q: 'Verbraucher brauchen bessere Informationen über die Herkunft der Produkte.', options: WHO4, answer: 3, why: 'Prof. Weber: ehrliche Kennzeichnung.' },
            { q: 'Steuern ändern Gewohnheiten nicht auf Dauer.', options: WHO4, answer: 2, why: 'Dr. Mensah glaubt nicht an dauerhafte Wirkung.' },
          ],
        },
      ],
    },
    {
      key: 'horen',
      minutes: 40,
      parts: [
        {
          slug: 'horen-1', module: 'horen', teil: 1, title: 'Ein Podcast über neue Serien', minutes: 8, plays: 1, sharedAudio: true,
          consigne: 'Sie hören einen Podcast, in dem drei neue Fernsehserien vorgestellt werden. Sie hören den Text einmal. Zu welcher Serie passen die Aussagen 1 bis 6?',
          items: [
            { q: 'Die Serie wurde an Originalschauplätzen gedreht.', options: SHOWS, answer: 0, why: '„Tiefsee“ wurde tatsächlich auf einem Forschungsschiff gedreht.', script: [
              { v: 'm', text: 'Hallo und willkommen bei „Bildschirmzeit“. Drei neue Serien habe ich mir diese Woche angesehen. Die erste heißt „Tiefsee“, eine Dokuserie in sechs Folgen über Meeresforschung. Gedreht wurde nicht im Studio, sondern tatsächlich an Bord eines Forschungsschiffs im Nordatlantik, und das sieht man in jeder Einstellung. Die Bilder aus zweitausend Metern Tiefe sind atemberaubend. Mein einziger Kritikpunkt: Die Musik ist so dramatisch, dass sie manchmal von den Bildern ablenkt.' },
              { v: 'm', text: 'Ganz anders ist „Die Erbschaft“, eine Familienkomödie. Drei Geschwister, die sich seit Jahren nicht ausstehen können, erben gemeinsam ein Hotel an der Ostsee. Das klingt nach einem bekannten Muster, und die ersten beiden Folgen sind tatsächlich eher vorhersehbar. Ab der dritten Folge wird die Serie aber überraschend tiefgründig, wenn es um alte Familiengeheimnisse geht. Die Schauspieler sind großartig, besonders die jüngste Schwester.' },
              { v: 'm', text: 'Zum Schluss „Stadt der Zukunft“, eine Science-Fiction-Serie, die im Jahr 2080 spielt. Die Idee ist spannend: Eine Stadt, in der eine künstliche Intelligenz alle Entscheidungen trifft. Leider bleibt die Serie hinter ihren Möglichkeiten zurück. Die Dialoge wirken hölzern, und die Figuren erklären einander ständig Dinge, die sie längst wissen müssten. Wer allerdings Freude an aufwendigen Spezialeffekten hat, kommt auf seine Kosten. Eine zweite Staffel ist bereits angekündigt.' },
            ] },
            { q: 'Der Anfang der Serie ist wenig originell.', options: SHOWS, answer: 1, why: '„Die Erbschaft“: die ersten Folgen sind vorhersehbar.' },
            { q: 'Die Gespräche zwischen den Figuren klingen unnatürlich.', options: SHOWS, answer: 2, why: '„Die Dialoge wirken hölzern“.' },
            { q: 'Die musikalische Begleitung stört manchmal.', options: SHOWS, answer: 0, why: 'Die Musik lenkt von den Bildern ab.' },
            { q: 'Die Serie wird fortgesetzt.', options: SHOWS, answer: 2, why: 'Eine zweite Staffel ist angekündigt.' },
            { q: 'Eine Darstellerin wird besonders gelobt.', options: SHOWS, answer: 1, why: '„besonders die jüngste Schwester“.' },
          ],
        },
        {
          slug: 'horen-2', module: 'horen', teil: 2, title: 'Ein Interview mit einem Experten', minutes: 12, plays: 2, sharedAudio: true,
          consigne: 'Sie hören ein Interview mit einem Ernährungswissenschaftler. Sie hören den Text zweimal. Entscheiden Sie: Stimmt die Aussage, stimmt sie nicht, oder sagt der Text dazu nichts?',
          items: [
            { q: 'Herr Dr. Brenner forscht an einer Universität.', options: SNK, answer: 0, why: 'Er ist Ernährungswissenschaftler an der Universität Bonn.', script: [
              { v: 'f', text: 'Herr Dr. Brenner, Sie sind Ernährungswissenschaftler an der Universität Bonn und haben ein Buch über Lebensmittelverschwendung geschrieben. Wie groß ist das Problem?' },
              { v: 'm', text: 'Größer, als die meisten denken. In Deutschland landen pro Jahr etwa elf Millionen Tonnen Lebensmittel im Müll. Mehr als die Hälfte davon stammt aus privaten Haushalten, nicht aus Supermärkten oder Restaurants, wie viele glauben.' },
              { v: 'f', text: 'Warum werfen wir so viel weg?' },
              { v: 'm', text: 'Ein Hauptgrund ist das Mindesthaltbarkeitsdatum. Viele Menschen verwechseln es mit einem Verfallsdatum. Dabei bedeutet es nur, dass der Hersteller bis zu diesem Tag die Qualität garantiert. Joghurt oder Nudeln sind oft noch Wochen danach einwandfrei. Mein Rat: Schauen, riechen, probieren.' },
              { v: 'f', text: 'Sollte man das Datum abschaffen?' },
              { v: 'm', text: 'Für bestimmte Produkte ja. Bei Reis, Salz oder Zucker ergibt ein Datum eigentlich keinen Sinn. Bei frischem Fleisch oder Fisch dagegen ist das Verbrauchsdatum aus Sicherheitsgründen unverzichtbar. Hier sollte man es auf keinen Fall ignorieren.' },
              { v: 'f', text: 'Was können Supermärkte tun?' },
              { v: 'm', text: 'Sie tun schon einiges. Viele spenden übrig gebliebene Lebensmittel an die Tafeln. In Frankreich ist das sogar gesetzlich vorgeschrieben. In Deutschland ist es freiwillig, und ich halte eine Pflicht auch hier für sinnvoll. Problematischer finde ich Angebote wie „Drei zum Preis von zwei“. Die verleiten dazu, mehr zu kaufen, als man braucht.' },
              { v: 'f', text: 'Und was raten Sie den Verbrauchern?' },
              { v: 'm', text: 'Planen. Wer mit einem Einkaufszettel einkauft und nicht hungrig in den Supermarkt geht, kauft nachweislich weniger überflüssige Dinge. Und Reste lassen sich wunderbar verwerten, meine Großmutter hat daraus die besten Suppen gekocht.' },
            ] },
            { q: 'Der größte Teil der weggeworfenen Lebensmittel kommt aus Supermärkten.', options: SNK, answer: 1, why: 'Mehr als die Hälfte stammt aus privaten Haushalten.' },
            { q: 'Viele Menschen verstehen das Mindesthaltbarkeitsdatum falsch.', options: SNK, answer: 0, why: 'Sie verwechseln es mit einem Verfallsdatum.' },
            { q: 'Nach Ablauf des Mindesthaltbarkeitsdatums sollte man Joghurt sofort wegwerfen.', options: SNK, answer: 1, why: 'Er ist oft noch wochenlang einwandfrei.' },
            { q: 'Bei frischem Fisch hält Dr. Brenner ein Datum für notwendig.', options: SNK, answer: 0, why: 'Das Verbrauchsdatum ist aus Sicherheitsgründen unverzichtbar.' },
            { q: 'In Frankreich müssen Supermärkte Lebensmittel spenden.', options: SNK, answer: 0, why: '„gesetzlich vorgeschrieben“.' },
            { q: 'Die Tafeln in Deutschland bekommen zu wenig Spenden.', options: SNK, answer: 2, why: 'Darüber sagt der Text nichts.' },
            { q: 'Dr. Brenner findet Mengenrabatte unproblematisch.', options: SNK, answer: 1, why: 'Er findet sie problematisch, weil man zu viel kauft.' },
            { q: 'Seine Großmutter hat ein Kochbuch über Resteverwertung geschrieben.', options: SNK, answer: 2, why: 'Er sagt nur, dass sie gute Suppen gekocht hat.' },
          ],
        },
        {
          slug: 'horen-3', module: 'horen', teil: 3, title: 'Eine Diskussion', minutes: 10, plays: 1, sharedAudio: true,
          consigne: 'Sie hören eine Diskussion mit zwei Fachleuten zum Thema „Tourismus in beliebten Städten“. Sie hören den Text einmal. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
          items: [
            { q: 'Laut Moderator …', options: ['nimmt der Städtetourismus ab.', 'beklagen sich Einwohner mancher Städte über zu viele Touristen.', 'wollen alle Städte mehr Besucher.'], answer: 1, why: 'Proteste der Einwohner in Venedig, Barcelona …', script: [
              { v: 'n', text: 'Herzlich willkommen zu „Streitpunkt“. In Venedig, Barcelona oder Amsterdam gehen Einwohner gegen die Touristenmassen auf die Straße. Bei mir sind Anja Roth vom Hotelverband und Professor Kai Lehmann, Tourismusforscher. Frau Roth, wird das Problem übertrieben?' },
              { v: 'f', text: 'Ich verstehe den Ärger der Anwohner. Aber man darf nicht vergessen, dass der Tourismus in diesen Städten Hunderttausende Arbeitsplätze sichert. Wer ihn bekämpft, schadet am Ende auch den Einheimischen, die in Restaurants, Hotels und Museen arbeiten.' },
              { v: 'm', text: 'Niemand will den Tourismus abschaffen. Das Problem ist die Konzentration: Neunzig Prozent der Besucher drängen sich auf fünf Prozent der Fläche. Die Altstadt wird zur Kulisse, und die Menschen, die dort wohnen, werden verdrängt, weil Wohnungen an Urlauber vermietet werden.' },
              { v: 'n', text: 'Was kann man dagegen tun?' },
              { v: 'm', text: 'Amsterdam hat die Vermietung an Feriengäste auf dreißig Nächte im Jahr begrenzt. Das wirkt. Außerdem sollte man die Besucher lenken, also weniger bekannte Viertel bewerben.' },
              { v: 'f', text: 'Die Begrenzung privater Vermietung unterstütze ich übrigens. Für unsere Hotels sind diese Wohnungen eine unfaire Konkurrenz, weil sie weder dieselben Steuern zahlen noch dieselben Auflagen erfüllen müssen.' },
              { v: 'n', text: 'Und Eintrittsgelder für ganze Städte, wie in Venedig?' },
              { v: 'f', text: 'Da bin ich skeptisch. Das trifft vor allem Tagesgäste mit wenig Geld, während reiche Touristen es kaum merken. Und ob es die Zahl der Besucher wirklich senkt, ist bisher nicht bewiesen.' },
              { v: 'm', text: 'Da muss ich widersprechen. Eine Gebühr ist kein Allheilmittel, aber sie bringt Geld, das die Stadt für die Infrastruktur dringend braucht. Wichtig wäre, dass die Einnahmen sichtbar den Bewohnern zugutekommen.' },
              { v: 'n', text: 'Zum Abschluss: Was kann jeder einzelne Reisende tun?' },
              { v: 'm', text: 'Außerhalb der Hauptsaison reisen. Eine Stadt im November ist oft schöner als im August.' },
              { v: 'f', text: 'Und länger bleiben. Wer drei Tage bleibt statt drei Stunden, lernt die Stadt kennen und gibt sein Geld vor Ort aus.' },
            ] },
            { q: 'Frau Roth betont, dass …', options: ['der Tourismus viele Arbeitsplätze schafft.', 'die Anwohner übertreiben.', 'es zu wenige Hotels gibt.'], answer: 0, why: 'Hunderttausende Arbeitsplätze.' },
            { q: 'Prof. Lehmann sieht das Hauptproblem darin, dass …', options: ['zu viele Hotels gebaut werden.', 'sich die Touristen auf wenige Orte konzentrieren.', 'die Touristen zu wenig Geld ausgeben.'], answer: 1, why: '90 % der Besucher auf 5 % der Fläche.' },
            { q: 'In Amsterdam …', options: ['dürfen Wohnungen nur begrenzt an Urlauber vermietet werden.', 'ist die Altstadt für Touristen gesperrt.', 'zahlen Touristen Eintritt.'], answer: 0, why: 'Begrenzung auf 30 Nächte im Jahr.' },
            { q: 'Frau Roth unterstützt die Begrenzung, weil …', options: ['sie den Anwohnern hilft.', 'Ferienwohnungen eine unfaire Konkurrenz sind.', 'die Hotels voll sind.'], answer: 1, why: 'Unfaire Konkurrenz: andere Steuern und Auflagen.' },
            { q: 'Bei Eintrittsgeldern für Städte …', options: ['sind sich beide einig.', 'ist Frau Roth skeptischer als Prof. Lehmann.', 'ist Prof. Lehmann dagegen.'], answer: 1, why: 'Frau Roth ist skeptisch; Prof. Lehmann widerspricht ihr.' },
            { q: 'Prof. Lehmann wünscht sich, dass die Einnahmen …', options: ['an die Hotels gehen.', 'den Einwohnern erkennbar nützen.', 'für Werbung verwendet werden.'], answer: 1, why: '„sichtbar den Bewohnern zugutekommen“.' },
            { q: 'Frau Roth rät Reisenden, …', options: ['im Sommer zu reisen.', 'länger an einem Ort zu bleiben.', 'nur Hotels zu buchen.'], answer: 1, why: '„Und länger bleiben.“' },
          ],
        },
        {
          slug: 'horen-4', module: 'horen', teil: 4, title: 'Ein Vortrag', minutes: 10, plays: 2, sharedAudio: true,
          consigne: 'Sie hören einen Vortrag zum Thema „Vertrauen in die Wissenschaft“. Sie hören den Text zweimal. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
          items: [
            { q: 'Die Rednerin beginnt mit …', options: ['einer Umfrage.', 'einer persönlichen Geschichte.', 'einem historischen Beispiel.'], answer: 0, why: 'Laut einer Umfrage vertrauen 60 % der Wissenschaft.', script: [
              { v: 'f', text: 'Sehr geehrte Damen und Herren, laut einer aktuellen Umfrage vertrauen etwa sechzig Prozent der Menschen in Deutschland der Wissenschaft. Das klingt zunächst beruhigend. Doch der Wert ist in den letzten Jahren gesunken, und bei einzelnen Themen wie Klima oder Impfungen ist das Misstrauen in manchen Gruppen erheblich. Woran liegt das? Ein Grund ist meiner Ansicht nach ein Missverständnis darüber, wie Wissenschaft funktioniert. Viele Menschen erwarten von Forschenden endgültige Wahrheiten. Wissenschaft liefert aber immer nur den aktuellen Stand des Irrtums, wie es ein Kollege einmal formuliert hat. Wenn sich Empfehlungen ändern, weil neue Daten vorliegen, ist das kein Zeichen von Unfähigkeit, sondern genau so soll Wissenschaft arbeiten. Dieses Prinzip haben wir Forschenden aber viel zu selten erklärt. Ein zweiter Grund liegt in der Art, wie Ergebnisse in den Medien ankommen. Eine einzelne Studie mit wenigen Teilnehmern wird oft so dargestellt, als sei damit eine Frage endgültig geklärt. Widerspricht die nächste Studie, entsteht der Eindruck, die Wissenschaft wisse selbst nicht, was sie wolle. Was können wir tun? Erstens sollten Forschende offen über Unsicherheiten sprechen. Studien zeigen, dass das Vertrauen dadurch nicht sinkt, sondern sogar steigt. Zweitens brauchen wir mehr Wissenschaftsjournalismus, der Zusammenhänge erklärt, statt nur Schlagzeilen zu produzieren. Und drittens sollte schon die Schule vermitteln, wie man seriöse von unseriösen Quellen unterscheidet. Vertrauen lässt sich nicht verordnen. Man muss es sich jeden Tag neu verdienen. Ich danke Ihnen für Ihre Aufmerksamkeit.' },
            ] },
            { q: 'Das Vertrauen in die Wissenschaft …', options: ['ist in den letzten Jahren gestiegen.', 'hat abgenommen.', 'ist bei allen Themen gleich.'], answer: 1, why: '„der Wert ist in den letzten Jahren gesunken“.' },
            { q: 'Viele Menschen erwarten von der Wissenschaft …', options: ['endgültige Antworten.', 'mehr Experimente.', 'einfachere Sprache.'], answer: 0, why: 'Sie erwarten endgültige Wahrheiten.' },
            { q: 'Wenn sich wissenschaftliche Empfehlungen ändern, …', options: ['haben die Forschenden versagt.', 'ist das ein normaler Teil der Forschung.', 'sollte man ihnen nicht mehr glauben.'], answer: 1, why: '„genau so soll Wissenschaft arbeiten“.' },
            { q: 'Die Rednerin kritisiert, dass Medien …', options: ['zu wenig über Wissenschaft berichten.', 'einzelne Studien überbewerten.', 'nur positive Ergebnisse zeigen.'], answer: 1, why: 'Eine einzelne Studie wird als endgültige Klärung dargestellt.' },
            { q: 'Wenn Forschende über Unsicherheiten sprechen, …', options: ['sinkt das Vertrauen.', 'steigt das Vertrauen eher.', 'verstehen die Menschen nichts mehr.'], answer: 1, why: '„nicht sinkt, sondern sogar steigt“.' },
            { q: 'Die Schule sollte nach Ansicht der Rednerin …', options: ['mehr Naturwissenschaften unterrichten.', 'die Bewertung von Quellen lehren.', 'Forschende einladen.'], answer: 1, why: 'Seriöse von unseriösen Quellen unterscheiden.' },
          ],
        },
      ],
    },
    {
      key: 'schreiben',
      minutes: 75,
      weights: [60, 40],
      parts: [
        {
          slug: 'schreiben-1', module: 'schreiben', teil: 1, title: 'Ein Forumsbeitrag', minutes: 50,
          consigne: 'In einem Online-Forum wird über die Aussage diskutiert: „Soziale Medien schaden der Demokratie mehr, als sie ihr nützen.“ Schreiben Sie einen Beitrag. Behandeln Sie alle vier Punkte in einer sinnvollen Reihenfolge.',
          writing: {
            words: 'environ 230 mots',
            points: [
              'Äußern Sie Ihre Meinung zu der Aussage.',
              'Nennen Sie Vorteile sozialer Medien für die politische Beteiligung.',
              'Erläutern Sie Gefahren, zum Beispiel Falschinformationen.',
              'Schlagen Sie vor, wer was gegen diese Gefahren tun sollte.',
            ],
            model: 'Die Aussage, soziale Medien schadeten der Demokratie mehr, als sie ihr nützten, halte ich für zu pauschal. Meiner Ansicht nach kommt es darauf an, wie wir diese Plattformen gestalten und nutzen.\n\nZweifellos haben soziale Medien die politische Beteiligung erleichtert. Bürgerinnen und Bürger können sich ohne großen Aufwand informieren, Petitionen unterstützen oder direkt mit Abgeordneten in Kontakt treten. Gerade in Ländern ohne freie Presse sind sie oft die einzige Möglichkeit, Missstände öffentlich zu machen.\n\nDem stehen jedoch erhebliche Gefahren gegenüber. Falschinformationen verbreiten sich schneller als ihre Richtigstellung, zumal Algorithmen vor allem Inhalte belohnen, die Empörung auslösen. Wer täglich nur Meinungen liest, die die eigene bestätigen, verliert zudem leicht den Blick für andere Standpunkte.\n\nUm dem entgegenzuwirken, sind mehrere Akteure gefragt. Die Plattformen sollten verpflichtet werden, offenzulegen, nach welchen Kriterien Inhalte angezeigt werden, und nachweislich falsche Behauptungen zu kennzeichnen. Der Staat wiederum müsste Medienkompetenz zu einem festen Bestandteil des Unterrichts machen. Nicht zuletzt trägt auch jede und jeder Einzelne Verantwortung: Bevor man etwas teilt, sollte man die Quelle prüfen.\n\nAbschließend möchte ich festhalten, dass soziale Medien weder Fluch noch Segen sind. Sie verstärken, was in einer Gesellschaft ohnehin angelegt ist – im Guten wie im Schlechten.',
          },
        },
        {
          slug: 'schreiben-2', module: 'schreiben', teil: 2, title: 'Eine formelle Nachricht', minutes: 25,
          consigne: 'Sie arbeiten in einem Unternehmen. Ihr Team soll ab nächstem Monat in ein Großraumbüro umziehen. Schreiben Sie eine Nachricht an Ihre Abteilungsleiterin, Frau Kowalski. Behandeln Sie alle Punkte.',
          writing: {
            words: 'environ 120 mots',
            points: [
              'Bedanken Sie sich für die Information über den Umzug.',
              'Weisen Sie auf ein Problem hin, das der Umzug für Ihre Arbeit verursacht.',
              'Zeigen Sie Verständnis für die Gründe des Umzugs.',
              'Schlagen Sie eine Lösung vor und bitten Sie um ein Gespräch.',
            ],
            model: 'Sehr geehrte Frau Kowalski,\n\nvielen Dank für Ihre frühzeitige Information über den geplanten Umzug unseres Teams in das Großraumbüro.\n\nIch möchte Sie allerdings auf eine Schwierigkeit hinweisen: Ein großer Teil meiner Arbeit besteht aus vertraulichen Telefongesprächen mit Kunden, die ich in einem offenen Raum kaum führen kann, ohne Kolleginnen und Kollegen zu stören.\n\nSelbstverständlich verstehe ich, dass das Unternehmen Kosten sparen und die Zusammenarbeit im Team fördern möchte.\n\nWäre es möglich, für solche Gespräche einen kleinen Besprechungsraum zu reservieren oder mir an bestimmten Tagen Homeoffice zu ermöglichen? Gern würde ich das in einem kurzen Gespräch mit Ihnen klären.\n\nMit freundlichen Grüßen\nGrace Ebot',
          },
        },
      ],
    },
  ],
  sprechen: {
    prep: 15,
    parts: [
      {
        teil: 1, title: 'Einen Vortrag halten', minutes: 4, points: 50,
        consigne: 'Halten Sie einen Vortrag von etwa drei bis vier Minuten. Ihre Gesprächspartnerin oder Ihr Gesprächspartner stellt Ihnen danach Fragen. Thema: „Sollten Kinder schon in der Grundschule programmieren lernen?“',
        cards: ['Thema: Sollten Kinder schon in der Grundschule programmieren lernen?', 'Beschreiben Sie die aktuelle Situation (in Ihrem Land oder allgemein).', 'Nennen Sie Argumente dafür und dagegen.', 'Geben Sie ein Beispiel.', 'Nehmen Sie Stellung und begründen Sie Ihre Meinung.', 'Beenden Sie Ihren Vortrag mit einem Fazit.'],
        phrases: ['In meinem Vortrag möchte ich mich mit der Frage beschäftigen, ob …', 'Zunächst möchte ich darstellen, wie die Situation derzeit aussieht.', 'Befürworter führen an, dass …', 'Dagegen lässt sich einwenden, dass …', 'Ein Beispiel aus meinem Heimatland verdeutlicht das: …', 'Ich persönlich vertrete die Auffassung, dass …', 'Zusammenfassend lässt sich sagen, dass …'],
        model: 'In meinem Vortrag möchte ich mich mit der Frage beschäftigen, ob Kinder bereits in der Grundschule programmieren lernen sollten. Zunächst zur Situation: In vielen Ländern ist Informatik erst ab der weiterführenden Schule ein Fach, in Kamerun meist sogar nur an Privatschulen. Befürworter führen an, dass digitale Kompetenzen heute so grundlegend sind wie Lesen und Rechnen und dass Kinder spielerisch besonders leicht lernen. Programmieren schult außerdem das logische Denken und das Lösen von Problemen in kleinen Schritten. Dagegen lässt sich einwenden, dass Kinder ohnehin viel Zeit vor Bildschirmen verbringen und dass vielen Schulen die Ausstattung und ausgebildete Lehrkräfte fehlen. Ein Beispiel aus meiner Umgebung: Ein Verein in Douala bietet Kindern Kurse mit einfachen Robotern an, ganz ohne Bildschirm – die Kinder sind begeistert. Ich persönlich vertrete die Auffassung, dass die Grundlagen des Programmierens in die Grundschule gehören, allerdings spielerisch und ohne Notendruck. Zusammenfassend lässt sich sagen: Entscheidend ist nicht das Alter, sondern die Art, wie unterrichtet wird. Vielen Dank für Ihre Aufmerksamkeit.',
      },
      {
        teil: 2, title: 'Eine Diskussion führen', minutes: 5, points: 50,
        consigne: 'Diskutieren Sie mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner über die Frage: „Sollten Flüge innerhalb eines Landes verboten werden, wenn es eine Zugverbindung gibt?“ Tauschen Sie Argumente aus, reagieren Sie auf die Argumente der anderen Person und versuchen Sie, zu einem Ergebnis zu kommen.',
        cards: ['Sollten Inlandsflüge verboten werden, wenn es eine Zugverbindung gibt?', 'Mögliche Aspekte: Klima · Zeit · Kosten · Freiheit · Arbeitsplätze · ländliche Regionen'],
        phrases: ['Ich bin fest davon überzeugt, dass …', 'Sie sagen also, dass … Da muss ich widersprechen.', 'Das ist ein berechtigter Einwand, aber …', 'Was halten Sie davon, wenn …?', 'In diesem Punkt gebe ich Ihnen recht.', 'Können wir uns darauf einigen, dass …?'],
        model: 'Ich bin fest davon überzeugt, dass Kurzstreckenflüge verboten werden sollten, wenn der Zug weniger als vier Stunden braucht. Der Klimaschaden ist enorm. – Das ist ein berechtigter Punkt, aber ein Verbot greift stark in die Freiheit ein. Viele Geschäftsleute verlieren damit Zeit. – Sie sagen also, dass Zeit wichtiger ist als Klimaschutz? Rechnet man den Weg zum Flughafen und die Sicherheitskontrolle mit ein, ist der Zug oft gar nicht langsamer. – In diesem Punkt gebe ich Ihnen recht. Allerdings ist die Bahn häufig unpünktlich und teurer als das Flugzeug. – Genau deshalb müsste man gleichzeitig in die Bahn investieren. Was halten Sie davon, wenn das Verbot erst gilt, wenn die Zugverbindung zuverlässig ist? – Damit könnte ich leben. Können wir uns darauf einigen, dass ein Verbot nur zusammen mit einem besseren Bahnangebot sinnvoll ist? – Einverstanden.',
      },
    ],
  },
};
