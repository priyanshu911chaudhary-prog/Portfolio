import { Section } from '../components/layout/Section'
import AnimatedContent from '../components/react-bits/AnimatedContent/AnimatedContent'
import ScrollFloat from '../components/react-bits/ScrollFloat/ScrollFloat'
import { creativeProjects } from '../content/site'
import '../styles/creative-lab.css'

export function CreativeLabSection() {
  return (
    <Section id="lab" title="Creative Lab." className="creative-lab" heading={
      <ScrollFloat id="lab-heading" containerClassName="section-heading"
        distance={40} stretch={1.15} stagger={0.035} ease="power2.out"
        scrollStart="top 95%" scrollEnd="top 74%">Creative Lab.</ScrollFloat>
    }>
      <AnimatedContent className="lab-gallery" targetSelector=".lab-project"
        distance={18} duration={0.55} initialOpacity={0.65} stagger={0.1}>
        {creativeProjects.map(project => (
          <a className="lab-project" key={project.name} href={project.url}
            target="_blank" rel="noopener noreferrer"
            aria-label={`Open ${project.name} in a new tab`}>
            <div className="lab-preview">
              <img src={project.preview} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="lab-caption">
              <div>
                <h3>{project.name}</h3>
                <p className="muted">{project.description}</p>
              </div>
              <span className="lab-arrow" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 19 19 5M5 5h14v14" />
                </svg>
              </span>
            </div>
          </a>
        ))}
      </AnimatedContent>
    </Section>
  )
}
