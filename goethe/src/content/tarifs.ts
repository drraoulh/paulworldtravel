/**
 * Fees of the German course, A1 to B2, in FCFA. Every price covers both the classes in our
 * rooms and the online classes. Payment by period, 3 months minimum; the year covers the whole
 * A1 to B2 path. The registration is paid once.
 */
export const TARIFS = {
  levels: 'A1, A2, B1 et B2',
  registration: 50_000,
  minMonths: 3,
  plans: [
    { id: 'trimestre', name: 'Trimestre', months: 3, price: 150_000 },
    { id: 'semestre', name: 'Semestre', months: 6, price: 270_000 },
    { id: 'annee', name: 'Année', months: 12, price: 400_000, best: true, note: 'Tout le parcours A1 à B2' },
  ],
  /** Paying month by month: the trimester price, paid each month, 3 months minimum. */
  monthly: 50_000,
  /** One level at a time, about 2 to 3 months each. C1 and C2 (price 0): on request. */
  perLevel: [
    { level: 'A1', price: 90_000, months: '2 mois' },
    { level: 'A2', price: 100_000, months: '2 mois' },
    { level: 'B1', price: 130_000, months: '3 mois' },
    { level: 'B2', price: 140_000, months: '3 mois' },
    { level: 'C1', price: 0, months: '' },
    { level: 'C2', price: 0, months: '' },
  ],
};

export const course = TARIFS.plans[TARIFS.plans.length - 1].price;
export const perMonth = (p: { price: number; months: number }) => Math.round(p.price / p.months / 100) * 100;
export const fcfa = (n: number) => `${n.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ')} FCFA`;
