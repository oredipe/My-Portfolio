// Runs after `vite build`. Writes a copy of index.html for every page with that page's own
// title, description and share tags, so search engines and link previews see the right text
// before any JavaScript runs. Also writes sitemap.xml.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import { SITE_URL, pages } from '../src/seo.js'
import { seniorEnded } from '../src/portfolio/experience.js'

// Compile the same route components for the build only. Never ship the server bundle.
const temp = fs.mkdtempSync(path.resolve('.prerender-'))
const snapshots = new Map()
try {
  await build({
    logLevel: 'warn',
    build: { ssr: 'scripts/render.jsx', outDir: temp, manifest: false, copyPublicDir: false },
  })
  const { render } = await import(pathToFileURL(path.join(temp, 'render.js')))
  for (const route of ['/', '/projects', '/projects/onehealthng']) {
    snapshots.set(route, await render(route))
  }
} finally {
  fs.rmSync(temp, { recursive: true, force: true })
}

const dist = path.resolve('dist')
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const routes = pages
const robots = path.join(dist, 'robots.txt')
fs.writeFileSync(robots, fs.readFileSync(robots, 'utf8').replace(/^Sitemap: .*$/m, 'Sitemap: ' + SITE_URL + '/sitemap.xml'))

// Resolve each lazy route's static imports, without pulling in other routes.
const manifestPath = path.join(dist, '.vite/manifest.json')
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
fs.unlinkSync(manifestPath) // Build metadata only.
const assets = fs.readdirSync(path.join(dist, 'assets'))
const routeChunks = {
  '/projects': 'Work', '/resume': 'Resume', '/contact': 'Contact', '/about': 'Identity',
  '/projects/onehealthng': 'OneHealth', '/projects/casha-business': 'Casha',
  '/projects/reelcruit': 'ProjectStory', '/projects/iwello': 'ProjectStory',
  '/projects/doova': 'Product', '/projects/pendoya': 'Product',
}
function routeHints(route) {
  const name = routeChunks[route] || (route.startsWith('/projects/') && 'ShortStudy')
  const entry = Object.values(manifest).find(chunk => chunk.isDynamicEntry && chunk.name === name)
  const visited = new Set()
  const links = new Set()
  function visit(chunk) {
    if (!chunk || visited.has(chunk) || chunk.isEntry) return
    visited.add(chunk)
    if (!html.includes(chunk.file)) links.add(`<link rel="modulepreload" href="/${chunk.file}" />`)
    // Static markup needs its route styles before the first paint.
    const style = snapshots.has(route) ? 'rel="stylesheet"' : 'rel="preload" as="style"'
    for (const file of chunk.css || []) links.add(`<link ${style} crossorigin href="/${file}" />`)
    for (const key of chunk.imports || []) visit(manifest[key])
  }
  visit(entry)
  // Match the small device source on mobile. React already emits matching responsive preloads for snapshots.
  const covers = { '/projects/zygomed': 'zygomed-web', '/projects/sociall-ai': 'sociall-web' }
  const cover = covers[route]
  const mobile = cover && assets.find(file => file.startsWith(cover + '-') && file.endsWith('.webp'))
  if (mobile) links.add(`<link rel="preload" as="image" href="/assets/${mobile}" media="(max-width: 520px) and (max-resolution: 2dppx)" />`)
  return [...links].join('\n    ')
}

// Load the editorial fonts with the opening headings.
const heroFonts = route => assets
  .filter(name => /^(instrument-serif-latin-400-normal|newsreader-latin-wght-normal)-.+\.woff2$/.test(name))
  .filter(name => !name.startsWith('newsreader-') || route !== '/projects' && route !== '/projects/onehealthng')
  .map(name => `<link rel="preload" href="/assets/${name}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ')

for (const [route, m] of Object.entries(routes)) {
  const url = SITE_URL + (route === '/' ? '/' : route)
  const image = SITE_URL + (m.image || '/og-image.png')
  let out = html
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(m.description)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(m.title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(m.description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:image" content=")[^"]*/, `$1${image}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(m.title)}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${esc(m.description)}`)
    .replace(/(<meta name="twitter:image" content=")[^"]*/, `$1${image}`)
  if (snapshots.has(route)) {
    const stamp = `${new Date().getFullYear()}-${seniorEnded}`
    out = out.replace('<div id="root"></div>', () =>
      `<div id="root" data-snapshot="${stamp}">${snapshots.get(route)}</div>`)
  }
  out = out.replace('</head>', routeHints(route) + '\n  </head>')
  if (route === '/' || route === '/projects' || route.startsWith('/projects/')) {
    out = out.replace('</head>', heroFonts(route) + '\n  </head>')
  }
  if (route === '/') {
    fs.writeFileSync(path.join(dist, 'index.html'), out)
  } else {
    fs.mkdirSync(path.join(dist, route), { recursive: true })
    fs.writeFileSync(path.join(dist, route, 'index.html'), out)
  }
}

// A real 404 page: unknown addresses get a "not found" status instead of a copy of the homepage.
const notFound = html
  .replace(/<title>[^<]*<\/title>/, '<title>Page not found | Olanrewaju Oredipe</title>')
  .replace(/\s*<link rel="canonical"[^>]*>/, '')
  .replace('<meta name="author"', '<meta name="robots" content="noindex" />\n    <meta name="author"')
fs.writeFileSync(path.join(dist, '404.html'), notFound)

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(routes)
  .map((r) => `  <url><loc>${SITE_URL}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')}
</urlset>
`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
console.log(`Prerendered ${Object.keys(routes).length} pages and wrote sitemap.xml`)
