import { For } from 'solid-js'
import { profile } from '../data/profile'
export default function Hero(props) {
  return <>
    <section id="hero" class="hero wrap" tabindex="-1">
      <div class="hero-copy">
        <p class="hero-role" lang="en">Software Developer <span>SAP & Enterprise Systems<br />Backend & Automation</span></p>
        <h1>Fernando<br />Lara Millán<span class="name-dot" aria-hidden="true">.</span></h1>
        <p class="hero-statement"><For each={props.t.heroLines}>{(line) => <span>{line}</span>}</For></p>
        <div class="hero-actions"><a class="button primary" href="#projects">{props.t.heroCta}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 3v17m-6-6 6 6 6-6" /></svg></a><a class="button secondary" href="#contact">{props.t.contactCta}</a></div>
      </div>
      <figure class="portrait">
        <div class="portrait-image"><img src={profile.image} width="577" height="433" alt={profile.name} fetchpriority="high" /></div>
        <figcaption><span>{props.t.location}</span><span>{props.t.current}</span></figcaption>
      </figure>
      <div class="hero-bottom"><p>{props.t.intro}</p><a href="#contact">{props.t.nav[4]}<span aria-hidden="true">↗</span></a></div>
    </section>
    <section class="about wrap" id="about" tabindex="-1"><h2>{props.t.about}</h2><p>{props.t.aboutText}</p></section>
  </>
}
