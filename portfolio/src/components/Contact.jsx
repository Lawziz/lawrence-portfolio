import { useState } from 'react'
import { ArrowUpRight, Mail, Github, Linkedin, MessageCircle, Send, Copy, Check } from 'lucide-react'
import { site } from '../data/site'
import SectionHeading from './SectionHeading'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })

  function submit(e) {
    e.preventDefault()
    setError('')
    if (!site.email) {
      setError('Add your email address in src/data/site.js before enabling the contact form.')
      return
    }
    const body = `From: ${form.name} (${form.email})\n\n${form.message}`
    const url = `mailto:${site.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
    window.location.href = url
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
          <label>Your name<input name="name" value={form.name} onChange={update} placeholder="Jane Smith" required /></label>
          <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="jane@company.com" required /></label>
          <label>Subject<input name="subject" value={form.subject} onChange={update} placeholder="Let's build something" required /></label>
          <label>Message<textarea name="message" value={form.message} onChange={update} placeholder="A few details about your idea..." rows="4" required /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-primary form-submit" type="submit">Prepare message <Send size={15} /></button>
          <p className="form-note">Your email app will open with the message ready to send.</p>
        </form>
      </div>
    </section>
  )
}