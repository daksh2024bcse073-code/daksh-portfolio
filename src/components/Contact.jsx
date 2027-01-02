import { useState } from 'react'
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react'
import Section from './Section.jsx'
import { links } from '../data/profile.js'

const channels = [
  {
    label: 'Email',
    value: links.email,
    href: `mailto:${links.email}`,
    icon: Mail,
  },
  {
    label: 'LinkedIn',
    value: 'Connect professionally',
    href: links.linkedin,
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    value: 'Explore my projects',
    href: links.github,
    icon: Github,
  },
]

const initialForm = { name: '', email: '', message: '', website: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  const update = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }))
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' })
  }

  const submit = async (event) => {
    event.preventDefault()
    if (form.website) return // quiet honeypot for bots

    setStatus({ type: 'sending', message: 'Sending your message…' })
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${links.email}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
            _subject: `Portfolio enquiry from ${form.name.trim()}`,
            _template: 'table',
            _honey: form.website,
          }),
        },
      )
      const result = await response.json()
      // FormSubmit can return HTTP 200 for rejected/unactivated forms, so
      // check its explicit success field rather than response.ok alone.
      if (String(result.success) !== 'true') {
        throw new Error(
          result.message ||
            'The message could not be sent. Please email me directly.',
        )
      }
      setStatus({
        type: 'success',
        message:
          'Message sent successfully. Thanks for reaching out — I’ll get back to you soon.',
      })
      setForm(initialForm)
    } catch (error) {
      setStatus({
        type: 'error',
        message: `${error.message || 'Something went wrong.'} You can also email me at ${links.email}.`,
      })
    }
  }

  return (
    <Section id="contact" title="Contact" n="06">
      <div className="split">
        <div>
          <h3>Get in touch</h3>
          <p>
            For internships, research collaborations or questions about my
            projects, send a message or email me directly.
          </p>
          {channels.map(({ label, href, icon: Icon }) => (
            <a className="channel" key={label} href={href}>
              <Icon />
              {label === 'Email' ? links.email : label}
              <ArrowUpRight />
            </a>
          ))}
          <a className="channel" href={links.resume} download>
            <Download />
            Download résumé
          </a>
        </div>
        <form onSubmit={submit}>
          <input
            hidden
            tabIndex="-1"
            name="website"
            autoComplete="off"
            value={form.website}
            onChange={update('website')}
          />
          {['name', 'email', 'message'].map((key) => {
            const Field = key === 'message' ? 'textarea' : 'input'
            return (
              <label key={key}>
                {key}
                <Field
                  type={key === 'email' ? 'email' : 'text'}
                  name={key}
                  required
                  value={form[key]}
                  onChange={update(key)}
                />
              </label>
            )
          })}
          <button className="btn primary" disabled={status.type === 'sending'}>
            Send message <Send />
          </button>
          <output role="status">{status.message}</output>
        </form>
      </div>
    </Section>
  )
}
