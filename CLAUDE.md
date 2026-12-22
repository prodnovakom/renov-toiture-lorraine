# Renov Toiture Lorraine : refonte du site

Refonte par Novakom du site https://renov-toiture-lorraine.fr/ (artisan couvreur, zingueur et charpentier à Blainville-sur-l’Eau, près de Nancy). Le site actuel tourne sous WordPress avec Divi.

ChatGPT assure le pilotage et les revues. Claude Code réalise le développement.

## Documents à lire avant de travailler

- `docs/project/BRIEF.md` : synthèse du projet et de l’existant
- `docs/project/PLAN-REALISATION.md` : arborescence, composants, ordre des lots
- `docs/project/POINTS-A-VALIDER.md` : incohérences et questions ouvertes
- `docs/project/DIRECTIONS-GRAPHIQUES.md` : direction retenue, propositions A et B archivées
- `docs/project/ANIMATIONS-ACCUEIL.md` : effets, réglages et vérifications de l’accueil
- `docs/project/INVENTAIRE-PAGES.csv` et `docs/project/contenus-existants/` : pages et textes
- `docs/project/INVENTAIRE-MEDIAS.csv` et `media-sources/` : médias

## Décisions actées

- Astro en génération statique, HTML sémantique, CSS responsive, JavaScript limité aux interactions utiles.
- Hébergement prévu chez o2switch. Sous-domaine et accès de publication à configurer.
- Toutes les photos actuelles sont validées par le client : les conserver et les réutiliser.
- Les textes sont globalement conservés.
- Novakom assure les mises à jour : pas d’administration client.
- Direction graphique retenue par Novakom : maquette inspirée de Workline (fonds presque noirs, sections gris clair, accents jaunes, Geist). L’accueil fait référence pour les autres pages.
- Animations : GSAP et ScrollTrigger, défilement natif. Un contenu ne doit jamais dépendre d’une animation pour être visible.

## Règles de travail

- **Textes** : signaler toute réécriture importante ou correction factuelle dans `POINTS-A-VALIDER.md`. Ne pas trancher seul une incohérence (ancienneté, nombre d’avis, zone d’intervention, garanties).
- **Contenus existants** : `docs/project/contenus-existants/` est une copie de référence, coquilles comprises. Ne pas la corriger ; les versions corrigées iront dans le futur site.
- **Photos** : ne pas utiliser d’image de remplacement ni d’image générée. Ne pas modifier `media-sources/` ; produire les versions optimisées ailleurs.
- **Suivi des médias** : remplir la colonne `emplacement_reutilisation` de `INVENTAIRE-MEDIAS.csv` à chaque photo placée.
- **URL** : conserver les adresses des pages existantes. Le sort d’une adresse supprimée se décide avec Novakom ; ne pas acter de redirection automatique vers l’accueil.
- **Site actuel** : lecture seule. Ne pas envoyer le formulaire. Le serveur renvoie des erreurs 429 en cas de requêtes trop rapprochées : espacer les accès.
- **Avis clients** : ne pas inventer ni recopier d’avis sans validation.
- **Secrets** : aucun identifiant, mot de passe ou fichier `.env` dans le dépôt.

## Git

- `main` : référence stable. `develop` : travail en cours.
- Ne pas réécrire l’historique ni pousser sur `main` sans demande explicite.
- Le chemin local contient un espace (`Novakom site`) : toujours mettre les chemins entre guillemets et ne pas renommer ce dossier.

## Environnement constaté le 22/12/2026

Git 2.50.1, Node 22.23.5, npm 10.9.9. Astro 7.5.3, GSAP 3.15.1. Commandes : voir `README.md`.
