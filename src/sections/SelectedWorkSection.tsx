import { ArrowUpRight01Icon, GithubIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Section } from '../components/layout/Section'
import { ProjectPreview } from '../components/ProjectPreview'
import AnimatedContent from '../components/react-bits/AnimatedContent/AnimatedContent'
import ScrollFloat from '../components/react-bits/ScrollFloat/ScrollFloat'
import StarBorder from '../components/react-bits/StarBorder/StarBorder'
import { featuredProjects, profile } from '../content/site'
import '../styles/selected-work.css'

const arrow = <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} aria-hidden="true" />
const github = <HugeiconsIcon icon={GithubIcon} size={20} aria-hidden="true" />

export function SelectedWorkSection({ theme }: { theme: 'dark' | 'light' }) {
  const accent = theme === 'dark' ? '#5d9fff' : '#195bd6'
  const heading = (
    <div className="work-heading">
      <ScrollFloat id="work-heading" containerClassName="section-heading" distance={38}
        stretch={1.1} ease="power2.out" scrollStart="top 96%" scrollEnd="top 79%">
        Selected work.
      </ScrollFloat>
      <StarBorder as="a" href={profile.githubUrl + '?tab=repositories'} target="_blank" rel="noopener noreferrer"
        aria-label="All repositories on GitHub" theme={theme} radius={26} duration={4} hover="lap"
        backgroundColor="var(--color-accent)" textColor="var(--color-on-accent)" borderColor={accent}
        color={theme === 'light' ? '#102449' : '#f5f5f1'}
        trailColor={theme === 'light' ? '#5d9fff' : undefined}
        thickness={theme === 'light' ? 2.5 : 1} sparkle={theme === 'light'} glow={.9}>
        {github} <span>All repositories</span> {arrow}
      </StarBorder>
    </div>
  )

  return (
    <Section id="work" title="Selected work." className="selected-work" heading={heading}>
      <div className="work-list">
        {featuredProjects.map((project, index) => (
          <article key={project.id} aria-labelledby={'work-' + project.id}>
            <AnimatedContent className="work-feature" targetSelector=".work-frame, .work-details"
              distance={28} duration={0.7} initialOpacity={0.3} stagger={0.1}>
              <ProjectPreview project={project} />
              <div className="work-details">
                <p className="work-label"><span>0{index + 1}</span>{project.category}</p>
                <h3 id={'work-' + project.id}>{project.name}</h3>
                <p className="work-bio">{project.description}</p>
                <ul className="work-tags" aria-label="Technologies">
                  {project.technologies.map(tech => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <div className="work-links">
                  <StarBorder as="a" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer"
                    aria-label={'View ' + project.name + ' on GitHub'} radius={26} duration={6}
                    theme={theme} color={accent} sparkle={false}
                    backgroundColor="var(--color-surface)" borderColor="var(--color-border)" textColor="var(--color-text)">
                    {github} View code {arrow}
                  </StarBorder>
                  {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                    aria-label={'Open ' + project.name + ' live site'}>Live site {arrow}</a>}
                </div>
              </div>
            </AnimatedContent>
          </article>
        ))}
      </div>
    </Section>
  )
}
