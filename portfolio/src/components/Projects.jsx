import { useMemo, useState } from 'react'
import { projects } from '../data/site'
import ProjectCard from './ProjectCard'
import SectionHeading from './SectionHeading'

const filters = ['All work', 'Web application', 'Backend application', 'Product concept', 'Frontend projects', 'Backend experiment']

export default function Projects() {
  const [active, setActive] = useState('All work')
  const visible = useMemo(() => active === 'All work' ? projects : projects.filter(p => p.category === active), [active])
  return (
    <section id="projects" className="section-shell section-block projects-section">
      <SectionHeading eyebrow="SELECTED WORK" title={<>A few things I’ve<br /><span className="muted-heading">been building.</span></>} description="A selection of projects and experiments. Each one is an opportunity to learn, solve a problem, and make something useful." />
      <div className="project-filters" aria-label="Filter projects">
        {filters.map(filter => <button key={filter} className={active === filter ? 'filter active' : 'filter'} onClick={() => setActive(filter)} aria-pressed={active === filter}>{filter}</button>)}
      </div>
      <div className="projects-grid">
        {visible.map(project => <ProjectCard key={project.number} project={project} />)}
      </div>
    </section>
  )
}