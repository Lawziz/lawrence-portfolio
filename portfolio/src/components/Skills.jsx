import { motion } from 'framer-motion'
import { Braces, Server, BrainCircuit, Wrench } from 'lucide-react'
import { skillGroups } from '../data/site'
import SectionHeading from './SectionHeading'

const icons = [Braces, Server, BrainCircuit, Wrench]

export default function Skills() {
  return (
    <section id="skills" className="section-shell section-block">
      <SectionHeading eyebrow="THE TOOLKIT" title={<>Tools for turning<br /><span className="muted-heading">ideas into reality.</span></>} description="A practical, evolving toolkit across frontend development, backend engineering, data, and AI." />
      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = icons[index]
          return <motion.article className="skill-card" key={group.title} whileHover={{ y: -5 }} transition={{ duration: .2 }}>
            <div className="skill-card-top"><span className="skill-icon"><Icon size={20} /></span><span className="mono-small">0{index + 1}</span></div>
            <h3>{group.title}</h3><p>{group.note}</p>
            <div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
          </motion.article>
        })}
      </div>
    </section>
  )
}