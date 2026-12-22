# renov-toiture-lorraine

Refonte du site [Renov Toiture Lorraine](https://renov-toiture-lorraine.fr/) par Novakom.

## État du projet

- **Inventaire de l’existant** : terminé.
- **Direction graphique** : choisie par Novakom, voir [DIRECTIONS-GRAPHIQUES.md](docs/project/DIRECTIONS-GRAPHIQUES.md).
- **Accueil** : construit avec Astro, à relire. L’envoi du formulaire n’est pas en service.
- **Autres pages** : à faire. Leurs liens affichent « Cette page est en préparation ».

## Lancer le site

Node 22.23.4 ou plus récent est nécessaire. Depuis la racine du dépôt :

```sh
npm ci
npm run dev
```

Le site s’ouvre sur http://localhost:4321/. `Ctrl + C` l’arrête.

| Commande | Effet |
|---|---|
| `npm run dev` | Site local, mis à jour à chaque modification |
| `npm run check` | Vérification des types et des composants |
| `npm run build` | Vérification, puis construction dans `dist/` |
| `npm run preview` | Affichage du site construit, sur la même adresse |

`dist/` contient des fichiers statiques, à déposer tels quels chez o2switch. Avant la mise en ligne, retirer la balise `noindex` de [src/layouts/Base.astro](src/layouts/Base.astro).

## Contenu

| Emplacement | Contenu |
|---|---|
| [CLAUDE.md](CLAUDE.md) | Contexte, décisions et règles de travail |
| [docs/project/BRIEF.md](docs/project/BRIEF.md) | Synthèse du projet et de l’existant |
| [docs/project/PLAN-REALISATION.md](docs/project/PLAN-REALISATION.md) | Arborescence, composants et ordre des lots |
| [docs/project/POINTS-A-VALIDER.md](docs/project/POINTS-A-VALIDER.md) | Incohérences, médias manquants et questions ouvertes |
| [docs/project/INVENTAIRE-PAGES.csv](docs/project/INVENTAIRE-PAGES.csv) | Pages et métadonnées |
| [docs/project/INVENTAIRE-MEDIAS.csv](docs/project/INVENTAIRE-MEDIAS.csv) | Médias, provenance et usages |
| [docs/project/contenus-existants/](docs/project/contenus-existants/) | Textes du site actuel, un fichier par page |
| [docs/project/ANIMATIONS-ACCUEIL.md](docs/project/ANIMATIONS-ACCUEIL.md) | Effets, réglages et vérifications de l’accueil |
| [docs/project/captures/](docs/project/captures/) | Captures de l’accueil |
| [src/](src/) | Site Astro : pages, composants, styles, scripts et polices |
| [design/](design/) | Prototypes A et B, archivés |
| [media-sources/](media-sources/) | Médias récupérés, à ne pas modifier |

## Branches

- `main` : référence stable
- `develop` : travail en cours
