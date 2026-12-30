import { useState } from 'react'
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Contours } from '../components/Contours'
import { Section } from '../components/layout/Section'
import AnimatedContent from '../components/react-bits/AnimatedContent/AnimatedContent'
import FadeContent from '../components/react-bits/FadeContent/FadeContent'
import ScrollFloat from '../components/react-bits/ScrollFloat/ScrollFloat'
import { creativeProjects } from '../content/site'
import '../styles/creative-lab.css'

export function CreativeLabSection() {
  const [active, setActive] = useState(0)
  const current = creativeProjects[active]

  return (
    <Section id="lab" title="Creative Lab." className="creative-lab" heading={
      <ScrollFloat id="lab-heading" containerClassName="section-heading"
        distance={38} stretch={1.1} ease="power2.out"
        scrollStart="top 96%" scrollEnd="top 79%">Creative Lab.</ScrollFloat>
    }>
      <div className="lab-gallery">
        <AnimatedContent className="lab-index" targetSelector=".lab-project"
          distance={24} duration={.58} initialOpacity={.45} stagger={.1}>
          {creativeProjects.map((project, index) => (
            <a className="lab-project" key={project.name} href={project.url}
              target="_blank" rel="noopener noreferrer"
              data-active={index === active}
              onPointerEnter={event => {
                if (event.pointerType === 'mouse') setActive(index)
              }}
              onFocus={() => setActive(index)}
              aria-label={`Open ${project.name} in a new tab`}>
              <div className="lab-print">
                <img src={project.preview} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="lab-caption">
                <p className="lab-medium"><span>0{index + 1}</span>{project.medium}</p>
                <h3>{project.name}</h3>
                <p className="lab-description">{project.description}</p>
              </div>
              <span className="lab-arrow" aria-hidden="true">
                <HugeiconsIcon icon={ArrowUpRight01Icon} size={24} />
              </span>
            </a>
          ))}
        </AnimatedContent>
        <Contours className="lab-terrain" />
        <FadeContent className="lab-stage" effect="develop" blur={1} duration={.6} initialOpacity={.8}>
          <a href={current.url} target="_blank" rel="noopener noreferrer" tabIndex={-1}
            aria-label={`Visit ${current.name} in a new tab`} className="lab-stack">
            {creativeProjects.map((project, index) => (
              <div className="lab-slide" key={project.name} data-active={index === active}>
                <div className="lab-print">
                  <img src={project.preview} alt="" loading="lazy" decoding="async" />
                </div>
              </div>
            ))}
          </a>
        </FadeContent>
      </div>
    </Section>
  )
}
