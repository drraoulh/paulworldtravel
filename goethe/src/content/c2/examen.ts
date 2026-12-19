/*
 * C2 mock exam: a complete, unseen exam in the format of the Goethe-Zertifikat C2:
 * Großes Deutsches Sprachdiplom. Lesen 30 items (80 min), Hören 30 items (about 35 min),
 * Schreiben 10 reformulations + 1 text (80 min), Sprechen 2 parts (individual exam).
 */

import type { Examen } from '../examen';

const ABC = ['a', 'b', 'c'];
const ABCD = ['a', 'b', 'c', 'd'];
const AH = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const JN = ['Ja', 'Nein'];

export const C2_EXAMEN: Examen = {
  modules: [
    {
      key: 'lesen',
      minutes: 80,
      parts: [
        {
          slug: 'lesen-1', module: 'lesen', teil: 1, title: 'Ein Kommentar', minutes: 25,
          consigne: 'Lesen Sie den Kommentar. Wählen Sie bei den Aufgaben 1 bis 10 die richtige Lösung a, b, c oder d.',
          text: 'Die Diktatur der Bewertung\n\nNeulich bat mich mein Friseur, ihn im Internet mit fünf Sternen zu bewerten. Er tat es nicht unverschämt, eher verlegen, als bitte er um einen Gefallen, der ihm selbst unangenehm war. Ich habe ihm den Gefallen getan – er schneidet tatsächlich gut –, aber auf dem Heimweg ließ mich die Szene nicht los.\n\nWir leben in einer Welt, in der alles bewertet wird: das Hotel, das Restaurant, der Arzt, die Handwerkerin, der Fahrer, der uns nach Hause bringt. Was als Instrument der Verbraucher begann, die sich gegen schlechte Dienstleistungen wehren wollten, hat sich längst verselbstständigt. Inzwischen entscheiden ein paar Sterne darüber, ob ein kleines Café überlebt oder schließen muss.\n\nDas Problem ist nicht die Bewertung an sich. Dass ich vor einer Reise nachlesen kann, ob ein Hotel sauber ist, empfinde ich als Errungenschaft. Das Problem ist die Logik, die dahintersteht. Fünf Sterne sind zur Norm geworden; vier Sterne gelten bereits als Warnsignal. Wer einen Fahrer mit vier Sternen bewertet, weil die Fahrt schlicht in Ordnung war, gefährdet womöglich dessen Existenz – ohne es zu wissen.\n\nHinzu kommt, dass Bewertungen selten das messen, was sie zu messen vorgeben. Eine Ärztin, die sich Zeit nimmt und unangenehme Wahrheiten ausspricht, schneidet oft schlechter ab als ein Kollege, der jedem gibt, was er hören will. Ein Restaurant wird für die lange Wartezeit an einem Samstagabend abgestraft, nicht für sein Essen. Die Sterne verraten mehr über die Laune der Bewertenden als über die Qualität des Bewerteten.\n\nUnd wir selbst? Wir verwandeln uns in kleine Prüfer, die jede Begegnung auf ihren Nutzwert hin abklopfen. Die Kellnerin wird nicht mehr als Mensch wahrgenommen, der einen anstrengenden Tag haben mag, sondern als Dienstleistung, die zu funktionieren hat. Dass diese Haltung auf uns zurückfällt, merken wir spätestens, wenn wir selbst bewertet werden – vom Arbeitgeber, vom Vermieter, von der Bank.\n\nWas also tun? Bewertungsplattformen abzuschaffen, wäre weder realistisch noch wünschenswert. Aber wir könnten anfangen, ehrlicher zu bewerten – und großzügiger. Ein „gut“ sollte wieder gut sein dürfen. Und vielleicht sollten wir gelegentlich ganz darauf verzichten, ein Urteil abzugeben, und uns stattdessen einfach bedanken. Mein Friseur jedenfalls hat sich über meinen persönlichen Dank mehr gefreut als über die Sterne. Sagt er.',
          items: [
            { q: 'Wie verhält sich der Friseur, als er um eine Bewertung bittet?', options: ['fordernd', 'etwas peinlich berührt', 'gleichgültig', 'stolz'], answer: 1, why: '„eher verlegen“, ihm selbst unangenehm.' },
            { q: 'Ursprünglich sollten Bewertungen …', options: ['Unternehmen bei der Werbung helfen.', 'Kunden vor schlechten Leistungen schützen.', 'den Staat informieren.', 'Arbeitsplätze schaffen.'], answer: 1, why: 'Instrument der Verbraucher gegen schlechte Dienstleistungen.' },
            { q: '„hat sich längst verselbstständigt“ bedeutet:', options: ['ist unter Kontrolle.', 'hat eine eigene, unkontrollierte Dynamik entwickelt.', 'ist verschwunden.', 'ist kostenpflichtig geworden.'], answer: 1, why: 'Etwas entwickelt sich unabhängig vom ursprünglichen Zweck.' },
            { q: 'Grundsätzlich hält der Autor Bewertungen …', options: ['für völlig nutzlos.', 'durchaus für nützlich.', 'für gefährlich für Verbraucher.', 'für zu teuer.'], answer: 1, why: '„empfinde ich als Errungenschaft“.' },
            { q: 'Eine Bewertung mit vier Sternen …', options: ['gilt heute als sehr gut.', 'kann ungewollt schaden.', 'wird nicht angezeigt.', 'ist selten.'], answer: 1, why: '„gefährdet womöglich dessen Existenz – ohne es zu wissen“.' },
            { q: 'Am Beispiel der Ärztin zeigt der Autor, dass …', options: ['Ärzte zu wenig Zeit haben.', 'Bewertungen die tatsächliche Qualität oft verfehlen.', 'Patienten immer ehrlich bewerten.', 'gute Ärzte gute Bewertungen haben.'], answer: 1, why: 'Bewertungen messen selten, was sie vorgeben.' },
            { q: 'Was verraten Sterne laut dem Autor vor allem?', options: ['die Qualität der Leistung', 'die Stimmung der Bewertenden', 'den Preis', 'die Lage'], answer: 1, why: '„mehr über die Laune der Bewertenden“.' },
            { q: 'Die Bewertungskultur verändert nach Ansicht des Autors …', options: ['nur die Unternehmen.', 'auch unseren Blick auf andere Menschen.', 'die Preise.', 'nichts.'], answer: 1, why: 'Die Kellnerin wird als Dienstleistung wahrgenommen.' },
            { q: 'Der Autor schlägt vor, …', options: ['alle Plattformen zu schließen.', 'fairer und manchmal gar nicht zu bewerten.', 'nur noch fünf Sterne zu vergeben.', 'Bewertungen zu bezahlen.'], answer: 1, why: 'Ehrlicher, großzügiger, gelegentlich nur danken.' },
            { q: 'Das letzte Wort „Sagt er.“ wirkt …', options: ['empört.', 'leicht ironisch.', 'traurig.', 'feierlich.'], answer: 1, why: 'Ein augenzwinkernder Zweifel an der Aussage des Friseurs.' },
          ],
        },
        {
          slug: 'lesen-2', module: 'lesen', teil: 2, title: 'Ein Sachtext mit Satzlücken', minutes: 20,
          consigne: 'Lesen Sie den Text. Welcher Satz passt in die Lücken 1 bis 6? Zwei Sätze passen nicht.',
          text: 'Wenn Städte schwitzen\n\nIn den Sommermonaten liegen die Temperaturen in Großstädten oft mehrere Grad über denen des Umlands. (1) ___ Asphalt, Beton und Glas speichern die Wärme des Tages und geben sie nachts langsam wieder ab.\n\nFür die Gesundheit hat das ernste Folgen. (2) ___ Vor allem ältere Menschen, Kleinkinder und chronisch Kranke sind gefährdet, wenn die Temperatur auch nachts nicht unter zwanzig Grad sinkt.\n\nStadtplaner setzen deshalb zunehmend auf das Konzept der „Schwammstadt“. (3) ___ Begrünte Dächer, Mulden in Parks und durchlässige Gehwege nehmen Regen auf, statt ihn sofort in die Kanalisation zu leiten.\n\nDas verdunstende Wasser kühlt die Umgebung spürbar. (4) ___ Ein einzelner großer Baum kann an einem heißen Tag so viel kühlen wie mehrere Klimaanlagen – ohne Strom zu verbrauchen.\n\nAllerdings braucht der Umbau Zeit und Platz. (5) ___ Ein Parkplatz, der einem Baum weichen soll, sorgt in vielen Stadtteilen für heftigen Protest.\n\nEinige Städte gehen deshalb kleinere Schritte. (6) ___ Auch Trinkbrunnen und kühle Räume in öffentlichen Gebäuden, in die sich Menschen an Hitzetagen zurückziehen können, gehören dazu.',
          ads: [
            'Fachleute sprechen von städtischen Wärmeinseln.',
            'In heißen Sommern sterben in Deutschland Tausende Menschen an den Folgen der Hitze.',
            'Die Idee: Die Stadt soll Wasser aufsaugen und speichern wie ein Schwamm.',
            'Noch wirksamer sind Bäume, die zusätzlich Schatten spenden.',
            'Gerade in dicht bebauten Vierteln konkurriert das Grün mit anderen Nutzungen.',
            'Sie erstellen Hitzeaktionspläne, die etwa vorsehen, gefährdete Menschen bei Hitzewarnungen anzurufen.',
            'Im Winter ist der Unterschied zwischen Stadt und Land kaum messbar.',
            'Klimaanlagen sind in deutschen Wohnungen bislang selten.',
          ],
          items: [
            { q: 'Lücke 1', options: AH, answer: 0, why: 'Phänomen benennen → Wärmeinseln; danach die Erklärung.' },
            { q: 'Lücke 2', options: AH, answer: 1, why: 'Folgen für die Gesundheit → Hitzetote; danach gefährdete Gruppen.' },
            { q: 'Lücke 3', options: AH, answer: 2, why: '„Schwammstadt“ → die Idee wird erklärt.' },
            { q: 'Lücke 4', options: AH, answer: 3, why: 'Kühlung → noch wirksamer: Bäume; danach das Baum-Beispiel.' },
            { q: 'Lücke 5', options: AH, answer: 4, why: 'Platz → Konkurrenz mit anderen Nutzungen; danach der Parkplatz.' },
            { q: 'Lücke 6', options: AH, answer: 5, why: 'Kleinere Schritte → Hitzeaktionspläne; „Auch … gehören dazu“. g und h passen nicht.' },
          ],
        },
        {
          slug: 'lesen-3', module: 'lesen', teil: 3, title: 'Eine Reportage', minutes: 25,
          consigne: 'Lesen Sie die Reportage. Wählen Sie bei den Aufgaben 1 bis 6 die richtige Lösung a, b oder c.',
          text: 'Die letzte Druckerei des Viertels\n\nZwischen einem Handyladen und einem Sushi-Restaurant liegt im Leipziger Westen eine Werkstatt, in der die Zeit stehen geblieben zu sein scheint. In Holzkästen lagern Tausende Bleibuchstaben, sortiert nach Schriftart und Größe; an der Wand hängen Plakate von Konzerten, die vor fünfzig Jahren stattfanden. Hier arbeitet Renate Köhler, 71, Buchdruckerin in dritter Generation.\n\nIhr Großvater gründete die Druckerei 1921. Damals gab es in der Straße sechs Betriebe dieser Art. „Wir druckten alles: Hochzeitskarten, Fahrpläne, Formulare für die Behörden“, erzählt Köhler. Mit dem Siegeszug des Computers verschwand ein Betrieb nach dem anderen. Dass ihrer überlebte, verdankt sie nach eigener Aussage weniger kaufmännischem Geschick als „purer Sturheit“.\n\nUnd einer Entwicklung, mit der niemand gerechnet hatte. Seit etwa zehn Jahren entdecken junge Grafikdesignerinnen und Künstler den Buchdruck neu. Sie schätzen gerade das, was ihn früher unattraktiv machte: dass er langsam ist, dass jeder Druck ein wenig anders aussieht, dass man die Buchstaben im Papier fühlen kann. Köhler bietet inzwischen Wochenendkurse an, die regelmäßig ausgebucht sind.\n\nOb sie diese Begeisterung teilt? Köhler zögert. „Ich freue mich, dass die jungen Leute kommen. Aber manchmal habe ich das Gefühl, sie suchen eher ein Gefühl als ein Handwerk.“ Den Beruf richtig zu lernen, dauere Jahre. Wer nur am Wochenende komme, bekomme davon bestenfalls einen Eindruck.\n\nWirtschaftlich trägt sich die Druckerei durch die Kurse und durch Aufträge von Hochzeitspaaren, die sich bewusst für etwas Besonderes entscheiden. Reich wird man damit nicht. Die Miete ist in den letzten Jahren stark gestiegen, seit das Viertel bei jungen Familien beliebt geworden ist.\n\nEine Nachfolgerin hat Köhler noch nicht gefunden. Ein Museum hat angeboten, die Maschinen zu übernehmen. „Das wäre das Vernünftigste“, sagt sie. „Aber eine Maschine im Museum ist eine tote Maschine.“ Noch hofft sie, dass sich unter den Kursteilnehmern jemand findet, der bleibt.',
          items: [
            { q: 'Die Druckerei …', options: ['ist modern eingerichtet.', 'wirkt wie aus einer anderen Zeit.', 'liegt außerhalb der Stadt.'], answer: 1, why: '„in der die Zeit stehen geblieben zu sein scheint“.' },
            { q: 'Dass die Druckerei überlebt hat, erklärt Köhler vor allem mit …', options: ['ihrem Geschäftssinn.', 'ihrer Hartnäckigkeit.', 'staatlicher Unterstützung.'], answer: 1, why: '„purer Sturheit“.' },
            { q: 'Junge Gestalter schätzen am Buchdruck, dass …', options: ['er schnell und billig ist.', 'jedes Ergebnis leicht unterschiedlich ist.', 'er keine Ausbildung erfordert.'], answer: 1, why: '„dass jeder Druck ein wenig anders aussieht“.' },
            { q: 'Gegenüber den Kursteilnehmern ist Köhler …', options: ['uneingeschränkt begeistert.', 'erfreut, aber auch skeptisch.', 'ablehnend.'], answer: 1, why: 'Sie freut sich, aber „sie suchen eher ein Gefühl als ein Handwerk“.' },
            { q: 'Die wirtschaftliche Lage der Druckerei …', options: ['ist ausgezeichnet.', 'ist bescheiden, auch wegen höherer Mieten.', 'hängt von Behördenaufträgen ab.'], answer: 1, why: '„Reich wird man damit nicht“, Miete gestiegen.' },
            { q: 'Das Angebot des Museums …', options: ['hat Köhler bereits angenommen.', 'hält sie für vernünftig, möchte es aber nicht.', 'hat sie nie erhalten.'], answer: 1, why: '„Das wäre das Vernünftigste … Aber eine Maschine im Museum ist eine tote Maschine.“' },
          ],
        },
        {
          slug: 'lesen-4', module: 'lesen', teil: 4, title: 'Anzeigen', minutes: 10,
          consigne: 'Lesen Sie die vier Anzeigen für Stipendien und Programme. Zu welcher Anzeige passen die Aussagen 1 bis 8? Die Anzeigen können mehrmals gewählt werden.',
          ads: [
            'Stiftung Brückenbau\nStipendium für Nachwuchsjournalistinnen und -journalisten aus Afrika\nZwölf Monate Hospitanz in einer deutschen Redaktion, monatlich 1.400 €. Voraussetzung: Deutsch mindestens C1, zwei Jahre Berufserfahrung. Bewerbung mit Arbeitsproben bis 31. Januar.',
            'Literaturhaus am See\nAufenthaltsstipendium für Übersetzerinnen und Übersetzer\nDrei Monate Wohnen und Arbeiten in einem Gästehaus am Bodensee, ohne Präsenzpflicht bei Veranstaltungen. Gefördert werden Übersetzungen deutschsprachiger Literatur in eine andere Sprache. Ein Verlagsvertrag muss vorliegen.',
            'Programm „Wissenschaft im Dialog“\nForschungsaufenthalt für Promovierende\nSechs Monate an einer deutschen Hochschule Ihrer Wahl. Reisekosten und Krankenversicherung werden übernommen. Eine Betreuungszusage der Gasthochschule ist der Bewerbung beizufügen. Bewerbung jederzeit möglich.',
            'Kulturverein Mosaik e. V.\nEhrenamtliche Kulturlotsinnen und -lotsen gesucht\nSie begleiten neu zugewanderte Familien zu Theater, Museen und Konzerten. Keine Vorkenntnisse nötig, eine kurze Einführung erhalten Sie von uns. Aufwandsentschädigung: Freikarten für alle Veranstaltungen.',
          ],
          items: [
            { q: 'Sie müssen bereits einen Vertrag mit einem Verlag haben.', options: ABCD, answer: 1, why: '„Ein Verlagsvertrag muss vorliegen.“' },
            { q: 'Für dieses Angebot gibt es keine Frist.', options: ABCD, answer: 2, why: '„Bewerbung jederzeit möglich.“' },
            { q: 'Sie bekommen kein Geld, aber kostenlosen Eintritt.', options: ABCD, answer: 3, why: 'Aufwandsentschädigung: Freikarten.' },
            { q: 'Sie müssen Beispiele Ihrer Arbeit einreichen.', options: ABCD, answer: 0, why: '„Bewerbung mit Arbeitsproben“.' },
            { q: 'Eine Einrichtung in Deutschland muss Ihnen vorher zusagen.', options: ABCD, answer: 2, why: 'Betreuungszusage der Gasthochschule.' },
            { q: 'Erfahrung ist keine Voraussetzung.', options: ABCD, answer: 3, why: '„Keine Vorkenntnisse nötig“.' },
            { q: 'Unterkunft gehört zum Angebot.', options: ABCD, answer: 1, why: 'Wohnen in einem Gästehaus am Bodensee.' },
            { q: 'Ein bestimmtes Sprachniveau wird verlangt.', options: ABCD, answer: 0, why: 'Deutsch mindestens C1.' },
          ],
        },
      ],
    },
    {
      key: 'horen',
      minutes: 35,
      parts: [
        {
          slug: 'horen-1', module: 'horen', teil: 1, title: 'Ausschnitte aus Radiosendungen', minutes: 12, plays: 1,
          consigne: 'Sie hören fünf Ausschnitte aus Radiosendungen. Zu jedem Ausschnitt gibt es drei Aussagen. Entscheiden Sie, ob die Aussagen mit dem Text übereinstimmen (Ja) oder nicht (Nein). Sie hören die Texte einmal.',
          items: [
            { q: '1: Immer mehr Menschen leihen sich Werkzeug, statt es zu kaufen.', options: JN, answer: 0, why: 'Leihläden verzeichnen stark steigende Nutzerzahlen.', script: [
              { v: 'f', text: 'Wozu eine Bohrmaschine kaufen, die man im Leben durchschnittlich dreizehn Minuten benutzt? Diese Frage stellen sich offenbar immer mehr Menschen. Leihläden, in denen man gegen eine kleine Jahresgebühr Werkzeug, Campingausrüstung oder Nähmaschinen ausleihen kann, verzeichnen stark steigende Nutzerzahlen. Die Betreiber arbeiten fast ausschließlich ehrenamtlich. Das größte Problem sei nicht der Verschleiß, sagen sie, sondern Geräte, die schlicht nicht zurückgebracht würden.' },
            ] },
            { q: '1: Die Mitarbeiter der Leihläden werden gut bezahlt.', options: JN, answer: 1, why: 'Sie arbeiten fast ausschließlich ehrenamtlich.', sameAudio: true },
            { q: '1: Die Geräte gehen vor allem durch Abnutzung kaputt.', options: JN, answer: 1, why: 'Größtes Problem: Geräte werden nicht zurückgebracht.', sameAudio: true },
            { q: '2: Die Stadt hat die Straßenbeleuchtung nachts reduziert.', options: JN, answer: 0, why: 'Seit Herbst wird nach Mitternacht jede zweite Laterne abgeschaltet.', script: [
              { v: 'm', text: 'Seit dem Herbst schaltet die Stadt nach Mitternacht jede zweite Straßenlaterne ab. Die Einsparungen sind beträchtlich, doch viele Bürgerinnen und Bürger fühlen sich auf dem Heimweg unsicherer. Die Polizei kann allerdings keinen Anstieg von Straftaten feststellen. Naturschützer begrüßen die Maßnahme ausdrücklich, weil künstliches Licht Insekten und Zugvögel erheblich stört.' },
            ] },
            { q: '2: Seitdem gibt es mehr Kriminalität.', options: JN, answer: 1, why: 'Die Polizei stellt keinen Anstieg fest.', sameAudio: true },
            { q: '2: Die Maßnahme nützt auch Tieren.', options: JN, answer: 0, why: 'Licht stört Insekten und Zugvögel.', sameAudio: true },
            { q: '3: Die Sprecherin hält Hausaufgaben für überflüssig.', options: JN, answer: 1, why: 'Sie hält kurze, gezielte Hausaufgaben für sinnvoll.', script: [
              { v: 'f', text: 'Hausaufgaben abschaffen, ja oder nein? Ich halte beide Extreme für falsch. Stundenlanges Abschreiben von Übungen bringt nachweislich wenig, kurze, gezielte Aufgaben dagegen festigen das Gelernte. Was mich aber vor allem stört: Hausaufgaben verstärken die Ungleichheit. Wer Eltern hat, die helfen können, ist klar im Vorteil. Deshalb plädiere ich dafür, die Übungszeit in die Schule zu verlegen, mit Lehrkräften, die dann auch ansprechbar sind.' },
            ] },
            { q: '3: Hausaufgaben benachteiligen nach ihrer Meinung manche Kinder.', options: JN, answer: 0, why: 'Sie verstärken die Ungleichheit.', sameAudio: true },
            { q: '3: Sie schlägt vor, mehr Hausaufgaben am Wochenende zu geben.', options: JN, answer: 1, why: 'Sie will die Übungszeit in die Schule verlegen.', sameAudio: true },
            { q: '4: Der Bericht handelt von einem Rückgang des Fahrradverkehrs.', options: JN, answer: 1, why: 'Der Radverkehr ist um 40 % gestiegen.', script: [
              { v: 'm', text: 'Nachdem die Stadt im vergangenen Jahr auf der Hauptstraße eine Autospur in einen breiten Radweg umgewandelt hat, ist der Radverkehr dort um vierzig Prozent gestiegen. Die befürchteten Staus sind weitgehend ausgeblieben. Die Einzelhändler, die anfangs heftig protestiert hatten, berichten von stabilen Umsätzen. Unzufrieden sind vor allem Lieferdienste, die nun keine Haltemöglichkeiten mehr finden.' },
            ] },
            { q: '4: Die Händler haben keine Einbußen gemeldet.', options: JN, answer: 0, why: 'Sie berichten von stabilen Umsätzen.', sameAudio: true },
            { q: '4: Lieferdienste begrüßen die Veränderung.', options: JN, answer: 1, why: 'Sie sind unzufrieden: keine Haltemöglichkeiten.', sameAudio: true },
            { q: '5: Die Forscherin hat die Wirkung von Musik auf Pflanzen untersucht.', options: JN, answer: 1, why: 'Es geht um Musik und Schmerzen bei Patienten.', script: [
              { v: 'f', text: 'In unserer Studie haben Patientinnen und Patienten nach einer Operation täglich eine halbe Stunde Musik ihrer Wahl gehört. Im Vergleich zur Kontrollgruppe benötigten sie deutlich weniger Schmerzmittel. Erstaunlich war, dass die Art der Musik kaum eine Rolle spielte, ob Klassik, Jazz oder Schlager. Wichtig war allein, dass die Menschen sie selbst ausgesucht hatten. Wir vermuten, dass das Gefühl von Kontrolle entscheidend ist.' },
            ] },
            { q: '5: Klassische Musik wirkte am besten.', options: JN, answer: 1, why: 'Die Art der Musik spielte kaum eine Rolle.', sameAudio: true },
            { q: '5: Die eigene Auswahl der Musik war offenbar wichtig.', options: JN, answer: 0, why: 'Entscheidend war, dass sie sie selbst ausgesucht hatten.', sameAudio: true },
          ],
        },
        {
          slug: 'horen-2', module: 'horen', teil: 2, title: 'Ein informelles Gespräch', minutes: 8, plays: 2, sharedAudio: true,
          consigne: 'Sie hören ein Gespräch zwischen zwei Kollegen. Sie hören den Text zweimal. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
          items: [
            { q: 'Miriam ist verärgert, weil …', options: ['ihr Projekt gestrichen wurde.', 'ein Kollege ihre Idee als seine ausgegeben hat.', 'sie zu viele Überstunden macht.'], answer: 1, why: 'Thomas hat ihren Vorschlag als seinen präsentiert.', script: [
              { v: 'm', text: 'Miriam, du siehst aus, als würdest du gleich explodieren.' },
              { v: 'f', text: 'So ungefähr. Stell dir vor, Thomas hat in der Sitzung meinen Vorschlag für das neue Kundenportal präsentiert, als wäre es seine Idee gewesen. Ich hatte ihm das Konzept letzte Woche gezeigt, um seine Meinung zu hören.' },
              { v: 'm', text: 'Hast du in der Sitzung etwas gesagt?' },
              { v: 'f', text: 'Nein, ich war viel zu überrumpelt. Und hinterher dachte ich: Wenn ich jetzt zur Chefin gehe, wirkt das kleinlich.' },
              { v: 'm', text: 'Kleinlich finde ich das überhaupt nicht. Aber ich würde zuerst mit Thomas selbst sprechen. Vielleicht war ihm gar nicht bewusst, wie das ankommt.' },
              { v: 'f', text: 'Du bist zu gutmütig. Der weiß genau, was er tut. Er bewirbt sich doch auf die Teamleitung.' },
              { v: 'm', text: 'Mag sein. Trotzdem: Wenn du direkt zur Chefin gehst, steht Aussage gegen Aussage. Hast du das Konzept irgendwo schriftlich?' },
              { v: 'f', text: 'Ja, ich habe es ihm per Mail geschickt. Mit Datum.' },
              { v: 'm', text: 'Na also. Dann sprich mit ihm, ganz sachlich, und mach klar, dass du das nicht noch einmal hinnimmst. Und schick der Chefin beim nächsten Mal deine Ideen gleich selbst.' },
              { v: 'f', text: 'Gut. Ich spreche morgen mit ihm. Aber wenn er sich herausredet, gehe ich zur Chefin.' },
            ] },
            { q: 'In der Sitzung …', options: ['hat Miriam sofort widersprochen.', 'hat Miriam nichts gesagt.', 'war Miriam nicht anwesend.'], answer: 1, why: '„ich war viel zu überrumpelt“.' },
            { q: 'Ihr Kollege rät ihr, …', options: ['sofort zur Chefin zu gehen.', 'zuerst mit Thomas zu reden.', 'die Sache zu vergessen.'], answer: 1, why: '„ich würde zuerst mit Thomas selbst sprechen“.' },
            { q: 'Miriams Position ist stark, weil …', options: ['es Zeugen gibt.', 'sie die Idee schriftlich belegen kann.', 'die Chefin ihr glaubt.'], answer: 1, why: 'E-Mail mit Datum.' },
            { q: 'Am Ende beschließt Miriam, …', options: ['zu kündigen.', 'erst mit Thomas zu sprechen und notfalls die Chefin einzuschalten.', 'sich selbst auf die Teamleitung zu bewerben.'], answer: 1, why: 'Morgen mit ihm sprechen; wenn er sich herausredet, zur Chefin.' },
          ],
        },
        {
          slug: 'horen-3', module: 'horen', teil: 3, title: 'Ein Experteninterview', minutes: 15, plays: 2, sharedAudio: true,
          consigne: 'Sie hören ein Interview mit einem Ökonomen zum Thema „Bargeld“. Sie hören den Text zweimal. Wählen Sie bei den Aufgaben 1 bis 10 die richtige Lösung a, b oder c.',
          items: [
            { q: 'In Deutschland …', options: ['zahlen die meisten nur noch mit Karte.', 'ist Bargeld noch immer stark verbreitet.', 'ist Bargeld verboten.'], answer: 1, why: 'Ein großer Teil der Einkäufe wird noch bar bezahlt.', script: [
              { v: 'f', text: 'Herr Professor Albrecht, in vielen Ländern verschwindet das Bargeld. In Deutschland hält man daran fest. Warum?' },
              { v: 'm', text: 'Tatsächlich wird bei uns noch ein großer Teil der Einkäufe an der Ladenkasse bar bezahlt, deutlich mehr als etwa in Schweden. Das hat historische Gründe. Die Deutschen haben im zwanzigsten Jahrhundert zweimal erlebt, wie ihr Erspartes wertlos wurde. Bargeld, das man in der Hand hält, vermittelt ein Gefühl von Sicherheit, auch wenn das rational nicht immer begründet ist.' },
              { v: 'f', text: 'Hat Bargeld auch praktische Vorteile?' },
              { v: 'm', text: 'Durchaus. Es funktioniert ohne Strom und ohne Netz, was bei einem größeren Ausfall entscheidend sein kann. Und es hinterlässt keine Datenspuren. Wer mit Karte zahlt, verrät seiner Bank und unter Umständen weiteren Unternehmen, was er wann und wo kauft. Viele Menschen wollen das nicht, und das halte ich für legitim.' },
              { v: 'f', text: 'Kritiker sagen, Bargeld erleichtere Schwarzarbeit und Geldwäsche.' },
              { v: 'm', text: 'Das ist nicht von der Hand zu weisen. Allerdings glaube ich nicht, dass die Abschaffung das Problem löst. Professionelle Kriminelle weichen auf andere Wege aus, etwa auf Kryptowährungen. Getroffen würden eher die kleinen Leute, die ihr Haushaltsgeld in bar einteilen, weil sie so den Überblick behalten.' },
              { v: 'f', text: 'Wer wäre denn besonders betroffen?' },
              { v: 'm', text: 'Ältere Menschen, die mit digitalen Zahlungsmitteln wenig vertraut sind, und Menschen ohne Bankkonto, etwa Wohnungslose. Auch Kinder lernen den Umgang mit Geld am besten mit Münzen und Scheinen. Ein Taschengeld auf dem Handy ist viel abstrakter.' },
              { v: 'f', text: 'Wie sehen Sie die Zukunft?' },
              { v: 'm', text: 'Der Anteil des Bargelds wird weiter sinken, das ist kaum aufzuhalten. Aber ich halte es für wichtig, dass der Staat garantiert, dass man überall mit Bargeld bezahlen darf. Sonst entsteht eine Spaltung zwischen denen, die mithalten, und denen, die abgehängt werden. Das Beispiel Schweden zeigt übrigens, dass man dort inzwischen wieder über eine solche Garantie diskutiert, weil Teile der Bevölkerung Probleme bekamen.' },
              { v: 'f', text: 'Und der digitale Euro?' },
              { v: 'm', text: 'Er könnte eine gute Ergänzung sein, wenn er den Datenschutz ernst nimmt. Als Ersatz für Bargeld sehe ich ihn nicht.' },
            ] },
            { q: 'Die Vorliebe für Bargeld erklärt Prof. Albrecht mit …', options: ['niedrigen Gebühren.', 'historischen Erfahrungen.', 'schlechter Technik.'], answer: 1, why: 'Zweimal wurde Erspartes wertlos.' },
            { q: 'Das Gefühl von Sicherheit durch Bargeld ist …', options: ['immer vernünftig begründet.', 'nicht immer rational.', 'unbegründet.'], answer: 1, why: '„auch wenn das rational nicht immer begründet ist“.' },
            { q: 'Ein praktischer Vorteil von Bargeld ist, dass …', options: ['es Zinsen bringt.', 'es auch bei Stromausfall funktioniert.', 'es leichter zu transportieren ist.'], answer: 1, why: 'Ohne Strom und ohne Netz.' },
            { q: 'Den Wunsch, keine Datenspuren zu hinterlassen, hält er für …', options: ['übertrieben.', 'berechtigt.', 'gefährlich.'], answer: 1, why: '„das halte ich für legitim“.' },
            { q: 'Eine Abschaffung des Bargelds würde nach seiner Ansicht …', options: ['die Kriminalität beenden.', 'vor allem normale Bürger treffen.', 'Kryptowährungen verbieten.'], answer: 1, why: 'Kriminelle weichen aus, getroffen würden die kleinen Leute.' },
            { q: 'Manche Menschen zahlen bar, weil …', options: ['sie so ihre Ausgaben besser kontrollieren.', 'Karten zu teuer sind.', 'Geschäfte keine Karten nehmen.'], answer: 0, why: 'Sie teilen ihr Haushaltsgeld bar ein, um den Überblick zu behalten.' },
            { q: 'Für Kinder ist Bargeld nach seiner Meinung …', options: ['überflüssig.', 'anschaulicher als digitales Geld.', 'gefährlich.'], answer: 1, why: 'Ein Taschengeld auf dem Handy ist abstrakter.' },
            { q: 'Er fordert vom Staat, …', options: ['Bargeld abzuschaffen.', 'das Recht auf Barzahlung zu sichern.', 'Kartenzahlung zu verbieten.'], answer: 1, why: 'Garantieren, dass man überall bar zahlen darf.' },
            { q: 'Den digitalen Euro sieht er als …', options: ['vollständigen Ersatz für Bargeld.', 'mögliche Ergänzung unter Bedingungen.', 'Gefahr für die Wirtschaft.'], answer: 1, why: 'Gute Ergänzung, wenn der Datenschutz stimmt; kein Ersatz.' },
          ],
        },
      ],
    },
    {
      key: 'schreiben',
      minutes: 80,
      weights: [25, 75],
      parts: [
        {
          slug: 'schreiben-1', module: 'schreiben', teil: 1, title: 'Ein Kurzreferat überarbeiten', minutes: 20,
          consigne: 'Ein Kurzreferat soll stilistisch überarbeitet werden. Wählen Sie für jede markierte Passage die Umformulierung, die das vorgegebene Wort enthält und dieselbe Bedeutung hat.',
          text: 'Kurzreferat: Lesen auf Papier oder am Bildschirm?\n\nMein Referat beschäftigt sich mit der Frage, (1) wie das Medium das Leseverständnis beeinflusst. (2) Forscher haben mehr als fünfzig Studien ausgewertet. (3) Wie die Ergebnisse zeigen, verstehen Leser längere Sachtexte auf Papier besser. (4) Bei kurzen Texten unterscheiden sich die Ergebnisse dagegen kaum. (5) Weil man am Bildschirm schneller liest, übersieht man häufiger Details. (6) Es ist überraschend, dass gerade junge Menschen davon betroffen sind. (7) Obwohl sie mit digitalen Medien aufgewachsen sind, schneiden sie am Bildschirm schlechter ab. (8) Man kann daraus aber nicht schließen, dass digitale Medien schlecht sind. (9) Es ist vielmehr nötig, dass man langsames Lesen auch am Bildschirm übt. (10) Schulen sollten das berücksichtigen.',
          items: [
            { q: '(1) Vorgabe: Einfluss', options: ['… welchen Einfluss das Medium auf das Leseverständnis hat.', '… wie der Einfluss das Leseverständnis beeinflusst.', '… ob das Medium Einfluss nimmt.'], answer: 0, why: 'beeinflussen = Einfluss haben auf.' },
            { q: '(2) Vorgabe: Auswertung', options: ['Forscher haben eine Auswertung von mehr als fünfzig Studien vorgenommen.', 'Die Auswertung hat Forscher ausgewertet.', 'Forscher werten eine Auswertung aus.'], answer: 0, why: 'eine Auswertung vornehmen = auswerten.' },
            { q: '(3) Vorgabe: zufolge', options: ['Den Ergebnissen zufolge verstehen Leser längere Sachtexte auf Papier besser.', 'Zufolge den Ergebnissen …', 'Die Ergebnisse zufolge …'], answer: 0, why: 'Nachgestellt, Dativ.' },
            { q: '(4) Vorgabe: Unterschied', options: ['Bei kurzen Texten gibt es dagegen kaum einen Unterschied.', 'Bei kurzen Texten unterscheidet der Unterschied kaum.', 'Kurze Texte haben Unterschied.'], answer: 0, why: 'sich kaum unterscheiden = kaum einen Unterschied geben.' },
            { q: '(5) Vorgabe: aufgrund', options: ['Aufgrund des schnelleren Lesens am Bildschirm übersieht man häufiger Details.', 'Aufgrund man schneller liest, …', 'Man liest aufgrund schneller.'], answer: 0, why: 'aufgrund + Genitiv.' },
            { q: '(6) Vorgabe: Überraschung', options: ['Zur Überraschung vieler sind gerade junge Menschen davon betroffen.', 'Die Überraschung betrifft junge Menschen.', 'Junge Menschen sind überraschend Überraschung.'], answer: 0, why: 'zur Überraschung + Genitiv.' },
            { q: '(7) Vorgabe: trotz', options: ['Trotz ihres Aufwachsens mit digitalen Medien schneiden sie am Bildschirm schlechter ab.', 'Trotz sie mit digitalen Medien aufgewachsen sind, …', 'Sie schneiden trotz schlechter ab.'], answer: 0, why: 'obwohl → trotz + Genitiv.' },
            { q: '(8) Vorgabe: lässt', options: ['Daraus lässt sich aber nicht schließen, dass digitale Medien schlecht sind.', 'Daraus lässt man nicht schließen.', 'Daraus lässt schließen nicht.'], answer: 0, why: 'sich lassen + Infinitiv = man kann.' },
            { q: '(9) Vorgabe: gilt', options: ['Vielmehr gilt es, langsames Lesen auch am Bildschirm zu üben.', 'Vielmehr gilt langsames Lesen geübt.', 'Es gilt vielmehr, dass es übt.'], answer: 0, why: 'es gilt, … zu = es ist nötig, … zu.' },
            { q: '(10) Vorgabe: Rechnung', options: ['Schulen sollten dem Rechnung tragen.', 'Schulen sollten die Rechnung bezahlen.', 'Schulen sollten Rechnung berücksichtigen.'], answer: 0, why: 'einer Sache Rechnung tragen = sie berücksichtigen.' },
          ],
        },
        {
          slug: 'schreiben-2', module: 'schreiben', teil: 2, title: 'Ein Leserbrief', minutes: 60,
          consigne: 'In einer Zeitung wurde die These vertreten: „Wer mehrere Sprachen sehr gut beherrscht, hat im Leben bessere Chancen.“ Schreiben Sie einen Leserbrief. Behandeln Sie alle Punkte.',
          writing: {
            words: 'environ 350 mots',
            points: [
              'Nehmen Sie Bezug auf die These und nennen Sie Ihre Position.',
              'Erläutern Sie, in welchen Bereichen Mehrsprachigkeit Vorteile bringt.',
              'Gehen Sie auf Grenzen oder Einwände ein.',
              'Beziehen Sie eigene Erfahrungen oder die Situation in Ihrem Land ein.',
              'Ziehen Sie ein Fazit oder formulieren Sie einen Appell.',
            ],
            model: 'Sehr geehrte Damen und Herren,\n\nIhr Artikel „Mehrsprachig zum Erfolg“ hat mich zum Nachdenken gebracht. Der These, wer mehrere Sprachen sehr gut beherrsche, habe bessere Lebenschancen, stimme ich grundsätzlich zu – allerdings nur mit einigen Einschränkungen.\n\nUnbestreitbar eröffnet Mehrsprachigkeit Türen. Auf dem Arbeitsmarkt sind Fachkräfte gefragt, die mit internationalen Partnern verhandeln oder Kundinnen in ihrer Muttersprache beraten können. Hinzu kommt der persönliche Gewinn: Wer eine Sprache spricht, erschließt sich eine Literatur, eine Denkweise, oft auch Freundschaften, die ihm sonst verschlossen blieben. Nicht zuletzt deuten Studien darauf hin, dass das ständige Wechseln zwischen Sprachen die geistige Flexibilität bis ins Alter fördert.\n\nGleichwohl greift es zu kurz, Sprachen allein als Schlüssel zum Erfolg darzustellen. Ob Mehrsprachigkeit Vorteile bringt, hängt maßgeblich davon ab, welche Sprachen man spricht und welches Ansehen sie genießen. Wer Englisch und Französisch beherrscht, gilt als weltgewandt; wer Fulfulde, Ewondo und Französisch spricht, wird in Europa häufig nicht als mehrsprachig wahrgenommen, sondern als jemand mit „Migrationshintergrund“. Insofern spiegelt die These eher gesellschaftliche Hierarchien wider, als dass sie sie erklärt.\n\nIch selbst bin in Yaoundé mit vier Sprachen aufgewachsen und habe Deutsch als fünfte gelernt. Beruflich hat mir das zweifellos genützt. Doch erst in Deutschland habe ich erlebt, wie unterschiedlich Sprachen bewertet werden: Meine Deutschkenntnisse wurden gelobt, meine Erstsprache interessierte niemanden.\n\nUnterm Strich plädiere ich deshalb dafür, Mehrsprachigkeit nicht nur zu feiern, wenn sie den „richtigen“ Sprachen gilt. Schulen sollten die Herkunftssprachen ihrer Schülerinnen und Schüler als Ressource begreifen und fördern. Erst dann wird die These Ihres Artikels für alle gelten.\n\nMit freundlichen Grüßen\nJean-Paul Atangana',
          },
        },
      ],
    },
  ],
  sprechen: {
    prep: 15,
    parts: [
      {
        teil: 1, title: 'Vortrag mit Anschlussfragen', minutes: 5, points: 50,
        consigne: 'Halten Sie einen Vortrag von etwa fünf Minuten zu folgendem Thema. Anschließend stellen Ihnen die Prüfenden Fragen. Thema: „Sollten Museen Kulturgüter aus der Kolonialzeit an die Herkunftsländer zurückgeben?“',
        cards: ['Thema: Rückgabe von Kulturgütern aus der Kolonialzeit', 'Gehen Sie auf die Entstehung der Sammlungen ein.', 'Stellen Sie Argumente für und gegen eine Rückgabe dar.', 'Beziehen Sie Beispiele ein (auch aus Ihrem Land).', 'Nehmen Sie begründet Stellung.'],
        phrases: ['Mein Vortrag befasst sich mit der Frage, ob …', 'Um die Debatte zu verstehen, muss man zunächst …', 'Befürworter einer Rückgabe argumentieren, dass …', 'Dem halten Kritiker entgegen, dass …', 'Ein aufschlussreiches Beispiel ist …', 'Ich vertrete die Auffassung, dass …, und zwar aus folgenden Gründen: …', 'Abschließend möchte ich festhalten, dass …'],
        model: 'Mein Vortrag befasst sich mit der Frage, ob europäische Museen Kulturgüter aus der Kolonialzeit zurückgeben sollten. Um die Debatte zu verstehen, muss man zunächst fragen, wie diese Objekte in die Sammlungen gelangt sind: Viele wurden nicht gekauft, sondern bei Militärexpeditionen geraubt oder unter Bedingungen erworben, die man kaum als freiwillig bezeichnen kann. Befürworter einer Rückgabe argumentieren, dass es sich um gestohlenes Eigentum handelt und dass diese Objekte für die Herkunftsgesellschaften eine religiöse oder historische Bedeutung haben, die in einer Vitrine verloren geht. Dem halten Kritiker entgegen, dass manche Herkunftsländer nicht über geeignete Museen verfügten und die Objekte in Europa mehr Menschen erreichten. Dieses Argument überzeugt mich wenig, denn es setzt voraus, dass Europa besser über fremdes Erbe entscheiden könne. Ein aufschlussreiches Beispiel sind die Benin-Bronzen, die Deutschland vor einigen Jahren an Nigeria übertragen hat; in Kamerun wird über die Rückgabe von Thronen und Masken diskutiert, die heute in Berlin und München stehen. Ich vertrete die Auffassung, dass Objekte, die nachweislich unrechtmäßig erworben wurden, zurückgegeben werden müssen, und zwar aus zwei Gründen: aus Respekt vor dem Eigentum und weil eine ehrliche Aufarbeitung der Geschichte ohne diesen Schritt nicht glaubwürdig ist. Das schließt Kooperationen nicht aus: Ausstellungen können gemeinsam konzipiert werden, Leihgaben in beide Richtungen sind möglich. Abschließend möchte ich festhalten, dass es nicht um Schuld, sondern um Verantwortung geht.',
      },
      {
        teil: 2, title: 'Pro-und-Kontra-Gespräch', minutes: 5, points: 50,
        consigne: 'Diskutieren Sie mit der Prüferin oder dem Prüfer über die These: „Wählen gehen sollte in einer Demokratie Pflicht sein.“ Vertreten Sie Ihre Meinung, reagieren Sie auf Gegenargumente und versuchen Sie, Ihr Gegenüber zu überzeugen.',
        cards: ['These: Wählen gehen sollte in einer Demokratie Pflicht sein.', 'Mögliche Aspekte: Legitimität · Freiheit · Beteiligung benachteiligter Gruppen · Proteststimmen · Erfahrungen anderer Länder'],
        phrases: ['Ich halte diese These für …, und zwar aus folgendem Grund: …', 'Da ist durchaus etwas dran, allerdings …', 'Das greift meiner Ansicht nach zu kurz.', 'Gestatten Sie mir, das an einem Beispiel zu veranschaulichen.', 'Ich bleibe dabei, dass …', 'Wenn ich Sie richtig verstehe, meinen Sie …'],
        model: 'Ich halte eine Wahlpflicht für problematisch, und zwar aus einem grundsätzlichen Grund: Zur Freiheit gehört auch die Freiheit, nicht zu wählen. – Da ist durchaus etwas dran. Aber in Belgien oder Australien funktioniert die Wahlpflicht seit Jahrzehnten, und die Wahlbeteiligung liegt bei über neunzig Prozent. – Das stimmt, doch eine hohe Beteiligung allein sagt wenig über die Qualität der Demokratie. Wer gezwungen wird, wählt womöglich uninformiert oder ungültig. – Wenn ich Sie richtig verstehe, befürchten Sie Zufallsstimmen. Studien zeigen aber, dass bei freiwilligen Wahlen vor allem ärmere und jüngere Menschen fernbleiben. Ihre Interessen werden dann systematisch weniger berücksichtigt. – Dieses Argument finde ich ernst zu nehmen. Allerdings greift die Pflicht meiner Ansicht nach zu kurz: Besser wäre es, die Ursachen anzugehen, etwa durch politische Bildung und einfachere Wahlverfahren. – Ich bleibe dabei, dass eine Pflicht ein starkes Signal wäre, aber ich gebe Ihnen recht, dass sie allein nicht genügt. – Dann sind wir uns zumindest einig, dass niemand von Wahlen ausgeschlossen sein darf, nur weil ihm die Mittel oder die Informationen fehlen.',
      },
    ],
  },
};
