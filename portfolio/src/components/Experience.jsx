import { Award, BadgeCheck, BriefcaseBusiness, Download, ExternalLink, GraduationCap } from 'lucide-react'
import { experience, education, certifications } from '../data/site'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="section-shell section-block">
      <SectionHeading eyebrow="THE JOURNEY" title={<>Experience that shapes<br /><span className="muted-heading">how I build.</span></>} description="A mix of operational perspective, scientific training, and hands-on technical development." />
      <div className="journey-grid">
        <div>
          <div className="journey-label"><BriefcaseBusiness size={17} /> EXPERIENCE</div>
          <div className="timeline">
            {experience.map((item, i) => <article className="timeline-item" key={item.title}>
              <span className="timeline-dot" /><p className="timeline-period">{item.period}</p><h3>{item.title}</h3><p className="timeline-org">{item.organisation}</p><p className="timeline-description">{item.description}</p>
            </article>)}
          </div>
        </div>
        <div>
          <div className="journey-label"><GraduationCap size={18} /> EDUCATION</div>
          <div className="education-list">
            {education.map(item => <article className="education-card" key={item.qualification}>
              <span className="education-mark"><GraduationCap size={19} /></span><div><h3>{item.qualification}</h3><p className="timeline-org">{item.institution}</p><p className="timeline-description">{item.detail}</p></div>
            </article>)}
          </div>
        </div>
      </div>
      <div className="certification-section">
        <div className="journey-label certification-heading"><BadgeCheck size={18} /> CERTIFICATIONS</div>
        <div className="certification-list">
          {certifications.map(item => <article className="certification-card" key={item.qualification}>
            <span className="certification-mark"><Award size={19} /></span>
            <div className="certification-content">
              <h3>{item.qualification}</h3>
              <p className="timeline-org">{item.institution}</p>
              <p className="timeline-description">{item.detail}</p>
              <div className="certification-actions">
                <a href={item.certificateUrl} target="_blank" rel="noreferrer">
                  View certificate <ExternalLink size={14} />
                </a>
                <a href={item.certificateUrl} download>
                  Download <Download size={14} />
                </a>
              </div>
            </div>
          </article>)}
        </div>
      </div>
    </section>
  )
}