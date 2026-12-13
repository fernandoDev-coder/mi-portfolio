import { createEffect, createSignal, onCleanup, onMount } from 'solid-js'
import { copy } from '../i18n/copy'
import { languagePath, profile } from '../data/profile'
import { structuredData } from './seo'
const storageKey = 'portfolio-language'
const valid = (value) => value === 'es' || value === 'en'

export function useLanguage(initialLanguage) {
  const [language, setLanguage] = createSignal(initialLanguage)
  const [mounted, setMounted] = createSignal(false)
  const changeLanguage = (next, replace = false) => {
    if (!valid(next)) return
    setLanguage(next)
    if (window.location.pathname !== languagePath(next)) {
      window.history[replace ? 'replaceState' : 'pushState']({}, '', `${languagePath(next)}${window.location.hash}`)
    }
  }
  onMount(() => {
    // Explicit /en/ URLs win; the home URL restores a valid saved preference.
    let preferred
    try { preferred = window.localStorage.getItem(storageKey) } catch { /* Optional storage. */ }
    if (window.location.pathname === '/' && valid(preferred)) changeLanguage(preferred, true)
    const onHistory = () => setLanguage(window.location.pathname.startsWith('/en') ? 'en' : 'es')
    window.addEventListener('popstate', onHistory)
    onCleanup(() => window.removeEventListener('popstate', onHistory))
    setMounted(true)
  })
  createEffect(() => {
    if (!mounted()) return
    const lang = language()
    try { window.localStorage.setItem(storageKey, lang) } catch { /* Works in memory. */ }
    document.documentElement.lang = lang
    document.title = copy[lang].title
    for (const [selector, value] of [
      ['meta[name="description"]', copy[lang].description],
      ['meta[property="og:title"]', copy[lang].title],
      ['meta[property="og:description"]', copy[lang].description],
      ['meta[property="og:url"]', profile.url + languagePath(lang)],
      ['meta[property="og:locale"]', lang === 'es' ? 'es_ES' : 'en_GB'],
    ]) document.querySelector(selector)?.setAttribute('content', value)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', profile.url + languagePath(lang))
    const schema = document.querySelector('#profile-schema')
    if (schema) schema.textContent = JSON.stringify(structuredData(lang))
  })
  return { language, changeLanguage }
}
