# Historique des versions

L'historique complet depuis la première version est dans le cahier des charges.
Ce fichier reprend les versions à partir de la structuration du dépôt.

## 2.13 — 28/12/2026

- Statistiques (tous les intervalles : 3 mois, 12 mois, année, tout) : la section « Charges par catégorie » se déplie comme le détail du mois : groupe, catégorie, puis toutes les transactions. Une dépense s'ouvre pour être modifiée, puis la page se rafraîchit.

## 2.12 — 28/12/2026

- Détail du mois et de la semaine : dans chaque groupe, les dépenses sont rangées par catégorie (Carburant, Entretien…) avec leur total ; une catégorie montre toutes ses transactions.

## 2.11 — 28/12/2026

- Détail du mois et de la semaine (Statistiques, Revenus hebdomadaires) : les charges se regroupent par groupe (Voiture, Sur la route, Pro et administratif, Autre, Charges de la semaine). Un groupe se déplie en catégories (Carburant, Entretien…) ; une catégorie se déplie à son tour pour montrer toutes ses transactions. Une dépense s'ouvre pour être modifiée, puis la fenêtre se rouvre. Le carburant et les repas, saisis dans le Jour, sont regroupés en une ligne par catégorie ; chaque plein ouvre son jour.

## 2.10 — 21/12/2026

- Partage du bilan : on peut changer de jour, de semaine ou de mois dans la feuille (‹ ›) avant de partager. Le bouton rond est disponible sur tous les écrans.

## 2.09 — 21/12/2026

- Partage du bilan : bouton rond en bas de l'écran Mise à jour (Jour, Semaine, Mois). L'image reprend le style de l'appli (revenu net, €/h, €/km, heures, km) et se partage avec l'image jointe, ou se télécharge.

## 2.08 — 19/12/2026

- Virements : une semaine terminée sans aucun chiffre d'affaires au Journal n'est plus comptée « à remplir ». L'assurance reste comptée comme avant.

## 2.07 — 18/12/2026

- Rappel d'entretien : un entretien saisi dans la liste (Véhicule → Entretien, avec son kilométrage) devient la référence du rappel au moment de l'enregistrement s'il est plus récent que celui des Réglages. Les Réglages restent ensuite la seule référence, donc leurs changements s'appliquent.
- La pastille « Entretien dépassé » ou « Visite technique » ouvre l'onglet Entretien (et non plus Voiture).

## 2.05 — 10/12/2026

- Synchro : si l'envoi échoue (réseau instable, serveur indisponible), l'appli réessaie toute seule, avec une attente qui double à chaque échec (10 s, 20 s, 40 s… au plus 5 min). Rien n'est perdu : les modifications restent dans la file jusqu'au succès.
- Sécurité (base de données) : les fonctions techniques de la base ne sont plus accessibles sans être connecté. Aucun changement visible pour le chauffeur.

## 2.04 — 04/12/2026

- Démarrage plus rapide : la copie de l'appli du téléphone s'affiche tout de suite, au lieu d'attendre jusqu'à 4 secondes le réseau à chaque ouverture. La version en ligne se met à jour en arrière-plan.

## 2.03 — 01/12/2026

- Accueil : la cagnotte URSSAF et impôt tient sur une seule ligne, sous le net du jour, avec « + Versement » à droite. Le texte ne revient plus à la ligne.

## 2.02 — 01/12/2026

- Création de compte, auto-entrepreneur : versement libératoire (oui ou non) et ACRE (pas d'ACRE, −50 % ou −25 %), avec la date de fin de l'ACRE saisie par le chauffeur. Le rappel des 60 jours y figure en texte.

## 2.01 — 01/12/2026

- Accueil : carte « Cagnotte URSSAF et impôt » pour les auto-entrepreneurs. Elle indique ce qui reste à verser (cotisations et versement libératoire calculés sur les recettes saisies, moins les versements). « + Versement » note un paiement fait hors de l'appli ; il ne compte pas comme charge.

## 2.00 — 30/11/2026

- Mes dépenses → Historique : toutes les dépenses depuis le début, à l'année en cours. Flèches ‹ › pour changer d'année. Toucher un mois le déplie et montre ses dépenses, avec leur total. Toucher une dépense ouvre sa fiche.

## 1.99 — 30/11/2026

- Véhicule → Entretien : liste de tous les entretiens, avec le total dépensé, le nombre d'entretiens, le prochain entretien et les kilométrages à compléter. Filtres « Tous », « À compléter » et par année.
- Fiche d'un entretien : date, kilométrage, description et montant, avec « Supprimer ». Le rappel de kilométrage ne change pas.

## 1.98 — 30/11/2026

- Entretiens : chaque dépense « Entretien » reçoit un champ kilomètres, vide au départ (à compléter). Le montant reste compté dans la voiture.

## 1.97 — 30/11/2026

- Création de compte : configuration en 6 étapes obligatoires (statut, véhicule, plateformes, carburant, détails du statut, vérification). Plus de croix ni de fermeture par le fond : le statut est obligatoire, et chaque étape doit être valide avant la suivante.
- Plateformes : Uber et Bolt cochés au départ, toutes décochables ; champ pour une autre plateforme. Course privée et pourboire restent toujours disponibles.
- Carburant : prix du litre demandé à la création, consommation (L/100 km) facultative.
- Si l'appli se ferme pendant la configuration, elle reprend à la même étape.

## 1.96 — 23/11/2026

- Terminer ma journée (mode service) : « Km de départ » et « Km d'arrivée » sur la même ligne, en haut du formulaire, puis Début, Fin, Pauses et « Ou nombre de km ».

## 1.95 — 23/11/2026

- Fond gris d'avant pour les Réservations, le détail d'une réservation et les formulaires (les fonds blancs de 1.90 et 1.91 sont retirés).
- Saisie des kilomètres : « Km de départ » et « Km d'arrivée » sur la même ligne, puis la distance et « Ou nombre de km ».

## 1.94 — 22/11/2026

- Saisie du jour : le total reste toujours dans la dernière case de la grille des plateformes, même quand on ajoute ou retire une plateforme.

## 1.93 — 22/11/2026

- Correctif d'affichage : sur les pages courtes (objectifs, dépenses, compte...), la barre du bas ne laisse plus d'espace gris en dessous. Toutes les pages occupent au moins toute la hauteur de l'écran.

## 1.92 — 22/11/2026

- Réglages redevient une fenêtre (pop-up), avec « ‹ Menu ». Apparence, Rappel du soir et Application s'ouvrent aussi en fenêtre, comme avant.
- Revenus hebdomadaires : les trois blocs du haut (Reçu, À recevoir, Semaines à compléter) sont retirés. La liste remonte.

## 1.91 — 22/11/2026

- L'accueil (Mise à jour), Revenus hebdomadaires et Statistiques reviennent au fond gris d'avant.
- Les pages du menu, Réservations et les formulaires gardent le fond blanc. Les champs sont blancs avec une bordure.

## 1.90 — 22/11/2026

- Les pages (menu, Mon compte, site, formulaires) ont un fond blanc. Les champs sont blancs avec une bordure, et ne paraissent plus grisés.

## 1.89 — 22/11/2026

- Les pages s'affichent dans la mise en page de l'appli : plus d'espace vide en haut et de marge hors écran.
- Les rubriques de Mon compte (Informations personnelles, Mot de passe, Cet appareil) sont cliquables.

## 1.88 — 22/11/2026

- Menu : chaque rubrique s'ouvre comme une page (comme Revenus hebdomadaires), plus en fenêtre. Seuls les formulaires d'ajout ou de modification restent en fenêtre.
- Le compte est la première ligne du menu, avec l'avatar aux initiales. L'icône en haut à droite ouvre la même page.
- Mon compte : Informations personnelles (prénom et nom, téléphone, ville), Mot de passe et Cet appareil ont chacun leur page. L'email reste non modifiable.
- Les sous-pages ont un retour vers leur page parente, et non vers le menu.

## 1.87 — 22/11/2026

- Le bouton de sauvegarde de l'en-tête est retiré : la sauvegarde reste dans le menu, à Mes données.
- Le menu a une section à part, « Mon site vitrine ».
- L'icône profil en haut à droite ouvre « Mon compte » : prénom et nom modifiables, changement de mot de passe.
  L'email ne peut pas être modifié. Réglages ne contient plus que Apparence, Rappel du soir et Application.

## 1.86 — 21/11/2026

- Mode service : un service en cours ne change plus de journée à minuit (ni à l'heure de fin de journée réglée).
  Il reste sur le jour où il a commencé, et tout le service (heures et km) va sur ce jour. La journée suivante
  commence quand on termine le service. Le découpage automatique à l'heure de fin est retiré.
- Après « Terminer ma journée », l'onglet Jour passe à la journée de travail en cours.

## 1.85 — 19/11/2026

- Demain est accessible : la flèche › mène à demain (libellé « Demain »). Elle n'est grisée qu'à demain.
  Le cadran de date propose aussi demain, pas plus loin.

## 1.84 — 19/11/2026

- Le bloc visible sous la date de l'onglet Jour (cadran à molettes) est retiré. Toucher la date ouvre le cadran,
  comme en 1.82. La date garde le cadre comme le bloc Objectif.

## 1.83 — 19/11/2026

- Le cadran de date est affiché directement sous la date de l'onglet Jour, dans un cadre comme le bloc Objectif.
  Les molettes jour, mois et année suivent la date (flèches ‹ › et « Revenir à aujourd'hui ») ; un défilement change la date.
  Pas de date après aujourd'hui.
- Le bouton « + Ajouter » (Dernières dépenses) est en style neutre, sans le bleu.

## 1.82 — 19/11/2026

- Date de l'onglet Jour : toucher « Jeudi 19 novembre » ouvre un cadran à molettes (jour, mois, année).
  Pas de date après aujourd'hui. Les flèches ‹ › restent en place.
- Le bouton flottant « Ajouter une dépense » disparaît : « + Ajouter » est dans l'en-tête de « Dernières dépenses ».
  Il ne masque plus la liste.

## 1.81 — 19/11/2026

- Menu fixe en bas de l'écran, avec trois onglets : Mise à jour (Jour), Réservations et Statistiques.
  Les onglets du haut sont retirés. Le contenu des écrans ne change pas.
- Le bouton « Ajouter une dépense » remonte au-dessus du menu.

## 1.80 — 18/11/2026

- Onglet Jour : les blocs Semaine et Mois reviennent en haut, juste sous la date (et sous « Démarrer ma journée »),
  avant les objectifs et la saisie. Ils gardent leur petite taille.
- Le libellé (« Semaine du 16/11 », « Novembre 2026 ») tient toujours sur une ligne ; le montant et « Détail › »
  sont sur la ligne en dessous. Les deux blocs restent alignés, même sur un petit téléphone.
- Sur ordinateur, le bouton « Démarrer ma journée » est sous la date (il tombait en bas de la colonne).

## 1.79 — 17/11/2026

- Appli Android publiée sur Google Play (`com.vtcrentable.android`, compte du partenaire ADVINNOS).
- Lien de confiance : empreinte de la clé de signature Google Play de ce compte ajoutée à `.well-known/assetlinks.json`
  (l'appli s'ouvre en plein écran, sans barre d'adresse). Aucun changement dans l'appli.

## 1.78 — 17/11/2026

- Mode service plus discret : petit bouton « Démarrer ma journée » sous la date, puis un bandeau fin avec le temps
  travaillé et les boutons Pause et Terminer.
- Pauses illimitées (repas…), non comptées dans les heures ; le total des pauses est modifiable à la fin.
- Réglages → Plateformes et journée : heure de fin de la journée de travail, de 00h (par défaut) à 12h, comme Uber.
  Avant cette heure, l'onglet Jour reste sur la veille ; à cette heure, il passe à la journée suivante. Un service
  en cours à ce moment est coupé : les heures vont sur la journée finie, le service continue sur la nouvelle, et les
  km saisis à la fin sont répartis selon les heures de chaque journée.

## 1.77 — 17/11/2026

- Onglet Jour : nouveau mode service. « Démarrer ma journée » enregistre l'heure de départ et reprend le compteur
  de la veille ; « Terminer ma journée » propose l'heure de fin et demande le compteur de fin (ou un nombre de km),
  puis ajoute les heures et les km au jour. Tout reste modifiable. Nouveau fichier `js/service.js`.

## 1.76 — 17/11/2026

- Nouvelle page publique `cgu.html` : conditions générales d'utilisation (objet, compte, prix, calculs indicatifs,
  bon de commande, disponibilité, données, suppression, droit français). Liens depuis Réglages → Application et
  depuis l'écran d'accueil ; ajoutée au plan du site.
- Mentions légales : hébergement des pages sur Cloudflare Pages.

## 1.75 — 17/11/2026

- Android : nouvel identifiant `com.vtcrentable.android` (appli 1.3, versionCode 4), pour la publication sur le
  Google Play d'un compte partenaire (l'identifiant `com.vtcrentable.app` reste réservé au premier compte Play Console).
  `assetlinks.json` déclare les deux identifiants ; l'empreinte de la clé Google Play du nouveau compte sera ajoutée
  après le premier import. Aucun changement dans l'appli web.

## 1.74 — 17/11/2026

- Lien de confiance Android : empreinte de la clé de signature Google Play ajoutée à `.well-known/assetlinks.json`
  (l'appli installée depuis le Play Store s'ouvre en plein écran, sans barre d'adresse). Aucun changement dans l'appli.

## 1.73 — 17/11/2026

Appli Android acceptée par Google Play.

- Android : version minimale passée à Android 7.0 (minSdk 24, demandé par la protection automatique de Google Play).
  Appli Android 1.2 (versionCode 3). Aucun changement dans l'appli web.
- Hébergement : l'appli est servie par Cloudflare Pages (projet `vtc-pro`, publié à chaque fusion sur `main`)
  depuis le 17/11/2026, à la même adresse app.vtcrentable.com.

## 1.72 — 16/11/2026

Préparation de la publication sur Google Play.

- Réglages → Compte : nouveau bouton « Supprimer mon compte » (deux confirmations). Le compte et toutes ses données
  sont effacés sur le serveur (fonction `supprimer_mon_compte`, fichier `supabase/suppression.sql`) puis sur l'appareil.
- Nouvelle page publique `suppression-compte.html` (lien demandé par Google Play), reliée depuis la politique de
  confidentialité et l'écran Application.
- Politique de confidentialité : suppression du compte depuis l'appli.
- Réglages → Application : comment installer l'appli sur iPhone et Android.
- Android : le workflow produit aussi le fichier `.aab` pour la Play Console ; cible Android 16 (API 36),
  versionCode 2.

## 1.71 — 16/11/2026

Correction : frais de rattachement affichés à 0 dans « Revenus hebdomadaires ».

- Cause : en touchant « Enregistrer » sur une semaine encore vide (par exemple la semaine en cours), l'appli figeait les
  frais de la semaine à 0 €. Les montants saisis ensuite ne changeaient plus ce 0 : le virement estimé était trop haut
  du prix du rattachement.
- Les frais ne sont maintenant figés qu'une fois le chiffre d'affaires de la semaine saisi.
- Les semaines déjà touchées se corrigent toutes seules à l'ouverture de l'appli (semaines depuis la date de début du
  rattachement dans les réglages) : frais et virement estimé reprennent le prix du rattachement.

## 1.70 — 15/11/2026

Onglet Jour réorganisé : la saisie passe en premier.

- Les objectifs de la semaine et du mois tiennent chacun sur une ligne (montant et barre), au-dessus de la saisie.
  Le détail (reste, rythme par jour) s'ouvre en touchant le bloc, comme avant.
- La saisie vient tout de suite après : recettes du jour, puis « Dépenses du jour » (carburant, repas), puis
  « Horaires et kilomètres » (heures, km, € / km, € / heure).
- Nouvelle ligne « Net du jour » sous la saisie : recettes moins carburant et repas du jour.
- Les cartes Semaine et Mois passent sous la saisie, en version compacte (net seul) ; le détail s'ouvre toujours au toucher.
- Rien ne change dans les données ni dans les calculs.
- Copie de secours de la version 1.69 dans `legacy/v1.69/` ; `scripts/rollback.sh v1.69` la remet en place.

## 1.69 — 14/11/2026

Version anglaise du site vitrine (nécessite la mise à jour de `supabase/sites.sql` sur le serveur et le programme
Cloudflare du dépôt `vtcrentable`).

- Chaque site de chauffeur existe aussi en anglais (`ton-nom.vtcrentable.fr/en/`). Un visiteur dont le navigateur n'est
  pas en français le voit en anglais ; un navigateur en français reste en français. Un bouton (globe) en haut du site
  permet de changer de langue.
- Les textes du chauffeur sont traduits automatiquement. « Mon site » : nouvelle rubrique « Version anglaise » pour
  écrire sa propre accroche et sa propre présentation en anglais (facultatif), et bouton « Voir l'aperçu en anglais ».
- Une réservation faite depuis la version anglaise arrive avec la note « Client anglophone ».

## 1.68 — 13/11/2026

Offre de lancement du site vitrine (nécessite la mise à jour de `supabase/sites.sql` sur le serveur).

- Site vitrine gratuit à vie pour les 100 premiers chauffeurs inscrits à l'appli, tant que le site reste actif. Le rang est
  calculé sur le serveur d'après la date d'inscription ; les inscrits à l'examen blanc et les administrateurs ne comptent pas.
- Réglages › Site vitrine et « Mon site » : l'appli indique au chauffeur s'il a le site gratuit à vie ou l'option à
  19,99 € HT par mois. Aucun compteur de places n'est affiché.
- Admin : colonne « Offre » dans la liste des sites (Gratuit à vie ou 19,99 € / mois).

## 1.67 — 12/11/2026

Site vitrine du chauffeur, en option (nécessite `supabase/sites.sql` sur le serveur et le programme Cloudflare du dépôt
`vtcrentable`).

- Réglages › Site vitrine : l'option s'active d'un bouton. Sans elle, rien ne change dans l'appli.
- « Mon site » (menu) : adresse `ton-nom.vtcrentable.fr` vérifiée pendant la saisie (libre, déjà prise, réservée), trois
  modèles (Nuit, Clair, Prestige), ville, zones, textes, services, tarifs et mentions.
- Aperçu de la page avant la mise en ligne. « Demander la mise en ligne » : l'équipe valide dans l'admin.
- Les réservations faites par les clients sur le site arrivent « En attente » dans la page Réservations.
- Admin : liste des sites, mise en ligne, suspension.

## 1.66 — 12/11/2026

- Réservations : nouvelle page en fil de cartes (pastille aux initiales du client, état, trajet, prix convenu). La
  prochaine course est affichée en grand avec « Voir détails » et « Terminer ».
- Réservations : états En attente, Confirmée, Terminée, Annulée ; une course passée non terminée est marquée « À terminer ».
- Réservations : bandeau de totaux (aujourd'hui, à venir, terminées du mois) et filtres En cours, En attente, Terminées,
  Annulées, Toutes.
- « Terminer » propose d'ajouter le prix convenu aux courses privées du jour.

## 1.65 — 12/11/2026

- Objectifs de la semaine et du mois (chiffre d'affaires ou revenu net) : barres d'avancement sur l'onglet Jour, reste à
  faire et montant par jour restant. Menu « Mes objectifs ».
- Auto-entrepreneur : suivi du seuil de franchise de TVA (37 500 €, majoré 41 250 €) et du plafond micro (83 600 €),
  alerte à partir de 80 % ou si le rythme mène au dépassement. Seuils modifiables.
- Détail du mois : « Export pour le comptable » en PDF (résumé d'une page) et en CSV (chaque jour, chaque dépense).
- Réglages › Rappel du soir : notification si la journée n'est pas saisie, heure au choix, bouton de test
  (nécessite `supabase/rappel.sql` et la fonction Edge `rappel` sur le serveur).

## 1.64 — 12/11/2026

Pilotage de l'appli (nécessite `supabase/pilotage.sql` sur le serveur).

- Journal des erreurs : les erreurs de code survenues chez les chauffeurs arrivent dans l'admin, regroupées par message.
- Menu « Un problème, une idée ? » : message envoyé à l'équipe, suivi dans l'admin (à traiter / traité).
- Admin : parcours des chauffeurs (email confirmé, statut renseigné, premier jour saisi, 7 jours, actifs 30 jours) et
  fidélité à un mois.
- Admin : version de l'appli utilisée par chaque compte, filtre « ancienne version ».
- Annonce écrite depuis l'admin, affichée en haut de l'appli.
- Admin : offre de chaque compte (Gratuit, Essai, Pro) avec date de fin. Aucune fonction n'est encore réservée au Pro.
- Admin : téléchargement d'une sauvegarde complète.

## 1.63 — 12/11/2026

- Code découpé en fichiers : `css/app.css` et 15 fichiers dans `js/`, sans changement de comportement.
- Copie exacte de la version 1.62 gardée dans `legacy/v1.62/`, avec `scripts/rollback.sh` pour revenir en arrière.
- Service worker : les nouveaux fichiers sont en cache hors ligne ; le code est toujours aligné sur la page.
- Appli Android (dossier `android/`) et génération automatique de l'APK.
- Vérifications automatiques à chaque pull request (`scripts/check.mjs`).
- Documentation : architecture, mise en production, installation, Android, contribution.

## 1.62 — 10/11/2026

- Sur ordinateur, la fenêtre de détail d'une semaine ou d'un mois est remontée et élargie.

## 1.61 — 10/11/2026

- Stats : cotisations URSSAF affichées à part ; Mon statut : option pour appliquer les cotisations à l'historique.

## 1.60 — 10/11/2026

- Revenus hebdomadaires : pour les chauffeurs non rattachés, une case à cocher par plateforme.
