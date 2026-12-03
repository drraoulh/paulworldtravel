import test from 'node:test';
import assert from 'node:assert/strict';
import { withBalances, totals, parseAmount, shiftMonth, currentMonth, byCategory } from '../src/lib/ledger.ts';
import { suggestCategory } from '../src/lib/categories.ts';
import { entryAlerts } from '../src/lib/alerts.ts';

const e = (id, date, label, i, o, extra = {}) => ({
  id, employee_id: 'u1', entry_date: date, seq: extra.seq ?? null, label, category: null, amount_in: i, amount_out: o,
  status: 'pending', boss_note: null, source: 'app', created_at: `${date}T08:00:00Z`, verified_at: null, ...extra,
});

test('le solde se calcule ligne par ligne à partir du report', () => {
  const rows = withBalances([e('a', '2026-04-20', 'ARGENT RECU', 100000, 0), e('b', '2026-04-20', 'TAXI', 0, 2600)], 500);
  assert.deepEqual(rows.map((r) => r.balance), [100500, 97900]);
  const t = totals(rows, 500);
  assert.equal(t.closing, 97900);
  assert.equal(t.in, 100000);
  assert.equal(t.out, 2600);
});

test('l’ordre du cahier prime : date, puis ordre d’import, puis heure de saisie', () => {
  const rows = withBalances([
    e('c', '2026-06-15', 'B', 10, 0, { seq: 2 }), e('d', '2026-06-14', 'A', 0, 5, { seq: 3 }), e('f', '2026-06-15', 'C', 1, 0, { seq: null }),
  ], 0);
  assert.deepEqual(rows.map((r) => r.id), ['d', 'c', 'f']);
});

test('pas d’erreur de virgule flottante sur les centimes', () => {
  const rows = withBalances([e('a', '2026-07-01', 'X', 0.1, 0), e('b', '2026-07-01', 'Y', 0.2, 0)], 0);
  assert.equal(rows[1].balance, 0.3);
});

test('les montants saisis à la française sont compris', () => {
  assert.equal(parseAmount('1 500'), 1500);
  assert.equal(parseAmount('1500,50'), 1500.5);
  assert.equal(parseAmount('1.500'), 1500);
  assert.equal(parseAmount('2500 F'), 2500);
  assert.equal(parseAmount('-5'), null);
  assert.equal(parseAmount('0'), null);
  assert.equal(parseAmount('abc'), null);
});

test('mois : navigation et fuseau de Douala', () => {
  assert.equal(shiftMonth('2026-12', 1), '2027-01');
  assert.equal(shiftMonth('2026-01', -1), '2025-12');
  assert.equal(currentMonth(new Date('2026-11-30T23:30:00Z')), '2026-12');
});

test('catégories déduites des libellés du cahier', () => {
  const cases = [
    ['TRANSPORT BANQUE', 'transport'], ['PHOTOCOPIES ET ACHAT CHEMISE CARTONNEE', 'fournitures'], ['CREDIT DE COMMUNICATION', 'communication'],
    ['SALAIRE IRMA', 'salaires'], ['DEPOT MAMAN HELENE', 'versement'], ['FRAIS DE RETRAIT DE 105500', 'banque'], ['FRAIS DE RETRAIT 415000 ET DEPOT 138000', 'banque'],
    ['LOYER BUREAU', 'charges'], ['PAIEMENT IMPOT INTEGRAL', 'taxes'], ['PAIEMENT CNPS', 'taxes'], ['FRAIS LEGALISATION MINREX', 'dossiers'], ['EAU MINERALE', 'repas'], ['RATION', 'repas'],
    ['BILLET DAVION', 'dossiers'], ['ZZZ', 'autre'],
  ];
  for (const [label, want] of cases) assert.equal(suggestCategory(label, 'out'), want, label);
  assert.equal(suggestCategory('ARGENT RECU DE MR DASSI', 'in'), 'recette');
  assert.equal(suggestCategory('REMBOURSEMENT IMPOT', 'in'), 'remboursement');
});

test('les dépôts sont comptés à part des dépenses', () => {
  const rows = withBalances([e('a', '2026-06-01', 'DEPOT MAMAN', 0, 300000), e('b', '2026-06-01', 'TAXI', 0, 650)], 400000);
  const t = totals(rows, 400000);
  assert.equal(t.transferOut, 300000);
  assert.equal(t.operatingOut, 650);
  assert.deepEqual(byCategory(rows).map((c) => c.id), ['versement', 'transport']);
});

test('alertes : caisse négative, gros montant, centimes, doublon', () => {
  const rows = withBalances([
    e('a', '2026-09-01', 'ARGENT RECU', 1000, 0), e('b', '2026-09-02', 'DEPOT X', 0, 1_500_000),
    e('c', '2026-09-03', 'IMPOT', 0, 91287.8), e('d', '2026-09-03', 'TRANSPORT', 0, 500), e('f', '2026-09-03', 'transport', 0, 500),
  ], 0);
  const al = entryAlerts(rows, new Date('2026-09-04T10:00:00Z'));
  const texts = (id) => (al.get(id) ?? []).map((a) => a.text).join('|');
  assert.match(texts('b'), /Caisse négative/);
  assert.match(texts('b'), /Gros montant/);
  assert.match(texts('c'), /centimes/);
  assert.match(texts('f'), /Même date/);
  assert.equal(texts('d').includes('Même date'), false);
  assert.equal(texts('c').includes('Caisse négative'), false, 'une seule alerte au passage en négatif');
});

test('export CSV : une formule saisie comme libellé est neutralisée', async () => {
  const { csvCell } = await import('../src/lib/csv.ts');
  assert.equal(csvCell('=HYPERLINK("http://x")'), '"\'=HYPERLINK(""http://x"")"');
  assert.equal(csvCell('+33'), "'+33");
  assert.equal(csvCell(-730), '-730', 'un solde négatif reste un nombre');
  assert.equal(csvCell('A;B'), '"A;B"');
});

test('connexion par nom : le nom devient un identifiant technique stable', async () => {
  const { loginEmail, loginSlug } = await import('../src/lib/login.ts');
  assert.equal(loginEmail('Irma'), 'irma@staff.paulworldtravel.com');
  assert.equal(loginEmail('ADMIN'), 'admin@staff.paulworldtravel.com');
  assert.equal(loginSlug(' Éloïse  Marie '), 'eloise-marie');
  assert.equal(loginSlug('***'), '');
});
