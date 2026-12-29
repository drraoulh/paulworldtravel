/*
 * A1 training exercises, one per exam task ("prova"), in the format of the CILS A1.
 * Original texts and recordings written for this site; nothing is copied from the
 * CILS centre's past papers.
 */
import { VF, type Exercise } from '../types';

export const A1_EXERCICES: Exercise[] = [
  {
    slug: 'ascolto-1', module: 'ascolto', teil: 1, title: 'Courts dialogues', minutes: 10, plays: 2,
    consigne: 'Vous entendez cinq courts dialogues, chacun deux fois. Choisissez la bonne réponse a, b ou c.',
    items: [
      { q: 'Quanto costa il caffè?', options: ['1,10 €', '1,20 €', '2,10 €'], answer: 1, why: '« un euro e venti » = 1,20 €.', script: [
        { v: 'm', text: 'Buongiorno, un caffè, per favore. Quant’è?' },
        { v: 'f', text: 'Un euro e venti.' },
      ] },
      { q: 'A che ora parte il treno per Firenze?', options: ['alle 9:15', 'alle 9:30', 'alle 10:15'], answer: 0, why: '« alle nove e un quarto » = 9 h 15. 10 h 15 est le train suivant.', script: [
        { v: 'f', text: 'Scusi, a che ora parte il treno per Firenze?' },
        { v: 'm', text: 'Alle nove e un quarto, dal binario tre. Il prossimo è alle dieci e un quarto.' },
      ] },
      { q: 'Dove abita Luca?', options: ['a Milano', 'a Torino', 'a Genova'], answer: 1, why: 'Il est né à Milan mais habite maintenant à Turin.', script: [
        { v: 'f', text: 'Luca, tu sei di Milano, vero?' },
        { v: 'm', text: 'Sì, sono nato a Milano, ma adesso abito a Torino.' },
      ] },
      { q: 'Che cosa compra la signora?', options: ['pane e latte', 'pane e formaggio', 'latte e uova'], answer: 0, why: 'Elle prend du pain et du lait ; pas de fromage aujourd’hui.', script: [
        { v: 'm', text: 'Buongiorno, signora. Cosa desidera?' },
        { v: 'f', text: 'Mezzo chilo di pane e un litro di latte. Il formaggio no, oggi no.' },
      ] },
      { q: 'Quando è il compleanno di Sara?', options: ['il 3 maggio', 'il 13 maggio', 'il 3 marzo'], answer: 0, why: '« il tre maggio ».', script: [
        { v: 'm', text: 'Sara, quando è il tuo compleanno?' },
        { v: 'f', text: 'Il tre maggio. Vieni alla festa?' },
      ] },
    ],
  },
  {
    slug: 'ascolto-2', module: 'ascolto', teil: 2, title: 'Messages et annonces', minutes: 10, plays: 2,
    consigne: 'Vous entendez quatre messages, chacun deux fois. Dites si chaque phrase est vraie (Vero) ou fausse (Falso).',
    items: [
      { q: 'La farmacia è chiusa la domenica.', options: VF, answer: 0, why: '« chiusa la domenica » : fermée le dimanche.', script: [
        { v: 'n', text: 'Farmacia Centrale. Orario: dal lunedì al sabato, dalle otto e mezza alle diciannove e trenta. La domenica la farmacia è chiusa.' },
      ] },
      { q: 'Marta invita Paolo a cena sabato.', options: VF, answer: 1, why: 'Elle l’invite vendredi, pas samedi.', script: [
        { v: 'f', text: 'Ciao Paolo, sono Marta. Venerdì sera faccio una cena a casa mia, alle otto. Vieni? Chiamami!' },
      ] },
      { q: 'Il treno per Roma arriva in ritardo.', options: VF, answer: 0, why: '« con venti minuti di ritardo » : vingt minutes de retard.', script: [
        { v: 'n', text: 'Attenzione: il treno regionale per Roma Termini arriva con venti minuti di ritardo. Ci scusiamo per il disagio.' },
      ] },
      { q: 'Il dottor Bassi può vedere il signor Diallo martedì.', options: VF, answer: 1, why: 'Le rendez-vous proposé est jeudi à 10 h.', script: [
        { v: 'f', text: 'Buongiorno signor Diallo, chiamo dallo studio del dottor Bassi. Il dottore può vederLa giovedì alle dieci. Grazie, arrivederci.' },
      ] },
    ],
  },
  {
    slug: 'lettura-1', module: 'lettura', teil: 1, title: 'Panneaux et petits textes', minutes: 10,
    consigne: 'Lisez chaque petit texte et choisissez la bonne réponse a, b ou c.',
    items: [
      { notice: 'SUPERMERCATO DOC\nAperto tutti i giorni 8:00 – 21:00\nDomenica 9:00 – 13:00', q: 'Domenica pomeriggio il supermercato è…', options: ['aperto', 'chiuso', 'aperto fino alle 21'], answer: 1, why: 'Le dimanche il ferme à 13 h.' },
      { notice: 'Vietato fumare', q: 'Qui non si può…', options: ['mangiare', 'fumare', 'parlare'], answer: 1, why: 'vietato = interdit.' },
      { notice: 'Ciao Ana! Sono al mercato. Torno alle 12. Il pranzo è nel frigo. Mamma', q: 'Dov’è la mamma?', options: ['a casa', 'al mercato', 'al lavoro'], answer: 1, why: '« Sono al mercato. »' },
      { notice: 'AFFITTASI monolocale in centro, 450 € al mese. Tel. 347 112 2334', q: 'Che cosa offre l’annuncio?', options: ['un lavoro', 'un appartamento', 'un’auto'], answer: 1, why: 'affittasi monolocale : studio à louer.' },
      { notice: 'Corso di italiano per stranieri: lunedì e mercoledì, ore 18–20. Gratis!', q: 'Il corso…', options: ['costa 18 euro', 'è il lunedì e il mercoledì', 'è la mattina'], answer: 1, why: 'Lundi et mercredi, 18–20 h, gratuit.' },
    ],
  },
  {
    slug: 'lettura-2', module: 'lettura', teil: 2, title: 'Un message personnel', minutes: 10,
    consigne: 'Lisez le message de Fatou. Dites si chaque phrase est vraie (Vero) ou fausse (Falso).',
    text: 'Cara Giulia,\nsono a Bologna da due settimane. Abito con due ragazze spagnole in un appartamento vicino all’università. La mattina vado a lezione di italiano, il pomeriggio lavoro in un bar in centro. Bologna è una città bella e non molto grande: vado dappertutto in bicicletta. Il sabato facciamo la spesa al mercato e la domenica cuciniamo insieme. Mi mancano la mia famiglia e il cibo del Senegal!\nUn abbraccio,\nFatou',
    items: [
      { q: 'Fatou è a Bologna da due mesi.', options: VF, answer: 1, why: 'da due settimane : depuis deux semaines.' },
      { q: 'Abita da sola.', options: VF, answer: 1, why: 'Elle habite avec deux filles espagnoles.' },
      { q: 'Il pomeriggio lavora.', options: VF, answer: 0, why: '« il pomeriggio lavoro in un bar ».' },
      { q: 'Va in centro in autobus.', options: VF, answer: 1, why: 'Elle se déplace à vélo.' },
      { q: 'La domenica cucina con le amiche.', options: VF, answer: 0, why: '« la domenica cuciniamo insieme ».' },
      { q: 'Fatou è senegalese.', options: VF, answer: 0, why: 'Le plat qui lui manque est celui du Sénégal, son pays.' },
    ],
  },
  {
    slug: 'strutture-1', module: 'strutture', teil: 1, title: 'Articles et verbes', minutes: 10,
    consigne: 'Choisissez la forme correcte pour compléter chaque phrase.',
    items: [
      { q: 'Ho … zaino nuovo.', options: ['un', 'uno', 'una'], answer: 1, why: 'Devant z : uno.' },
      { q: 'Marco e Luisa … a Bari.', options: ['abita', 'abitano', 'abitate'], answer: 1, why: 'loro : abitano.' },
      { q: 'Tu … francese?', options: ['sei', 'è', 'sono'], answer: 0, why: 'tu sei.' },
      { q: 'Noi … colazione al bar.', options: ['fanno', 'facciamo', 'fate'], answer: 1, why: 'noi facciamo.' },
      { q: '… amiche di Paola sono simpatiche.', options: ['Le', 'Gli', 'I'], answer: 0, why: 'Féminin pluriel : le.' },
      { q: 'Io non … bene l’italiano.', options: ['capisco', 'capiscono', 'capo'], answer: 0, why: 'capire → capisco.' },
    ],
  },
  {
    slug: 'strutture-2', module: 'strutture', teil: 2, title: 'Un texte à compléter', minutes: 10,
    consigne: 'Lisez le texte et choisissez le mot qui complète chaque trou.',
    text: 'Mi chiamo Ibrahim e (1) ____ ventisei anni. Vengo (2) ____ Costa d’Avorio, ma abito a Padova. Lavoro (3) ____ un ristorante vicino (4) ____ stazione. La sera (5) ____ un corso di italiano. (6) ____ piace molto la cucina italiana!',
    items: [
      { q: '(1)', options: ['sono', 'ho', 'ha'], answer: 1, why: 'L’âge : avere → ho.' },
      { q: '(2)', options: ['dalla', 'di', 'in'], answer: 0, why: 'venire da + la Costa d’Avorio = dalla.' },
      { q: '(3)', options: ['a', 'in', 'su'], answer: 1, why: 'lavorare in un ristorante.' },
      { q: '(4)', options: ['al', 'alla', 'della'], answer: 1, why: 'vicino a + la = alla stazione.' },
      { q: '(5)', options: ['seguo', 'segue', 'seguono'], answer: 0, why: 'io seguo (je suis un cours).' },
      { q: '(6)', options: ['Io', 'Mi', 'Me'], answer: 1, why: 'mi piace.' },
    ],
  },
  {
    slug: 'scritta-1', module: 'scritta', teil: 1, title: 'Un formulaire d’inscription', minutes: 10,
    consigne: 'Lisez le message et remplissez le formulaire d’inscription au cours pour Amina.',
    form: {
      intro: 'Mi chiamo Amina Ngo Bassa, sono camerunese. Sono nata il 12 aprile 1995 a Edea. Abito a Verona, in via Mazzini 8. Il mio numero è 351 224 8890. Vorrei fare il corso del sabato mattina.',
      fields: [
        { label: 'Cognome', accept: ['Ngo Bassa', 'NgoBassa'] },
        { label: 'Nazionalità', accept: ['camerunese'] },
        { label: 'Data di nascita', accept: ['12/04/1995', '12 aprile 1995', '12.04.1995', '12-04-1995'], hint: 'jj/mm/aaaa' },
        { label: 'Città', accept: ['Verona'] },
        { label: 'Giorno del corso', accept: ['sabato', 'il sabato', 'sabato mattina'] },
      ],
    },
  },
  {
    slug: 'scritta-2', module: 'scritta', teil: 2, title: 'Un message court', minutes: 20,
    consigne: 'Votre amie italienne Chiara vous invite à sa fête samedi. Vous ne pouvez pas venir. Écrivez-lui un message.',
    writing: {
      points: ['Remerciez Chiara pour l’invitation.', 'Dites pourquoi vous ne pouvez pas venir.', 'Proposez un autre jour pour vous voir.'],
      words: '30 à 40 mots',
      model: 'Ciao Chiara,\ngrazie per l’invito! Purtroppo sabato non posso venire: lavoro tutto il giorno al ristorante. Mi dispiace molto. Sei libera domenica pomeriggio? Possiamo prendere un caffè in centro.\nUn bacio,\nAmina',
    },
  },
];
