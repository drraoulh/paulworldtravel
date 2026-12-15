/*
 * B2 mock exam: a complete, unseen exam in the format of the Goethe-Zertifikat B2.
 * Lesen 30 items (65 min), Hören 30 items (40 min), Schreiben 2 texts (75 min), Sprechen 2 parts.
 */

import type { Examen } from '../examen';

const RF = ['Richtig', 'Falsch'];
const AH = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const WHO4 = ['Clara', 'Emeka', 'Ingrid', 'Tobias'];
const WHO = ['Moderatorin', 'Herr Vogel', 'Frau Mutombo'];

export const B2_EXAMEN: Examen = {
  modules: [
    {
      key: 'lesen',
      minutes: 65,
      parts: [
        {
          slug: 'lesen-1', module: 'lesen', teil: 1, title: 'Quatre points de vue', minutes: 18,
          consigne: 'Quatre personnes écrivent sur le thème « Travailler à l’étranger ». Lisez les textes. Quelle personne dit quoi ? Une personne peut être la réponse à plusieurs questions.',
          text: 'Clara, 29\nNach meinem Studium habe ich zwei Jahre in einem Krankenhaus in Kanada gearbeitet. Fachlich habe ich enorm viel gelernt, weil man dort Pflegekräften mehr Verantwortung gibt als bei uns. Schwierig war vor allem der Winter: Monatelang minus zwanzig Grad, das hatte ich unterschätzt. Zurückgekommen bin ich, weil meine Mutter krank wurde. Ich würde aber jederzeit wieder gehen.\n\nEmeka, 35\nIch bin vor sechs Jahren als Ingenieur aus Nigeria nach Stuttgart gekommen. Die Arbeit selbst war nie das Problem, wohl aber die Bürokratie: Bis mein Abschluss anerkannt war, hat es fast ein Jahr gedauert. In dieser Zeit habe ich in einem Lager gearbeitet. Heute leite ich ein Team von zwölf Leuten. Jungen Leuten rate ich, sich schon vor der Ausreise um alle Dokumente zu kümmern.\n\nIngrid, 58\nMein Mann hat jahrelang im Ausland gearbeitet, ich bin mit den Kindern mitgegangen. Für ihn war es ein Karriereschritt, für mich bedeutete es, meinen eigenen Beruf aufzugeben. Darüber wird viel zu selten gesprochen. Die Kinder haben dafür drei Sprachen gelernt, das ist ein großes Geschenk. Trotzdem würde ich heute darauf bestehen, dass beide Partner arbeiten können.\n\nTobias, 41\nIch arbeite für eine Softwarefirma komplett von zu Hause aus – zurzeit von Portugal aus. Meine Kollegen sitzen in Berlin, Warschau und Singapur. Ins Ausland zu gehen, ist heute kein großer Schritt mehr, wenn man online arbeiten kann. Allerdings vermisse ich manchmal den direkten Kontakt. Deshalb fliege ich alle drei Monate für eine Woche ins Büro nach Berlin.',
          items: [
            { q: 'Wer hat im Ausland mehr Verantwortung bekommen als in der Heimat?', options: WHO4, answer: 0, why: 'Clara : plus de responsabilités pour les soignants au Canada.' },
            { q: 'Wer musste lange warten, bis die Qualifikation anerkannt wurde?', options: WHO4, answer: 1, why: 'Emeka : presque un an pour la reconnaissance du diplôme.' },
            { q: 'Wer hat für den Partner auf die eigene Karriere verzichtet?', options: WHO4, answer: 2, why: 'Ingrid a renoncé à son métier.' },
            { q: 'Wer kann von überall aus arbeiten?', options: WHO4, answer: 3, why: 'Tobias travaille entièrement à distance.' },
            { q: 'Wer ist aus familiären Gründen zurückgekehrt?', options: WHO4, answer: 0, why: 'Clara est rentrée car sa mère est tombée malade.' },
            { q: 'Wer hat zunächst unter der eigenen Qualifikation gearbeitet?', options: WHO4, answer: 1, why: 'Emeka a travaillé dans un entrepôt.' },
            { q: 'Wer sieht für die Kinder einen großen Vorteil?', options: WHO4, answer: 2, why: 'Les enfants d’Ingrid ont appris trois langues.' },
            { q: 'Wer fehlt manchmal der persönliche Austausch?', options: WHO4, answer: 3, why: 'Tobias : « vermisse ich manchmal den direkten Kontakt ».' },
            { q: 'Wer gibt einen Rat zur Vorbereitung?', options: WHO4, answer: 1, why: 'Emeka : s’occuper des documents avant le départ.' },
          ],
        },
        {
          slug: 'lesen-2', module: 'lesen', teil: 2, title: 'Un article de presse', minutes: 15,
          consigne: 'Lisez l’article et choisissez la bonne réponse a, b ou c.',
          text: 'Weniger Fleisch, mehr Hülsenfrüchte: Kantinen im Wandel\n\nIn der Kantine eines großen Versicherungskonzerns in Köln gibt es seit einem Jahr montags und donnerstags nur vegetarische Gerichte. Als die Kantinenleitung den Plan vorstellte, war der Protest groß: Über 400 Beschäftigte unterschrieben einen Brief dagegen. Heute spricht kaum noch jemand darüber.\n\n„Wir haben die Umstellung schrittweise gemacht und die Mitarbeiter einbezogen“, erklärt Küchenchef Markus Ebert. In Workshops konnten die Beschäftigten Rezepte probieren und bewerten. Nur die beliebtesten kamen auf die Speisekarte. Besonders gefragt sind Gerichte aus der internationalen Küche, etwa Linsencurry oder Falafel.\n\nDie Gründe für die Umstellung sind vielfältig. Neben dem Klimaschutz spielen auch die Kosten eine Rolle: Hülsenfrüchte und Gemüse sind deutlich günstiger als Fleisch, besonders seit die Preise für Rindfleisch gestiegen sind. Das gesparte Geld investiert die Kantine in Bio-Zutaten aus der Region.\n\nErnährungswissenschaftlerin Dr. Lena Kraus begrüßt die Entwicklung, warnt aber vor Zwang. „Menschen reagieren empfindlich, wenn man ihnen vorschreibt, was sie essen sollen. Erfolgreich sind Kantinen, die vegetarische Gerichte attraktiver machen, statt Fleisch zu verbieten.“ Sie empfiehlt etwa, das vegetarische Gericht an erster Stelle auf der Speisekarte zu nennen.\n\nInzwischen ist der Fleischverbrauch in der Kölner Kantine um 40 Prozent gesunken. Die Zahl der Gäste ist dagegen stabil geblieben.',
          items: [
            { q: 'Als die vegetarischen Tage angekündigt wurden, …', options: ['waren die Mitarbeiter sofort begeistert.', 'gab es viel Widerstand.', 'wurde nicht darüber gesprochen.'], answer: 1, why: 'Plus de 400 salariés ont signé une lettre de protestation.' },
            { q: 'Die Rezepte …', options: ['hat der Küchenchef allein ausgewählt.', 'wurden mit den Mitarbeitern getestet.', 'kommen aus einem Kochbuch.'], answer: 1, why: 'Des ateliers de dégustation et d’évaluation.' },
            { q: 'Ein Grund für die Umstellung ist, dass …', options: ['Gemüse billiger ist als Fleisch.', 'die Mitarbeiter es verlangt haben.', 'es ein neues Gesetz gibt.'], answer: 0, why: 'Les légumineuses sont nettement moins chères.' },
            { q: 'Mit dem gesparten Geld …', options: ['werden die Preise gesenkt.', 'kauft die Kantine regionale Bio-Produkte.', 'bezahlt man mehr Personal.'], answer: 1, why: '« in Bio-Zutaten aus der Region ».' },
            { q: 'Dr. Kraus meint, dass …', options: ['Fleisch ganz verboten werden sollte.', 'vegetarische Gerichte attraktiver präsentiert werden sollten.', 'Kantinen nur Fleisch anbieten sollten.'], answer: 1, why: 'Rendre le plat végétarien attractif plutôt qu’interdire.' },
            { q: 'Nach einem Jahr …', options: ['essen weniger Menschen in der Kantine.', 'kommen genauso viele Gäste wie vorher.', 'gibt es wieder jeden Tag Fleisch.'], answer: 1, why: '« Die Zahl der Gäste ist dagegen stabil geblieben ».' },
          ],
        },
        {
          slug: 'lesen-3', module: 'lesen', teil: 3, title: 'Un texte à compléter', minutes: 12,
          consigne: 'Six phrases manquent dans le texte (1 à 6). Choisissez parmi les phrases a à h celle qui convient à chaque trou. Deux phrases ne sont pas utilisées.',
          text: 'Die Rückkehr der Nachtzüge\n\nLange galten Nachtzüge in Europa als Auslaufmodell. Viele Verbindungen wurden in den Zehnerjahren eingestellt, weil Billigflüge schneller und günstiger waren. (1) ___ Inzwischen fahren wieder Schlafwagen von Wien nach Paris, von Berlin nach Brüssel und von Zürich nach Amsterdam.\n\nDer wichtigste Grund ist das wachsende Umweltbewusstsein. (2) ___ Wer nachts im Zug reist, verursacht nur einen Bruchteil der Emissionen und spart sich außerdem eine Hotelübernachtung.\n\nAuch der Komfort hat sich verbessert. (3) ___ Es gibt Kabinen mit eigener Dusche, und morgens wird ein Frühstück ans Bett gebracht.\n\nDennoch kämpfen die Bahngesellschaften mit Problemen. (4) ___ Für jede Strecke muss mit mehreren nationalen Unternehmen verhandelt werden, und die Gebühren für die Nutzung der Schienen sind von Land zu Land verschieden.\n\nViele Fahrgäste beklagen außerdem die Preise. (5) ___ Gerade Familien entscheiden sich deshalb oft doch für das Flugzeug.\n\nExperten fordern daher mehr politische Unterstützung. (6) ___ Nur so könne der Nachtzug langfristig eine echte Alternative werden.',
          ads: [
            'Doch seit einigen Jahren erleben sie ein erstaunliches Comeback.',
            'Ein Flug von Berlin nach Paris erzeugt pro Person ein Vielfaches an CO₂.',
            'Die neuen Wagen bieten deutlich mehr Privatsphäre als die alten Liegewagen.',
            'Grenzüberschreitender Verkehr ist organisatorisch kompliziert.',
            'Eine Kabine für zwei Personen kostet häufig mehr als zwei Flugtickets.',
            'So könnte man etwa die Steuern auf Bahntickets senken und Flugbenzin stärker besteuern.',
            'Die meisten Fahrgäste reisen aus beruflichen Gründen.',
            'Im Sommer fahren die Züge auch tagsüber.',
          ],
          items: [
            { q: 'Lücke 1', options: AH, answer: 0, why: 'Après la disparition des trains, « doch » annonce leur retour.' },
            { q: 'Lücke 2', options: AH, answer: 1, why: 'Conscience écologique → comparaison des émissions avec l’avion.' },
            { q: 'Lücke 3', options: AH, answer: 2, why: 'Le confort : plus d’intimité, puis les cabines avec douche.' },
            { q: 'Lücke 4', options: AH, answer: 3, why: 'Problèmes : trafic transfrontalier compliqué, expliqué ensuite.' },
            { q: 'Lücke 5', options: AH, answer: 4, why: 'Les prix : une cabine coûte souvent plus que deux billets d’avion.' },
            { q: 'Lücke 6', options: AH, answer: 5, why: 'Soutien politique : baisse des taxes sur le train. g et h ne conviennent pas.' },
          ],
        },
        {
          slug: 'lesen-4', module: 'lesen', teil: 4, title: 'Des courriers de lecteurs', minutes: 12,
          consigne: 'Un magazine a demandé : « Faut-il rendre le service civique obligatoire pour tous les jeunes ? » Lisez les messages a à h. Quel message correspond à chaque affirmation ? Chaque message ne sert qu’une fois ; deux messages ne sont pas utilisés.',
          ads: [
            'Ein Pflichtjahr wäre ein Eingriff in die Freiheit junger Menschen. Mit 18 sollte man selbst entscheiden dürfen, ob man studiert, arbeitet oder reist. — Jakob R., Bremen',
            'Ich habe nach der Schule ein freiwilliges Jahr im Kindergarten gemacht. Danach wusste ich, dass ich Erzieherin werden will. Ohne dieses Jahr hätte ich etwas ganz anderes studiert. — Miriam K., Erfurt',
            'Pflegeheime und Krankenhäuser suchen dringend Personal. Junge Helfer könnten die Fachkräfte entlasten – aber sie dürfen sie natürlich nicht ersetzen. — Dr. Ulrich P., Essen',
            'Wenn schon ein Pflichtdienst, dann für alle Generationen. Warum sollen nur die Jungen etwas für die Gesellschaft tun? Auch Rentner könnten sich engagieren. — Gisela M., Nürnberg',
            'Die Idee klingt gut, aber wer soll das bezahlen? Hunderttausende junge Leute brauchen Betreuung, Unterkunft und ein Taschengeld. — Stefan W., Mainz',
            'In meinem Dienstjahr habe ich Menschen kennengelernt, denen ich sonst nie begegnet wäre. Das hat mich toleranter gemacht. — Aylin S., Duisburg',
            'Ich bin Unternehmer. Mir ist egal, ob ein Bewerber einen Dienst gemacht hat. Mich interessieren Noten und Praktika. — Rolf B., Augsburg',
            'Ich finde es besser, das freiwillige Jahr attraktiver zu machen, etwa durch mehr Geld oder Vorteile bei der Studienplatzvergabe. — Nele T., Kiel',
          ],
          items: [
            { q: 'Die Person sieht ein Problem bei der Finanzierung.', options: AH, answer: 4, why: 'Stefan W. : qui va payer ?' },
            { q: 'Die Person hat durch den Dienst ihren Berufswunsch gefunden.', options: AH, answer: 1, why: 'Miriam K. est devenue éducatrice.' },
            { q: 'Die Person schlägt Anreize statt Pflicht vor.', options: AH, answer: 7, why: 'Nele T. : rendre le volontariat plus attractif.' },
            { q: 'Die Person meint, auch ältere Menschen sollten sich beteiligen.', options: AH, answer: 3, why: 'Gisela M. : toutes les générations.' },
            { q: 'Die Person hält eine Pflicht für eine Einschränkung der Freiheit.', options: AH, answer: 0, why: 'Jakob R. : « Eingriff in die Freiheit ».' },
            { q: 'Die Person betont, dass die Helfer keine ausgebildeten Kräfte ersetzen sollen.', options: AH, answer: 2, why: 'Dr. Ulrich P. Les messages f (tolérance) et g (employeur) ne sont pas utilisés.' },
          ],
        },
        {
          slug: 'lesen-5', module: 'lesen', teil: 5, title: 'Un règlement', minutes: 8,
          consigne: 'Lisez les conditions d’utilisation d’un service d’autopartage. Quel titre convient à chaque paragraphe ?',
          text: 'Nutzungsbedingungen CarShare Stadt (Auszug)\n\n§ 1\nDie Fahrzeuge dürfen nur von registrierten Kunden gefahren werden, die seit mindestens einem Jahr einen gültigen Führerschein besitzen. Die Weitergabe des Fahrzeugs an Dritte ist nicht gestattet.\n\n§ 2\nVor Fahrtantritt ist das Fahrzeug auf sichtbare Schäden zu überprüfen. Festgestellte Schäden sind über die App mit Foto zu melden. Wer dies unterlässt, kann für Schäden haftbar gemacht werden, die er nicht verursacht hat.\n\n§ 3\nDas Fahrzeug ist mit mindestens einem Viertel Tankfüllung an einem offiziellen Stellplatz abzustellen. Wird es außerhalb des Geschäftsgebiets abgestellt, wird eine Servicegebühr von 50 Euro berechnet.',
          items: [
            { q: '§ 1', options: ['Wer darf fahren?', 'Preise und Tarife', 'Rückgabe des Fahrzeugs'], answer: 0, why: 'Conditions pour conduire : client enregistré, permis depuis un an.' },
            { q: '§ 2', options: ['Versicherung im Ausland', 'Kontrolle vor der Fahrt', 'Wer darf fahren?'], answer: 1, why: 'Vérifier les dégâts avant de partir.' },
            { q: '§ 3', options: ['Rückgabe des Fahrzeugs', 'Tanken im Ausland', 'Kündigung des Vertrags'], answer: 0, why: 'Où et comment rendre la voiture.' },
          ],
        },
      ],
    },
    {
      key: 'horen',
      minutes: 40,
      parts: [
        {
          slug: 'horen-1', module: 'horen', teil: 1, title: 'Cinq courts enregistrements', minutes: 10, plays: 1,
          consigne: 'Vous entendez cinq courts textes, une seule fois chacun. Pour chaque texte, répondez à deux questions : la phrase est-elle juste ou fausse, puis choisissez a, b ou c.',
          items: [
            { q: 'Die Nachricht ist für Mitarbeiter einer Firma.', options: RF, answer: 0, why: 'Message interne de la direction aux salariés.', script: [
              { v: 'f', text: 'Liebe Kolleginnen und Kollegen, wegen Bauarbeiten bleibt der Haupteingang ab Montag für zwei Wochen geschlossen. Bitte benutzen Sie den Eingang an der Rückseite des Gebäudes. Die Kantine ist in dieser Zeit nur von zwölf bis vierzehn Uhr geöffnet.' },
            ] },
            { q: 'Was ändert sich in der Kantine?', options: ['Sie ist geschlossen.', 'Sie hat kürzere Öffnungszeiten.', 'Sie zieht um.'], answer: 1, why: 'Ouverte seulement de 12 h à 14 h.', sameAudio: true },
            { q: 'Herr Petersen hat die Wohnung schon gemietet.', options: RF, answer: 1, why: 'Il est invité à une visite.', script: [
              { v: 'm', text: 'Guten Tag, Herr Petersen, hier ist Lange von der Hausverwaltung. Sie hatten sich für die Dreizimmerwohnung in der Mozartstraße interessiert. Die Besichtigung findet am Mittwoch um achtzehn Uhr statt. Bitte bringen Sie eine Kopie Ihrer letzten drei Gehaltsabrechnungen mit.' },
            ] },
            { q: 'Was soll Herr Petersen mitbringen?', options: ['seinen Mietvertrag', 'Nachweise über sein Einkommen', 'eine Kaution'], answer: 1, why: 'Ses trois dernières fiches de paie.', sameAudio: true },
            { q: 'Im Radio geht es um eine Ausstellung.', options: RF, answer: 0, why: 'Une exposition au musée de la technique.', script: [
              { v: 'f', text: 'Kulturtipp der Woche: Im Technikmuseum ist ab Samstag die Ausstellung „Roboter im Alltag“ zu sehen. Besucher können dort selbst kleine Roboter programmieren. Für Schulklassen ist der Eintritt frei, wenn sie sich vorher online anmelden.' },
            ] },
            { q: 'Schulklassen bezahlen keinen Eintritt, wenn sie …', options: ['vormittags kommen.', 'sich vorher anmelden.', 'einen Roboter mitbringen.'], answer: 1, why: '« wenn sie sich vorher online anmelden ».', sameAudio: true },
            { q: 'Der Flug nach Lissabon ist gestrichen.', options: RF, answer: 1, why: 'Le vol a seulement changé de porte et de retard.', script: [
              { v: 'n', text: 'Information für die Passagiere des Fluges TP 579 nach Lissabon: Ihr Flug startet heute mit etwa vierzig Minuten Verspätung von Gate C 22 statt von Gate A 14. Wir bitten um Ihr Verständnis.' },
            ] },
            { q: 'Was hat sich geändert?', options: ['das Gate', 'das Ziel', 'die Fluggesellschaft'], answer: 0, why: 'Porte C 22 au lieu de A 14.', sameAudio: true },
            { q: 'Die Sprecherin empfiehlt, weniger Zucker zu essen.', options: RF, answer: 0, why: 'Conseil santé : réduire le sucre.', script: [
              { v: 'f', text: 'Gesundheitstipp: Viele Fertigprodukte enthalten versteckten Zucker, auch Brot oder Salatsoßen. Lesen Sie deshalb beim Einkaufen die Zutatenliste. Ernährungsexperten empfehlen, nicht mehr als fünfzig Gramm Zucker pro Tag zu essen.' },
            ] },
            { q: 'Was soll man beim Einkaufen tun?', options: ['nur Bioprodukte kaufen', 'die Zutatenliste lesen', 'kein Brot kaufen'], answer: 1, why: '« Lesen Sie … die Zutatenliste ».', sameAudio: true },
          ],
        },
        {
          slug: 'horen-2', module: 'horen', teil: 2, title: 'Une interview', minutes: 12, plays: 2, sharedAudio: true,
          consigne: 'Vous entendez une interview. Vous entendez le texte deux fois. Choisissez la bonne réponse a, b ou c.',
          items: [
            { q: 'Frau Diallo hat ein Unternehmen gegründet, das …', options: ['Kleidung aus Stoffresten herstellt.', 'gebrauchte Handys verkauft.', 'Möbel repariert.'], answer: 0, why: 'Elle fabrique des vêtements à partir de chutes de tissu.', script: [
              { v: 'm', text: 'Zu Gast ist heute Aïssatou Diallo. Frau Diallo, Sie haben vor drei Jahren ein Modelabel gegründet. Was ist das Besondere daran?' },
              { v: 'f', text: 'Wir nähen Kleidung ausschließlich aus Stoffresten, die bei großen Herstellern übrig bleiben. Normalerweise landen diese Reste im Müll. Wir machen daraus Jacken, Taschen und Kleider.' },
              { v: 'm', text: 'Wie sind Sie auf die Idee gekommen?' },
              { v: 'f', text: 'Ich habe nach meinem Designstudium in einer großen Textilfabrik gearbeitet. Dort habe ich gesehen, wie viel Stoff jeden Tag weggeworfen wird. Das konnte ich nicht mehr mit ansehen.' },
              { v: 'm', text: 'War der Anfang schwer?' },
              { v: 'f', text: 'Sehr. Die Banken wollten mir keinen Kredit geben, weil sie das Konzept nicht verstanden haben. Am Ende habe ich das Startkapital über eine Crowdfunding-Kampagne gesammelt. Innerhalb von sechs Wochen kamen fünfzigtausend Euro zusammen.' },
              { v: 'm', text: 'Und heute?' },
              { v: 'f', text: 'Heute haben wir acht Mitarbeiterinnen, viele davon haben vorher lange keine Arbeit gefunden. Das ist mir besonders wichtig. Wir verkaufen vor allem online, aber seit letztem Monat auch in einem eigenen Laden in Leipzig.' },
              { v: 'm', text: 'Was planen Sie für die Zukunft?' },
              { v: 'f', text: 'Wir möchten Workshops anbieten, in denen Menschen lernen, ihre Kleidung selbst zu reparieren. Denn das nachhaltigste Kleidungsstück ist das, das man schon besitzt.' },
            ] },
            { q: 'Die Idee entstand, als sie …', options: ['noch studierte.', 'in einer Textilfabrik arbeitete.', 'im Ausland lebte.'], answer: 1, why: 'Elle a vu le gaspillage à l’usine textile.' },
            { q: 'Das Geld für den Start bekam sie …', options: ['von einer Bank.', 'durch Crowdfunding.', 'von ihrer Familie.'], answer: 1, why: 'Les banques ont refusé ; financement participatif.' },
            { q: 'Bei der Auswahl der Mitarbeiterinnen ist ihr wichtig, …', options: ['dass sie Design studiert haben.', 'Menschen eine Chance zu geben, die lange arbeitslos waren.', 'dass sie mehrere Sprachen sprechen.'], answer: 1, why: '« viele davon haben vorher lange keine Arbeit gefunden ».' },
            { q: 'Ihre Produkte verkauft sie …', options: ['nur online.', 'online und in einem eigenen Geschäft.', 'nur auf Märkten.'], answer: 1, why: 'En ligne et depuis peu dans une boutique à Leipzig.' },
            { q: 'In Zukunft möchte sie …', options: ['eine zweite Fabrik eröffnen.', 'Reparaturkurse anbieten.', 'ins Ausland exportieren.'], answer: 1, why: 'Des ateliers pour réparer ses vêtements.' },
          ],
        },
        {
          slug: 'horen-3', module: 'horen', teil: 3, title: 'Une discussion à la radio', minutes: 10, plays: 1, sharedAudio: true,
          consigne: 'La modératrice discute avec Herr Vogel, maire d’une petite commune, et Frau Mutombo, urbaniste, du thème « Faut-il rendre les transports publics gratuits ? ». Vous entendez la discussion une seule fois. Qui dit quoi ?',
          items: [
            { q: 'Einige Städte haben den kostenlosen Nahverkehr schon getestet.', options: WHO, answer: 0, why: 'La modératrice présente les exemples.', script: [
              { v: 'n', text: 'Guten Abend zu „Pro und Contra“. Einige Städte in Europa haben den kostenlosen Nahverkehr bereits ausprobiert, zum Beispiel Tallinn oder Luxemburg. Sollten wir das auch bei uns einführen? Herr Vogel, Sie sind Bürgermeister einer Gemeinde mit zwölftausend Einwohnern.' },
              { v: 'm', text: 'Bei uns fährt der Bus seit zwei Jahren kostenlos, und die Zahl der Fahrgäste hat sich verdoppelt. Vor allem ältere Menschen und Jugendliche ohne Führerschein profitieren davon.' },
              { v: 'f', text: 'Das freut mich für Ihre Gemeinde. Aber Studien zeigen, dass vor allem Menschen umsteigen, die vorher zu Fuß gegangen oder Fahrrad gefahren sind. Die Autofahrer bleiben oft beim Auto.' },
              { v: 'n', text: 'Was müsste denn passieren, damit Autofahrer umsteigen?' },
              { v: 'f', text: 'Der Bus muss vor allem häufiger und zuverlässiger fahren. Ein kostenloser Bus, der nur jede Stunde kommt, überzeugt niemanden.' },
              { v: 'm', text: 'Da haben Sie recht. Wir haben deshalb gleichzeitig den Takt verbessert. Das kostet natürlich Geld. Finanziert wird es bei uns zum Teil durch höhere Parkgebühren in der Innenstadt.' },
              { v: 'f', text: 'Das halte ich für den richtigen Weg: Autofahren teurer machen und den Nahverkehr gleichzeitig ausbauen. Ob er dann ganz kostenlos sein muss, ist für mich zweitrangig.' },
            ] },
            { q: 'Seit der Einführung fahren doppelt so viele Menschen Bus.', options: WHO, answer: 1, why: 'Herr Vogel : le nombre de passagers a doublé.' },
            { q: 'Viele neue Fahrgäste sind vorher nicht Auto gefahren.', options: WHO, answer: 2, why: 'Frau Mutombo : ce sont surtout des piétons et cyclistes.' },
            { q: 'Häufigere Verbindungen sind wichtiger als der Preis.', options: WHO, answer: 2, why: 'Frau Mutombo : un bus toutes les heures ne convainc personne.' },
            { q: 'Ein Teil der Kosten wird über das Parken bezahlt.', options: WHO, answer: 1, why: 'Herr Vogel : stationnement plus cher en centre-ville.' },
            { q: 'Ob die Fahrt gratis ist, spielt keine so große Rolle.', options: WHO, answer: 2, why: 'Frau Mutombo : « zweitrangig ».' },
          ],
        },
        {
          slug: 'horen-4', module: 'horen', teil: 4, title: 'Un exposé', minutes: 12, plays: 2, sharedAudio: true,
          consigne: 'Vous entendez un exposé sur le thème « Apprendre une langue à l’âge adulte ». Vous entendez le texte deux fois. Choisissez la bonne réponse a, b ou c.',
          items: [
            { q: 'Viele Erwachsene glauben, dass …', options: ['Kinder schneller lernen.', 'Sprachen leicht sind.', 'Grammatik unwichtig ist.'], answer: 0, why: 'L’idée répandue : les enfants apprennent plus vite.', script: [
              { v: 'f', text: 'Guten Tag, meine Damen und Herren. Viele Erwachsene sind überzeugt, dass sie zu alt sind, um noch eine Sprache zu lernen. Kinder lernen schneller, heißt es. Die Forschung zeichnet jedoch ein differenzierteres Bild. Richtig ist, dass Kinder eine neue Aussprache leichter übernehmen. Wer erst als Erwachsener eine Sprache lernt, behält fast immer einen Akzent. Beim Wortschatz und bei der Grammatik haben Erwachsene dagegen sogar Vorteile: Sie können Regeln bewusst verstehen und auf ihre Erfahrungen mit anderen Sprachen zurückgreifen. Entscheidend für den Erfolg ist weniger das Alter als die Motivation. In einer Studie mit Pflegekräften aus dem Ausland lernten diejenigen am schnellsten, die ein konkretes berufliches Ziel hatten. Wichtig ist außerdem, regelmäßig zu üben. Zwanzig Minuten täglich bringen mehr als drei Stunden am Wochenende. Und schließlich: Haben Sie keine Angst vor Fehlern! Wer nur spricht, wenn er sich ganz sicher ist, verpasst viele Gelegenheiten. Suchen Sie den Kontakt zu Muttersprachlern, etwa in einem Verein oder bei einem Sprachtandem. Vielen Dank.' },
            ] },
            { q: 'Kinder haben einen Vorteil bei …', options: ['der Grammatik.', 'der Aussprache.', 'dem Wortschatz.'], answer: 1, why: 'Ils reprennent plus facilement la prononciation.' },
            { q: 'Erwachsene können …', options: ['Regeln bewusst verstehen.', 'ohne Akzent sprechen.', 'ohne Übung lernen.'], answer: 0, why: '« Sie können Regeln bewusst verstehen ».' },
            { q: 'Am wichtigsten für den Erfolg ist …', options: ['das Alter.', 'die Motivation.', 'die Intelligenz.'], answer: 1, why: '« Entscheidend … ist weniger das Alter als die Motivation ».' },
            { q: 'In der Studie lernten am schnellsten Menschen, die …', options: ['schon viele Sprachen sprachen.', 'ein berufliches Ziel hatten.', 'jung waren.'], answer: 1, why: 'Un objectif professionnel concret.' },
            { q: 'Die Sprecherin empfiehlt, …', options: ['jeden Tag kurz zu üben.', 'am Wochenende lange zu lernen.', 'nur mit Büchern zu lernen.'], answer: 0, why: '20 minutes par jour plutôt que 3 heures le week-end.' },
            { q: 'Fehler …', options: ['sollte man unbedingt vermeiden.', 'sind kein Grund, nicht zu sprechen.', 'korrigiert man am besten allein.'], answer: 1, why: '« Haben Sie keine Angst vor Fehlern! »' },
            { q: 'Kontakt zu Muttersprachlern findet man zum Beispiel …', options: ['in einem Sprachtandem.', 'im Internet nur.', 'im Urlaub.'], answer: 0, why: '« in einem Verein oder bei einem Sprachtandem ».' },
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
          slug: 'schreiben-1', module: 'schreiben', teil: 1, title: 'Une contribution à un forum', minutes: 50,
          consigne: 'Sur le forum d’un journal, on discute du thème : « Les enfants devraient-ils apprendre à programmer dès l’école primaire ? » Écrivez une contribution. Choisissez quatre des points ci-dessous et traitez-les tous.',
          writing: {
            words: 'environ 150 mots',
            points: [
              'Donnez votre avis sur l’apprentissage de la programmation à l’école primaire.',
              'Expliquez quels avantages cela peut avoir pour l’avenir professionnel.',
              'Décrivez la situation dans votre pays.',
              'Dites quelles matières pourraient perdre des heures.',
              'Proposez d’autres façons de familiariser les enfants avec l’informatique.',
            ],
            model: 'Die Frage, ob Kinder schon in der Grundschule programmieren lernen sollten, wird zurzeit viel diskutiert. Ich bin der Meinung, dass erste Grundlagen durchaus sinnvoll sind.\n\nDafür spricht vor allem, dass fast alle Berufe heute digitale Kenntnisse verlangen. Wer früh lernt, logisch zu denken und einfache Programme zu schreiben, hat später bessere Chancen auf dem Arbeitsmarkt.\n\nIn Kamerun ist das leider noch nicht üblich. Viele Schulen haben nicht einmal genug Computer, und Informatik wird erst im Gymnasium unterrichtet.\n\nAllerdings darf das Programmieren nicht auf Kosten von Lesen und Rechnen gehen. Diese Fächer bleiben die Basis für alles andere.\n\nEine gute Alternative wären Programmier-AGs am Nachmittag oder spielerische Apps, mit denen Kinder Roboter steuern. So entdecken sie die Technik mit Spaß und ohne Druck.\n\nAlles in allem halte ich einen spielerischen Einstieg für richtig, aber nicht als Hauptfach.',
          },
        },
        {
          slug: 'schreiben-2', module: 'schreiben', teil: 2, title: 'Un message formel', minutes: 25,
          consigne: 'Vous travaillez dans une entreprise et vous suivez une formation continue financée par votre employeur. Le cours a lieu pendant les heures de travail, mais votre chef d’équipe, Herr Brandt, vous demande souvent de rester au bureau. Écrivez-lui un message. Traitez les quatre points.',
          writing: {
            words: 'environ 100 mots',
            points: [
              'Expliquez pourquoi la formation est importante pour vous.',
              'Décrivez le problème.',
              'Proposez une solution.',
              'Demandez poliment un entretien.',
            ],
            model: 'Sehr geehrter Herr Brandt,\nwie Sie wissen, besuche ich seit März die Weiterbildung zur Projektmanagerin. Dieser Kurs ist für mich sehr wichtig, weil ich mehr Verantwortung im Team übernehmen möchte.\nIn den letzten Wochen musste ich leider dreimal den Unterricht verpassen, weil im Büro dringende Aufgaben anfielen. Dadurch habe ich wichtige Inhalte versäumt.\nIch würde vorschlagen, dass Frau Keller mich an den Kurstagen vertritt; im Gegenzug übernehme ich ihre Aufgaben am Freitag.\nWäre es möglich, dass wir in den nächsten Tagen kurz darüber sprechen?\nMit freundlichen Grüßen\nGrace Tabi',
          },
        },
      ],
    },
  ],
  sprechen: {
    prep: 15,
    parts: [
      {
        teil: 1, title: 'Présenter un sujet (Vortrag)', minutes: 4, points: 48,
        consigne: 'Choisissez un sujet et présentez-le pendant environ quatre minutes : décrivez plusieurs possibilités, développez-en une avec ses avantages et inconvénients, donnez votre avis. Ici, le sujet est : « Wie sollte man im Alter leben? »',
        cards: ['Thema: Wie sollte man im Alter leben?', 'Beschreiben Sie verschiedene Möglichkeiten (zu Hause, bei der Familie, im Heim, Wohngemeinschaft …).', 'Gehen Sie auf eine Möglichkeit näher ein: Vor- und Nachteile.', 'Wie ist die Situation in Ihrem Heimatland?', 'Was halten Sie persönlich für die beste Lösung?'],
        phrases: ['In meinem Vortrag geht es um die Frage, …', 'Es gibt verschiedene Möglichkeiten: …', 'Ich möchte näher auf … eingehen.', 'Einerseits …, andererseits …', 'In meinem Heimatland ist es üblich, dass …', 'Ich persönlich halte … für die beste Lösung, weil …', 'Zusammenfassend lässt sich sagen, …'],
        model: 'In meinem Vortrag geht es um die Frage, wie man im Alter leben sollte. Es gibt verschiedene Möglichkeiten: Man kann allein zu Hause bleiben, zur Familie ziehen, in ein Seniorenheim gehen oder eine Wohngemeinschaft mit anderen älteren Menschen gründen. Ich möchte näher auf das Mehrgenerationenhaus eingehen. Einerseits hilft man sich gegenseitig: Die Jungen kaufen ein, die Älteren passen auf die Kinder auf. Andererseits braucht man viel Toleranz, denn die Lebensrhythmen sind unterschiedlich. In meinem Heimatland ist es üblich, dass die Großeltern bei ihren Kindern wohnen; Heime gibt es kaum. Ich persönlich halte das Mehrgenerationenhaus für die beste Lösung, weil niemand allein ist und trotzdem jeder seine eigene Wohnung hat. Zusammenfassend lässt sich sagen, dass die richtige Lösung von der Gesundheit und den Wünschen der Person abhängt.',
      },
      {
        teil: 2, title: 'Discuter (Diskussion)', minutes: 5, points: 52,
        consigne: 'Discutez avec votre partenaire de la question : « Sollte jeder Mensch ein Jahr lang ehrenamtlich arbeiten? » Donnez votre avis, réagissez à ses arguments et essayez de trouver un point commun.',
        cards: ['Sollte jeder Mensch ein Jahr lang ehrenamtlich arbeiten?', 'Mögliche Argumente: Erfahrung · Hilfe für die Gesellschaft · Kosten · Freiheit · Berufsorientierung'],
        phrases: ['Ich bin fest davon überzeugt, dass …', 'Das sehe ich anders, denn …', 'Da gebe ich dir recht, aber …', 'Wie siehst du das?', 'Könntest du das genauer erklären?', 'Wir könnten uns darauf einigen, dass …'],
        model: 'Ich bin fest davon überzeugt, dass ein solches Jahr jungen Menschen guttut, weil sie Verantwortung lernen. – Da gebe ich dir zum Teil recht, aber ein Pflichtjahr nimmt ihnen auch Freiheit. Manche wollen sofort studieren. – Das stimmt. Aber viele wissen nach der Schule gar nicht, was sie wollen. Ein Jahr im Krankenhaus oder im Kindergarten kann bei der Berufswahl helfen. Wie siehst du das? – Für die Berufsorientierung ist das sicher sinnvoll. Wer bezahlt das aber? – Der Staat, denke ich. Wir könnten uns darauf einigen, dass ein freiwilliges Jahr attraktiver gemacht werden sollte, zum Beispiel mit mehr Geld.',
      },
    ],
  },
};
