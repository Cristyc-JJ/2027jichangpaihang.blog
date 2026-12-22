import fs from 'node:fs'
import path from 'node:path'

const HOST = '2027jichangpaihang.blog'
const KEY = '8c9f9f44d3574202b94b284b2c36e8cd'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`
const SITEMAP_PATH = path.join('docs', '.vitepress', 'dist', 'sitemap.xml')

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('sitemap.xml not found. Run npm run build first.')
  process.exit(1)
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8')
const urlList = [...new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim()))]

console.log(`Found ${urlList.length} unique URLs in sitemap.xml`)

// 1. Check live key file first
try {
  const keyResp = await fetch(KEY_LOCATION)
  const keyBody = (await keyResp.text()).trim()
  console.log(`Key verification: HTTP ${keyResp.status}, match=${keyBody === KEY}`)
  if (keyResp.status !== 200 || keyBody !== KEY) {
    console.warn('WARNING: Live key file is not yet deployed/matching. IndexNow may return 202/403 until Cloudflare Pages finishes deploying.')
  }
} catch (e) {
  console.warn(`WARNING: Could not fetch ${KEY_LOCATION}: ${e.message}`)
}

// 2. Submit batch to IndexNow API
const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList
}

const resp = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
})

const text = await resp.text()
console.log(`IndexNow response: HTTP ${resp.status} ${resp.statusText}`)
if (text) console.log('Body:', text)
if (!resp.ok && resp.status !== 202) {
  process.exitCode = 1
}
