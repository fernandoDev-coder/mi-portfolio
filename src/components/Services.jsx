import { For } from 'solid-js'
import { freelanceHref } from '../data/freelance'
export default function Services(props) {
  return <section class="services section" id="services" tabindex="-1"><div class="wrap services-layout">
    <div class="services-intro"><h2>{props.t.services}</h2><p>{props.t.servicesIntro}</p><a class="button dark" href="#contact" onClick={props.onProposal}>{props.t.servicesCta}<span aria-hidden="true">↗</span></a><p class="freelance-note" id="freelance-services"><a href={freelanceHref}>{props.t.freelanceLink}</a><br />{props.t.freelanceNote}</p></div>
    <div class="service-list"><h3>{props.t.available}</h3><ul role="list"><For each={props.t.servicesAvailable}>{(service) => <li>{service}</li>}</For></ul><h3>{props.t.scoped}</h3><ul role="list"><For each={props.t.servicesScoped}>{(service) => <li>{service}</li>}</For></ul><p class="service-note">{props.t.servicesNote}</p></div>
  </div></section>
}
