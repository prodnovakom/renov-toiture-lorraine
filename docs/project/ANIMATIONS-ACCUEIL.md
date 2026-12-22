# Animations de l’accueil

Les effets liés au défilement utilisent GSAP 3.15.1 et ScrollTrigger. Les transitions simples sont en CSS. Le défilement reste celui du navigateur.

| Fichier | Rôle |
|---|---|
| [src/scripts/interface.ts](../../src/scripts/interface.ts) | En-tête, menu, sélection des expertises, formulaire. Fonctionne sans GSAP. |
| [src/scripts/animations.ts](../../src/scripts/animations.ts) | Effets liés au défilement |
| [src/styles/global.css](../../src/styles/global.css) | Ouverture, transitions, survols, mouvement réduit |

## Effets et déclencheurs

| Effet | Déclencheur | Comportement |
|---|---|---|
| **A. Ouverture** | Chargement | Surtitre, deux lignes du titre, texte et boutons arrivent en décalé, en une seconde environ. Aucun préchargement. |
| **B. Photo du bandeau** | Défilement du bandeau | La photo descend jusqu’à 7 % et son zoom passe de 1,03 à 1. Une réserve en haut évite tout bord vide. |
| **C. En-tête** | 24 px de défilement, puis sortie du bandeau | Un voile sombre, puis un fond opaque. La hauteur reste constante, seul le logo rétrécit. |
| **D. Réparer plutôt que remplacer** | Titre entre 82 % et 28 % de la hauteur d’écran | Les mots s’éclairent un à un, puis le paragraphe. « remplacer. » finit en jaune. Le texte reste lisible à tout moment. |
| **E. Expertises** | Section calée en haut de l’écran | La section est maintenue pendant 1,6 hauteur d’écran. Numéro, titre, description et photo changent ensemble. |
| **F. Photos** | Entrée de la photo à 86 % de l’écran | Révélation par masque et léger zoom, une seule fois, avec un décalage entre les deux réalisations. |
| **F. Listes et soulignés** | Entrée à l’écran | Montée légère des blocs, tracé des traits jaunes. |
| **G. Boutons, liens, réalisations** | Survol ou focus clavier | Fond jaune, trait qui se trace, flèche qui avance, zoom de 4 % sur les réalisations. |

Dans la section Expertises, un clic ou la touche Entrée fait défiler la page jusqu’à la prestation choisie : la position de défilement et l’affichage restent toujours d’accord.

## Selon le contexte

| Contexte | Comportement |
|---|---|
| Ordinateur (1024 px et plus) | Tous les effets |
| Ordinateur, fenêtre de moins de 640 px de haut | La section Expertises n’est pas maintenue, le clic change directement la prestation |
| Mobile et tablette | Ni parallaxe ni section maintenue. Expertises en accordéon, révélations plus courtes |
| Mouvement réduit | Ni ouverture, ni parallaxe, ni révélation, ni zoom progressif. Tout est affiché et utilisable immédiatement |
| Sans JavaScript | Tout est visible, les cinq prestations sont dépliées, le menu est affiché. Le formulaire est inactif et invite à téléphoner |
| Script d’animation bloqué | Tout est visible, le menu, la sélection et le formulaire fonctionnent |

Les états masqués sont posés par GSAP, jamais par le CSS. `gsap.matchMedia()` annule puis recrée les effets quand la largeur ou la préférence de mouvement change.

## Réglages utiles

- Durée de maintien des expertises : `.expertises.pilotee{height:260vh}` dans `global.css`.
- Amplitude de la photo du bandeau : `yPercent` et `scale` dans `animations.ts`. Si `yPercent` augmente, augmenter aussi la réserve `inset:-9% 0 0` de `.bandeau-plan`.
- Rythme du titre : durées passées à `eclairer()` dans `animations.ts`.

## Vérifications du 22/12/2026

Faites dans Chrome, sur le site construit :

- défilement lent, inverse et saut direct en bas puis en haut : ordre 1 à 5 puis 5 à 1, aucune désynchronisation relevée, aucun bloc resté masqué ;
- bords de la photo du bandeau couverts au début, au milieu et à la fin de l’effet ;
- clic et touche Entrée sur les prestations, focus conservé, ancres et arrivée directe sur `#contact` non masquées par l’en-tête ;
- parcours complet à la touche Tab ;
- passage de 1440 à 800 px puis retour, et fenêtre basse de 600 px ;
- débordement, textes coupés et chevauchements de l’en-tête et du bandeau à 320, 390, 600, 768, 1023, 1024, 1180, 1440 et 1920 px ;
- menu mobile : ouverture, Échap, retour du focus, lien vers une ancre ;
- mouvement réduit, JavaScript désactivé, script d’animation bloqué ;
- formulaire vide puis rempli : messages d’erreur, aucune donnée transmise ;
- audit automatique axe à 390 et 1440 px sans anomalie, console sans erreur ;
- décalage de mise en page cumulé (CLS) de 0,04 pendant un défilement rapide.

## Limites

- Safari, Firefox, téléphones réels et lecteurs d’écran ne sont pas testés.
- La fluidité n’a pas été mesurée sur un appareil peu puissant.
- Sur un écran très haut, la section Expertises laisse plus de vide autour de son contenu.
