import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react'
import SocialLinks from './SocialLinks.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { profile } from '../data/siteData.js'

const { VITE_EMAILJS_SERVICE_ID: serviceId, VITE_EMAILJS_TEMPLATE_ID: templateId, VITE_EMAILJS_PUBLIC_KEY: publicKey } =
  import.meta.env

const MAX_MESSAGE = 1000
const empty = { name: '', email: '', subject: '', message: '', website: '' } // "website" is a hidden spam trap

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject (at least 3 characters).'
  if (v.message.trim().length < 10) e.message = 'Write a message of at least 10 characters.'
  return e
}

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', text: '' })

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (values.website) return // bots fill the hidden field
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      setStatus({ type: 'error', text: 'Please fix the highlighted fields and try again.' })
      return
    }
    if (!serviceId || !templateId || !publicKey) {
      setStatus({ type: 'error', text: 'The contact form is not configured yet. Add your EmailJS keys to the .env file.' })
      return
    }
    setStatus({ type: 'loading', text: 'Sending your message…' })
    try {
      await emailjs.send(
        serviceId,
        templateId,
        { from_name: values.name, reply_to: values.email, subject: values.subject, message: values.message },
        { publicKey }
      )
      setValues(empty)
      setStatus({ type: 'success', text: `Message sent. Thanks for reaching out, ${values.name.split(' ')[0]}!` })
    } catch {
      setStatus({ type: 'error', text: 'Your message could not be sent. Check your connection and try again.' })
    }
  }

  const field = (name, label, props = {}) => (
    <div className={`field ${errors[name] ? 'has-error' : ''}`}>
      <label htmlFor={name}>{label}</label>
      {props.area ? (
        <textarea id={name} name={name} rows="5" maxLength={MAX_MESSAGE} value={values[name]} onChange={onChange}
          aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined} />
      ) : (
        <input id={name} name={name} type={props.type || 'text'} autoComplete={props.auto} inputMode={props.mode} value={values[name]}
          onChange={onChange} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined} />
      )}
      {props.area && <span className="field-count" aria-hidden="true">{values[name].length}/{MAX_MESSAGE}</span>}
      {errors[name] && <span id={`${name}-err`} className="field-error">{errors[name]}</span>}
    </div>
  )

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div data-reveal>
          <h2 id="contact-title" className="section-title">Let's build something together</h2>
          <p className="lead">Have a project, an opportunity or just a question? Send me a message and I'll get back to you.</p>
          {profile.whatsapp && (
            <a className="btn btn-ghost wa-cta" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> Chat on WhatsApp
            </a>
          )}
          <SocialLinks whatsapp={false} />
        </div>

        <form className="card glass form" onSubmit={onSubmit} noValidate data-reveal>
          <div className="form-row">
            {field('name', 'Full name', { auto: 'name' })}
            {field('email', 'Email address', { type: 'email', auto: 'email', mode: 'email' })}
          </div>
          {field('subject', 'Subject')}
          {field('message', 'Message', { area: true })}
          <input className="hp" type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true"
            value={values.website} onChange={onChange} />
          <button className="btn btn-primary" type="submit" disabled={status.type === 'loading'}>
            {status.type === 'loading' ? <><Loader2 size={18} className="spin" /> Sending…</> : <><Send size={18} /> Send message</>}
          </button>
          <p className={`form-status ${status.type}`} role="status" aria-live="polite">
            {status.type === 'success' && <CheckCircle2 size={18} />}
            {status.type === 'error' && <AlertCircle size={18} />}
            {status.text}
          </p>
        </form>
      </div>
    </section>
  )
}
