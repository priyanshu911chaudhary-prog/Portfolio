import { Section } from '../components/layout/Section'
import { profile } from '../content/site'

export function ContactSection() {
  return (
    <Section id="contact" title="Let's build something together.">
      <p className="shell-prose">
        Open to collaboration and internship opportunities in full-stack engineering and generative AI.
      </p>
      <div className="shell-links">
        {profile.email && <a href={'mailto:' + profile.email}>Get in touch</a>}
        <a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub &#8599;</a>
      </div>
    </Section>
  )
}
