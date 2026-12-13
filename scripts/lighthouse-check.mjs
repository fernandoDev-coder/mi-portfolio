import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { mkdir, writeFile } from 'node:fs/promises'
const runtime = process.env.WEBCRAFT_RUNTIME
if (!runtime) throw new Error('WEBCRAFT_RUNTIME must point to the existing isolated audit runtime.')
const require = createRequire(pathToFileURL(resolve(runtime, 'package.json')))
const lighthouse = (await import(pathToFileURL(require.resolve('lighthouse')))).default
const launcher = require('chrome-launcher')
const { chromium } = require('playwright')
const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:4173'
if (!['127.0.0.1', 'localhost'].includes(new URL(origin).hostname)) throw new Error('Loopback only.')
const output = resolve(process.env.EVIDENCE_DIR || '.local-evidence')
await mkdir(output, { recursive: true })
for (const formFactor of ['mobile', 'desktop']) {
  const chrome = await launcher.launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new', '--disable-background-networking'] })
  try {
    const result = await lighthouse(origin, { port: chrome.port, logLevel: 'error', output: ['html', 'json'], onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] }, {
      extends: 'lighthouse:default', settings: { formFactor, screenEmulation: { mobile: formFactor === 'mobile', width: formFactor === 'mobile' ? 390 : 1440, height: formFactor === 'mobile' ? 844 : 900, deviceScaleFactor: 1, disabled: false }, ...(formFactor === 'desktop' ? { throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 } } : {}) },
    })
    await writeFile(`${output}/lighthouse-${formFactor}.html`, result.report[0])
    await writeFile(`${output}/lighthouse-${formFactor}.json`, result.report[1])
    console.log(JSON.stringify({ formFactor, scores: Object.fromEntries(Object.entries(result.lhr.categories).map(([key, value]) => [key, Math.round(value.score * 100)])), lcp: result.lhr.audits['largest-contentful-paint'].numericValue, tbt: result.lhr.audits['total-blocking-time'].numericValue, cls: result.lhr.audits['cumulative-layout-shift'].numericValue }))
  } finally { await chrome.kill() }
}
