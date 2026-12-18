// Add a consistent, verifiable accreditation statement to generated pages.
// Keep the dynamic seal out until authorized embed code is available from BBB.
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import assert from 'node:assert/strict'

const { profile, locales } = JSON.parse(await readFile('src/content/bbb-accreditation.json', 'utf8'))
const origin = 'https://collisionexperts.us'
const sitemap = await readFile('dist/sitemap.xml', 'utf8')
const paths = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname))]
const targets = new Set(['about-us', 'independent-car-appraisal', 'total-loss', 'appraisal-clause'])
const escape = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const link = (label, marker = '') => '<a ' + marker + ' href="' + escape(profile) + '" target="_blank" rel="noopener noreferrer">' + escape(label) + '</a>'
const businessId = origin + '/#business'
let updated = 0

for (const path of paths) {
 const file = join('dist', path.slice(1), 'index.html')
 const original = await readFile(file, 'utf8')
 let html = original
 const parts = path.split('/').filter(Boolean)
 const lang = ['ru', 'uk', 'es'].includes(parts[0]) ? parts.shift() : 'en'
 const copy = locales[lang]
 const isHomepage = parts.length === 0

 // React pages already include the matching markup to avoid hydration mismatch.
 if (!isHomepage && !html.includes('data-bbb-profile=') && /<footer\b/i.test(html)) {
  html = html.replace(/<\/footer>/i, '<p style="margin:12px 0;font-size:14px">' + link(copy.title, 'data-bbb-profile="true"') + '</p></footer>')
 }
 if (parts.length === 1 && targets.has(parts[0]) && !html.includes('id="bbb-accreditation"')) {
  const block = '<aside id="bbb-accreditation" aria-labelledby="bbb-accreditation-title" style="margin:24px 0;padding:16px;border:1px solid #d1d5db;border-radius:12px;background:#fff;color:#1f2937"><h2 id="bbb-accreditation-title" style="font-size:18px;margin:0 0 6px;color:#1554d1">' + escape(copy.title) + '</h2><p style="margin:0 0 8px">' + escape(copy.announcement) + '</p><p style="margin:0">' + link(copy.link, 'style="color:#1554d1;text-decoration:underline"') + '</p></aside>'
  assert(html.includes('</main>'), 'Missing main on BBB target: ' + path)
  html = html.replace('</main>', block + '</main>')
 }
 // Add the verified profile to existing full business entities, not bare references.
 html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (tag, raw) => {
  const data = JSON.parse(raw)
  const nodes = data['@graph'] || [data]
  let changed = false
  for (const node of nodes) {
   if (node['@id'] !== businessId || !node['@type'] || !node.name) continue
   const types = [].concat(node['@type'])
   if (!types.some(type => ['AutoRepair', 'LocalBusiness', 'Organization'].includes(type))) continue
   const existing = node.sameAs ? [].concat(node.sameAs) : []
   if (!existing.includes(profile)) {
    node.sameAs = [...existing, profile]
    changed = true
   }
  }
  return changed ? '<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script>' : tag
 })
 if (isHomepage || (parts.length === 1 && targets.has(parts[0]))) {
  assert.equal((html.match(/id="bbb-accreditation"/g) || []).length, 1, 'BBB block missing or duplicated: ' + path)
  assert(html.includes(isHomepage ? copy.title : copy.announcement), 'BBB translated accreditation missing: ' + path)
  assert(html.includes('href="' + profile + '"'), 'BBB public verification link missing: ' + path)
 }
 if (html !== original) {
  await writeFile(file, html)
  updated++
 }
}

for (const name of ['llms.txt', 'llms-full.txt']) {
 const file = join('dist', name)
 const contents = await readFile(file, 'utf8')
 const line = '\n## Business accreditation\n' + locales.en.announcement + '\n- [Verify BBB business profile](' + profile + ')\n'
 if (!contents.includes(locales.en.announcement)) await writeFile(file, contents + line)
}
console.log('Verified BBB accreditation blocks; updated ' + updated + ' generated pages.')
