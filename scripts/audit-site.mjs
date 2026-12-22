import fs from 'node:fs'
import path from 'node:path'

const DIST = path.join('docs', '.vitepress', 'dist')
const SITE_URL = 'https://2027jichangpaihang.blog'

function walkHtml(dir) {
  const results = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === 'assets') continue
      results.push(...walkHtml(full))
    } else if (entry.name.endsWith('.html')) {
      results.push(full)
    }
  }
  return results
}

function routeExists(href) {
  const clean = href.split('#')[0].split('?')[0]
  if (!clean || clean === '/') return fs.existsSync(path.join(DIST, 'index.html'))
  const rel = clean.replace(/^\//, '').replace(/\/$/, '')
  return (
    fs.existsSync(path.join(DIST, `${rel}.html`)) ||
    fs.existsSync(path.join(DIST, rel, 'index.html')) ||
    fs.existsSync(path.join(DIST, rel))
  )
}

if (!fs.existsSync(DIST)) {
  console.error('ERROR: dist directory not found. Run npm run build first.')
  process.exit(1)
}

const htmlFiles = walkHtml(DIST)
const titles = new Map()
const missingTitle = []
const missingDesc = []
const missingCanonical = []
const badCanonical = []
const brokenInternalLinks = []
const brokenImages = []
const jsonLdErrors = []

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/')
  const html = fs.readFileSync(file, 'utf8')
  const is404 = rel === '404.html'

  const tMatch = html.match(/<title>(.*?)<\/title>/is)
  const title = tMatch ? tMatch[1].trim() : ''
  if (!title) {
    missingTitle.push(rel)
  } else if (!is404) {
    if (!titles.has(title)) titles.set(title, [])
    titles.get(title).push(rel)
  }

  const dMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)
  if (!is404 && (!dMatch || !dMatch[1].trim())) missingDesc.push(rel)

  const cMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)
  if (!is404) {
    if (!cMatch) missingCanonical.push(rel)
    else if (!cMatch[1].startsWith(SITE_URL)) badCanonical.push({ rel, canonical: cMatch[1] })
  }

  // JSON-LD syntax check
  for (const m of html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gis)) {
    try {
      JSON.parse(m[1])
    } catch (e) {
      jsonLdErrors.push({ rel, error: e.message })
    }
  }

  // Internal link check
  for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
    const href = m[1]
    if (href.startsWith('//') || href.startsWith('/assets/') || href.startsWith('/favicon')) continue
    if (!routeExists(href)) brokenInternalLinks.push({ rel, href })
  }

  // Local image check
  for (const m of html.matchAll(/src="(\/images\/[^"]*)"/g)) {
    const src = m[1]
    const disk = path.join(DIST, src.replace(/^\//, ''))
    if (!fs.existsSync(disk)) brokenImages.push({ rel, src })
  }
}

const dupTitles = [...titles.entries()].filter(([, pages]) => pages.length > 1)
const sitemapExists = fs.existsSync(path.join(DIST, 'sitemap.xml'))
const sitemapUrls = sitemapExists
  ? (fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8').match(/<loc>/g) || []).length
  : 0
const robotsExists = fs.existsSync(path.join(DIST, 'robots.txt'))
const pagefindExists = fs.existsSync(path.join(DIST, 'pagefind', 'pagefind.js'))

const report = {
  totalHtmlPages: htmlFiles.length,
  sitemapExists,
  sitemapUrls,
  robotsExists,
  pagefindIndexed: pagefindExists,
  missingTitleCount: missingTitle.length,
  duplicateTitleCount: dupTitles.length,
  duplicateTitles: dupTitles,
  missingDescCount: missingDesc.length,
  missingCanonicalCount: missingCanonical.length,
  badCanonicalCount: badCanonical.length,
  jsonLdErrorsCount: jsonLdErrors.length,
  brokenInternalLinksCount: brokenInternalLinks.length,
  brokenInternalLinks: brokenInternalLinks.slice(0, 20),
  brokenImagesCount: brokenImages.length,
  brokenImages: brokenImages.slice(0, 20)
}

console.log(JSON.stringify(report, null, 2))
if (
  missingTitle.length ||
  dupTitles.length ||
  missingCanonical.length ||
  badCanonical.length ||
  jsonLdErrors.length ||
  brokenInternalLinks.length ||
  brokenImages.length
) {
  process.exitCode = 1
}
