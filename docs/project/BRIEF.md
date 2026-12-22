# Brief de projet

État au 22/12/2026. Les informations sur l’entreprise viennent du site actuel et n’ont pas été vérifiées auprès du client.

## Le projet

Refondre le site de Renov Toiture Lorraine en conservant ses contenus, ses photos et ses adresses de pages.

| Sujet | Décision |
|---|---|
| Technique | Astro en génération statique, HTML sémantique, CSS responsive, JavaScript limité |
| Hébergement | o2switch (hébergeur actuel d’après les mentions légales) |
| Mises à jour | Assurées par Novakom, sans administration client |
| Photos | Toutes validées par le client, à réutiliser |
| Textes | Globalement conservés, changements importants signalés |
| Direction graphique | Maquette inspirée de Workline, retenue par Novakom : voir [DIRECTIONS-GRAPHIQUES.md](DIRECTIONS-GRAPHIQUES.md) |
| Sous-domaine et accès de publication | À configurer |

## L’entreprise

- Renov Toiture Lorraine, EURL, 19 rue de Gerbéviller, 54360 Blainville-sur-l’Eau
- SIRET 501 096 556 00037, responsable de publication : Fabrice Courrier
- Téléphone affiché : 03 83 76 77 77
- Activité annoncée depuis 2007
- Clients : particuliers et professionnels
- Zone : Nancy et la Meurthe-et-Moselle d’abord, puis le Grand Est ; certaines pages annoncent toute la France
- Réseaux : [Facebook](https://www.facebook.com/renovtoiturelorraine/), [Instagram](https://www.instagram.com/renovtoiturelorraine/)

**Services** : travaux de toiture (tuiles, bac acier, toit-terrasse, fenêtres de toit), nettoyage et traitement hydrofuge, traitement de charpente, isolation des combles, zinguerie. Ravalement de façade sur demande.

**Arguments mis en avant** : réparer plutôt que remplacer, interlocuteur unique, devis gratuit, intervention rapide, garantie décennale, avis Google 5 étoiles.

**Action attendue du visiteur** : appeler ou demander un devis. Presque tous les boutons mènent à la page Contact.

## Le site actuel

- WordPress, thème Divi, extension Divi Pixel, référencement Yoast.
- 14 pages publiées : 13 dans le sitemap et une page d’attente en anglais (`/coming-soon/`).
- Aucun article publié. La page Actualités est vide et aucun lien n’y mène.
- Couleurs dominantes dans le code : rouge `#c33317`, brun `#832109`, jaune `#fdc300`. Polices : Architects Daughter, Poppins, Open Sans. Ce relevé décrit l’existant et ne préjuge pas de la nouvelle direction graphique.

### Fonctions observées

| Fonction | Où | Observation |
|---|---|---|
| Formulaire de contact | Contact | Nom, prénom, e-mail, téléphone et objet obligatoires ; message facultatif. Non testé. Le destinataire n’est pas visible publiquement. |
| Avis Google (Trustindex) | Accueil (2 widgets), À propos, Contact | 5,0 sur 270 avis affichés le 22/12/2026. Contenu dynamique. |
| Galerie à onglets | Réalisations | 5 onglets, 37 images avec agrandissement, 6 curseurs avant/après |
| Questions fréquentes | 4 pages de service (toutes sauf Travaux de toiture) | Accordéons avec données structurées FAQPage |
| Étapes du traitement | Traitement de toiture | Frise défilante en 4 étapes |
| Carte géographique | Aucune | Aucune carte ni iframe observée |

### Services externes

| Service | Identifiant observé |
|---|---|
| Google Tag Manager | GTM-NL3SDM7Q |
| Google Analytics 4 | G-C4FXWE9G63 |
| Google Ads | AW-377943037 |
| Suivi d’appels Dexem | Chargé après l’affichage, probablement par Google Tag Manager |
| reCAPTCHA (Google) | Chargé sur toutes les pages |
| Bannière de cookies tarteaucitron | Compte rattaché au domaine |
| Google Fonts | Trois familles |

Dexem remplace habituellement les numéros affichés pour attribuer les appels aux campagnes. Aucun remplacement n’a été constaté pendant le contrôle. Ce point compte pour la refonte : supprimer Dexem ou changer le balisage du numéro peut interrompre le suivi.

## Médias

Relevé détaillé : [INVENTAIRE-MEDIAS.csv](INVENTAIRE-MEDIAS.csv).

- 151 médias recensés, 148 téléchargés et vérifiés, soit 142 fichiers après regroupement des doublons identiques.
- 108 photos uniques, dont 68 affichées sur le site et 40 présentes seulement dans la médiathèque WordPress.
- 12 variantes de photos : 6 doublons identiques, 4 versions noir et blanc et 2 versions réduites.
- 27 autres visuels uniques : icônes, pictogrammes, logo, favicon et visuels techniques, plus une variante du favicon.
- Les photos récupérées sont au format WebP, avec un grand côté de 1 920 px au plus. Ce ne sont probablement pas les originaux.

### Organisation de `media-sources/`

| Dossier | Contenu |
|---|---|
| `photos/` | Photos et montages avant/après |
| `photos/variantes/` | Versions noir et blanc ou réduites |
| `icones/` | Icônes animées et pictogrammes |
| `identite/` | Logo et favicons |
| `gabarit-wordpress/` | Visuels techniques (404, page d’attente, capture du site), sans usage prévu |

Les sous-dossiers `AAAA/MM` reprennent le classement WordPress et évitent les conflits entre fichiers de même nom.
