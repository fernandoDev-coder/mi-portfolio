import { For, createSignal, onCleanup, onMount } from 'solid-js'
import { languagePath } from '../data/profile'
const anchors = ['projects', 'experience', 'skills', 'services', 'contact']
export default function Header(props) {
  const [open, setOpen] = createSignal(false)
  let menuButton
  onMount(() => {
    const media = window.matchMedia('(min-width: 760px)')
    const reset = () => setOpen(false)
    const escape = (event) => {
      if (event.key === 'Escape' && open()) { setOpen(false); menuButton?.focus() }
    }
    media.addEventListener('change', reset)
    window.addEventListener('keydown', escape)
    onCleanup(() => { media.removeEventListener('change', reset); window.removeEventListener('keydown', escape) })
  })
  const navigate = (event) => {
    if (!open()) return
    setOpen(false)
    document.querySelector(event.currentTarget.hash)?.focus({ preventScroll: true })
  }
  return (
    <header class="topbar">
      <div class="header-inner wrap">
        <a class="wordmark" href="#hero" aria-label="fl. Fernando Lara Millán"><span class="monogram" aria-hidden="true">fl.</span>{' '}<span>Fernando Lara</span></a>
        <button ref={menuButton} class="menu-toggle" type="button" aria-expanded={open()} aria-controls="main-nav" onClick={() => setOpen(!open())}>{open() ? props.t.close : props.t.menu}<span aria-hidden="true">{open() ? '−' : '+'}</span></button>
        <nav id="main-nav" classList={{ 'is-open': open() }} aria-label={props.t.navLabel}>
          <For each={anchors}>{(anchor, index) => <a href={`#${anchor}`} onClick={navigate}>{props.t.nav[index()]}</a>}</For>
        </nav>
        <div class="language-switch" role="group" aria-label="Idioma / Language">
          <For each={['es', 'en']}>{(lang) => <a href={languagePath(lang)} lang={lang} hreflang={lang} aria-label={lang === 'es' ? 'ES — Español' : 'EN — English'} aria-current={props.language === lang ? 'true' : undefined}
            onClick={(event) => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
              event.preventDefault(); props.onLanguage(lang)
            }}>{lang.toUpperCase()}</a>}</For>
        </div>
      </div>
    </header>
  )
}
