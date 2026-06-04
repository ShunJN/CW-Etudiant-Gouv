# Challenge Web — Services Étudiant

Refonte d’une page d’accueil inspirée de [messervices.etudiant.gouv.fr](https://www.messervices.etudiant.gouv.fr/) : repartir d’un site peu engageant et le rendre plus moderne, plus clair et plus simple à utiliser pour les étudiants.

## Objectif du challenge

Le site officiel regroupe beaucoup d’informations (DSE, Parcoursup, logement, etc.) dans une interface qui peut paraître datée ou difficile à parcourir. Ce projet vise à :

- **Moderniser** le design (typographie, couleurs, mise en page, animations légères)
- **Simplifier** la navigation pour que l’utilisateur trouve rapidement ce dont il a besoin
- **Mettre en avant** les actions principales : dossier social, études, logement

Il s’agit uniquement d’un **challenge front-end** : pas de backend, pas d’authentification réelle — les liens renvoient vers les services officiels.

## Aperçu des sections

| Section | Contenu |
|--------|---------|
| **Accueil** | Message d’accroche et présentation des services |
| **Dossier** | DSE, suivi, simulateur de bourse, guide étudiant |
| **Parcoursup** | Inscription, aides à la mobilité, CVEC |
| **Logement** | Carte, dossier locatif, CROUS, particuliers |

## Structure du projet

```
├── index.html   # Structure HTML (navigation, sections, footer)
├── css.css      # Styles et responsive
├── code.js      # Menu latéral, scroll, animations au défilement
└── images/      # Illustrations locales (dossier, études, etc.)
```

## Lancer le site en local

Aucune installation de dépendances n’est nécessaire. Ouvrez simplement `index.html` dans un navigateur, ou servez le dossier avec un serveur statique :

```bash
# Exemple avec Python
python3 -m http.server 8000
```

Puis ouvrez [http://localhost:8000](http://localhost:8000).

## Déployer sur Vercel

Ce projet est un **site statique** (HTML/CSS/JS), pas une app Next.js. Vercel exécute `npm run build`, qui copie les fichiers dans `public/`, puis déploie ce dossier.

1. Pousse le dépôt sur GitHub et importe-le sur [vercel.com](https://vercel.com).
2. Laisse Vercel lire `vercel.json` (preset **Other**, sortie `public`).
3. Si l’erreur persiste, dans **Project Settings → General** :
   - **Framework Preset** : Other
   - **Build Command** : `npm run build`
   - **Output Directory** : `public`
   - **Install Command** : vide

Pense à versionner le dossier `images/` s’il contient tes visuels (sinon les images locales ne s’afficheront pas en prod).

## Technologies

- HTML5 sémantique
- CSS3 (variables, flexbox, media queries, animations)
- JavaScript vanilla (menu latéral, `IntersectionObserver`, défilement fluide)

## Note

Ce dépôt est un **projet pédagogique / challenge**. Il ne remplace pas le portail officiel du ministère ; tous les liens sensibles pointent vers les domaines `*.gouv.fr` et services partenaires (CROUS, Parcoursup, etc.).
