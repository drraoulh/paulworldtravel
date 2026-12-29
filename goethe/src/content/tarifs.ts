/** Fees of the German course, A1 to B2, in FCFA. Same price in our rooms and online. */
export const TARIFS = {
  levels: 'A1, A2, B1 et B2',
  course: 400_000,
  registration: 50_000,
};

export const fcfa = (n: number) => `${n.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ')} FCFA`;
