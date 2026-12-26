/*
 * B1 Cittadinanza training exercises, one per exam task, in the format of the CILS B1
 * Cittadinanza. Original texts and recordings written for this site; nothing is copied
 * from the CILS centre's past papers.
 */
import { VF, type Exercise } from '../types';

export const CITT_EXERCICES: Exercise[] = [
  {
    slug: 'ascolto-1', module: 'ascolto', teil: 1, title: 'Dialogues de la vie quotidienne', minutes: 15, plays: 2,
    consigne: 'Vous entendez six dialogues, chacun deux fois. Pour chacun, choisissez la bonne réponse a, b ou c.',
    items: [
      { q: 'Perché la signora va in Comune?', options: ['per il certificato di residenza', 'per la carta d’identità', 'per pagare una multa'], answer: 1, why: 'Sa carte d’identité est périmée ; elle a déjà le certificat.', script: [
        { v: 'm', text: 'Buongiorno, signora. Ha bisogno del certificato di residenza?' },
        { v: 'f', text: 'No, quello ce l’ho già. La mia carta d’identità è scaduta il mese scorso e devo rifarla.' },
        { v: 'm', text: 'Allora deve prendere un appuntamento online, sul sito del Comune.' },
      ] },
      { q: 'Quando può andare l’uomo dal medico?', options: ['oggi pomeriggio', 'domani mattina', 'venerdì mattina'], answer: 2, why: 'Demain c’est complet ; on lui propose vendredi à 9 h.', script: [
        { v: 'm', text: 'Buongiorno, vorrei un appuntamento con la dottoressa Neri. Domani è possibile?' },
        { v: 'f', text: 'Domani è tutto pieno, mi dispiace. Venerdì alle nove va bene?' },
        { v: 'm', text: 'Sì, venerdì va benissimo, grazie.' },
      ] },
      { q: 'Che cosa non funziona nell’appartamento?', options: ['il riscaldamento', 'la lavatrice', 'la luce in cucina'], answer: 0, why: 'Les radiateurs sont froids depuis deux jours.', script: [
        { v: 'f', text: 'Pronto, signor Ferri? Sono la sua inquilina del secondo piano. Da due giorni i termosifoni sono freddi.' },
        { v: 'm', text: 'Ah, mi dispiace. Domani mattina mando il tecnico.' },
      ] },
      { q: 'Perché Karim arriva tardi al lavoro?', options: ['ha perso l’autobus', 'c’è sciopero dei treni', 'la macchina è rotta'], answer: 1, why: '« C’è sciopero » : grève des trains.', script: [
        { v: 'm', text: 'Capo, scusi, oggi arrivo in ritardo. C’è lo sciopero dei treni e devo prendere due autobus.' },
        { v: 'f', text: 'Va bene, Karim, non ti preoccupare. Ci vediamo dopo.' },
      ] },
      { q: 'Che cosa deve portare la signora alla posta?', options: ['solo il passaporto', 'il passaporto e il codice fiscale', 'la ricevuta e il codice fiscale'], answer: 1, why: 'Pour retirer le recommandé : passeport et code fiscal.', script: [
        { v: 'f', text: 'Buongiorno, ho ricevuto un avviso per una raccomandata. Che documenti servono?' },
        { v: 'm', text: 'Un documento d’identità, anche il passaporto va bene, e il codice fiscale.' },
      ] },
      { q: 'Dove si incontrano Lucia e Moussa?', options: ['davanti al cinema', 'alla fermata dell’autobus', 'al bar della piazza'], answer: 2, why: 'Ils changent : rendez-vous au bar de la place.', script: [
        { v: 'f', text: 'Moussa, ci vediamo davanti al cinema alle otto?' },
        { v: 'm', text: 'Facciamo al bar della piazza? Così prendiamo prima un caffè.' },
        { v: 'f', text: 'Perfetto, a dopo!' },
      ] },
    ],
  },
  {
    slug: 'ascolto-2', module: 'ascolto', teil: 2, title: 'Une émission de radio', minutes: 15, plays: 2, sharedAudio: true,
    consigne: 'Vous entendez une émission de radio sur les services pour les nouveaux habitants d’une ville. Elle est diffusée deux fois. Dites si chaque phrase est vraie (Vero) ou fausse (Falso).',
    items: [
      { q: 'Lo sportello per i nuovi cittadini è in piazza Garibaldi.', options: VF, answer: 0, why: '« in piazza Garibaldi, al numero 4 ».', script: [
        { v: 'f', text: 'Buongiorno a tutti e benvenuti a Città Aperta. Oggi parliamo dello Sportello Nuovi Cittadini, che si trova in piazza Garibaldi, al numero 4. Con noi c’è il responsabile, Marco Riva. Buongiorno, Marco.' },
        { v: 'm', text: 'Buongiorno. Lo sportello è aperto dal lunedì al venerdì, la mattina dalle nove all’una, e il giovedì anche il pomeriggio, fino alle sei. Il servizio è completamente gratuito.' },
        { v: 'f', text: 'Che cosa si può fare allo sportello?' },
        { v: 'm', text: 'Aiutiamo le persone a compilare i moduli per il permesso di soggiorno e per la residenza. Diamo anche informazioni sulla scuola per i bambini e sul medico di famiglia. Non facciamo pratiche di lavoro: per quelle bisogna andare al Centro per l’impiego.' },
        { v: 'f', text: 'E per chi non parla ancora bene l’italiano?' },
        { v: 'm', text: 'Abbiamo mediatori che parlano arabo, francese, inglese e cinese. E organizziamo corsi di italiano gratuiti la sera, due volte a settimana. Per iscriversi basta un documento; il permesso di soggiorno non è obbligatorio.' },
        { v: 'f', text: 'Bisogna prendere un appuntamento?' },
        { v: 'm', text: 'Per le informazioni no, si può venire liberamente. Per compilare i moduli, invece, è meglio prenotare per telefono, perché ci vuole almeno mezz’ora.' },
      ] },
      { q: 'Lo sportello è aperto anche il sabato.', options: VF, answer: 1, why: 'Du lundi au vendredi seulement.', sameAudio: true },
      { q: 'Il giovedì lo sportello chiude alle 18.', options: VF, answer: 0, why: '« il giovedì anche il pomeriggio, fino alle sei ».', sameAudio: true },
      { q: 'Il servizio costa poco.', options: VF, answer: 1, why: 'Il est complètement gratuit.', sameAudio: true },
      { q: 'Allo sportello aiutano a compilare i moduli per il permesso di soggiorno.', options: VF, answer: 0, why: '« Aiutiamo a compilare i moduli per il permesso di soggiorno ».', sameAudio: true },
      { q: 'Allo sportello si possono cercare offerte di lavoro.', options: VF, answer: 1, why: 'Pour le travail, il faut aller au Centro per l’impiego.', sameAudio: true },
      { q: 'Danno informazioni sul medico di famiglia.', options: VF, answer: 0, why: 'Oui, ainsi que sur l’école.', sameAudio: true },
      { q: 'I mediatori parlano anche spagnolo.', options: VF, answer: 1, why: 'Arabe, français, anglais et chinois.', sameAudio: true },
      { q: 'I corsi di italiano sono la mattina.', options: VF, answer: 1, why: 'Ils ont lieu le soir.', sameAudio: true },
      { q: 'Per il corso di italiano serve il permesso di soggiorno.', options: VF, answer: 1, why: 'Un document suffit ; le titre de séjour n’est pas obligatoire.', sameAudio: true },
      { q: 'Per chiedere informazioni non serve l’appuntamento.', options: VF, answer: 0, why: '« Per le informazioni no ».', sameAudio: true },
      { q: 'Per compilare i moduli è consigliato telefonare prima.', options: VF, answer: 0, why: '« è meglio prenotare per telefono ».', sameAudio: true },
    ],
  },
  {
    slug: 'lettura-1', module: 'lettura', teil: 1, title: 'Textes pratiques', minutes: 20,
    consigne: 'Lisez l’avis de la mairie. Dites si chaque phrase est vraie (Vero) ou fausse (Falso).',
    text: 'COMUNE DI SAN VITALE – Avviso ai cittadini\n\nRaccolta differenziata: nuovo calendario\nDal 1° marzo cambiano i giorni di raccolta dei rifiuti.\n• Carta e cartone: il lunedì.\n• Plastica e lattine: il mercoledì.\n• Organico (resti di cibo): il martedì e il venerdì.\n• Vetro: ogni due settimane, il giovedì.\nI sacchetti vanno messi fuori dalla porta la sera prima, dopo le 20:00. È vietato lasciare i rifiuti vicino ai cassonetti nei giorni sbagliati: la multa va da 50 a 300 euro.\nI mobili vecchi e gli elettrodomestici non si mettono nei cassonetti: si porta tutto gratuitamente all’isola ecologica di via dei Mulini, aperta il sabato dalle 8 alle 12. Chi non può trasportarli può chiedere il ritiro a domicilio (servizio gratuito, una volta al mese) al numero verde 800 123 456.\nI nuovi calendari si ritirano all’Ufficio Ambiente del Comune, dal lunedì al venerdì, oppure si scaricano dal sito.',
    items: [
      { q: 'Il nuovo calendario comincia a marzo.', options: VF, answer: 0, why: '« Dal 1° marzo ».' },
      { q: 'La carta si raccoglie il mercoledì.', options: VF, answer: 1, why: 'La carta : le lundi ; le mercredi c’est le plastique.' },
      { q: 'L’organico si raccoglie due volte a settimana.', options: VF, answer: 0, why: 'Mardi et vendredi.' },
      { q: 'Il vetro si raccoglie ogni giovedì.', options: VF, answer: 1, why: 'Tous les quinze jours.' },
      { q: 'I sacchetti si mettono fuori la mattina presto.', options: VF, answer: 1, why: 'La veille au soir, après 20 h.' },
      { q: 'Chi lascia i rifiuti nel giorno sbagliato può pagare una multa.', options: VF, answer: 0, why: 'De 50 à 300 euros.' },
      { q: 'Un vecchio frigorifero si può mettere nel cassonetto.', options: VF, answer: 1, why: 'Les électroménagers vont à l’isola ecologica.' },
      { q: 'Portare i mobili all’isola ecologica costa 50 euro.', options: VF, answer: 1, why: 'C’est gratuit.' },
      { q: 'L’isola ecologica è aperta il sabato mattina.', options: VF, answer: 0, why: '« il sabato dalle 8 alle 12 ».' },
      { q: 'Il ritiro a domicilio è a pagamento.', options: VF, answer: 1, why: 'Service gratuit, une fois par mois.' },
      { q: 'Il ritiro a domicilio si chiede per telefono.', options: VF, answer: 0, why: 'Au numéro vert 800 123 456.' },
      { q: 'Il calendario si trova solo all’Ufficio Ambiente.', options: VF, answer: 1, why: 'On peut aussi le télécharger sur le site.' },
    ],
  },
  {
    slug: 'lettura-2', module: 'lettura', teil: 2, title: 'Texte à trous', minutes: 20,
    consigne: 'Lisez le texte et choisissez, pour chaque trou, le mot qui convient (a, b ou c).',
    text: 'Mi chiamo Grace e vivo in Italia (1) ____ otto anni. Quando sono arrivata non parlavo italiano, ma ho frequentato un corso serale e ho trovato lavoro (2) ____ assistente in una casa di riposo. All’inizio è stato difficile, (3) ____ i colleghi mi hanno aiutato molto. Due anni fa ho sposato Davide, un ragazzo di Parma, e adesso abbiamo una bambina. L’anno prossimo vorrei chiedere la cittadinanza italiana, perciò (4) ____ preparando l’esame di lingua. Studio ogni sera (5) ____ la bambina dorme. Spero di (6) ____ al primo tentativo!',
    items: [
      { q: '(1)', options: ['da', 'per', 'fa'], answer: 0, why: 'Durée qui continue : da otto anni (depuis huit ans).' },
      { q: '(2)', options: ['come', 'per', 'quale'], answer: 0, why: 'lavorare come… = travailler comme…' },
      { q: '(3)', options: ['perché', 'ma', 'quindi'], answer: 1, why: 'Opposition : difficile, mais…' },
      { q: '(4)', options: ['sto', 'ho', 'sono'], answer: 0, why: 'stare + gérondif : sto preparando.' },
      { q: '(5)', options: ['mentre', 'durante', 'prima'], answer: 0, why: 'mentre = pendant que (suivi d’un verbe).' },
      { q: '(6)', options: ['passarlo', 'passare lo', 'lo passo'], answer: 0, why: 'Pronom collé à l’infinitif : passarlo.' },
    ],
  },
  {
    slug: 'scritta-1', module: 'scritta', teil: 1, title: 'Un e-mail', minutes: 40,
    consigne: 'Vous avez vu sur le site de votre mairie qu’un cours d’italien gratuit pour adultes commence le mois prochain. Écrivez un e-mail à l’Ufficio Scuola du Comune.',
    writing: {
      points: ['Présentez-vous brièvement.', 'Dites pourquoi vous voulez suivre le cours.', 'Demandez les jours, les horaires et les documents nécessaires.', 'Demandez s’il y a une garde pour les enfants pendant le cours.'],
      words: '80 à 120 mots',
      model: 'Gentile Ufficio Scuola,\nmi chiamo Joseph Etoundi, sono camerunese e abito a San Vitale da tre anni con mia moglie e i nostri due figli. Ho visto sul sito del Comune che il mese prossimo comincia un corso gratuito di italiano per adulti e vorrei iscrivermi. Lavoro in un magazzino e vorrei parlare meglio con i colleghi; inoltre devo preparare l’esame B1 per la cittadinanza.\nVorrei sapere in quali giorni e a che ora si svolge il corso e quali documenti devo portare per l’iscrizione. Infine, durante le lezioni c’è un servizio per i bambini? I miei figli hanno quattro e sei anni.\nGrazie per l’attenzione.\nCordiali saluti,\nJoseph Etoundi',
    },
  },
];
