// Reuses an external Playwright runtime: no browser packages are shipped with the app.
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { createRequire } from 'node:module'

const runtime = process.env.WEBCRAFT_RUNTIME
if (!runtime) throw new Error('Set WEBCRAFT_RUNTIME to the existing isolated Playwright runtime.')
const { chromium, firefox, webkit } = await import(pathToFileURL(resolve(runtime, 'node_modules/playwright/index.mjs')))
const require = createRequire(pathToFileURL(resolve(runtime, 'package.json')))
const { AxeBuilder } = require('@axe-core/playwright')
const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:4173'
if (!['127.0.0.1', 'localhost'].includes(new URL(origin).hostname)) throw new Error('Loopback preview only.')
const output = resolve(process.env.EVIDENCE_DIR || '.local-evidence')
await mkdir(output, { recursive: true })
const results = []
const record = (browser, check, detail = '') => { results.push({ browser, check, status: 'PASS', detail }); console.log(`PASS ${browser}: ${check}`) }
const widths = [320, 360, 390, 768, 1024, 1440, 1920]

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  let browser
  try { browser = await engine.launch() } catch (error) { results.push({ browser: name, status: 'NOT RUN', check: 'launch', detail: error.message }); continue }
  try {
    const context = await browser.newContext({ reducedMotion: 'reduce', locale: 'es-ES' })
    const page = await context.newPage()
    const runtimeErrors = []
    page.on('pageerror', (error) => runtimeErrors.push(error.message))
    // Every contact POST is intercepted; no test can reach the real email transport.
    let responseMode = 'error', posts = 0
    await context.route('**/api/contact', async (route) => {
      assert.equal(route.request().method(), 'POST')
      posts++
      if (responseMode === 'network') return route.abort('failed')
      if (responseMode === 'slow') return // Leave pending until the client aborts.
      if (responseMode === 'success') {
        await new Promise((done) => setTimeout(done, 180))
        return route.fulfill({ status: 200, json: { ok: true } })
      }
      if (responseMode === 'false-success') return route.fulfill({ status: 200, body: '<html>Not an API response</html>', contentType: 'text/html' })
      return route.fulfill({ status: responseMode === 'rate' ? 429 : responseMode === 'unavailable' ? 503 : 502, json: { error: 'Synthetic failure' } })
    })
    for (const language of ['es', 'en']) {
      await context.clearCookies()
      await page.goto(`${origin}${language === 'en' ? '/en/' : '/'}`)
      await page.locator(`.language-switch a[lang="${language}"]`).click()
      await page.locator('fieldset:not([disabled])').waitFor()
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 })
        await page.evaluate(() => document.fonts.ready)
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${name}/${language}/${width}: horizontal overflow`)
        assert.equal(await page.locator('h1').count(), 1)
        assert.equal(await page.locator('#projects article').count(), 6)
        assert.ok(await page.locator('img').evaluateAll((images) => images.every((image) => image.complete && image.naturalWidth > 0)))
        if (name === 'chromium' && [390, 1440].includes(width)) {
          // A tall capture viewport renders every deferred section. Reflow tests
          // above and accessibility checks below retain the normal 900px height.
          await page.setViewportSize({ width, height: 15000 })
          await page.screenshot({ path: `${output}/${language}-${width}.png`, fullPage: true })
          await page.setViewportSize({ width, height: 900 })
        }
        if ([390, 1440].includes(width)) {
          const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
          assert.deepEqual(accessibility.violations.map((violation) => ({ id: violation.id, nodes: violation.nodes.map((node) => node.html) })), [])
          record(name, `axe-${language}-${width}`, `${accessibility.passes.length} passed rules; ${accessibility.incomplete.length} incomplete`)
        }
      }
      record(name, `responsive-${language}`, widths.join(', '))
      assert.equal(await page.locator('html').getAttribute('lang'), language)
      assert.ok((await page.locator('link[rel="canonical"]').getAttribute('href')).endsWith(language === 'en' ? '/en/' : '/'))
    }
    assert.deepEqual(runtimeErrors, [])
    record(name, 'hydration-and-runtime')
    await page.setViewportSize({ width: 390, height: 844 })
    await page.locator('.language-switch a[lang="es"]').click()
    await page.reload()
    assert.equal(await page.locator('html').getAttribute('lang'), 'es')
    await page.locator('.language-switch a[lang="en"]').click()
    await page.reload()
    assert.equal(await page.locator('html').getAttribute('lang'), 'en')
    await page.goto(`${origin}/`)
    assert.equal(await page.locator('html').getAttribute('lang'), 'en')
    record(name, 'language-persistence')

    await page.locator('.menu-toggle').click()
    assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'true')
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'false')
    assert.ok(await page.locator('.menu-toggle').evaluate((element) => element === document.activeElement))
    await page.locator('.menu-toggle').click()
    await page.locator('#main-nav a[href="#projects"]').click()
    assert.ok(page.url().endsWith('#projects'))
    assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'false')
    record(name, 'mobile-menu-escape-and-anchor')
    for (const href of await page.locator('a[href^="#"]').evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute('href')))])) {
      assert.equal(await page.locator(href).count(), 1, `Missing anchor ${href}`)
    }
    record(name, 'all-anchor-destinations')

    await page.locator('.services .button').click()
    assert.equal(await page.locator('[name="subject"]').inputValue(), 'Web project enquiry')
    await page.locator('button[type="submit"]').click()
    assert.ok(await page.locator('[name="name"]').evaluate((element) => element === document.activeElement))
    assert.equal(posts, 0)
    record(name, 'invalid-form-focus-no-request')
    const message = 'Synthetic test message. This must never be sent as a real email.'
    await page.locator('[name="name"]').fill('Synthetic Test')
    await page.locator('[name="email"]').fill('test@example.invalid')
    await page.locator('[name="message"]').fill(message)
    await page.locator('.language-switch a[lang="es"]').click()
    assert.equal(await page.locator('[name="message"]').inputValue(), message)
    assert.equal(await page.locator('[name="subject"]').inputValue(), 'Web project enquiry')
    record(name, 'language-switch-preserves-draft')
    for (const mode of ['error', 'false-success', 'rate', 'unavailable', 'network']) {
      responseMode = mode
      await page.locator('button[type="submit"]').click()
      await page.locator('fieldset:not([disabled])').waitFor()
      assert.equal(await page.locator('[name="message"]').inputValue(), message)
      assert.ok((await page.locator('.form-status').textContent()).length > 20)
      assert.equal(await page.locator('.form-status.is-success').count(), 0)
      record(name, `contact-${mode}-preserves-draft`)
    }
    if (name === 'chromium') {
      responseMode = 'slow'
      await page.clock.install()
      await page.locator('button[type="submit"]').click()
      await page.clock.runFor(16000)
      await page.locator('fieldset:not([disabled])').waitFor()
      assert.ok((await page.locator('.form-status').textContent()).includes('tiempo'))
      assert.equal(await page.locator('[name="message"]').inputValue(), message)
      record(name, 'contact-timeout-preserves-draft')
    }
    responseMode = 'success'
    const before = posts
    await page.locator('button[type="submit"]').click()
    await page.locator('form').evaluate((form) => form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })))
    await page.locator('.form-status.is-success').waitFor()
    assert.equal(posts, before + 1)
    assert.equal(await page.locator('[name="message"]').inputValue(), '')
    record(name, 'contact-acknowledgement-clears-draft-no-double-submit')
    assert.deepEqual(runtimeErrors, [])

    const blockedStorage = await browser.newContext({ reducedMotion: 'reduce' })
    await blockedStorage.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError') } }) })
    const blocked = await blockedStorage.newPage()
    const storageErrors = []
    blocked.on('pageerror', (error) => storageErrors.push(error.message))
    await blocked.goto(origin)
    await blocked.locator('.language-switch a[lang="en"]').click()
    assert.equal(await blocked.locator('html').getAttribute('lang'), 'en')
    assert.deepEqual(storageErrors, [])
    record(name, 'storage-blocked-language-still-works')
    await blockedStorage.close()

    const noJS = await browser.newContext({ javaScriptEnabled: false })
    const staticPage = await noJS.newPage()
    for (const route of ['/', '/en/']) {
      await staticPage.goto(origin + route)
      assert.equal(await staticPage.locator('#projects article').count(), 6)
      assert.ok((await staticPage.locator('main').textContent()).includes('Proceed Group'))
      assert.ok(await staticPage.locator('a[href^="mailto:"]').isVisible())
      assert.ok(await staticPage.locator('[name="name"]').isDisabled())
    }
    record(name, 'both-languages-readable-without-javascript')
    await noJS.close()

    const keyboardContext = await browser.newContext({ reducedMotion: 'reduce' })
    const keyboard = await keyboardContext.newPage()
    await keyboard.goto(origin)
    await keyboard.keyboard.press('Tab')
    if (await keyboard.locator('.skip-link').evaluate((element) => element === document.activeElement)) {
      await keyboard.keyboard.press('Enter')
      assert.ok(await keyboard.locator('#content').evaluate((element) => element === document.activeElement))
      record(name, 'keyboard-skip-link')
    } else results.push({ browser: name, check: 'keyboard-skip-link', status: 'NOT RUN', detail: 'Engine Tab preference did not include links. Requires calibrated native browser.' })
    assert.equal(await keyboard.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto')
    record(name, 'reduced-motion')
    // Sequential Tab must enter the deferred contact form without manually
    // focusing it. WebKit skips links by default but still traverses inputs.
    await keyboard.goto(origin)
    const visited = new Set()
    for (let step = 0; step < 45 && !visited.has('message'); step++) {
      await keyboard.keyboard.press('Tab')
      const field = await keyboard.evaluate(() => document.activeElement?.getAttribute('name'))
      if (field) visited.add(field)
    }
    for (const field of ['name', 'email', 'company', 'subject', 'message']) assert.ok(visited.has(field), `Tab did not reach deferred field ${field}`)
    record(name, 'sequential-keyboard-through-deferred-sections')
    await keyboard.setViewportSize({ width: 320, height: 900 })
    await keyboard.evaluate(() => { document.querySelector('.project-title').textContent = 'LongUnbrokenSyntheticText'.repeat(12) })
    assert.ok(await keyboard.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Long project title overflow')
    record(name, 'extreme-content')
    await keyboardContext.close()
    await context.close()
  } catch (error) {
    results.push({ browser: name, check: 'browser-suite', status: 'FAIL', detail: error.stack })
    console.error(name, error.message)
  } finally { await browser.close() }
}
await writeFile(`${output}/browser-results.json`, JSON.stringify(results, null, 2))
console.log(JSON.stringify({ pass: results.filter((r) => r.status === 'PASS').length, fail: results.filter((r) => r.status === 'FAIL').length, notRun: results.filter((r) => r.status === 'NOT RUN').length }))
if (results.some((r) => r.status === 'FAIL')) process.exitCode = 1
