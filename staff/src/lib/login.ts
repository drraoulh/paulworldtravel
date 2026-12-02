// Connexion par nom : « Irma » devient irma@staff.paulworldtravel.com côté Supabase.
// Aucun email n'est envoyé à cette adresse : c'est seulement l'identifiant technique du compte.
export const LOGIN_DOMAIN = 'staff.paulworldtravel.com';

/** « Irma », « Marie-Claire », « Éloïse » → irma, marie-claire, eloise (lettres, chiffres, tirets). */
export const loginSlug = (name: string) =>
  name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export const loginEmail = (name: string) => `${loginSlug(name)}@${LOGIN_DOMAIN}`;
