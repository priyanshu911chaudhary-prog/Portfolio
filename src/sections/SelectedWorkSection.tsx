import { Section } from '../components/layout/Section'
import { featuredProjects } from '../content/site'

export function SelectedWorkSection() {
  return (
    <Section id="work" title="Selected work.">
      <ul className="shell-list">
        {featuredProjects.map((project) => (
          <li key={project.name}>
            <h3>{project.name}</h3>
            <p className="muted">{project.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
