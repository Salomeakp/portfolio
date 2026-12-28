# Portfolio de Salomé AKPO

Site statique fait avec [Astro](https://astro.build), publié sur GitHub Pages.

## Modifier un texte

Les textes français sont dans `src/content/fr/`, les textes anglais dans `src/content/en/`, avec les mêmes noms de fichiers. Il suffit de changer ce qui est entre guillemets, dans les deux langues.

| Fichier | Contenu |
|---|---|
| `profil.json` | Nom, titre, accroche, présentation, coordonnées |
| `services.json` | Les 5 services |
| `projets.json` | Résumé des 3 projets sur l'accueil |
| `projets/` | Une page par projet : `cokary-alhery.json`, `ore-afrik.json`, `festisol.json` |
| `avant-apres.json` | L'annonce réécrite |
| `parcours.json` | Expériences et formations |
| `competences.json` | Compétences |
| `cv.json` | Expériences détaillées du CV |
| `ui.json` | Menu, boutons, titres de sections, descriptions des photos |

Les couleurs sont au début de `src/styles/global.css`, les portraits dans `src/assets/photos/`, les photos d'activités dans `src/assets/photos/activites/`. Ne jamais déposer de document privé dans `public/` : tout ce dossier est publié.

## Mettre à jour le CV

Les CV en PDF (`public/cv/`) reprennent les textes du site. Après une modification du parcours, des compétences ou de `cv.json`, il faut les refabriquer, avec Google Chrome installé :

```sh
npm run cv
```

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
