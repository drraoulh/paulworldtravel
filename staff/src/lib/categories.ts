// Catégories des lignes de caisse. L'employé n'a rien à choisir : la catégorie est déduite du
// libellé (« TRANSPORT BANQUE » → Transport) et reste modifiable.
export type CategoryKind = 'income' | 'operating' | 'transfer';
export type Category = { id: string; label: string; kind: CategoryKind };

export const CATEGORIES: Category[] = [
  { id: 'recette', label: 'Argent reçu', kind: 'income' },
  { id: 'remboursement', label: 'Remboursement reçu', kind: 'income' },
  { id: 'versement', label: 'Dépôts et versements', kind: 'transfer' },
  { id: 'salaires', label: 'Salaires et avances', kind: 'operating' },
  { id: 'dossiers', label: 'Frais de dossiers clients', kind: 'operating' },
  { id: 'taxes', label: 'Impôts, CNPS, timbres', kind: 'operating' },
  { id: 'charges', label: 'Loyer et charges', kind: 'operating' },
  { id: 'banque', label: 'Frais bancaires', kind: 'operating' },
  { id: 'transport', label: 'Transport', kind: 'operating' },
  { id: 'fournitures', label: 'Impression et fournitures', kind: 'operating' },
  { id: 'communication', label: 'Communication et connexion', kind: 'operating' },
  { id: 'repas', label: 'Repas et eau', kind: 'operating' },
  { id: 'autre', label: 'Autre', kind: 'operating' },
];

const BY_ID = new Map(CATEGORIES.map((c) => [c.id, c]));
export const categoryById = (id: string | null | undefined) => BY_ID.get(id ?? '') ?? BY_ID.get('autre')!;

const normalize = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();

// Premier motif trouvé gagne : l'ordre compte (frais de retrait avant dépôt, etc.).
const OUT_RULES: [RegExp, string][] = [
  [/SALAIRE|REMUNERATION/, 'salaires'],
  [/FRAIS (DE )?RETRAIT|CHEQUIER|FRAIS BANCAIRE/, 'banque'],
  [/\bDEPOT\b|\bDRPOT\b|VERSEMENT|ENVOI D'?ARGENT|TRANSFERT D'?ARGENT|ARGENT (A|POUR)\b/, 'versement'],
  [/LOYER|\bGAZ\b|FACTURE (EAU|ENEO)|ENEO|CAMWATER/, 'charges'],
  [/IMPOT|CNPS|\bDGI\b|TIMBRE|PATENTE|FRAIS DE PAIEMENT IMPOT/, 'taxes'],
  [/LEGALISATION|TRADUCTION|INSCRIPTION|\bWES\b|EQUIVALENCE|CERTIF|CASIER|MEDICAL|\bTCF\b|PASSPORT|DIPLOME|BILLET|COLIS|EXPEDITION|PERMIS|PROCURATION|DOSSIER/, 'dossiers'],
  [/TRANSPORT|TAXI|\bBUS\b|MOTO/, 'transport'],
  [/PHOTOCOPIE|IMPRESSION|CHEMISE|CACHET|POWER BANK|MACHINE|FOURNITURE/, 'fournitures'],
  [/CREDIT DE COMM|CONNEXION|CONEXION|\bBOX\b|\bINTERNET\b/, 'communication'],
  [/RATION|EAU MINERALE|REPAS|DEJEUNER/, 'repas'],
];

export function suggestCategory(label: string, direction: 'in' | 'out'): string {
  const text = normalize(label);
  if (direction === 'in') return /REMBOURS/.test(text) ? 'remboursement' : 'recette';
  for (const [re, id] of OUT_RULES) if (re.test(text)) return id;
  return 'autre';
}
