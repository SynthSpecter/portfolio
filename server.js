/**
 * FR : Serveur statique minimal pour prévisualiser le portfolio localement.
 * EN: Minimal static server for previewing the portfolio locally.
 */
const http = require('node:http')
const path = require('node:path')
const fs = require('node:fs/promises')

const ROOT = __dirname
const PORT = Number(process.env.PORT) || 4173

// FR : Les types MIME couvrent toutes les ressources utilisées par la vitrine.
// EN: MIME types cover every resource used by the showcase.
const MIME_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
}

/**
 * FR : Résout l'URL demandée sans permettre de sortir du dossier du projet.
 * EN: Resolves the requested URL without allowing access outside the project folder.
 */
function resolveRequestPath(requestUrl) {
  try {
    const pathname = decodeURIComponent(
      new URL(requestUrl, 'http://localhost').pathname,
    )
    const requestedPath = pathname === '/' ? '/index.html' : pathname
    const absolutePath = path.resolve(ROOT, '.' + requestedPath)
    const relativePath = path.relative(ROOT, absolutePath)

    if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
      return null
    }

    return absolutePath
  } catch {
    return null
  }
}

// FR : Chaque réponse désactive le cache pour rendre les itérations immédiates.
// EN: Every response disables caching to make iterations immediate.
const server = http.createServer(async (request, response) => {
  const filePath = resolveRequestPath(request.url || '/')

  if (!filePath) {
    response.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' })
    response.end('Forbidden')
    return
  }

  try {
    const content = await fs.readFile(filePath)
    const contentType =
      MIME_TYPES[path.extname(filePath).toLowerCase()] ||
      'application/octet-stream'

    response.writeHead(200, {
      'Cache-Control': 'no-store',
      'Content-Type': contentType,
    })
    response.end(content)
  } catch (error) {
    const status = error.code === 'ENOENT' ? 404 : 500
    response.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' })
    response.end(status === 404 ? 'Not found' : 'Internal server error')
  }
})

server.listen(PORT, '127.0.0.1', () => {
  console.log('Signal Archive is running at http://127.0.0.1:' + PORT)
})

