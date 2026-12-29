/** Fees of the German course, A1 to B2, in FCFA. The price covers both the classes in our rooms and the online classes. */
export const TARIFS = {
  levels: 'A1, A2, B1 et B2',
  course: 400_000,
  registration: 50_000,
};

export const fcfa = (n: number) => `${n.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ')} FCFA`;
