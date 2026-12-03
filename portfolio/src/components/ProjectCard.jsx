import { ArrowUpRight, Github, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'

const visualClass = { jobs: 'visual-jobs', library: 'visual-library', hospitality: 'visual-hospitality', react: 'visual-react', audio: 'visual-audio' }

export default function ProjectCard({ project }) {
  return (
    <motion.article className="project-card" layout whileHover={{ y: -5 }} transition={{ duration: .22 }}>
      <div className={`project-visual ${visualClass[project.visual] || ''}`} role="img" aria-label={`Illustrative interface preview for ${project.title}`}>
        <div className="visual-window">
          <div className="window-top"><i /><i /><i /><span>{project.title}</span></div>
          {project.visual === 'jobs' && <div className="mock-dashboard"><div className="mock-side" /><div className="mock-content"><b>Application overview</b><div className="mock-stats"><i /><i /><i /></div><div className="mock-lines"><i /><i /><i /><i /></div></div></div>}
          {project.visual === 'library' && <div className="mock-library"><div className="mock-book" /><div className="mock-book" /><div className="mock-book" /><div className="mock-book" /><span>YOUR LIBRARY, ORGANISED.</span></div>}
          {project.visual === 'hospitality' && <div className="mock-hotel"><div className="hotel-nav" /><div className="hotel-content"><b>Service, in sync.</b><i /><i /><i /></div><div className="hotel-status">ORDER READY <span>●</span></div></div>}
          {project.visual === 'react' && <div className="mock-react"><b>Make room for focus.</b><div className="react-task"><i /> Plan the next build</div><div className="react-task"><i /> Review project notes</div><div className="react-progress"><i /></div></div>}
          {project.visual === 'audio' && <div className="mock-audio"><div className="audio-wave">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ height: `${18 + ((i * 17) % 55)}px` }} />)}</div><b>Words into sound.</b></div>}
        </div>
        <span className="project-number">{project.number}</span>
        <span className="project-preview-label">Illustrative preview</span>
      </div>
      <div className="project-info">
        <div className="project-meta"><span>{project.category}</span>{project.featured && <span className="featured-label">FEATURED</span>}</div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <p className="project-detail">{project.detail}</p>
        <div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
        <div className="project-links">
          {project.repo ? <a href={project.repo} target="_blank" rel="noreferrer"><Github size={15} /> Source code <ArrowUpRight size={13} /></a> : <span className="link-unavailable">Repository not linked</span>}
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={14} /> Live demo</a>}
        </div>
      </div>
    </motion.article>
  )
}