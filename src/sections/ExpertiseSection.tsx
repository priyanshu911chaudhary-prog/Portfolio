import { Section } from '../components/layout/Section'
import { capabilities } from '../content/site'

export function ExpertiseSection() {
  return (
    <Section id="expertise" title="Engineering expertise.">
      <ul className="shell-list">
        {capabilities.map((capability) => (
          <li key={capability.name}>
            <h3>{capability.name}</h3>
            <p className="muted">{capability.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
