'use client'
import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { profile } from '../data/content'
import Section from './section'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    try {
      await emailjs.send(
        'service_0ymaqhr',
        'template_oyipxps',
        {
          from_name: data.get('name'),
          from_email: data.get('email'),
          reply_to: data.get('email'),
          to_name: profile.name,
          to_email: profile.email,
          message: data.get('message'),
        },
        { publicKey: 'qOLGOqqRXmOzFgrLz' },
      )
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section id="contact" eyebrow="Open channel" title="Contact" intro="Hiring for a backend or full stack role? Send a message and I'll get back to you.">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <dl className="panel space-y-6 p-6 sm:p-8">
          <div>
            <dt className="hud-label">Email</dt>
            <dd><a href={`mailto:${profile.email}`} className="break-all hover:text-hud">{profile.email}</a></dd>
          </div>
          <div>
            <dt className="hud-label">Phone</dt>
            <dd><a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`} className="hover:text-hud">{profile.phone}</a></dd>
          </div>
          <div>
            <dt className="hud-label">Base</dt>
            <dd>{profile.location}</dd>
          </div>
        </dl>

        <form onSubmit={send} className="panel grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
          <label className="grid gap-2">
            <span className="hud-label">Name</span>
            <input name="name" required autoComplete="name" className="field" />
          </label>
          <label className="grid gap-2">
            <span className="hud-label">Email</span>
            <input name="email" type="email" required autoComplete="email" className="field" />
          </label>
          <label className="grid gap-2 sm:col-span-2">
            <span className="hud-label">Message</span>
            <textarea name="message" required rows={5} className="field resize-y" />
          </label>
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button type="submit" disabled={status === 'sending'} className="btn btn-solid disabled:opacity-60">
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p role="status" className="text-sm">
              {status === 'sent' && <span className="text-hud">Message sent. Thank you!</span>}
              {status === 'error' && <span className="text-burner">Could not send. Please email me directly.</span>}
            </p>
          </div>
        </form>
      </div>
    </Section>
  )
}
