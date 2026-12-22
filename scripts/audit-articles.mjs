import fs from 'node:fs'
import path from 'node:path'

const dir = path.join('docs', 'articles')
const files = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith('.md') && f !== 'index.md')
  .sort()

export function effectiveHanCount(raw) {
  let s = raw.replace(/^---[\s\S]*?---/, '') // frontmatter
  s = s.replace(/```[\s\S]*?```/g, '') // fenced code blocks
  s = s.replace(/`[^`]*`/g, '') // inline code
  s = s.replace(/^\s*\|.*\|\s*$/gm, '') // pure table rows
  s = s.replace(/https?:\/\/\S+/g, '') // raw URLs
  s = s.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // keep anchor text
  const han = s.match(/[\u4e00-\u9fff]/g)
  return han ? han.length : 0
}

let totalHan = 0
let under5000 = 0
let h1Issues = []
let lowInternalLinks = []
const rows = []

for (const f of files) {
  const raw = fs.readFileSync(path.join(dir, f), 'utf8')
  const han = effectiveHanCount(raw)
  const h1Count = (raw.replace(/```[\s\S]*?```/g, '').match(/^#\s+/gm) || []).length
  const internalLinks = (raw.match(/\]\(\/[^)]+\)/g) || []).length
  totalHan += han
  if (han < 5000) under5000++
  if (h1Count !== 1) h1Issues.push({ file: f, h1Count })
  if (internalLinks < 2) lowInternalLinks.push({ file: f, internalLinks })
  rows.push({ file: f, han, h1Count, internalLinks })
}

console.log(
  JSON.stringify(
    {
      totalArticles: files.length,
      totalEffectiveHan: totalHan,
      avgEffectiveHan: files.length ? Math.round(totalHan / files.length) : 0,
      meets5000Count: files.length - under5000,
      under5000Count: under5000,
      h1Issues,
      lowInternalLinksCount: lowInternalLinks.length,
      lowInternalLinks: lowInternalLinks.slice(0, 15),
      articles: rows
    },
    null,
    2
  )
)
