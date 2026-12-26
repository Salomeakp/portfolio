# Portfolio de Salomé AKPO

Site statique fait avec [Astro](https://astro.build), publié sur GitHub Pages.

## Modifier un texte

Tous les textes de contenu sont dans `src/content/fr/`. Il suffit de changer ce qui est entre guillemets.

| Fichier | Contenu |
|---|---|
| `profil.json` | Nom, titre, accroche, présentation, coordonnées |
| `services.json` | Les 5 services |
| `projets.json` | Résumé des 3 projets sur l'accueil |
| `projets/` | Une page par projet : `cokary-alhery.json`, `ore-afrik.json`, `festisol.json` |
| `avant-apres.json` | L'annonce réécrite |
| `parcours.json` | Expériences et formations |
| `competences.json` | Compétences |

Les couleurs sont au début de `src/styles/global.css`, les photos dans `src/assets/photos/`.

## Voir le site sur son ordinateur

Il faut Node 22.22 ou plus récent.

```sh
npm install
npm run dev
```

Puis ouvrir http://localhost:4321/portfolio/

## Mettre en ligne

Une seule fois, sur GitHub : **Settings → Pages → Source → GitHub Actions**.
Ensuite, chaque envoi sur la branche `main` met à jour https://salomeakp.github.io/portfolio/
