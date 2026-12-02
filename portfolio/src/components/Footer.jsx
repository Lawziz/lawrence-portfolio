import { ArrowUpRight, ArrowUp } from 'lucide-react'
import { site } from '../data/site'

export default function Footer() {
  return <footer className="footer section-shell">
    <a href="#home" className="footer-brand">{site.shortName}<span>.</span></a>
    <p>Thoughtful software. Useful outcomes.</p>
    <div className="footer-right"><span>© {new Date().getFullYear()} {site.name}</span><a href="#home">BACK TO TOP <ArrowUp size={13} /></a></div>
  </footer>
}