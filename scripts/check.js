/**
 * FR : Contrôle statique autonome du portfolio et de son catalogue.
 * EN: Self-contained static validation for the portfolio and its catalog.
 */
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const { spawnSync } = require('node:child_process')

const ROOT = path.resolve(__dirname, '..')
const INDEX_PATH = path.join(ROOT, 'index.html')
const errors = []

function report(message) {
  errors.push(message)
}

/**
 * FR : Vérifie la syntaxe de tous les scripts avec le moteur Node installé.
 * EN: Checks every script's syntax with the installed Node engine.
 */
function checkJavaScriptSyntax() {
  const files = [
    'server.js',
    ...fs
      .readdirSync(path.join(ROOT, 'scripts'))
      .filter((file) => file.endsWith('.js'))
      .map((file) => path.join('scripts', file)),
  ]

  files.forEach((file) => {
    const result = spawnSync(process.execPath, ['--check', path.join(ROOT, file)], {
      encoding: 'utf8',
    })

    if (result.status !== 0) {
      report(file + ': ' + result.stderr.trim())
    }
  })
}

/**
 * FR : Contrôle les ressources réellement chargées par le document principal.
 * EN: Validates resources actually loaded by the main document.
 */
function checkHtmlResources() {
  const html = fs.readFileSync(INDEX_PATH, 'utf8')
  const resourcePatterns = [
    /<(?:script|img)\b[^>]*\bsrc="([^"]+)"/g,
    /<link\b[^>]*\bhref="([^"]+)"/g,
  ]

  resourcePatterns.forEach((pattern) => {
    for (const match of html.matchAll(pattern)) {
      const reference = match[1]
      if (reference.startsWith('http://') || reference.startsWith('https://')) {
        report('External page resource found: ' + reference)
        continue
      }

      const cleanReference = reference.split('?')[0]
      if (!fs.existsSync(path.join(ROOT, cleanReference))) {
        report('Missing local resource: ' + reference)
      }
    }
  })

  if (/<script[^>]+type=["']module["']/.test(html)) {
    report('index.html must remain compatible with direct file opening.')
  }
}

/**
 * FR : Charge un script de données dans un environnement isolé.
 * EN: Loads a data script inside an isolated environment.
 */
function loadWindowValue(file, property) {
  const source = fs.readFileSync(path.join(ROOT, file), 'utf8')
  const sandbox = { window: {} }
  vm.runInNewContext(source, sandbox)
  return sandbox.window[property]
}

/**
 * FR : Vérifie les quinze projets, leurs traductions et leurs images.
 * EN: Checks all fifteen projects, their translations and their images.
 */
function checkProjectCatalog() {
  const projects = loadWindowValue(
    path.join('scripts', 'projects.js'),
    'PORTFOLIO_PROJECTS',
  )

  if (!Array.isArray(projects) || projects.length !== 15) {
    report('The project catalog must contain exactly 15 projects.')
    return
  }

  const identifiers = new Set()

  projects.forEach((project, index) => {
    const label = 'Project ' + (index + 1)

    if (!project.id || identifiers.has(project.id)) {
      report(label + ' has a missing or duplicate id.')
    }
    identifiers.add(project.id)

    if (!project.name || !project.repository || !project.image) {
      report(label + ' is missing required metadata.')
    }

    if (!['game', 'tool', 'experience'].includes(project.category)) {
      report(label + ' has an invalid category.')
    }

    if (!project.description?.fr || !project.description?.en) {
      report(label + ' needs French and English descriptions.')
    }

    if (!Array.isArray(project.tags) || project.tags.length === 0) {
      report(label + ' needs at least one technology tag.')
    }

    const imagePath = path.join(ROOT, project.image || '')
    if (!fs.existsSync(imagePath)) {
      report(label + ' references a missing image: ' + project.image)
    } else if (fs.statSync(imagePath).size < 10000) {
      report(label + ' image appears unexpectedly small: ' + project.image)
    }

    if (!project.repository.startsWith('https://github.com/SynthSpecter/')) {
      report(label + ' does not point to the SynthSpecter GitHub profile.')
    }
  })

  const featuredProjects = projects.filter((project) =>
    Number.isInteger(project.featureRank),
  )
  if (featuredProjects.length !== 5) {
    report('Exactly five projects must appear in the featured selection.')
  }
}

/**
 * FR : Compare toutes les clés françaises et anglaises.
 * EN: Compares every French and English translation key.
 */
function checkTranslations() {
  const i18n = loadWindowValue(
    path.join('scripts', 'translations.js'),
    'PORTFOLIO_I18N',
  )

  if (!i18n?.dictionaries?.fr || !i18n?.dictionaries?.en) {
    report('French and English dictionaries are required.')
    return
  }

  const frenchKeys = Object.keys(i18n.dictionaries.fr).sort()
  const englishKeys = Object.keys(i18n.dictionaries.en).sort()

  if (JSON.stringify(frenchKeys) !== JSON.stringify(englishKeys)) {
    report('French and English translation keys do not match.')
  }
}

/**
 * FR : Garantit la présence de commentaires bilingues dans le code pédagogique.
 * EN: Ensures bilingual comments are present in educational source files.
 */
function checkBilingualComments() {
  const files = [
    'index.html',
    'server.js',
    'styles/style.css',
    'scripts/projects.js',
    'scripts/translations.js',
    'scripts/script.js',
  ]

  files.forEach((file) => {
    const source = fs.readFileSync(path.join(ROOT, file), 'utf8')
    if (!source.includes('FR :') || !source.includes('EN:')) {
      report(file + ' is missing bilingual comments.')
    }
  })
}

checkJavaScriptSyntax()
checkHtmlResources()
checkProjectCatalog()
checkTranslations()
checkBilingualComments()

if (errors.length > 0) {
  console.error('Validation failed:')
  errors.forEach((error) => console.error('- ' + error))
  process.exit(1)
}

console.log(
  'Validation passed: syntax, resources, catalog, translations and comments are valid.',
)

