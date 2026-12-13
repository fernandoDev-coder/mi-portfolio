import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../api/contact.js'
import health from '../api/health.js'
import { validatePayload, escapeHtml } from '../api/_lib/contact.js'
import { validateForm } from '../src/lib/contact.js'

const valid = () => ({ name: 'Synthetic Test', email: 'test@example.invalid', company: '', subject: 'Synthetic enquiry', message: 'A synthetic message long enough to validate the contact flow.', website: '', startedAt: Date.now() - 5000 })
const response = () => ({ statusCode: 0, headers: {}, setHeader(k, v) { this.headers[k] = v }, status(code) { this.statusCode = code; return this }, json(body) { this.body = body; return this } })
let counter = 0
const request = (body = valid(), method = 'POST') => ({ method, body, headers: {}, socket: { remoteAddress: `synthetic-${counter++}` } })

test('validation accepts the documented form and rejects malformed/oversized input', () => {
  assert.deepEqual(validateForm(valid()), {})
  assert.deepEqual(validatePayload(valid()).errors, [])
  for (const body of [null, [], 42, 'invalid']) assert.ok(validatePayload(body).errors.length)
  for (const [field, value] of [['name', ''], ['email', 'not-an-email'], ['email', 'a'.repeat(250) + '@x.test'], ['company', 'x'.repeat(101)], ['subject', 'x'.repeat(121)], ['message', 'too short'], ['message', 'x'.repeat(5001)]]) {
    assert.ok(validateForm({ ...valid(), [field]: value })[field], field)
    assert.ok(validatePayload({ ...valid(), [field]: value }).errors.length, field)
  }
  assert.ok(validatePayload({ ...valid(), website: 'bot.example' }).errors.length)
  assert.ok(validatePayload({ ...valid(), startedAt: Date.now() }).errors.length)
  assert.ok(validatePayload({ ...valid(), startedAt: 'bad' }).errors.length)
})

test('HTML content is escaped before it reaches email markup', () => {
  assert.equal(escapeHtml('<script>"&\'</script>'), '&lt;script&gt;&quot;&amp;&#39;&lt;/script&gt;')
})

test('API and health contracts with a strictly mocked email transport', async (t) => {
  let calls = 0, sent
  t.mock.method(globalThis, 'fetch', async (_url, init) => { calls++; sent = JSON.parse(init.body); return { ok: true } })
  const keys = ['RESEND_API_KEY', 'CONTACT_TO_EMAIL', 'CONTACT_FROM_EMAIL']
  const original = Object.fromEntries(keys.map((key) => [key, process.env[key]]))
  t.after(() => { for (const key of keys) { if (original[key] === undefined) delete process.env[key]; else process.env[key] = original[key] } })
  for (const key of keys) delete process.env[key]
  let res = response()
  await handler(request(valid(), 'GET'), res)
  assert.equal(res.statusCode, 405); assert.equal(res.headers.Allow, 'POST')
  res = response(); await handler(request({}), res); assert.equal(res.statusCode, 400)
  res = response(); await handler(request(), res); assert.equal(res.statusCode, 500); assert.equal(calls, 0)
  process.env.RESEND_API_KEY = 'synthetic-only'
  process.env.CONTACT_TO_EMAIL = 'recipient@example.invalid'
  process.env.CONTACT_FROM_EMAIL = 'sender@example.invalid'
  res = response(); await handler(request({ ...valid(), name: '<img src=x onerror=alert(1)>' }), res)
  assert.equal(res.statusCode, 200); assert.equal(res.body.ok, true); assert.equal(calls, 1)
  assert.ok(sent.html.includes('&lt;img')); assert.ok(!sent.html.includes('<img'))
  t.mock.method(globalThis, 'fetch', async () => ({ ok: false }))
  res = response(); await handler(request(), res); assert.equal(res.statusCode, 502); assert.ok(!('detail' in res.body))
  t.mock.method(globalThis, 'fetch', async () => { throw new Error('PRIVATE_PROVIDER_DETAIL') })
  res = response(); await handler(request(), res); assert.equal(res.statusCode, 502); assert.ok(!JSON.stringify(res.body).includes('PRIVATE_PROVIDER_DETAIL'))
  const limited = request({})
  for (let attempt = 0; attempt < 6; attempt++) { res = response(); await handler(limited, res) }
  assert.equal(res.statusCode, 429)
  res = response(); health({}, res); assert.deepEqual(res.body, { ok: true }); assert.equal(res.statusCode, 200)
})
