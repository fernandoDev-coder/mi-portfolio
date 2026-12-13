import { createSignal } from 'solid-js'
import { copy } from './i18n/copy'
import { profile } from './data/profile'
import { freelanceHref } from './data/freelance'
import { useLanguage } from './lib/language'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Services from './components/Services'
import Contact from './components/Contact'
import './App.css'

export default function App(props) {
  const { language, changeLanguage } = useLanguage(props.initialLanguage || 'es')
  const t = () => copy[language()]
  const [proposal, setProposal] = createSignal(0)
  return (
    <>
      <a class="skip-link" href="#content">{t().skip}</a>
      <Header t={t()} language={language()} onLanguage={changeLanguage} />
      <main id="content" tabindex="-1">
        <Hero t={t()} />
        <Projects t={t()} language={language()} />
        <Experience t={t()} language={language()} />
        <Skills t={t()} language={language()} />
        <Services t={t()} onProposal={() => setProposal((value) => value + 1)} />
        <Contact t={t()} proposal={proposal()} />
      </main>
      <footer class="site-footer wrap">
        <a class="footer-name" href="#hero" aria-label={`${profile.name} — ${t().top}`}>{profile.name}</a>
        <p>{t().footer}</p><a href={freelanceHref}>{t().freelanceLink}</a><a href={profile.github} rel="noreferrer">GitHub</a>
      </footer>
    </>
  )
}
