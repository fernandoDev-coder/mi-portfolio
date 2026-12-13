import test from 'node:test'
import assert from 'node:assert/strict'
import { copy } from '../src/i18n/copy.js'
import { projects } from '../src/data/projects.js'
import { experience } from '../src/data/experience.js'
import { structuredData } from '../src/lib/seo.js'
const shape = (value) => Array.isArray(value) ? value.map(shape) : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([key, child]) => [key, shape(child)])) : typeof value
test('both languages cover the same UI, experience and case-study content', () => {
  assert.deepEqual(shape(copy.es), shape(copy.en))
  assert.deepEqual(shape(experience.es), shape(experience.en))
  assert.equal(projects.length, 6)
  for (const project of projects) assert.deepEqual(shape(project.es), shape(project.en), project.id)
})
test('structured profile links to real project sections and labels the same person', () => {
  for (const language of ['es', 'en']) {
    const graph = structuredData(language)['@graph']
    assert.equal(graph[0].name, 'Fernando Lara Millán')
    assert.equal(graph[1].inLanguage, language)
    assert.equal(graph[1].hasPart.length, 6)
    assert.ok(graph[1].hasPart.every((work) => projects.some((project) => work.url.endsWith(`#${project.id}`))))
  }
})
