import { useState } from 'react'
import { ArrowUpRight, Mail, Github, Linkedin, MessageCircle, Send, Copy, Check } from 'lucide-react'
import { site } from '../data/site'
import SectionHeading from './SectionHeading'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('idle')
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setError('')
    setStatus('idle')
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY
    if (!accessKey) {
      setError('The contact form is not configured. Add VITE_WEB3FORMS_KEY to your .env file and restart the app.')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name,
          email: form.email,
          subject: form.subject.trim() || `Portfolio message from ${form.name}`,
          message: form.message,
          from_name: 'Lawrence Portfolio',
        }),
      })
      const data = await response.json()
      if (!response.ok || !data.success) {
        setError(data.message || 'Your message could not be sent. Please try again or email me directly.')
        setStatus('idle')
        return
      }

      setStatus('sent')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('idle')
      setError('Could not connect to the message service. Please try again or email me directly.')
    }
  }

  async function copyEmail() {
    if (!site.email) return
    try { await navigator.clipboard.writeText(site.email); setCopied(true); window.setTimeout(() => setCopied(false), 1800) }
    catch { setError('Clipboard access was unavailable. Please copy the email from the site configuration.') }
  }

  return (
    <section id="contact" className="section-shell section-block contact-section">
      <div className="contact-panel">
        <div className="contact-glow" />
        <div className="contact-left">
          <SectionHeading eyebrow="LET’S CONNECT" title={<>Have a good<br /><span className="muted-heading">problem to solve?</span></>} description="I’m open to conversations about software opportunities, collaborations, and ideas worth building." />
          <div className="contact-direct">
            <span className="contact-icon"><Mail size={18} /></span>
            <div><small>EMAIL ME</small><strong>{site.email || 'Add your email in site.js'}</strong></div>
            {site.email && <button onClick={copyEmail} aria-label="Copy email">{copied ? <Check size={17} /> : <Copy size={17} />}</button>}
          </div>
          <div className="contact-socials">
            <a href={site.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
            {site.linkedin && <a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>}
            {site.whatsapp && <a href={site.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp <ArrowUpRight size={13} /></a>}
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <div className="form-heading"><span>01 / SEND A MESSAGE</span><p>Tell me a little about what you have in mind.</p></div>
          <label>Your name<input name="name" value={form.name} onChange={update} placeholder="Adewale Musa" required /></label>
          <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="adewale@company.com" required /></label>
          <label>Subject<input name="subject" value={form.subject} onChange={update} placeholder="Let's build something" required /></label>
          <label>Message<textarea name="message" value={form.message} onChange={update} placeholder="A few details about your idea..." rows="4" required /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-primary form-submit" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : status === 'sent' ? 'Message sent' : 'Send message'} <Send size={15} /></button>
          <p className="form-note" aria-live="polite">{status === 'sent' ? 'Thanks for your message. I’ll be in touch soon.' : 'Your message will be sent securely.'}</p>
        </form>
      </div>
    </section>
  )
}