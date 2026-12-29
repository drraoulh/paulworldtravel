/*
 * CILS A1 mock exam: a complete, unseen exam in the format of the CILS A1.
 * Five abilities, each out of 12. Original content written for this site.
 */
import type { Examen } from '../examen';
import { VF } from '../types';

export const A1_EXAMEN: Examen = {
  modules: [
    {
      key: 'ascolto',
      minutes: 30,
      parts: [
        {
          slug: 'ascolto-1', module: 'ascolto', teil: 1, title: 'Courts dialogues', minutes: 15, plays: 2,
          consigne: 'Vous entendez six courts dialogues, chacun deux fois. Choisissez la bonne réponse a, b ou c.',
          items: [
            { q: 'Quanto costano i pomodori?', options: ['2,50 € al chilo', '2,15 € al chilo', '5,20 € al chilo'], answer: 0, why: '« due euro e cinquanta al chilo ».', script: [
              { v: 'f', text: 'Quanto costano i pomodori?' },
              { v: 'm', text: 'Due euro e cinquanta al chilo, signora. Sono freschissimi.' },
            ] },
            { q: 'Dove va Giulia stasera?', options: ['al cinema', 'in palestra', 'a cena da amici'], answer: 1, why: 'Elle ne va pas au cinéma : elle a sa salle de sport.', script: [
              { v: 'm', text: 'Giulia, vieni al cinema stasera?' },
              { v: 'f', text: 'No, grazie, stasera vado in palestra. Magari domani.' },
            ] },
            { q: 'A che ora chiude la banca?', options: ['alle 13:30', 'alle 15:30', 'alle 16:30'], answer: 2, why: 'L’après-midi elle ferme à 16 h 30.', script: [
              { v: 'm', text: 'Scusi, a che ora chiude la banca oggi?' },
              { v: 'f', text: 'La mattina chiude all’una e mezza, poi riapre alle due e quaranta e chiude alle quattro e mezza.' },
            ] },
            { q: 'Che cosa prende l’uomo al bar?', options: ['un caffè e un cornetto', 'un tè e un panino', 'un cappuccino'], answer: 1, why: 'Il voulait un café mais prend un thé et un sandwich.', script: [
              { v: 'f', text: 'Prego, cosa prende?' },
              { v: 'm', text: 'Un caffè… no, anzi, un tè. E un panino al prosciutto.' },
            ] },
            { q: 'Quanti anni ha il figlio di Anna?', options: ['tre', 'sei', 'nove'], answer: 1, why: '« ha sei anni » ; c’est la fille qui a trois ans.', script: [
              { v: 'm', text: 'Anna, quanti anni ha tuo figlio?' },
              { v: 'f', text: 'Sei anni. E mia figlia ne ha tre.' },
            ] },
            { q: 'Come va al lavoro Samuel?', options: ['in macchina', 'in bicicletta', 'a piedi'], answer: 2, why: 'Il habite près : il y va à pied.', script: [
              { v: 'f', text: 'Samuel, vai al lavoro in macchina?' },
              { v: 'm', text: 'No, abito vicino. Vado a piedi, sono dieci minuti.' },
            ] },
          ],
        },
        {
          slug: 'ascolto-2', module: 'ascolto', teil: 2, title: 'Messages et annonces', minutes: 15, plays: 2,
          consigne: 'Vous entendez six messages, chacun deux fois. Dites si chaque phrase est vraie (Vero) ou fausse (Falso).',
          items: [
            { q: 'Il negozio apre alle nove.', options: VF, answer: 1, why: 'Il ouvre à 9 h 30.', script: [
              { v: 'n', text: 'Negozio Bimbi Felici. Siamo aperti dal martedì al sabato, dalle nove e mezza alle diciannove.' },
            ] },
            { q: 'Il treno per Napoli parte dal binario 4.', options: VF, answer: 0, why: '« binario quattro ».', script: [
              { v: 'n', text: 'Il treno regionale per Napoli Centrale delle undici e dieci parte dal binario quattro.' },
            ] },
            { q: 'Roberto non può venire alla lezione di domani.', options: VF, answer: 0, why: 'Il est malade et ne vient pas.', script: [
              { v: 'm', text: 'Buongiorno, professoressa, sono Roberto. Ho la febbre e domani non vengo a lezione. Mi dispiace.' },
            ] },
            { q: 'La festa di Elena è domenica.', options: VF, answer: 1, why: 'C’est samedi soir.', script: [
              { v: 'f', text: 'Ciao, sono Elena! Sabato sera faccio una festa per il mio compleanno. Ti aspetto alle nove!' },
            ] },
            { q: 'Al supermercato oggi la frutta costa meno.', options: VF, answer: 0, why: '« sconto del venti per cento sulla frutta ».', script: [
              { v: 'n', text: 'Gentili clienti, solo oggi sconto del venti per cento su tutta la frutta e la verdura.' },
            ] },
            { q: 'Il dentista chiede di richiamare.', options: VF, answer: 0, why: '« Per favore, ci richiami ».', script: [
              { v: 'f', text: 'Buongiorno, chiamo dallo studio dentistico Rossi. Dobbiamo spostare il suo appuntamento. Per favore, ci richiami. Grazie.' },
            ] },
          ],
        },
      ],
    },
    {
      key: 'lettura',
      minutes: 30,
      parts: [
        {
          slug: 'lettura-1', module: 'lettura', teil: 1, title: 'Panneaux et annonces', minutes: 15,
          consigne: 'Lisez chaque petit texte et choisissez la bonne réponse a, b ou c.',
          items: [
            { notice: 'FARMACIA DI TURNO\nStasera aperta: Farmacia San Marco, via Verdi 12', q: 'Stasera…', options: ['tutte le farmacie sono chiuse', 'la Farmacia San Marco è aperta', 'la farmacia di via Verdi chiude alle 20'], answer: 1, why: '« di turno » : la pharmacie de garde, ouverte ce soir.' },
            { notice: 'Uscita di sicurezza – Non bloccare', q: 'Davanti alla porta…', options: ['non si mettono oggetti', 'si aspetta l’autobus', 'si paga'], answer: 0, why: 'Ne pas bloquer : rien devant la porte.' },
            { notice: 'Cerco baby-sitter per due bambini, il martedì e il giovedì pomeriggio. Chiamare Laura: 339 554 0021', q: 'Laura cerca una persona…', options: ['per pulire la casa', 'per stare con i bambini', 'per lavorare il sabato'], answer: 1, why: 'baby-sitter : garder les enfants.' },
            { notice: 'Saldi! Tutte le scarpe -50%', q: 'Le scarpe costano…', options: ['il doppio', 'la metà', '50 euro'], answer: 1, why: '-50 % = la moitié du prix.' },
            { notice: 'Biblioteca comunale: prestito libri gratuito con la tessera. La tessera si fa con un documento d’identità.', q: 'Per prendere un libro…', options: ['si paga', 'serve la tessera', 'serve il passaporto italiano'], answer: 1, why: 'Prêt gratuit avec la carte de bibliothèque.' },
            { notice: 'Oggi il bus 7 non passa in via Roma per lavori.', q: 'Oggi il bus 7…', options: ['non c’è', 'non passa in via Roma', 'è gratis'], answer: 1, why: 'Il évite la via Roma à cause de travaux.' },
          ],
        },
        {
          slug: 'lettura-2', module: 'lettura', teil: 2, title: 'Un message', minutes: 15,
          consigne: 'Lisez l’e-mail de Yasmine. Dites si chaque phrase est vraie (Vero) ou fausse (Falso).',
          text: 'Ciao Marta,\ncome stai? Io sto bene. Da settembre abito a Firenze con mio fratello. Lui studia medicina all’università e io lavoro in un albergo vicino al Duomo. Lavoro dal lunedì al venerdì, la mattina. Il pomeriggio studio italiano in una scuola per stranieri: siamo in dieci e la professoressa è molto brava. Il fine settimana visito i musei o vado al parco. Firenze è bellissima, ma è cara! Vieni a trovarmi a dicembre?\nUn bacio,\nYasmine',
          items: [
            { q: 'Yasmine abita a Firenze con sua sorella.', options: VF, answer: 1, why: 'Avec son frère.' },
            { q: 'Il fratello di Yasmine studia.', options: VF, answer: 0, why: 'Il étudie la médecine.' },
            { q: 'Yasmine lavora in un ristorante.', options: VF, answer: 1, why: 'Dans un hôtel.' },
            { q: 'Lavora il sabato.', options: VF, answer: 1, why: 'Du lundi au vendredi.' },
            { q: 'Nella sua classe ci sono dieci studenti.', options: VF, answer: 0, why: '« siamo in dieci ».' },
            { q: 'Yasmine invita Marta a Firenze.', options: VF, answer: 0, why: '« Vieni a trovarmi a dicembre? »' },
          ],
        },
      ],
    },
    {
      key: 'strutture',
      minutes: 30,
      parts: [
        {
          slug: 'strutture-1', module: 'strutture', teil: 1, title: 'Phrases à compléter', minutes: 15,
          consigne: 'Choisissez la forme correcte pour compléter chaque phrase.',
          items: [
            { q: 'Questa è … macchina di Paolo.', options: ['il', 'la', 'lo'], answer: 1, why: 'macchina est féminin.' },
            { q: 'Noi … in un piccolo appartamento.', options: ['abitiamo', 'abitano', 'abita'], answer: 0, why: 'noi : -iamo.' },
            { q: 'Quanti anni …?', options: ['sei', 'hai', 'stai'], answer: 1, why: 'L’âge : avere.' },
            { q: 'Domani … al mare con gli amici.', options: ['vado', 'vada', 'ando'], answer: 0, why: 'io vado.' },
            { q: 'I bambini … la televisione.', options: ['guarda', 'guardiamo', 'guardano'], answer: 2, why: 'loro : guardano.' },
            { q: 'Ci sono tre … sul tavolo.', options: ['libro', 'libri', 'libre'], answer: 1, why: 'Pluriel de -o : -i.' },
          ],
        },
        {
          slug: 'strutture-2', module: 'strutture', teil: 2, title: 'Un texte à compléter', minutes: 15,
          consigne: 'Lisez le texte et choisissez le mot qui complète chaque trou.',
          text: 'Ciao! Io sono Pierre e (1) ____ francese. Abito a Lecce (2) ____ un anno. La mattina (3) ____ alzo alle sette e vado (4) ____ università in autobus. Il pomeriggio studio in biblioteca con (5) ____ amici. La sera ceniamo insieme: (6) ____ piacciono molto le orecchiette!',
          items: [
            { q: '(1)', options: ['sono', 'ho', 'è'], answer: 0, why: 'io sono.' },
            { q: '(2)', options: ['da', 'di', 'a'], answer: 0, why: 'Depuis un an : da un anno.' },
            { q: '(3)', options: ['mi', 'si', 'ti'], answer: 0, why: 'io mi alzo.' },
            { q: '(4)', options: ['all’', 'alla', 'al'], answer: 0, why: 'a + l’università = all’università.' },
            { q: '(5)', options: ['i miei', 'mie', 'il mio'], answer: 0, why: 'Pluriel masculin avec article : i miei amici.' },
            { q: '(6)', options: ['ci', 'noi', 'ce'], answer: 0, why: 'ci piacciono = nous aimons.' },
          ],
        },
      ],
    },
    {
      key: 'scritta',
      minutes: 30,
      weights: [5, 7],
      parts: [
        {
          slug: 'scritta-1', module: 'scritta', teil: 1, title: 'Un formulaire', minutes: 10,
          consigne: 'Lisez le message de Kofi et remplissez la fiche de la bibliothèque pour lui.',
          form: {
            intro: 'Mi chiamo Kofi Mensah, sono ghanese. Ho trentadue anni. Abito a Parma, in via Garibaldi 21. Faccio il cuoco. La mia email è kofi.mensah@posta.it.',
            fields: [
              { label: 'Nome', accept: ['Kofi'] },
              { label: 'Nazionalità', accept: ['ghanese'] },
              { label: 'Età', accept: ['32', 'trentadue', '32 anni'] },
              { label: 'Indirizzo', accept: ['via Garibaldi 21', 'via Garibaldi, 21', 'via Garibaldi 21 Parma', 'via Garibaldi 21, Parma'] },
              { label: 'Professione', accept: ['cuoco', 'il cuoco'] },
            ],
          },
        },
        {
          slug: 'scritta-2', module: 'scritta', teil: 2, title: 'Une carte postale', minutes: 20,
          consigne: 'Vous êtes en vacances dans une ville italienne. Écrivez une carte postale à un ami.',
          writing: {
            points: ['Dites où vous êtes et avec qui.', 'Décrivez la ville ou le temps qu’il fait.', 'Dites ce que vous faites pendant la journée.'],
            words: '30 à 40 mots',
            model: 'Caro Thomas,\nsono a Venezia con mia sorella. La città è bellissima e fa caldo. La mattina visitiamo le chiese e i musei, il pomeriggio facciamo un giro in barca. Torno domenica.\nA presto,\nLéa',
          },
        },
      ],
    },
  ],
  orale: {
    prep: 0,
    parts: [
      {
        teil: 1, title: 'Se présenter', minutes: 4, points: 6,
        consigne: 'L’examinateur vous pose des questions sur vous. Répondez par des phrases simples : nom, âge, pays, ville, famille, travail ou études, loisirs.',
        cards: ['Come si chiama?', 'Di dov’è?', 'Dove abita?', 'Che lavoro fa?', 'Ha una famiglia?', 'Che cosa fa nel tempo libero?'],
        phrases: ['Mi chiamo… e ho … anni.', 'Sono … (nationalité), vengo da…', 'Abito a… da … anni.', 'Lavoro come… / Studio…', 'Sono sposato/a e ho … figli.', 'Nel tempo libero mi piace…'],
        model: 'Mi chiamo Brice, ho ventinove anni e sono camerunese. Vengo da Bafoussam, ma adesso abito a Bergamo. Lavoro in una fabbrica. Sono sposato e ho una figlia di due anni. Nel tempo libero mi piace giocare a calcio e cucinare.',
      },
      {
        teil: 2, title: 'Un petit dialogue', minutes: 4, points: 6,
        consigne: 'Vous êtes dans une boulangerie. L’examinateur joue le vendeur. Saluez, demandez deux produits, demandez le prix, payez et dites au revoir.',
        cards: ['Situazione: in panetteria', 'Vuole comprare pane e biscotti.', 'Chiede il prezzo e paga.'],
        phrases: ['Buongiorno! Vorrei…', 'Mezzo chilo di…, per favore.', 'Quanto costa? / Quant’è?', 'Posso pagare con la carta?', 'Grazie, arrivederci!'],
        model: '– Buongiorno, cosa desidera?\n– Buongiorno! Vorrei mezzo chilo di pane e un pacco di biscotti, per favore.\n– Ecco a Lei. Altro?\n– No, basta così. Quant’è?\n– Quattro euro e trenta.\n– Ecco cinque euro.\n– Ecco il resto. Arrivederci!\n– Grazie, arrivederci!',
      },
    ],
  },
};
