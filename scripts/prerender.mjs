import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { renderPage } from '../dist-ssr/entry-server.js'
import { profile, languagePath } from '../src/data/profile.js'
import { copy } from '../src/i18n/copy.js'
import { structuredData } from '../src/lib/seo.js'

const template = await readFile('dist/index.html', 'utf8')
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
for (const language of ['es', 'en']) {
  const { body, hydration } = renderPage(language)
  const metadata = `
    <title>${escape(copy[language].title)}</title>
    <meta name="description" content="${escape(copy[language].description)}" />
    <link rel="canonical" href="${profile.url + languagePath(language)}" />
    <link rel="alternate" hreflang="es" href="${profile.url}/" />
    <link rel="alternate" hreflang="en" href="${profile.url}/en/" />
    <link rel="alternate" hreflang="x-default" href="${profile.url}/" />
    <meta property="og:type" content="profile" />
    <meta property="og:title" content="${escape(copy[language].title)}" />
    <meta property="og:description" content="${escape(copy[language].description)}" />
    <meta property="og:url" content="${profile.url + languagePath(language)}" />
    <meta property="og:locale" content="${language === 'es' ? 'es_ES' : 'en_GB'}" />
    <meta property="og:image" content="${profile.url + profile.image}" />
    <meta property="og:image:width" content="577" />
    <meta property="og:image:height" content="433" />
    <meta property="og:image:alt" content="${profile.name}" />
    <meta name="twitter:card" content="summary" />
    <script id="profile-schema" type="application/ld+json">${JSON.stringify(structuredData(language)).replaceAll('<', '\\u003c')}</script>
    ${hydration}`
  const html = template.replace('lang="es"', `lang="${language}"`)
    .replace(/<title>.*?<\/title>/, '')
    .replace('<!--seo-->', metadata)
    .replace('<div id="root"></div>', `<div id="root" data-prerendered="true">${body}</div>`)
  const directory = language === 'es' ? 'dist' : 'dist/en'
  await mkdir(directory, { recursive: true })
  await writeFile(`${directory}/index.html`, html)
  console.log(`Prerendered ${languagePath(language)} (${Buffer.byteLength(html)} bytes)`)
}
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${profile.url}/sitemap.xml\n`)
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['es', 'en'].map((lang) => `<url><loc>${profile.url + languagePath(lang)}</loc><xhtml:link rel="alternate" hreflang="es" href="${profile.url}/"/><xhtml:link rel="alternate" hreflang="en" href="${profile.url}/en/"/></url>`).join('\n')}
</urlset>`)
