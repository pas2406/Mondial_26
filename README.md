# Mondial 26 ⚽

Hub (non officiel) de la **Coupe du Monde de football 2026**, organisée pour la première
fois par trois pays : les **États-Unis, le Canada et le Mexique**, avec **48 équipes**
réparties en **12 groupes**.

Application monopage (SPA) construite avec **Vite + React** et **react-router-dom**
(HashRouter, compatible hébergement statique).

## Fonctionnalités

- **Accueil / Équipes** : les 48 équipes qualifiées en grille de cartes, avec recherche
  par nom, filtre par confédération (UEFA, CONMEBOL, CONCACAF, CAF, AFC, OFC) et par
  groupe (A–L), plus un compteur de résultats.
- **Fiche nation** (`/equipe/:code`) : drapeau, confédération, groupe, adversaires,
  participations, meilleur résultat et présentation.
- **Groupes** (`/groupes`) : les 12 groupes de 4 équipes.
- **Palmarès** (`/palmares`) : les 22 finales de 1930 à 2022 + titres par nation.
- **Buteurs** (`/buteurs`) : meilleurs buteurs de l'histoire + records.

Les **drapeaux officiels** sont servis par [flagcdn.com](https://flagcdn.com).

## Démarrage

Prérequis : Node.js 18+.

```bash
npm install      # installe les dépendances
npm run dev      # serveur de développement (http://localhost:5173)
```

## Build & prévisualisation

```bash
npm run build    # génère le dossier dist/
npm run preview  # prévisualise le build de production
```

## Déploiement statique

Le projet utilise `base: './'` (vite.config.js) et un **HashRouter**, donc le contenu de
`dist/` peut être déposé tel quel sur n'importe quel hébergement statique
(GitHub Pages, Netlify, Vercel, Cloudflare Pages, etc.) sans configuration de réécriture
d'URL.

## Structure

```
Mondial_26/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/   (Navbar, Emblem, Flag, TeamCard, TeamGrid)
    ├── data/         (teams.js, palmares.js, scorers.js)
    └── pages/        (Home, TeamDetail, Groups, Palmares, Scorers)
```

## ⚠️ Avertissement sur les données

Les données de **qualification** et la composition des **groupes** sont **indicatives et
à titre d'illustration** (le tirage officiel et la liste finale des 48 qualifiés ne sont
pas tous figés). Le palmarès et les buteurs sont des données historiques réelles.
**Vérifiez et mettez à jour les données avant toute publication.**

L'emblème « 26 » est une **création originale** inspirée de l'identité multicolore de
l'édition 2026 ; ce n'est pas une reproduction du logo FIFA déposé.
