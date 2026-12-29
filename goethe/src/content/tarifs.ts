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
};

export const course = TARIFS.plans[TARIFS.plans.length - 1].price;
export const perMonth = (p: { price: number; months: number }) => Math.round(p.price / p.months / 100) * 100;
export const fcfa = (n: number) => `${n.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ')} FCFA`;
