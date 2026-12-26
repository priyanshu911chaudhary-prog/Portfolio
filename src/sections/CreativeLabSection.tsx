import { Section } from '../components/layout/Section'
import { creativeProjects } from '../content/site'

export function CreativeLabSection() {
  return (
    <Section id="lab" title="Creative Lab.">
      <ul className="shell-list">
        {creativeProjects.map((project) => (
          <li key={project.name}>
            <h3>{project.name}</h3>
            <p className="muted">{project.description}</p>
            <a className="shell-project-link" href={project.url} target="_blank" rel="noreferrer">
              Live experience &#8599;
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
