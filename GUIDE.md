# Mettre en ligne le registre DMWM Foundiougne (Supabase + Vercel, gratuit)

Ce dossier contient :

| Fichier | Rôle |
|---|---|
| `index.html` | L'application complète (recensement, cotisations, reçus, bureaux, administration). |
| `config.js` | Les 2 informations de votre projet Supabase, **à remplir** (étape 3). |
| `logo.png` | Le logo du DMWM. |
| `supabase/schema.sql` | La base de données et ses règles de sécurité, à coller dans Supabase (étape 2). |

Il faut compter environ 30 minutes. Il vous faut une adresse e-mail. Aucune carte bancaire n'est demandée.

---

## Étape 1 — Créer le projet Supabase (la base de données)

1. Allez sur **supabase.com** et cliquez sur **Start your project**. Créez un compte, avec votre e-mail ou avec GitHub.
2. Cliquez sur **New project** et remplissez :
   - **Name** : `dmwm-foundiougne`
   - **Database Password** : cliquez sur *Generate a password*, puis **notez-le** en lieu sûr.
   - **Region** : la région la plus proche du Sénégal qui vous est proposée, par exemple *West EU (Paris)* ou *West EU (London)*.
   - L'offre gratuite (**Free**) suffit.
3. Cliquez sur **Create new project** et attendez 1 à 2 minutes que le projet soit prêt.

## Étape 2 — Installer la base et ses règles de sécurité

1. Dans le menu de gauche, ouvrez **SQL Editor**, puis cliquez sur **New query**.
2. Ouvrez le fichier `supabase/schema.sql` avec le Bloc-notes, sélectionnez tout (Ctrl+A), copiez-le et collez-le dans Supabase.
3. Cliquez sur **Run**. Le résultat attendu est *Success. No rows returned*.
   - Si Supabase affiche un avertissement sur une opération « destructive », confirmez : le script ne supprime aucune donnée.

## Étape 3 — Réglages de connexion et clés

1. Menu **Authentication** › **Sign In / Providers** (le nom peut être *Providers* selon la version), puis **Email** :
   - **Enable Email provider** : activé.
   - **Confirm email** : **désactivé**.
     - Pourquoi : l'envoi d'e-mails gratuit de Supabase n'écrit qu'aux membres de votre équipe Supabase. Vos agents ne recevraient donc jamais le lien de confirmation.
     - La sécurité ne change pas : un nouveau compte reste « en attente » et ne voit rien tant que vous ne l'avez pas autorisé.
   - **Minimum password length** : `8`.
   - Cliquez sur **Save**.
2. Allez dans **Project Settings** › **API**, ou cliquez sur le bouton **Connect** en haut de la page. Copiez :
   - **Project URL**, de la forme `https://xxxxxxxx.supabase.co` ;
   - la clé **anon public** (elle commence par `eyJ…`) ou la clé **publishable** (elle commence par `sb_publishable_…`).
3. Ouvrez `config.js` avec le Bloc-notes et remplacez les deux textes `COLLEZ_ICI_…` par ces deux valeurs, en gardant les guillemets. Enregistrez.

> ⚠️ Ne mettez **jamais** la clé `service_role` ou `secret` dans `config.js` : elle donne tous les droits sur la base.
> La clé anon/publishable, elle, peut être visible : ce sont les règles de l'étape 2 qui protègent les données.

## Étape 4 — Mettre les fichiers sur GitHub

Vercel récupère les fichiers depuis GitHub. Cette étape se fait entièrement dans le navigateur.

1. Allez sur **github.com** et créez un compte gratuit.
2. En haut à droite, cliquez sur **+** › **New repository** :
   - **Repository name** : `dmwm-foundiougne`
   - cochez **Private** ;
   - cliquez sur **Create repository**.
3. Sur la page suivante, cliquez sur le lien **uploading an existing file**.
4. Faites glisser `index.html`, `config.js` (déjà rempli), `logo.png` et le dossier `supabase`, puis cliquez sur **Commit changes**.

## Étape 5 — Publier sur Vercel

1. Allez sur **vercel.com**, cliquez sur **Sign Up** et choisissez l'offre **Hobby** (gratuite). Connectez-vous avec **Continue with GitHub**.
2. Cliquez sur **Add New…** › **Project**. Autorisez Vercel à voir votre dépôt `dmwm-foundiougne`, puis cliquez sur **Import**.
3. Réglages :
   - **Framework Preset** : *Other* ;
   - ne remplissez ni *Build Command* ni *Output Directory* ;
   - cliquez sur **Deploy**.
4. Au bout de quelques secondes, votre adresse s'affiche, par exemple **https://dmwm-foundiougne.vercel.app**.
   - Si ce nom est déjà pris, Vercel ajoute un suffixe.
   - Vous pouvez choisir un autre nom libre en `.vercel.app` dans **Settings** › **Domains**.

## Étape 6 — Indiquer l'adresse du site à Supabase

Dans Supabase, ouvrez **Authentication** › **URL Configuration** :

- **Site URL** : votre adresse Vercel, par exemple `https://dmwm-foundiougne.vercel.app` ;
- **Redirect URLs** : cliquez sur *Add URL* et ajoutez la même adresse ;
- cliquez sur **Save**.

Ce réglage sert aux liens de type « mot de passe oublié ».

## Étape 7 — Devenir le responsable (une seule fois)

1. Ouvrez votre adresse Vercel, cliquez sur **Créer mon compte** et remplissez le formulaire. Choisissez n'importe quelle section : elle ne compte pas pour vous.
2. L'application affiche « Demande envoyée ». C'est normal.
3. Dans Supabase, ouvrez **SQL Editor** › **New query**, collez ce qui suit en mettant **votre** e-mail, puis cliquez sur **Run** :

   ```sql
   update public.profiles set role = 'admin', statut = 'actif'
   where email = 'votre.adresse@email.com';
   ```

4. Rechargez l'application. Vous voyez maintenant le **Tableau de bord** et l'onglet **Administration**.

## Étape 8 — Ajouter les agents

1. Envoyez l'adresse de l'application à chaque agent.
2. L'agent clique sur **Créer mon compte** et choisit sa section et son mot de passe.
3. Dans **Administration** › **Agents**, vérifiez la section et cliquez sur **Autoriser**. L'agent voit aussitôt son espace.

Dans le même écran, le bouton **Gérer** permet de modifier un agent, de le suspendre ou de le retirer.

---

## Questions pratiques

**Modifier quelque chose plus tard ?**
Sur GitHub, ouvrez le fichier, cliquez sur le crayon ✏️, modifiez, puis cliquez sur **Commit changes**. Vercel republie tout seul en quelques secondes.

**Un agent a oublié son mot de passe**

- *Le plus simple* : dans **Administration** › **Agents** › **Gérer**, cliquez sur **Mot de passe provisoire**. L'application propose un mot de passe (vous pouvez le modifier) ; enregistrez-le et communiquez-le à l'agent. Il le remplacera par le sien dans **Mon compte**. (Ce bouton utilise la fonction de `supabase/mot-de-passe-provisoire.sql`, déjà incluse dans `schema.sql`.)
- *En secours, directement dans Supabase* › **SQL Editor** :

  ```sql
  update auth.users
  set encrypted_password = extensions.crypt('MotDePasseProvisoire1', extensions.gen_salt('bf'))
  where email = 'agent@email.com';
  ```

- *Pour des e-mails automatiques* (le lien « Mot de passe oublié » et le bouton **Envoyer un lien de mot de passe**) :
  1. Créez un compte d'envoi d'e-mails gratuit, par exemple Brevo ou Resend.
  2. Saisissez ses paramètres dans Supabase › **Project Settings** › **Authentication** › **SMTP Settings**.

**Résidence et présences (ajout de décembre 2026)**

(Déjà fait pour votre base le 14/12/2026.) Pour une autre base installée avant cet ajout, lancez une fois `supabase/residence-presences.sql` dans Supabase › **SQL Editor** (sans effet sur les données existantes).

- **Résidence** : au recensement, on indique si le membre réside dans sa section ; sinon, on précise où (ville, village ou pays). Filtre « Résidant hors section » dans l'onglet Membres.
- **Exports** : dans **Administration** › **Données et exports**, résumé des présences par section, toutes les séances, assiduité des membres (classées par section) et liste des bureaux. L'onglet Présences exporte ce qui est affiché (selon les filtres) ; l'onglet Bureaux exporte les bureaux.
- **Présences** : onglet **Présences** › **Nouvelle séance**. L'agent écrit lui-même le nom du programme ou de l'activité ; la date et l'heure exactes sont relevées automatiquement par le serveur (heure de Dakar). Si la saisie se fait après l'activité, l'agent choisit **Saisie après l'activité** et indique la date et l'heure où elle a eu lieu (jamais dans le futur, au plus un an avant) ; le moment réel de la saisie et son auteur restent enregistrés. Chaque agent note les séances de sa section ; vous voyez toutes les sections.

**Fonctionnement sans connexion internet (ajout du 15/12/2026)**

Fichiers à mettre sur GitHub : `index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`. (Base déjà mise à jour le 15/12/2026.) Pour garder la date et l'heure réelles des saisies faites hors connexion, une autre base doit lancer une fois `supabase/hors-connexion.sql` dans Supabase › **SQL Editor** (déjà inclus dans `schema.sql`). Sans lui, tout fonctionne, mais une saisie hors connexion prend l'heure de son envoi.

- **Première fois** : chaque agent ouvre le site et se connecte **avec internet** sur son téléphone. Ensuite l'application s'ouvre même sans réseau. Sur Android, menu de Chrome › **Ajouter à l'écran d'accueil** pour l'avoir comme une application.
- **Hors connexion** on peut recenser, modifier une fiche, enregistrer un versement, fixer un quota ou un engagement MJ, et noter une séance de présences. Un bandeau indique « Hors connexion » et « N en attente d'envoi ».
- **Au retour d'internet**, les saisies partent toutes seules (ou bouton **Envoyer**). Le serveur vérifie toujours les droits et enregistre le nom de l'agent : la sécurité est la même qu'en ligne. Une saisie refusée (agent suspendu, par exemple) est signalée en rouge en haut de l'écran.
- **Reçus** : un versement hors connexion a un reçu « PROVISOIRE-… » ; le numéro définitif est attribué à l'envoi et visible ensuite dans l'onglet Cotisations.
- **Dates** : la date et l'heure de l'appareil sont gardées si la saisie date de 30 jours au plus ; au-delà, c'est la date d'envoi. Le numéro de membre est attribué à l'envoi.
- **Session expirée** : si l'application affiche « Session expirée · Se reconnecter », l'agent se reconnecte avec le même compte ; ses saisies en attente sont gardées et envoyées ensuite.
- **Ne pas se déconnecter** avec des saisies en attente : la déconnexion efface les données de l'appareil (l'application prévient avant).
- **En ligne seulement** : gestion des agents, réglages et suppressions.

**Limites de l'offre gratuite**

- **Base de données** : 500 Mo, soit des dizaines de milliers de membres et de versements.
- **Mise en pause** : Supabase met en pause un projet gratuit resté **7 jours sans aucune activité**.
  - Les données sont conservées.
  - Pour relancer, cliquez sur **Restore project** dans Supabase.
  - Une utilisation régulière par les agents suffit à l'éviter.
- **Sauvegardes** : l'offre gratuite n'en fait pas d'automatiques. Faites une sauvegarde de temps en temps depuis **Administration** › **Données et exports** : vous obtenez 2 fichiers Excel.

**Les données de la version claude.ai**
Elles ne sont pas transférées : la nouvelle base démarre vide.

**Supprimer définitivement un compte**
Le bouton **Retirer l'agent** suffit : un compte retiré ne voit plus rien et ne peut plus rien saisir. Les saisies de l'agent restent dans le registre, ce qui permet de toujours savoir qui a rempli quoi.
