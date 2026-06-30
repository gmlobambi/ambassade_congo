# Site officiel — Ambassade de la République du Congo au Maroc

Portail consulaire de l'Ambassade du Congo-Brazzaville auprès du Royaume du Maroc.
Phase 1 : site vitrine institutionnel + enregistrement consulaire en ligne + suivi de
dossier + back-office.

## Stack

- **Next.js 16** (App Router, TypeScript) · **Tailwind CSS v4**
- **Supabase** (PostgreSQL + Auth + Storage) — projet `fkscbmjmjkllaayykvda`
- **Resend** (emails transactionnels, optionnel)
- Déploiement cible : **Vercel**

## Démarrage

```bash
npm install
cp .env.example .env.local   # puis renseigner les variables
npm run dev                  # http://localhost:3000
```

### Variables d'environnement (`.env.local`)

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL du projet Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clé publishable (`sb_publishable_…`) |
| `RESEND_API_KEY` | Clé Resend — **laisser vide** pour désactiver l'envoi d'emails (non bloquant) |
| `RESEND_FROM` | Expéditeur des emails |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site |

## Back-office

Accessible sur **`/admin`** (réservé aux rôles `agent` et `admin`).

Compte administrateur de démonstration (à modifier en production) :

- **Email :** `admin@ambacongo-maroc.org`
- **Mot de passe :** `Ambassade2026!`

Fonctions : tableau de bord, validation des enregistrements, gestion des dossiers et
messages, **gestion des comptes citoyens** (désactiver / supprimer), **réponses aux dossiers**
(notifiées par email), publication d'actualités, bandeau d'alerte, paramètres.

## Espace citoyen (`/compte`)

- **Inscription / connexion** (`/compte/inscription`, `/compte/connexion`) — comptes **activés
  automatiquement** (déclencheur `auto_confirm_user` qui confirme l'email à la création).
- **Tableau de bord** : suivi des enregistrements et dossiers, rappel de renouvellement
  (enregistrement valable 1 an), **dépôt de pièces** (bucket `documents-dossiers`).
- **Échanges avec l'ambassade** par dossier (l'agent répond depuis le back-office, le citoyen
  est notifié par email et répond depuis son compte).
- **Mot de passe oublié** (`/compte/mot-de-passe-oublie`) — nécessite un SMTP configuré dans
  Supabase pour l'envoi réel en production.
- **Liaison automatique** : les demandes faites auparavant avec le même email sont rattachées
  au compte à la connexion (`link_my_records`).
- **Suppression de compte (RGPD)** par le citoyen ; l'admin peut désactiver ou supprimer un
  compte. Un compte désactivé ne peut plus se connecter.

Sécurité : RLS partout ; les actions sensibles passent par des fonctions `SECURITY DEFINER`
gardées (`admin_*` réservées à l'admin, `delete_own_account` au propriétaire). Les comptes
citoyens reçoivent le rôle `citoyen` et le statut `active` par défaut.

## Paiement (virement **ou** espèces)

Conformément à la demande, le règlement des frais consulaires s'effectue **au choix** :

- **virement bancaire** (coordonnées affichées sur chaque page de service, configurables
  dans `/admin/parametres`) ;
- **espèces directement au guichet de l'ambassade**.

Le mode de paiement est proposé lors du dépôt de dossier (`/dossiers/nouveau`).

## Base de données Supabase

Toutes les migrations sont dans `supabase/migrations/`. **Règle Supabase (30 mai 2026)** :
chaque table de `public` reçoit des `GRANT` explicites (`anon` / `authenticated` /
`service_role`) en plus de la RLS, faute de quoi la Data API renvoie une erreur `42501`.

Principes de sécurité :

- Les écritures publiques (enregistrement, dossier, contact, annuaire) passent par des
  policies d'`insert` **encadrées** (le statut privilégié ne peut pas être forgé).
- Les lectures publiques (actualités, événements, alertes, paramètres) sont limitées aux
  lignes publiées/actives.
- Le suivi de dossier public utilise la fonction `suivi_dossier(numero)` (`SECURITY
  DEFINER`) qui n'expose que le statut et la chronologie, jamais les données personnelles.
- Les données personnelles ne sont lisibles que par le personnel (`agent`/`admin`).

### Régénérer un compte personnel

Créez l'utilisateur via le dashboard Supabase (Auth) puis, en SQL :

```sql
update public.profiles set role = 'admin' where id = '<user-id>';
```

## Structure

```
app/            routes (accueil, consulaire, ambassade, congo, diaspora, actualites,
                evenements, dossiers, contact, enregistrement, admin, api)
components/     UI (Navbar, Footer, formulaires, ServicePage, admin…)
lib/            supabase clients, data fetchers, services, types, helpers
supabase/migrations/  SQL appliqué au projet
```

## Identité visuelle

Palette du drapeau congolais (vert `#009543`, or `#f7c600`, rouge `#dc241f`), armoiries
officielles en logo/favicon, style institutionnel moderne avec touches graphiques
(bande tricolore, armoiries en filigrane).
