import { motion } from 'framer-motion'
import { ArrowUpRight, Lightbulb, Workflow, Target } from 'lucide-react'
import SectionHeading from './SectionHeading'

const principles = [
  { icon: Lightbulb, title: 'Stay curious', text: 'Keep learning, question assumptions, and explore better ways to solve a problem.' },
  { icon: Workflow, title: 'Think in systems', text: 'Look beyond isolated features to understand the people, processes, and data around them.' },
  { icon: Target, title: 'Build with purpose', text: 'Prioritise clarity, usefulness, and reliable experiences over complexity for its own sake.' },
]

export default function About() {
  return (
    <section id="about" className="section-shell section-block">
      <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Engineering with<br /><span className="muted-heading">context and curiosity.</span></>} />
      <div className="about-grid">
        <motion.div className="about-statement" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="large-copy">My path into technology is shaped by an interest in how things work — and how they can work better.</p>
          <p>I bring a background in Physics / Industrial Physics, hands-on experience in hospitality operations, and a growing body of software projects. That combination has made me especially interested in the space between technology and everyday problems.</p>
          <p>I enjoy working across the stack: shaping a clear interface, building the logic behind it, and understanding the data that makes it useful. I’m also developing my knowledge of machine learning and AI applications.</p>
          <a className="text-link" href="#projects">See selected projects <ArrowUpRight size={16} /></a>
        </motion.div>
        <div className="principle-list">
          {principles.map(({ icon: Icon, title, text }, index) => <motion.article className="principle-card" key={title} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }}>
            <div className="principle-icon"><Icon size={19} /></div>
            <div><h3>{title}</h3><p>{text}</p></div>
            <span className="principle-number">0{index + 1}</span>
          </motion.article>)}
        </div>
      </div>
    </section>
  )
}