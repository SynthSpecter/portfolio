# SynthSpecter — Signal Archive

![Aperçu de Signal Archive / Signal Archive preview](assets/images/projects/retro-animation.png)

## Français

### Présentation

Signal Archive est la vitrine personnelle de Kévin, alias **SynthSpecter**. Le site ne cherche pas à imiter un portfolio de recrutement classique : il présente un petit domaine numérique où la synthwave rencontre le code, avec ses jeux, ses outils locaux et ses expériences visuelles.

L'interface reprend l'esprit du README du profil GitHub : apprendre librement, avancer à son rythme et rendre chaque ligne de code utile et compréhensible.

### Fonctionnalités

- une ouverture immersive construite autour d'une vraie capture de Synthverse ;
- une sélection éditoriale de cinq projets représentatifs ;
- une archive complète de quinze projets avec recherche et filtres par catégorie ;
- des captures authentiques produites depuis les applications restaurées ;
- une interface intégralement disponible en français et en anglais ;
- des thèmes sombre et clair mémorisés localement ;
- une navigation responsive adaptée au clavier, au mobile et aux lecteurs d'écran ;
- une prise en charge de `prefers-reduced-motion` pour limiter les animations ;
- aucun framework, CDN, compte utilisateur ou service de suivi.

### Lancer le projet

Le portfolio ne possède aucune dépendance externe. Avec Node.js 18 ou une version plus récente :

```bash
npm start
```

Ouvrez ensuite [http://localhost:4173](http://localhost:4173). Il est également possible d'ouvrir directement `index.html` dans un navigateur moderne.

### Vérifier le projet

```bash
npm run check
```

Le contrôle vérifie la syntaxe JavaScript, les ressources locales, les quinze entrées du catalogue, les captures, les liens GitHub, la parité des traductions et la présence de commentaires bilingues.

### Personnalisation

- `scripts/projects.js` contient les projets, descriptions, catégories, technologies et liens GitHub.
- `scripts/translations.js` contient tous les textes d'interface français et anglais.
- `assets/images/projects/` contient les captures utilisées par la sélection et l'archive.
- `styles/style.css` définit les thèmes, la composition et les breakpoints responsives.

## English

### Overview

Signal Archive is the personal showcase of Kévin, also known as **SynthSpecter**. It does not imitate a conventional recruitment portfolio: it presents a small digital domain where synthwave meets code, including games, local-first tools and visual experiments.

The interface carries the spirit of the GitHub profile README: learn freely, progress at a personal pace, and make every line of code useful and understandable.

### Features

- an immersive opening built around a real Synthverse screenshot;
- an editorial selection of five representative projects;
- a complete fifteen-project archive with search and category filters;
- authentic screenshots captured from the restored applications;
- a fully bilingual French and English interface;
- locally remembered dark and light themes;
- responsive navigation designed for keyboards, mobile devices and screen readers;
- `prefers-reduced-motion` support to limit animation;
- no framework, CDN, user account or tracking service.

### Run the project

The portfolio has no external dependency. With Node.js 18 or newer:

```bash
npm start
```

Then open [http://localhost:4173](http://localhost:4173). You can also open `index.html` directly in a modern browser.

### Validate the project

```bash
npm run check
```

The validation checks JavaScript syntax, local resources, all fifteen catalog entries, screenshots, GitHub links, translation parity and the presence of bilingual comments.

### Customization

- `scripts/projects.js` stores projects, descriptions, categories, technologies and GitHub links.
- `scripts/translations.js` stores every French and English interface string.
- `assets/images/projects/` stores the screenshots used by the featured selection and archive.
- `styles/style.css` defines themes, composition and responsive breakpoints.

## Structure

```text
portfolio/
├── assets/
│   └── images/projects/   # Captures locales / Local screenshots
├── scripts/
│   ├── check.js           # Validation automatisée / Automated validation
│   ├── projects.js        # Catalogue bilingue / Bilingual catalog
│   ├── script.js          # Interactions de l'interface / Interface interactions
│   └── translations.js    # Dictionnaires FR-EN / FR-EN dictionaries
├── styles/
│   └── style.css          # Thèmes et mise en page / Themes and layout
├── index.html             # Structure sémantique / Semantic structure
├── package.json           # Commandes du projet / Project commands
└── server.js              # Serveur statique local / Local static server
```

## Licence / License

Projet personnel d'apprentissage. Consultez le profil [SynthSpecter](https://github.com/SynthSpecter) pour découvrir les dépôts présentés.

Personal learning project. Visit the [SynthSpecter](https://github.com/SynthSpecter) profile to explore the featured repositories.
