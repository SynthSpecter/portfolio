/**
 * FR : Traductions de l'interface statique et des libellés dynamiques.
 * EN: Translations for static interface copy and dynamic labels.
 */
window.PORTFOLIO_I18N = {
  dictionaries: {
    fr: {
      skipContent: 'Aller au contenu',
      mainNav: 'Navigation principale',
      settings: 'Réglages',
      navFeatured: 'Sélection',
      navArchive: 'Archive',
      navAbout: 'À propos',
      heroEyebrow: 'KÉVIN // CRÉATEUR WEB INDÉPENDANT',
      heroLead: 'Un petit domaine numérique où la synthwave rencontre le code.',
      heroCopy: 'Je transforme des idées simples en expériences locales, accessibles et soigneusement documentées, à mon rythme.',
      exploreProjects: 'Explorer les projets',
      metricProjects: 'Projets restaurés',
      metricStack: 'Terrain de jeu',
      metricApproach: 'Approche',
      metricApproachValue: 'LOCAL FIRST',
      nextTransmission: 'Transmission suivante',
      featuredTitle: 'Signaux en vedette',
      featuredIntro: 'Cinq projets qui racontent le mieux mon terrain d’exploration actuel.',
      viewRepository: 'Voir le dépôt',
      featuredControls: 'Projets en vedette',
      previousProject: 'Projet précédent',
      nextProject: 'Projet suivant',
      archiveTitle: 'Archive des projets',
      archiveIntro: 'Jeux, outils et expériences, tous construits en JavaScript vanilla.',
      searchLabel: 'Rechercher',
      searchPlaceholder: 'Nom, fonction ou technologie',
      filterProjects: 'Filtrer les projets',
      filterAll: 'Tout',
      filterGames: 'Jeux',
      filterTools: 'Outils',
      filterExperiences: 'Expériences',
      emptyState: 'Aucun signal ne correspond à cette recherche.',
      aboutTitle: 'Apprendre librement. Construire avec soin.',
      aboutCopy: 'Je suis Kévin, alias SynthSpecter. Passionné par les univers chill et rétro-futuristes, je crée des projets web par plaisir et j’avance à mon propre rythme, loin des cadres rigides.',
      principleLocalTitle: 'Local d’abord',
      principleLocalCopy: 'Des outils qui respectent les données et restent utilisables sans compte.',
      principleClearTitle: 'Comprendre le code',
      principleClearCopy: 'Une structure lisible et des commentaires bilingues pour continuer à apprendre.',
      principleMoodTitle: 'Une ambiance utile',
      principleMoodCopy: 'L’esthétique synthwave accompagne chaque usage au lieu de le masquer.',
      profileQuote: '« Je travaille peu, mais avec efficacité : chaque ligne de code compte. »',
      contactTitle: 'Ouvrir le prochain signal.',
      contactCopy: 'Un retour, une idée ou simplement l’envie de parcourir le code ?',
      openGithub: 'Visiter mon GitHub',
      footerMade: 'Conçu à mon rythme, signal après signal.',
      backToTop: 'Retour en haut',
      switchLanguage: 'Afficher en anglais',
      enableLight: 'Activer le thème clair',
      enableDark: 'Activer le thème sombre',
      category_game: 'Jeu',
      category_tool: 'Outil',
      category_experience: 'Expérience',
      projectsCount: '{count} projets',
      projectCountOne: '1 projet',
      previewAlt: 'Aperçu de {name}',
      featuredAnnouncement: 'Projet en vedette : {name}',
    },
    en: {
      skipContent: 'Skip to content',
      mainNav: 'Main navigation',
      settings: 'Settings',
      navFeatured: 'Featured',
      navArchive: 'Archive',
      navAbout: 'About',
      heroEyebrow: 'KÉVIN // INDEPENDENT WEB CREATOR',
      heroLead: 'A little digital domain where synthwave meets code.',
      heroCopy: 'I turn simple ideas into local, accessible and carefully documented experiences, at my own pace.',
      exploreProjects: 'Explore projects',
      metricProjects: 'Restored projects',
      metricStack: 'Playground',
      metricApproach: 'Approach',
      metricApproachValue: 'LOCAL FIRST',
      nextTransmission: 'Next transmission',
      featuredTitle: 'Featured signals',
      featuredIntro: 'Five projects that best describe my current field of exploration.',
      viewRepository: 'View repository',
      featuredControls: 'Featured projects',
      previousProject: 'Previous project',
      nextProject: 'Next project',
      archiveTitle: 'Project archive',
      archiveIntro: 'Games, tools and experiences, all built with vanilla JavaScript.',
      searchLabel: 'Search',
      searchPlaceholder: 'Name, feature or technology',
      filterProjects: 'Filter projects',
      filterAll: 'All',
      filterGames: 'Games',
      filterTools: 'Tools',
      filterExperiences: 'Experiences',
      emptyState: 'No signal matches this search.',
      aboutTitle: 'Learn freely. Build with care.',
      aboutCopy: 'I am Kévin, also known as SynthSpecter. Drawn to chill and retro-futuristic worlds, I create web projects for the joy of it and move at my own pace, away from rigid frameworks.',
      principleLocalTitle: 'Local first',
      principleLocalCopy: 'Tools that respect personal data and remain useful without an account.',
      principleClearTitle: 'Understand the code',
      principleClearCopy: 'Readable structure and bilingual comments that support continued learning.',
      principleMoodTitle: 'Atmosphere with purpose',
      principleMoodCopy: 'Synthwave aesthetics support each use instead of hiding it.',
      profileQuote: '“I work less, but efficiently: every line of code matters.”',
      contactTitle: 'Open the next signal.',
      contactCopy: 'Feedback, an idea, or simply curious to browse the code?',
      openGithub: 'Visit my GitHub',
      footerMade: 'Built at my own pace, one signal at a time.',
      backToTop: 'Back to top',
      switchLanguage: 'Display in French',
      enableLight: 'Enable light theme',
      enableDark: 'Enable dark theme',
      category_game: 'Game',
      category_tool: 'Tool',
      category_experience: 'Experience',
      projectsCount: '{count} projects',
      projectCountOne: '1 project',
      previewAlt: '{name} preview',
      featuredAnnouncement: 'Featured project: {name}',
    },
  },

  /**
   * FR : Retourne une traduction et remplace les variables déclarées.
   * EN: Returns a translation and replaces declared variables.
   */
  translate(language, key, variables = {}) {
    const dictionary = this.dictionaries[language] || this.dictionaries.fr
    const fallback = this.dictionaries.fr[key] || key
    let value = dictionary[key] || fallback

    Object.entries(variables).forEach(([name, replacement]) => {
      value = value.split('{' + name + '}').join(String(replacement))
    })

    return value
  },

  /**
   * FR : Traduit les textes, attributs accessibles et champs de recherche.
   * EN: Translates text, accessible attributes and search fields.
   */
  applyToDocument(language) {
    document.documentElement.lang = language

    document.querySelectorAll('[data-i18n]').forEach((element) => {
      element.textContent = this.translate(language, element.dataset.i18n)
    })

    document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
      element.setAttribute(
        'aria-label',
        this.translate(language, element.dataset.i18nAria),
      )
    })

    document
      .querySelectorAll('[data-i18n-placeholder]')
      .forEach((element) => {
        element.setAttribute(
          'placeholder',
          this.translate(language, element.dataset.i18nPlaceholder),
        )
      })
  },
}
