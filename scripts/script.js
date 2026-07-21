/**
 * FR : Point d'entrée de Signal Archive et coordination de ses interactions.
 * EN: Signal Archive entry point and interaction coordinator.
 */
document.addEventListener('DOMContentLoaded', () => {
  const projects = window.PORTFOLIO_PROJECTS
  const i18n = window.PORTFOLIO_I18N
  const root = document.documentElement

  const elements = {
    languageButton: document.getElementById('language-button'),
    currentLanguage: document.getElementById('current-language'),
    targetLanguage: document.getElementById('target-language'),
    themeButton: document.getElementById('theme-button'),
    projectTotal: document.getElementById('project-total'),
    featureStage: document.getElementById('feature-stage'),
    featureImage: document.getElementById('feature-image'),
    featureSequence: document.getElementById('feature-sequence'),
    featureCategory: document.getElementById('feature-category'),
    featureKicker: document.getElementById('feature-kicker'),
    featureTitle: document.getElementById('feature-title'),
    featureDescription: document.getElementById('feature-description'),
    featureTags: document.getElementById('feature-tags'),
    featureLink: document.getElementById('feature-link'),
    featureTabs: document.getElementById('feature-tabs'),
    featurePrevious: document.getElementById('feature-previous'),
    featureNext: document.getElementById('feature-next'),
    search: document.getElementById('project-search'),
    grid: document.getElementById('project-grid'),
    count: document.getElementById('archive-count'),
    empty: document.getElementById('empty-state'),
    filters: Array.from(document.querySelectorAll('[data-filter]')),
    liveRegion: document.getElementById('live-region'),
    currentYear: document.getElementById('current-year'),
    navigationLinks: Array.from(document.querySelectorAll('.site-nav a')),
  }

  const featuredProjects = projects
    .filter((project) => Number.isInteger(project.featureRank))
    .sort((first, second) => first.featureRank - second.featureRank)

  let language = readPreference(
    'synthspecter-language',
    navigator.language.toLowerCase().startsWith('en') ? 'en' : 'fr',
  )
  let theme = root.dataset.theme === 'light' ? 'light' : 'dark'
  let activeFilter = 'all'
  let searchQuery = ''
  let featureIndex = 0
  let revealObserver = null

  const translate = (key, variables) =>
    i18n.translate(language, key, variables)

  /**
   * FR : Le stockage local reste optionnel pour préserver une ouverture directe.
   * EN: Local storage remains optional to preserve direct-file use.
   */
  function readPreference(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback
    } catch {
      return fallback
    }
  }

  function savePreference(key, value) {
    try {
      localStorage.setItem(key, value)
    } catch {
      // FR : Une restriction de stockage ne doit jamais bloquer la navigation.
      // EN: A storage restriction must never block navigation.
    }
  }

  /**
   * FR : Normalise la recherche afin que les accents et la casse ne gênent pas.
   * EN: Normalizes search so accents and letter case never get in the way.
   */
  function normalize(value) {
    return value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim()
  }

  function setButtonLabel(button, label) {
    button.setAttribute('aria-label', label)
    button.title = label
  }

  function categoryLabel(category) {
    return translate('category_' + category)
  }

  /**
   * FR : Remplit une liste de technologies sans injecter de HTML.
   * EN: Fills a technology list without injecting HTML.
   */
  function renderTags(target, tags) {
    target.replaceChildren()

    tags.forEach((tag) => {
      const item = document.createElement('li')
      item.textContent = tag
      target.appendChild(item)
    })
  }

  /**
   * FR : Met à jour le grand projet éditorial et son état accessible.
   * EN: Updates the main editorial project and its accessible state.
   */
  function renderFeatured(announce = false) {
    const project = featuredProjects[featureIndex]

    elements.featureImage.src = project.image
    elements.featureImage.alt = translate('previewAlt', { name: project.name })
    elements.featureSequence.textContent =
      String(featureIndex + 1).padStart(2, '0') +
      ' / ' +
      String(featuredProjects.length).padStart(2, '0')
    elements.featureCategory.textContent = categoryLabel(project.category).toUpperCase()
    elements.featureKicker.textContent = project.id.toUpperCase()
    elements.featureTitle.textContent = project.name
    elements.featureDescription.textContent = project.description[language]
    elements.featureLink.href = project.repository
    renderTags(elements.featureTags, project.tags)

    Array.from(elements.featureTabs.children).forEach((tab, index) => {
      const isActive = index === featureIndex
      tab.classList.toggle('is-active', isActive)
      tab.setAttribute('aria-pressed', String(isActive))
      tab.setAttribute(
        'aria-label',
        (isActive ? '● ' : '') + featuredProjects[index].name,
      )
      tab.title = featuredProjects[index].name
    })

    if (announce) {
      elements.liveRegion.textContent = translate('featuredAnnouncement', {
        name: project.name,
      })
    }

    updateDiagnosticState()
  }

  /**
   * FR : Crée les cinq repères de navigation de la sélection.
   * EN: Creates the five navigation markers for the featured selection.
   */
  function createFeatureTabs() {
    elements.featureTabs.replaceChildren()

    featuredProjects.forEach((project, index) => {
      const button = document.createElement('button')
      button.className = 'feature-tab'
      button.type = 'button'
      button.setAttribute('aria-label', project.name)
      button.title = project.name
      button.addEventListener('click', () => {
        featureIndex = index
        renderFeatured(true)
      })
      elements.featureTabs.appendChild(button)
    })
  }

  function changeFeature(offset) {
    featureIndex =
      (featureIndex + offset + featuredProjects.length) %
      featuredProjects.length
    renderFeatured(true)
  }

  /**
   * FR : Construit une carte de projet sémantique à partir du catalogue.
   * EN: Builds a semantic project card from the catalog.
   */
  function createProjectCard(project) {
    const article = document.createElement('article')
    article.className = 'project-card reveal'
    article.dataset.category = project.category

    const imageWrapper = document.createElement('div')
    imageWrapper.className = 'project-image'

    const image = document.createElement('img')
    image.src = project.image
    image.alt = translate('previewAlt', { name: project.name })
    image.width = 1280
    image.height = 720
    image.loading = 'lazy'
    imageWrapper.appendChild(image)

    const body = document.createElement('div')
    body.className = 'project-body'

    const metadata = document.createElement('div')
    metadata.className = 'project-meta'

    const number = document.createElement('span')
    number.className = 'project-number'
    number.textContent =
      String(projects.indexOf(project) + 1).padStart(2, '0') +
      ' / ' +
      String(projects.length).padStart(2, '0')

    const category = document.createElement('span')
    category.className = 'project-category'
    category.textContent = categoryLabel(project.category).toUpperCase()

    metadata.append(number, category)

    const title = document.createElement('h3')
    title.textContent = project.name

    const description = document.createElement('p')
    description.textContent = project.description[language]

    const tags = document.createElement('ul')
    tags.className = 'tag-list'
    tags.setAttribute('aria-label', 'Technologies')
    renderTags(tags, project.tags)

    const link = document.createElement('a')
    link.className = 'project-link'
    link.href = project.repository
    link.target = '_blank'
    link.rel = 'noreferrer'

    const linkText = document.createElement('span')
    linkText.textContent = translate('viewRepository')
    const linkIcon = document.createElement('span')
    linkIcon.textContent = '↗'
    linkIcon.setAttribute('aria-hidden', 'true')
    link.append(linkText, linkIcon)

    body.append(metadata, title, description, tags, link)
    article.append(imageWrapper, body)
    return article
  }

  /**
   * FR : Filtre le catalogue avec la catégorie et le texte saisi.
   * EN: Filters the catalog using both category and entered text.
   */
  function renderProjects() {
    const normalizedQuery = normalize(searchQuery)
    const visibleProjects = projects.filter((project) => {
      const matchesCategory =
        activeFilter === 'all' || project.category === activeFilter
      const searchableText = normalize(
        [
          project.name,
          project.id,
          project.description.fr,
          project.description.en,
          project.tags.join(' '),
        ].join(' '),
      )
      const matchesSearch =
        normalizedQuery.length === 0 || searchableText.includes(normalizedQuery)

      return matchesCategory && matchesSearch
    })

    elements.grid.replaceChildren(
      ...visibleProjects.map((project) => createProjectCard(project)),
    )
    elements.empty.hidden = visibleProjects.length > 0
    elements.count.textContent =
      visibleProjects.length === 1
        ? translate('projectCountOne')
        : translate('projectsCount', { count: visibleProjects.length })

    setupRevealObserver()
    updateDiagnosticState()
  }

  /**
   * FR : Applique la langue à tous les contenus statiques et dynamiques.
   * EN: Applies language to all static and dynamic content.
   */
  function applyLanguage(nextLanguage, persist = true) {
    language = nextLanguage === 'en' ? 'en' : 'fr'
    i18n.applyToDocument(language)

    elements.currentLanguage.textContent = language.toUpperCase()
    elements.targetLanguage.textContent = language === 'fr' ? 'EN' : 'FR'
    setButtonLabel(elements.languageButton, translate('switchLanguage'))
    setButtonLabel(
      elements.themeButton,
      translate(theme === 'dark' ? 'enableLight' : 'enableDark'),
    )
    setButtonLabel(elements.featurePrevious, translate('previousProject'))
    setButtonLabel(elements.featureNext, translate('nextProject'))
    renderFeatured(false)
    renderProjects()

    if (persist) {
      savePreference('synthspecter-language', language)
    }
  }

  /**
   * FR : Le thème agit sur les couleurs, la barre système et son libellé.
   * EN: Theme selection updates colors, browser chrome and its label.
   */
  function applyTheme(nextTheme, persist = true) {
    theme = nextTheme === 'light' ? 'light' : 'dark'
    root.dataset.theme = theme

    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.content = theme === 'light' ? '#edf1f6' : '#08090d'
    }

    setButtonLabel(
      elements.themeButton,
      translate(theme === 'dark' ? 'enableLight' : 'enableDark'),
    )

    if (persist) {
      savePreference('synthspecter-theme', theme)
    }

    updateDiagnosticState()
  }

  /**
   * FR : Les animations d'entrée sont progressives et respectent le mouvement réduit.
   * EN: Entrance animations are progressive and respect reduced-motion settings.
   */
  function setupRevealObserver() {
    if (revealObserver) {
      revealObserver.disconnect()
    }

    const revealElements = document.querySelectorAll('.reveal')
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      revealElements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -40px', threshold: 0.08 },
    )

    revealElements.forEach((element) => revealObserver.observe(element))
  }

  /**
   * FR : La navigation indique la section actuellement visible.
   * EN: Navigation indicates the section currently in view.
   */
  function setupSectionObserver() {
    if (!('IntersectionObserver' in window)) {
      return
    }

    const sections = ['featured', 'archive', 'about']
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting)
        if (!visibleEntry) {
          return
        }

        elements.navigationLinks.forEach((link) => {
          link.classList.toggle(
            'is-active',
            link.getAttribute('href') === '#' + visibleEntry.target.id,
          )
        })
      },
      { rootMargin: '-30% 0px -60%', threshold: 0 },
    )

    sections.forEach((section) => sectionObserver.observe(section))
  }

  /**
   * FR : Expose uniquement un état de diagnostic non sensible pour la QA.
   * EN: Exposes only non-sensitive diagnostic state for QA.
   */
  function updateDiagnosticState() {
    window.__portfolioState = {
      ready: true,
      language,
      theme,
      filter: activeFilter,
      query: searchQuery,
      visibleProjects: elements.grid.children.length,
      featuredProject: featuredProjects[featureIndex].id,
      totalProjects: projects.length,
    }
  }

  elements.languageButton.addEventListener('click', () => {
    applyLanguage(language === 'fr' ? 'en' : 'fr')
  })

  elements.themeButton.addEventListener('click', () => {
    applyTheme(theme === 'dark' ? 'light' : 'dark')
  })

  elements.featurePrevious.addEventListener('click', () => changeFeature(-1))
  elements.featureNext.addEventListener('click', () => changeFeature(1))

  elements.featureStage.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      changeFeature(event.key === 'ArrowLeft' ? -1 : 1)
    }
  })

  elements.search.addEventListener('input', () => {
    searchQuery = elements.search.value
    renderProjects()
  })

  elements.filters.forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter
      elements.filters.forEach((filterButton) => {
        const isActive = filterButton === button
        filterButton.classList.toggle('is-active', isActive)
        filterButton.setAttribute('aria-pressed', String(isActive))
      })
      renderProjects()
    })
  })

  elements.currentYear.textContent = String(new Date().getFullYear())
  elements.projectTotal.textContent = String(projects.length)
  createFeatureTabs()
  applyLanguage(language, false)
  applyTheme(theme, false)
  setupSectionObserver()
  updateDiagnosticState()
})
