# Directions graphiques

## Direction retenue

Novakom a retenu une troisième direction, fondée sur une maquette inspirée de [Workline](https://worklinetemp.framer.website/). Elle remplace les propositions A et B. L’accueil construit dans `src/` en est la référence.

- **Couleurs** : noir `#0a0e10`, gris clair `#e9eae5`, jaune `#fdb913` pour les accents. Le rouge n’apparaît que dans le logo et les messages d’erreur.
- **Typographie** : Geist pour les textes, Geist Mono pour les petits repères. Polices libres (SIL Open Font License), hébergées dans `src/assets/fonts/`.
- **Grille** : contenu de 1280 px, identique de l’en-tête au pied de page.
- **Repères** : carrés et coins jaunes, traits fins, sections numérotées de 00 à 05.
- **Mouvement** : voir [ANIMATIONS-ACCUEIL.md](ANIMATIONS-ACCUEIL.md).

Écarts volontaires avec la maquette :

- la section Engagements porte le numéro 02 et son propre nom, la maquette répétait « 01 Nos expertises » ;
- le portrait est affiché plus grand, car la photo d’origine est cadrée plus serré que sur la maquette. Son décor est prolongé à gauche par la même photo, floutée et assombrie en CSS.

# Archives : propositions A et B

Non retenues, conservées pour mémoire. Ce sont des prototypes HTML/CSS : aucun suivi, aucun formulaire, aucune ressource chargée depuis un service externe.

## Consulter les prototypes

Depuis la racine du dépôt :

```sh
python3 -m http.server 8123 --bind 127.0.0.1
```

- Direction A : http://localhost:8123/design/direction-a/
- Direction B : http://localhost:8123/design/direction-b/

`Ctrl + C` arrête le serveur. Sans serveur, il est aussi possible d’ouvrir directement chaque fichier `index.html` dans un navigateur, en gardant les dossiers `design/` et `media-sources/` à leur place.

Pour voir la version mobile : outils de développement du navigateur, affichage adaptatif, largeur 390 px.

Les liens vers des pages qui n’existent pas encore affichent un message. Les liens de téléphone et de réseaux sociaux sont réels.

## Comparaison

| | Direction A | Direction B |
|---|---|---|
| Intention | Claire, artisanale, rassurante | Architecturale, tournée vers les réalisations |
| Premier écran | Maison entière en photo, titre sur un panneau clair | Titre blanc sur anthracite, photo découpée en pignon |
| Ordre | Prestations, entreprise, réparer, engagements, réalisations, zone | Réalisations, réparer, prestations, entreprise, engagements, zone |
| Prestations | Cinq blocs illustrés : deux grands, trois petits | Cinq lignes, titre dominant et photo en biais |
| Réalisations | Mosaïque régulière de cinq photos | Quatre grandes photos décalées, jusqu’au bord de l’écran |
| « Réparer plutôt que remplacer » | Bandeau rouge et photo de tuiles abîmées | Très grand titre sous une photo pleine largeur |
| Proximité | Portrait et présentation en bonne place | Présentation en texte seul |
| Typographie | Alegreya Sans, chaleureuse | Archivo, dense et affirmée |
| Rythme | Régulier et aéré | Contrasté, sections coupées en pente |

Dans les deux cas, le téléphone et la demande de devis restent dans l’en-tête sur grand écran, et dans une barre fixe en bas sur mobile.

## Choix de la direction A

- Fond blanc cassé, texte anthracite, rouge du logo pour les actions et un seul grand bandeau.
- Le jaune n’apparaît que sur le bouton de devis final, comme la touche de jaune du logo.
- Le texte d’accueil ne recouvre pas la photo : il reste lisible quel que soit le cadrage.
- **Point fort** : les cinq métiers se comprennent dès le deuxième écran.
- **Limite** : les réalisations arrivent tard dans la page.

## Choix de la direction B

- Alternance de blanc, gris clair et anthracite, avec un final rouge.
- Les pentes de toit structurent la page : pignon de l’accueil, coupes obliques, engagements disposés en montée.
- **Point fort** : les chantiers sont montrés avant les explications.
- **Limite** : elle dépend de la qualité des photos. Plusieurs font 1 200 px de large et seraient à remplacer par leurs originaux sur les très grands écrans.

## Photos utilisées

Toutes sont déjà affichées sur le site actuel et chargées depuis `media-sources/photos/`, sans modification. Les cadrages sont faits en CSS.

| Photo | A | B |
|---|---|---|
| `2025/12/renovtoiturelorraine-fond-toit.webp` | Accueil | |
| `2025/12/bac-acier.webp` | | Accueil |
| `2026/01/nouveau-faitage-et-closoir-toiture-neuve-renov-toiture-lorraine.webp` | Travaux de toiture | Réalisations |
| `2025/12/renovtoiturelorraine-avant-apres-toiture-autre.webp` | Traitement de toiture | |
| `2025/12/renovtoiturelorraine-traitement-charpente-bois.webp` | Charpente | |
| `2025/12/isolation-des-combles-par-projection-laine-de-roche.webp` | Isolation | Isolation |
| `2026/01/zinguerie-caisson-sous-toiture-et-cache-moineaux.webp` | Zinguerie | Réalisations |
| `2025/12/renovtoiturelorraine-a-propos.webp` | Entreprise | |
| `2025/12/renovtoiturelorraine-mousse.webp` | Réparer | |
| `2025/12/renovtoiturelorraine-toit.webp` | | Réparer |
| `2026/01/chantier-traitement-de-toiture-nettoyage-hydrofuge-avant-apres.webp` | Réalisations | |
| `2025/12/renovtoiturelorraine-toit-gris.webp` | Réalisations | |
| `2026/01/remplacement-gouttieres-renov-toiture-lorraine.webp` | Réalisations | Zinguerie |
| `2026/06/renovtoiturelorraine-nettoyage-tuile-toiture-fenetre-toit-apres.webp` | Réalisations | |
| `2025/12/refection-toiture-bitumeuse-par-renov-toiture-lorraine.webp` | Réalisations | |
| `2026/01/traitement-de-toiture-apres.webp` | | Réalisations |
| `2026/06/renovtoiturelorraine-nettoyage-tuile-toiture-apres.webp` | | Réalisations |
| `2026/01/pose-toiture-bac-acier-renov-toiture-lorraine.webp` | | Travaux de toiture |
| `2026/01/traitement-de-toiture-hydrofuge-renov-toiture-lorraine.webp` | | Traitement de toiture |
| `2026/01/renovtoiturelorraine-traitement-charpente-1.webp` | | Charpente |

La colonne `emplacement_reutilisation` de l’inventaire ne concerne que le site Astro, pas ces prototypes.

## Textes

Le H1 est inchangé. Les autres textes viennent des pages Accueil et À propos, raccourcis et réordonnés. Modifications à valider :

- **Ancienneté** : « plus de 19 ans » et « plus de 15 ans » sont retirés, car ils se contredisent. Seul « depuis 2007 », présent sur plusieurs pages, est repris.
- **Avis** : le nombre d’avis et la section « Notre satisfaction » ne figurent pas dans les prototypes. Une place sera à prévoir pour les avis Google.
- **Zone** : les cinq départements de l’accueil actuel et la mention « toute la France » sont repris. Leur cohérence reste à confirmer.
- **Titres** : le titre des services est raccourci, sa fin passe dans le texte d’introduction. « Notre leitmotiv : réparer plutôt que remplacer » devient un titre principal.
- **Phrases retirées** : « Une équipe de couvreurs aguerris près de Lunéville », la mention de Toul, « répondre à 100 % de vos besoins » et quelques formules d’introduction. Les mentions de villes peuvent compter pour le référencement local : à arbitrer lors de l’intégration.
- **Libellés** : les légendes des réalisations et les textes alternatifs sont nouveaux. Ils décrivent les photos, sans lieu ni date.

Aucun avis, chiffre, garantie ou certification n’a été ajouté.

## Informations en attente

- **Comparateurs avant/après** : absents des prototypes tant que les paires contestées ne sont pas confirmées.
- **Portrait** (direction A) : identité et accord de la personne à confirmer. Il est affiché sans nom.
- **Ancienneté, avis, zone** : voir [POINTS-A-VALIDER.md](POINTS-A-VALIDER.md).
- **Logo vectoriel et photos originales**, s’ils existent.

## Contrôles effectués

Dans Chrome, le 22/12/2026, sur les deux prototypes :

- captures relues à 390 et 1440 px ;
- aucun débordement horizontal à 320, 390, 768, 1024 et 1440 px ;
- toutes les images chargées (8 ouvertures à froid par adresse et par prototype), aucune erreur JavaScript, aucune requête externe. Ouvrir les deux prototypes exactement en même temps peut saturer le petit serveur Python : recharger la page si une image manque ;
- menu mobile et sous-menu testés à 390 et 320 px : ouverture, fermeture par Échap et après un clic ;
- audit automatique axe (WCAG 2.1 A et AA) à 390 et 1440 px, sans anomalie. Sur A, quatre textes du bandeau n’ont pas pu être évalués automatiquement : ils sont anthracite ou gris foncé sur un panneau blanc cassé.

Non testés : Safari, Firefox, téléphones réels et lecteurs d’écran.

Les polices sont hébergées dans `design/assets/fonts/`, avec leurs licences libres (SIL Open Font License).
