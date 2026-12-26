/*
 * CILS B1 Cittadinanza mock exam: a complete, unseen exam in the format of the
 * B1 Cittadinanza. Four abilities, each out of 12, pass at 7 in each.
 * Ascolto: 6 multiple-choice (1 point each) + 12 true/false (0.5 each).
 * Lettura: 12 true/false (0.5 each) + cloze of 6 gaps (1 point each).
 * Scritta: one e-mail of 80 to 120 words. Orale: introduction + dialogue.
 * Original content written for this site.
 */
import type { Examen } from '../examen';
import { VF } from '../types';

export const CITT_EXAMEN: Examen = {
  modules: [
    {
      key: 'ascolto',
      minutes: 30,
      weights: [6, 6],
      parts: [
        {
          slug: 'ascolto-1', module: 'ascolto', teil: 1, title: 'Six dialogues', minutes: 15, plays: 2,
          consigne: 'Vous entendez six dialogues, chacun deux fois. Pour chacun, choisissez la bonne réponse a, b ou c.',
          items: [
            { q: 'Che cosa deve fare l’uomo per iscrivere il figlio a scuola?', options: ['andare in segreteria', 'fare la domanda online', 'telefonare al preside'], answer: 1, why: 'L’inscription se fait seulement en ligne.', script: [
              { v: 'm', text: 'Buongiorno, vorrei iscrivere mio figlio alla prima elementare. Devo venire qui in segreteria?' },
              { v: 'f', text: 'No, guardi, da quest’anno l’iscrizione si fa solo online, sul sito del Ministero. Se ha problemi, il martedì c’è una persona che aiuta i genitori.' },
            ] },
            { q: 'Perché la donna telefona all’agenzia?', options: ['vuole cambiare casa', 'il contratto è scaduto', 'non ha ricevuto la ricevuta dell’affitto'], answer: 2, why: 'Elle a payé mais n’a pas reçu le reçu.', script: [
              { v: 'f', text: 'Buongiorno, sono Mariam Sow, l’inquilina di via Dante. Ho pagato l’affitto il 3, con il bonifico, ma non ho ancora ricevuto la ricevuta.' },
              { v: 'm', text: 'Mi scusi, signora Sow. Gliela mando oggi per email.' },
            ] },
            { q: 'Quando sarà pronto il permesso di soggiorno?', options: ['tra una settimana', 'tra un mese', 'tra due mesi'], answer: 1, why: '« tra circa un mese » ; un SMS le préviendra.', script: [
              { v: 'm', text: 'Scusi, quando posso ritirare il permesso di soggiorno?' },
              { v: 'f', text: 'Di solito ci vuole circa un mese. Riceverà un SMS quando è pronto.' },
            ] },
            { q: 'Che cosa consiglia il farmacista?', options: ['di andare dal medico', 'di prendere uno sciroppo', 'di restare a letto'], answer: 0, why: 'Pour cet antibiotique, il faut une ordonnance : aller chez le médecin.', script: [
              { v: 'f', text: 'Buonasera, vorrei un antibiotico per la tosse di mia figlia.' },
              { v: 'm', text: 'Per l’antibiotico serve la ricetta, signora. Se la bambina ha anche la febbre, è meglio andare dal medico di famiglia.' },
            ] },
            { q: 'Dove lavora adesso Ousmane?', options: ['in un supermercato', 'in un cantiere', 'in un ristorante'], answer: 0, why: 'Il travaillait sur un chantier ; maintenant au supermarché.', script: [
              { v: 'f', text: 'Ousmane! Lavori ancora al cantiere?' },
              { v: 'm', text: 'No, da gennaio lavoro al supermercato vicino a casa. Faccio i turni, ma è meno faticoso.' },
            ] },
            { q: 'Che cosa decidono di fare i due vicini?', options: ['chiamare l’amministratore', 'scrivere un avviso', 'pulire insieme le scale'], answer: 0, why: 'Ils appellent l’administrateur pour la lumière cassée.', script: [
              { v: 'm', text: 'Signora, ha visto? La luce delle scale non funziona da una settimana.' },
              { v: 'f', text: 'Sì, è pericoloso. Chiamiamo l’amministratore del condominio?' },
              { v: 'm', text: 'D’accordo, lo chiamo io oggi pomeriggio.' },
            ] },
          ],
        },
        {
          slug: 'ascolto-2', module: 'ascolto', teil: 2, title: 'Une interview', minutes: 15, plays: 2, sharedAudio: true,
          consigne: 'Vous entendez une interview à la radio. Elle est diffusée deux fois. Dites si chaque phrase est vraie (Vero) ou fausse (Falso).',
          items: [
            { q: 'Aïcha vive in Italia da quindici anni.', options: VF, answer: 0, why: '« Sono qui da quindici anni ».', script: [
              { v: 'm', text: 'Oggi a Voci di Quartiere abbiamo Aïcha, che ha aperto una sartoria nel centro di Modena. Aïcha, da quanto tempo sei in Italia?' },
              { v: 'f', text: 'Sono qui da quindici anni. Sono arrivata dal Marocco con mio marito, che lavorava già qui in una ditta di trasporti.' },
              { v: 'm', text: 'E come hai cominciato?' },
              { v: 'f', text: 'All’inizio facevo le pulizie negli uffici, la sera. Di giorno stavo con i bambini. Poi ho fatto un corso di sartoria gratuito, organizzato dalla Regione: durava sei mesi.' },
              { v: 'm', text: 'E dopo il corso hai aperto subito il negozio?' },
              { v: 'f', text: 'No, prima ho lavorato tre anni in una sartoria di una signora italiana, la signora Franca. Lei mi ha insegnato tantissimo. Quando è andata in pensione, mi ha proposto di prendere il suo negozio.' },
              { v: 'm', text: 'Chi sono i tuoi clienti?' },
              { v: 'f', text: 'Un po’ tutti: italiani, stranieri, giovani, anziani. Faccio soprattutto riparazioni, ma anche vestiti su misura per i matrimoni. Il sabato è il giorno più pieno.' },
              { v: 'm', text: 'Un consiglio per chi arriva oggi in Italia?' },
              { v: 'f', text: 'Imparare bene la lingua, subito. Io all’inizio avevo paura di parlare, ma senza l’italiano non si fa niente: né il lavoro, né la scuola dei figli, né la burocrazia.' },
            ] },
            { q: 'È venuta in Italia da sola.', options: VF, answer: 1, why: 'Elle est venue avec son mari.' },
            { q: 'Il marito lavorava in una ditta di trasporti.', options: VF, answer: 0, why: '« una ditta di trasporti ».' },
            { q: 'All’inizio Aïcha faceva le pulizie di giorno.', options: VF, answer: 1, why: 'Le soir ; le jour, elle gardait les enfants.' },
            { q: 'Il corso di sartoria era a pagamento.', options: VF, answer: 1, why: 'Il était gratuit, organisé par la Région.' },
            { q: 'Il corso durava sei mesi.', options: VF, answer: 0, why: '« durava sei mesi ».' },
            { q: 'Dopo il corso ha aperto subito il suo negozio.', options: VF, answer: 1, why: 'Elle a d’abord travaillé trois ans chez la signora Franca.' },
            { q: 'La signora Franca le ha offerto il suo negozio.', options: VF, answer: 0, why: 'En partant à la retraite, elle le lui a proposé.' },
            { q: 'I clienti sono soprattutto stranieri.', options: VF, answer: 1, why: '« Un po’ tutti ».' },
            { q: 'Fa anche vestiti per i matrimoni.', options: VF, answer: 0, why: '« vestiti su misura per i matrimoni ».' },
            { q: 'Il lunedì è il giorno con più lavoro.', options: VF, answer: 1, why: 'C’est le samedi.' },
            { q: 'Secondo Aïcha, la lingua è importante per tutto.', options: VF, answer: 0, why: 'Travail, école, administration : rien sans l’italien.' },
          ],
        },
      ],
    },
    {
      key: 'lettura',
      minutes: 40,
      weights: [6, 6],
      parts: [
        {
          slug: 'lettura-1', module: 'lettura', teil: 1, title: 'Un règlement', minutes: 20,
          consigne: 'Lisez le règlement de l’immeuble. Dites si chaque phrase est vraie (Vero) ou fausse (Falso).',
          text: 'CONDOMINIO “LE QUERCE” – Regole per tutti gli abitanti\n\n1. Silenzio: dalle 14:00 alle 16:00 e dalle 22:00 alle 7:00 è necessario non fare rumore. Lavori in casa (trapano, martello) solo nei giorni feriali, dalle 9:00 alle 12:00 e dalle 16:00 alle 19:00.\n2. Biciclette e passeggini si lasciano nel locale al piano terra, non nelle scale o nell’ingresso.\n3. Gli animali sono ammessi. I cani devono stare al guinzaglio nelle parti comuni.\n4. È vietato stendere il bucato sui balconi che danno sulla strada principale.\n5. La pulizia delle scale è fatta da una ditta due volte a settimana; le spese sono divise tra tutti gli appartamenti.\n6. Il cortile è a disposizione dei bambini fino alle 20:00. È vietato giocare a pallone vicino alle auto.\n7. Per guasti (ascensore, luce, acqua) si chiama l’amministratore, signor Galli, al numero 0521 334 210, dal lunedì al venerdì. Nei fine settimana, solo per le urgenze: 333 908 7766.\n8. L’assemblea dei condomini si tiene due volte all’anno, a marzo e a ottobre. Chi non può partecipare può delegare un vicino.',
          items: [
            { q: 'Alle 15:00 bisogna fare silenzio.', options: VF, answer: 0, why: 'Silence de 14 h à 16 h.' },
            { q: 'La domenica si possono fare lavori in casa la mattina.', options: VF, answer: 1, why: 'Seulement les jours ouvrables (feriali).' },
            { q: 'Le biciclette si possono lasciare nell’ingresso.', options: VF, answer: 1, why: 'Dans le local au rez-de-chaussée.' },
            { q: 'Nel condominio non si possono avere cani.', options: VF, answer: 1, why: 'Les animaux sont admis.' },
            { q: 'Nelle scale il cane deve stare al guinzaglio.', options: VF, answer: 0, why: 'Laisse obligatoire dans les parties communes.' },
            { q: 'Si può stendere il bucato su tutti i balconi.', options: VF, answer: 1, why: 'Interdit sur les balcons côté rue principale.' },
            { q: 'Le scale le puliscono gli abitanti a turno.', options: VF, answer: 1, why: 'Une entreprise s’en charge.' },
            { q: 'Tutti gli appartamenti pagano la pulizia delle scale.', options: VF, answer: 0, why: 'Les frais sont partagés.' },
            { q: 'I bambini possono giocare in cortile fino alle 20:00.', options: VF, answer: 0, why: '« fino alle 20:00 ».' },
            { q: 'In cortile si può giocare a pallone dove si vuole.', options: VF, answer: 1, why: 'Interdit près des voitures.' },
            { q: 'Il sabato, per un guasto urgente, c’è un numero speciale.', options: VF, answer: 0, why: 'Le week-end : 333 908 7766 pour les urgences.' },
            { q: 'L’assemblea si fa una volta all’anno.', options: VF, answer: 1, why: 'Deux fois par an, mars et octobre.' },
          ],
        },
        {
          slug: 'lettura-2', module: 'lettura', teil: 2, title: 'Texte à trous', minutes: 20,
          consigne: 'Lisez le texte et choisissez, pour chaque trou, le mot qui convient (a, b ou c).',
          text: 'Il medico di famiglia\nIn Italia ogni persona iscritta al Servizio Sanitario Nazionale (1) ____ scegliere un medico di famiglia. La scelta si fa all’ASL, l’azienda sanitaria della propria zona, (2) ____ il codice fiscale e un documento. Il medico di famiglia visita i pazienti nel suo studio, (3) ____ se il paziente è molto malato può andare anche a casa. Le visite sono gratuite. Il medico prescrive le medicine e, (4) ____ è necessario, manda il paziente da uno specialista. Per i bambini fino a 14 anni c’è il pediatra. Se il medico di famiglia è chiuso, (5) ____ la notte o nei giorni festivi, si può chiamare la Guardia medica. Per le emergenze gravi, invece, bisogna (6) ____ il 112.',
          items: [
            { q: '(1)', options: ['deve', 'devono', 'deva'], answer: 0, why: 'ogni persona : singulier → deve.' },
            { q: '(2)', options: ['con', 'per', 'su'], answer: 0, why: 'avec le code fiscal : con.' },
            { q: '(3)', options: ['ma', 'perché', 'quindi'], answer: 0, why: 'Opposition : dans son cabinet, mais aussi à domicile.' },
            { q: '(4)', options: ['quando', 'mentre', 'dove'], answer: 0, why: 'quand c’est nécessaire : quando.' },
            { q: '(5)', options: ['per esempio', 'invece', 'allora'], answer: 0, why: 'Exemple : la nuit ou les jours fériés.' },
            { q: '(6)', options: ['chiamare', 'chiama', 'chiamato'], answer: 0, why: 'bisogna + infinitif.' },
          ],
        },
      ],
    },
    {
      key: 'scritta',
      minutes: 40,
      parts: [
        {
          slug: 'scritta-1', module: 'scritta', teil: 1, title: 'Un e-mail', minutes: 40,
          consigne: 'Vous avez acheté en ligne une machine à laver. Elle est arrivée avec deux semaines de retard et elle ne fonctionne pas. Écrivez un e-mail au service clients du magasin.',
          writing: {
            points: ['Dites ce que vous avez acheté et quand.', 'Expliquez les problèmes.', 'Dites ce que vous demandez (réparation, remplacement ou remboursement).', 'Indiquez quand on peut vous joindre.'],
            words: '80 à 120 mots',
            model: 'Gentile Servizio Clienti,\nil 10 ottobre ho comprato sul vostro sito una lavatrice modello Eco 7 (ordine n. 45821). La consegna era prevista per il 15 ottobre, ma la lavatrice è arrivata solo il 29, con due settimane di ritardo.\nPurtroppo non funziona: si accende, ma l’acqua non entra e sullo schermo appare un errore. Ho letto il manuale e ho controllato il tubo, ma il problema continua.\nVi chiedo di sostituire la lavatrice al più presto oppure di restituirmi i soldi. Sono disponibile tutti i giorni dopo le 17 al numero 345 778 1290.\nResto in attesa di una vostra risposta.\nCordiali saluti,\nPatrick Nkoulou',
          },
        },
      ],
    },
  ],
  orale: {
    prep: 0,
    parts: [
      {
        teil: 1, title: 'Présentation', minutes: 4, points: 6,
        consigne: 'Présentez-vous à l’examinateur pendant deux à trois minutes : qui vous êtes, depuis quand vous êtes en Italie, votre travail, votre famille, votre vie dans votre ville. Il peut ensuite vous poser quelques questions.',
        cards: ['Da quanto tempo vive in Italia?', 'Perché ha scelto questa città?', 'Che lavoro fa?', 'Com’è una sua giornata tipica?', 'Che cosa le piace e che cosa non le piace della vita in Italia?'],
        phrases: ['Vivo in Italia da… anni.', 'Sono venuto/a per… / per raggiungere…', 'Lavoro come… da…', 'Una cosa che mi piace molto è…', 'Una cosa difficile per me è stata…', 'In futuro vorrei…'],
        model: 'Mi chiamo Esther, sono nigeriana e vivo in Italia da nove anni. Sono arrivata a Brescia per raggiungere mio marito, che lavorava in una fabbrica. All’inizio è stato difficile perché non parlavo italiano, ma ho frequentato un corso al CPIA e poi ho trovato lavoro come assistente in una casa di riposo. Abbiamo due figli che vanno alla scuola elementare. Della vita in Italia mi piacciono la gentilezza dei vicini e il cibo; la cosa più difficile è la burocrazia. Adesso vorrei diventare cittadina italiana.',
      },
      {
        teil: 2, title: 'Dialogue en situation', minutes: 5, points: 6,
        consigne: 'Vous jouez une situation avec l’examinateur. Vous êtes à l’accueil d’une ASL : vous venez d’arriver dans la ville et vous voulez choisir un médecin de famille. L’examinateur joue l’employé.',
        cards: ['Spieghi perché è venuto/a.', 'Chieda quali documenti servono.', 'Chieda come si sceglie il medico.', 'Chieda gli orari dello studio medico.', 'Ringrazi e saluti.'],
        phrases: ['Buongiorno, mi sono appena trasferito/a a… e vorrei…', 'Quali documenti devo portare?', 'Posso scegliere io il medico?', 'Sa dirmi a che ora riceve?', 'La ringrazio molto, è stato/a gentilissimo/a.'],
        model: '– Buongiorno, mi dica.\n– Buongiorno. Mi sono appena trasferito a Parma e vorrei scegliere un medico di famiglia.\n– Certo. Ha la tessera sanitaria e un documento?\n– Sì, ho il permesso di soggiorno e la tessera. Serve anche il certificato di residenza?\n– Basta un’autocertificazione. Ecco l’elenco dei medici della sua zona.\n– Posso scegliere quello che voglio?\n– Sì, se ha ancora posti liberi.\n– E sa a che ora riceve la dottoressa Ricci?\n– Il lunedì, mercoledì e venerdì mattina, dalle 9 alle 12.\n– Perfetto, scelgo lei. La ringrazio molto, arrivederci.',
      },
    ],
  },
};
