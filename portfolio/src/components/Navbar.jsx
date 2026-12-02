import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'

const links = [
  ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
  ['Experience', '#experience'], ['Contact', '#contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav-wrap">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label={`${site.name} home`}><span>{site.shortName}</span><i /></a>
        <div className="desktop-links">
          {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </div>
        <div className="nav-actions">
          {site.resumeUrl
            ? <a className="nav-resume" href={site.resumeUrl} download>Resume <ArrowUpRight size={14} /></a>
            : <a className="nav-resume" href="#contact">Let’s talk <ArrowUpRight size={14} /></a>}
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>
      {open && <div className="mobile-menu">
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        {site.resumeUrl && <a href={site.resumeUrl} download onClick={() => setOpen(false)}>Download resume</a>}
      </div>}
    </header>
  )
}