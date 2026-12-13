import { For, Show, createEffect, createSignal, onCleanup, onMount } from 'solid-js'
import { profile } from '../data/profile'
import { fieldLimits, initialForm, validateForm } from '../lib/contact'
const contactApiUrl = import.meta.env.VITE_CONTACT_API_URL || '/api/contact'
const fields = ['name', 'email', 'company', 'subject']
const autocomplete = { name: 'name', email: 'email', company: 'organization', subject: 'on' }
export default function Contact(props) {
  const [values, setValues] = createSignal(initialForm())
  const [errors, setErrors] = createSignal({})
  const [state, setState] = createSignal('idle')
  const [ready, setReady] = createSignal(false)
  const [localPreview, setLocalPreview] = createSignal(false)
  let form, startedAt, controller, timeout, lastProposal = 0
  onMount(() => {
    startedAt = Date.now(); setReady(true)
    setLocalPreview(['127.0.0.1', 'localhost'].includes(window.location.hostname))
  })
  onCleanup(() => { clearTimeout(timeout); controller?.abort() })
  createEffect(() => {
    if (props.proposal > lastProposal) {
      lastProposal = props.proposal
      if (!values().subject.trim()) setValues((current) => ({ ...current, subject: props.t.proposalSubject }))
    }
  })
  createEffect(() => {
    if (!ready() || !Object.values(values()).some(Boolean)) return
    const warn = (event) => { event.preventDefault(); event.returnValue = '' }
    window.addEventListener('beforeunload', warn)
    onCleanup(() => window.removeEventListener('beforeunload', warn))
  })
  const input = (event) => {
    const { name, value } = event.currentTarget
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: false }))
    if (state() !== 'sending') setState('idle')
  }
  const submit = async (event) => {
    event.preventDefault()
    if (state() === 'sending' || !ready()) return
    const invalid = validateForm(values())
    setErrors(invalid)
    if (Object.keys(invalid).length) {
      setState('review'); form.elements.namedItem(Object.keys(invalid)[0])?.focus(); return
    }
    setState('sending')
    controller = new AbortController()
    timeout = window.setTimeout(() => controller.abort(), 15000)
    try {
      const response = await fetch(contactApiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...values(), startedAt }), signal: controller.signal })
      const result = await response.json().catch(() => null)
      if (!response.ok || result?.ok !== true) {
        setState(response.status === 429 ? 'rate' : [404, 405, 500, 503].includes(response.status) ? 'unavailable' : 'error'); return
      }
      setState('success'); setValues(initialForm()); setErrors({}); startedAt = Date.now()
    } catch (error) { setState(error.name === 'AbortError' ? 'timeout' : 'error') }
    finally { clearTimeout(timeout) }
  }
  return <section class="contact section wrap" id="contact" tabindex="-1">
    <div class="contact-intro"><h2>{props.t.contact}</h2><p>{props.t.contactIntro}</p><p class="contact-guide">{props.t.contactGuide}</p><div class="direct-contact"><p>{props.t.email}</p><a href={`mailto:${profile.email}`}>{profile.email}</a><p class="form-hint">{props.t.emailHint}</p><a href={profile.github} rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a></div><p class="contact-location">{props.t.location}</p></div>
    <form ref={form} class="contact-form" onSubmit={submit} method="post" action={contactApiUrl} noValidate aria-labelledby="form-title" aria-busy={state() === 'sending'}>
      <h3 id="form-title">{props.t.formTitle}</h3><p class="form-hint">{props.t.required}</p>
      <Show when={localPreview()}><p class="form-hint">{props.t.localPreview}</p></Show>
      <noscript><p>{props.t.noJs}</p></noscript>
      <fieldset disabled={!ready() || state() === 'sending'}><legend class="sr-only">{props.t.formTitle}</legend>
        <div class="form-grid"><For each={fields}>{(field) => <div class={`field field-${field}`}>
          <label for={`contact-${field}`}>{props.t.fields[field]}</label>
          <input id={`contact-${field}`} name={field} type={field === 'email' ? 'email' : 'text'} autocomplete={autocomplete[field]} required={field !== 'company'} maxlength={fieldLimits[field]} spellcheck={field === 'email' ? false : undefined} autocapitalize={field === 'email' ? 'none' : undefined} value={values()[field]} onInput={input} aria-invalid={errors()[field] ? 'true' : undefined} aria-describedby={errors()[field] ? `error-${field}` : undefined} />
          <Show when={errors()[field]}><span class="field-error" id={`error-${field}`}>{props.t.errors[field]}</span></Show>
        </div>}</For></div>
        <div class="field"><label for="contact-message">{props.t.fields.message}</label><p class="form-hint" id="message-hint">{props.t.messageHint}</p><textarea id="contact-message" name="message" rows="5" minlength="30" maxlength="5000" required value={values().message} onInput={input} aria-invalid={errors().message ? 'true' : undefined} aria-describedby={`message-hint${errors().message ? ' error-message' : ''}`} /><Show when={errors().message}><span class="field-error" id="error-message">{props.t.errors.message}</span></Show></div>
        <div class="honeypot" aria-hidden="true"><label for="contact-website">Website</label><input id="contact-website" name="website" tabindex="-1" autocomplete="off" value={values().website} onInput={input} /></div>
        <p class="data-note">{props.t.dataNote}</p><button type="submit" class="button primary">{state() === 'sending' ? props.t.sending : props.t.send}<span aria-hidden="true">↗</span></button>
      </fieldset>
      <p class="form-status" classList={{ 'is-success': state() === 'success' }} role="status" aria-live="polite" aria-atomic="true">{state() === 'sending' ? props.t.sending : props.t.states[state()] || ''}</p>
    </form>
  </section>
}
