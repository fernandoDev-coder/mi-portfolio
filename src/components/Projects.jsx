import { For, Show } from 'solid-js'
import { projects } from '../data/projects'
function ProjectText(props) {
  const content = () => props.project[props.language]
  return <div class="project-copy">
    <div class="project-meta"><span>{content().category}</span><span class="status">{content().status}</span></div>
    <h3 translate="no">{props.project.name}</h3><p class="project-title">{content().title}</p>
    <dl class="case-study"><div><dt>{props.t.problem}</dt><dd>{content().problem}</dd></div><div><dt>{props.t.solution}</dt><dd>{content().solution}</dd></div></dl>
    <Show when={props.project.technologies.length} fallback={<p class="project-pending">{content().pending}</p>}>
      <ul class="tags" role="list"><For each={props.project.technologies}>{(tag) => <li translate="no">{tag}</li>}</For></ul>
    </Show>
    <Show when={props.project.href}>
      <a class="project-link" href={props.project.href} rel="noreferrer">{props.project.private ? props.t.privateRepo : props.t.repository}<span class="sr-only"> — {props.project.name}</span><span aria-hidden="true">↗</span></a>
      <Show when={props.project.private}><p class="private-note">{props.t.privateNote}</p></Show>
    </Show>
  </div>
}
function ProjectDiagram(props) {
  const guard = () => props.project.id === 'webcraft'
  const steps = () => guard() ? props.t.workflowSteps : props.t.pipelineSteps
  return <figure class={`project-diagram ${guard() ? 'guard-diagram' : 'pipeline-diagram'}`}>
    <figcaption>{guard() ? props.t.workflow : props.t.pipeline}</figcaption>
    <Show when={guard()} fallback={<div class="waveform" aria-hidden="true"><For each={[20, 38, 63, 30, 78, 100, 54, 80, 42, 64, 90, 50, 26, 68, 96, 40, 60, 32, 80, 53, 22, 42, 66, 30]}>{(height) => <span style={{ height: `${height}%` }} />}</For></div>}>
      <div class="guard-symbol" aria-hidden="true"><span>W</span><span class="guard-corner" /><span class="guard-corner" /><span class="guard-corner" /><span class="guard-corner" /></div>
    </Show>
    <ol class="diagram-steps"><For each={steps()}>{(step) => <li>{step}</li>}</For></ol><p>{props.project[props.language].focus}</p>
  </figure>
}
export default function Projects(props) {
  return <section class="projects section wrap" id="projects" tabindex="-1">
    <div class="section-heading"><h2>{props.t.projects}</h2><p>{props.t.projectsIntro}</p></div>
    <div class="featured-projects"><For each={projects.filter((project) => project.featured)}>{(project) => <article class="featured-project" id={project.id}><ProjectText project={project} language={props.language} t={props.t} /><ProjectDiagram project={project} language={props.language} t={props.t} /></article>}</For></div>
    <div class="project-index"><For each={projects.filter((project) => !project.featured)}>{(project) => <article id={project.id}><ProjectText project={project} language={props.language} t={props.t} /></article>}</For></div>
  </section>
}
