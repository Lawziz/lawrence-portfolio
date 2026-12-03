import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Sparkles } from 'lucide-react'
import { site } from '../data/site'
import profilephoto from '../assets/profilephoto.jpeg'

export default function Hero() {
  return (
    <section id="home" className="hero section-shell">
      <div className="hero-glow" aria-hidden="true" />
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
        <div className="availability"><span className="pulse-dot" /> {site.availability}</div>
        <p className="hero-kicker"><Sparkles size={15} /> {site.role} · {site.location}</p>
        <h1>I build<br /><span className="gradient-text">practical software</span><br />that solves real-world problems.</h1>
        <p className="hero-intro">I'm Lawrence, a junior softaware developer working with Python, React, and backend technologies to build useful digital products. I'm also developing my expertise in data science and AI, with an interest in applying intelligent systems to meaningful use cases.</p>
        <div className="hero-buttons">
          <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
          <a className="button button-quiet" href="#contact">Get in touch <ArrowDown size={16} /></a>
        </div>
        <div className="hero-socials">
          <a href={site.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={12} /></a>
          {site.linkedin && <a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={12} /></a>}
          <span className="social-divider" />
          <span className="mono-small">SCROLL TO EXPLORE</span>
        </div>
      </motion.div>
      <motion.div className="hero-art">
  <div className="profile-container">
    <img
      src={profilephoto}
      alt="Lawrence Ogbaji"
      className="hero-profile"
    />
    <div className="profile-caption">
      <span>OGBAJI LAWRENCE</span>
      <small>SOFTWARE DEVELOPER</small>
    </div>
  </div>
</motion.div>
      <div className="hero-bottom"><span>BASED IN NIGERIA</span><span>SOFTWARE · DATA · AI</span><span>© {new Date().getFullYear()}</span></div>
    </section>
  )
}