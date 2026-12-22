# Plan de réalisation

Proposition à valider. La direction graphique est décrite dans [DIRECTIONS-GRAPHIQUES.md](DIRECTIONS-GRAPHIQUES.md).

## Arborescence

Les adresses actuelles sont conservées pour préserver le référencement.

| Page | Adresse | Proposition |
|---|---|---|
| Accueil | `/` | Conserver |
| À propos | `/a-propos-renov-toiture-lorraine/` | Conserver |
| Nos services | `/nos-services/` | Conserver et rendre accessible depuis le menu |
| Travaux de toiture | `/vos-travaux-de-toiture-en-meurthe-et-moselle-54/` | Conserver |
| Traitement de toiture | `/traitement-hydrofuge-de-toiture-pres-de-nancy/` | Conserver |
| Traitement de charpente | `/traitement-de-charpente-pres-de-nancy/` | Conserver |
| Isolation des combles | `/isolation-des-combles-pres-de-nancy-en-meurthe-et-moselle/` | Conserver |
| Zinguerie | `/votre-artisan-zingueur-proche-de-nancy/` | Conserver |
| Réalisations | `/nos-realisations/` | Conserver |
| Contact | `/contactez-nous/` | Conserver |
| Mentions légales | `/mentions-legales/` | Conserver, texte à actualiser |
| Politique de confidentialité | `/politique-de-confidentialite/` | Conserver, texte à actualiser |
| Page 404 | — | À créer |
| Actualités | `/actualites/` | **À décider** : reprise avec de vrais contenus, suppression ou redirection |
| Catégorie Actualités | `/category/actualites/` | **À décider**, en cohérence avec la page Actualités |
| Page d’attente | `/coming-soon/` | **À décider** : suppression ou redirection |

Aucune redirection n’est actée pour les trois adresses « à décider », y compris vers l’accueil. Ce choix sera fait avant la mise en ligne, sans intervention serveur d’ici là.

## Composants

- **Structure** : gabarit de page avec métadonnées, en-tête, menu avec sous-menu, menu mobile, pied de page, fil d’Ariane
- **Contenu** : bandeau de page, texte et image, carte de service, liste d’arguments, étapes, encart de rendez-vous, zone d’intervention
- **Interactif** : questions fréquentes, galerie filtrable avec agrandissement, comparateur avant/après, formulaire
- **Confiance** : bloc d’avis Google, engagements
- **Images** : composant unique produisant les tailles et formats adaptés à partir de `media-sources/`

Les informations répétées (téléphone, ancienneté, nombre d’avis, zone) seront centralisées dans un seul fichier de données. Cela évite les contradictions relevées sur le site actuel.

## Besoins fonctionnels

- **Formulaire** : un site statique ne peut pas envoyer d’e-mail seul. Proposition : un script PHP sur o2switch, avec validation côté serveur et protection anti-spam. À valider avec les accès d’hébergement.
- **Avis Google** : choisir entre le widget Trustindex, chargé après consentement, et une présentation statique mise à jour par Novakom.
- **Suivi et consentement** : ne charger les mesures qu’après accord. Vérifier Dexem et les conversions Google Ads avant la mise en ligne.
- **Référencement** : reprendre les titles et descriptions existants, compléter les manquants, produire sitemap, canonical et données structurées (entreprise locale, FAQ, fil d’Ariane).
- **Accessibilité** : navigation au clavier, contrastes, textes alternatifs réécrits, animations désactivables.
- **Performance** : images adaptées, polices hébergées localement, JavaScript limité aux composants interactifs. Les icônes GIF animées pèsent plusieurs centaines de Ko chacune : prévoir une version plus légère.

## Ordre des lots

1. **Inventaire et documentation** : fait.
2. **Arbitrages** : réponses aux [points à valider](POINTS-A-VALIDER.md), choix des services externes.
3. **Direction graphique** : [choisie par Novakom](DIRECTIONS-GRAPHIQUES.md). Reste à la décliner sur une page de service et sur les réalisations.
4. **Socle Astro** : fait pour l’accueil (gabarit, en-tête, pied de page, images, données communes).
5. **Pages principales** : accueil construit, à relire. Services et à propos à faire.
6. **Réalisations et contact** : galerie, avant/après, formulaire, avis.
7. **Référencement et conformité** : métadonnées, redirections, consentement, textes juridiques.
8. **Recette** : prévisualisation sur sous-domaine, contrôles mobiles, accessibilité, liens et performance.
9. **Mise en ligne** : sauvegarde du WordPress, bascule, contrôle des redirections et des conversions.

Les lots 5 à 7 dépendent des arbitrages du lot 2.
