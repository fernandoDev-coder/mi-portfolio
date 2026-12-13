import { For } from 'solid-js'
import { experience } from '../data/experience'
export default function Experience(props) {
  const data = () => experience[props.language]
  return <section class="experience section" id="experience" tabindex="-1"><div class="wrap">
    <div class="section-heading"><h2>{props.t.experience}</h2><p>{props.t.experienceIntro}</p></div>
    <article class="experience-main">
      <div class="experience-company"><p class="period">{data().period}</p><h3>Proceed Group</h3><p>{data().role}</p><span class="company-marker" aria-hidden="true" /></div>
      <div class="experience-details"><p class="experience-intro">{data().intro}</p><For each={data().groups}>{(group) => <div class="responsibility"><h4>{group.title}</h4><p>{group.text}</p></div>}</For></div>
    </article>
    <div class="experience-foundations"><article><h3>{data().previousTitle}</h3><p>{data().previous}</p></article><article id="education"><h3>{data().educationTitle}</h3><p>{data().education}</p></article></div>
  </div></section>
}
