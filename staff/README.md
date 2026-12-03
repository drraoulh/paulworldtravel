# Paul World Travel — Espace équipe

Back-office de caisse, prévu sur `staff.paulworldtravel.com`. Application indépendante (comme `formation/`) : Next.js + Supabase.

- **Employé** : ouvre « Ma caisse », saisit chaque entrée / sortie (montant, libellé, date). Le solde, le report du mois précédent et les totaux se calculent seuls. Il ne voit que sa caisse, peut corriger ou supprimer ses lignes tant que la direction ne les a pas vérifiées (tout est journalisé) et enregistrer son mois en PDF.
- **Direction** : tableau de bord de toutes les caisses (début, entrées, sorties, solde par employé), dépenses séparées des dépôts/versements, répartition par catégorie, six derniers mois, « à regarder en premier » (caisse négative, gros montants ≥ 1 000 000 F, doublons, centimes, dates futures). Valide ligne par ligne ou tout le mois, signale avec une question, corrige, exporte en Excel (CSV), imprime le relevé au format « TABLEAU DE BORD DE SUIVI DE CAISSE ».
- **Journal** : chaque ajout, modification ou suppression est conservé dans `staff_audit` (lisible par la direction seulement).

## Mise en place

1. **Base** : Supabase > SQL Editor : coller `supabase/schema.sql`, Run. Les tables sont préfixées `staff_` : le projet de Formation peut être réutilisé, mais un projet Supabase séparé est préférable pour des données financières.
2. **Compte direction** : créer l'utilisateur `admin@staff.paulworldtravel.com` (Authentication > Users > Add user, « Auto confirm »), puis dans le SQL Editor :
   ```sql
   insert into public.staff_members (user_id, full_name, email, role, login_name)
   select id, 'Direction', email, 'owner', 'ADMIN' from auth.users where email = 'admin@staff.paulworldtravel.com';
   ```
3. **Vercel** : nouveau projet depuis ce dépôt, **Root Directory = `staff`**. Variables : `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SECRET_KEY` (serveur uniquement, sert à créer les comptes). Domaine : `staff.paulworldtravel.com`.
4. **DNS (LWS)** : CNAME `staff` → valeur indiquée par Vercel (en général `cname.vercel-dns.com`).
5. **Employés** : page **Équipe** > Nouveau compte (nom complet, nom de connexion court comme « Irma », mot de passe provisoire de 10 caractères minimum). Sur l'écran de connexion, chaque employé touche son nom puis saisit son mot de passe ; la direction passe par « Accès direction » (nom `ADMIN`). Le nom de connexion `Irma` correspond à l'identifiant technique `irma@staff.paulworldtravel.com`, aucun email n'y est envoyé.

Sans compte `staff_members`, un utilisateur Supabase (par ex. un candidat de Formation) ne voit rien.

## Importer un cahier Excel existant

```bash
python3 -I scripts/xlsx_to_seed.py ETAT_DE_CAISSE.xlsx "Guilaine Irma Mbegham" supabase/seed-guilaine-irma.sql
```

Créer d'abord le compte de l'employé (même nom complet), puis exécuter le fichier généré dans le SQL Editor. Un onglet = un mois ; le mois vient du nom de l'onglet, les « SOLDE INITIAL » ne sont pas importés (le report est recalculé) et le script liste tout ce qu'il a corrigé ou écarté. Un second import pour la même personne est refusé. Les fichiers `seed-*.sql` sont ignorés par Git : ils contiennent des données réelles.

## Vérifications

```bash
npm ci
npm test          # calculs, catégories, alertes, export
npx tsc --noEmit
NEXT_PUBLIC_SUPABASE_URL=https://x.invalid NEXT_PUBLIC_SUPABASE_ANON_KEY=x npm run build
```

`supabase/schema.sql` a été exécuté sur un Postgres de test avec l'import réel : lecture isolée par employé, refus d'écriture sur la caisse d'autrui, de dates trop anciennes, d'auto-validation, verrouillage après vérification, journal, compte désactivé.

## Builds Vercel

Le dépôt contient trois applications (site principal, `formation/`, `staff/`), chacune dans son projet Vercel. Chaque projet a une « étape de build ignorée » : il ne construit que si ses propres fichiers ont changé. Le projet `staff` ne construit en outre que sur `main` (pas sur les branches). Avec le même principe, `netlify.toml` peut recevoir `ignore = "git diff --quiet $CACHED_COMMIT_REF $COMMIT_REF -- . ':!formation' ':!staff' ':!docs'"` pour que Netlify (site principal) ignore aussi les changements de `staff/` et `formation/`.
