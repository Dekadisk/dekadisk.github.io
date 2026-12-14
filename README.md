# [Dekadisk](https://dekadisk.github.io/)

Portfolio en bulles, avec un petit jeu caché : les flèches font marcher l'astronaute autour des planètes, Espace le fait sauter et ↓ tire sur les astéroïdes. Sur téléphone, les projets s'affichent en liste ; toucher le titre lance le jeu sur une planète seule, avec une manette tactile (◀ ▶ marcher, ✸ tirer, ✕ quitter).

Le site est construit avec Jekyll et publié sur GitHub Pages par le workflow `.github/workflows/pages-deploy.yml` à chaque push sur `master`.

## Ajouter un projet ou un emploi

Créer un fichier Markdown dans `_projects/`, par exemple `_projects/mon-jeu.md` :

```markdown
---
title: Mon jeu
type: personal          # job, academic ou personal
subtitle: Projet perso · Unreal Engine 5
image: /assets/img/projects/mon-jeu.jpg   # facultatif
size: 34                # taille de la bulle (26 à 46)
tech: [cpp, ue]         # clés définies dans _data/tech.yml
game: true              # apparaît dans « Tous mes jeux »
link: https://...       # facultatif, bouton « Voir le projet »
video: ID_YOUTUBE       # facultatif
video_start: 0          # facultatif, en secondes
order: 10               # ordre d'affichage
---
Texte de la fiche, en Markdown. Les images et listes sont acceptées.
```

- Les vues « Tous les projets », « Précédents emplois » (`type: job`) et « Tous mes jeux » (`game: true`) se remplissent toutes seules.
- Une nouvelle techno s'ajoute dans `_data/tech.yml`.
- Pour les vignettes, une image JPEG d'environ 640×360 suffit.

## Le CV

Déposer le PDF dans `assets/cv.pdf` : le bouton « Mon CV (PDF) » apparaît automatiquement.

## Tester en local

```sh
bundle install
bundle exec jekyll serve
```

## Organisation du code

- `_layouts/default.html` : la page.
- `_includes/logo.html` : le logo DEKADISK en SVG pixel, qui sert aussi de barre de vie.
- `_includes/site-data.html` : convertit les fiches en données pour le script.
- `assets/js/site.js` : bulles, fiches, personnage, astéroïdes, sons.
- `assets/css/site.css` : styles.
- `assets/js/lib/d3.min.js` : D3 7.9.0 (placement des bulles).
