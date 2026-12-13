import { For } from 'solid-js'
import { skills } from '../data/skills'
export default function Skills(props) {
  return <section class="skills section wrap" id="skills" tabindex="-1">
    <div class="section-heading"><h2>{props.t.skills}</h2><p>{props.t.skillsIntro}</p></div>
    <div class="skill-index"><For each={skills}>{(group) => <article class="skill-row"><div><h3>{group[props.language][0]}</h3><p>{group[props.language][1]}</p></div><ul class="skill-items" role="list"><For each={group.items}>{(item) => <li>{typeof item === 'string' ? item : item[props.language]}</li>}</For></ul></article>}</For></div>
  </section>
}
