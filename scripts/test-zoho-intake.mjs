import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import vm from 'node:vm'

const source = await readFile(new URL('../public/zoho-intake.js', import.meta.url), 'utf8')
const calls = []
const location = { origin: 'https://collisionexperts.us', pathname: '/es/estimate-review/', search: '?utm_source=ads&secret=private' }
const context = {
  window: {}, location, URLSearchParams,
  fetch: async (url, options) => calls.push({ url, options })
}
vm.runInNewContext(source, context)
const send = context.window.ceWebsiteLead
const lead = { name: 'Test Example', phone: '5550100', email: 'test@example.invalid', message: 'Test', service: 'collision-estimates', attachment: 'private', captcha: 'private' }
for (const [language, label] of Object.entries({ 'es-US': 'Spanish', ru: 'Russian', uk: 'Ukrainian', en: 'English' })) {
  send({ ...lead, language })
  const { url, options } = calls.at(-1)
  assert.equal(url, 'https://crm.zoho.com/crm/WebToLeadForm')
  assert.equal(options.method, 'POST')
  const fields = options.body
  assert.equal(fields.get('LEADCF3'), label)
  assert.equal(fields.get('LEADCF4'), 'Estimate Only')
  assert.equal(fields.get('LEADCF5'), 'New Lead')
  assert.equal(fields.get('Last Name'), lead.name)
  assert.equal(fields.get('Phone'), lead.phone)
  assert.equal(fields.get('Email'), lead.email)
  assert.match(fields.get('Description'), /utm_source: ads/)
  assert.ok(!fields.toString().includes('private'))
  assert.ok(fields.get('xnQsjsdp') && fields.get('xmIwtLD'))
}
send({ ...lead, language: 'en', name: ' ' })
assert.equal(calls.length, 4)
send({ ...lead, language: 'en', service: '', phone: undefined })
assert.equal(calls.at(-1).options.body.get('Phone'), '')
assert.equal(calls.at(-1).options.body.get('LEADCF4'), 'Other')
location.origin = 'http://localhost:5173'
send({ ...lead, language: 'en' })
assert.equal(calls.length, 5)
location.origin = 'https://collisionexperts.us'
context.fetch = () => { throw Error('Offline') }
assert.doesNotThrow(() => send({ ...lead, language: 'en' }))
