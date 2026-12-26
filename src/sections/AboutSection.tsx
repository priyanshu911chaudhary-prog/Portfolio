import { Section } from '../components/layout/Section'
import { achievement, profile } from '../content/site'

export function AboutSection() {
  return (
    <Section id="about" title="About me.">
      <p className="shell-prose">
        I'm Priyanshu Chaudhary, a Computer Science student building full-stack
        applications, AI-powered tools and interactive digital experiences.
      </p>
      <div className="shell-about-grid">
        <article className="shell-panel">
          <h3>{profile.university}</h3>
          <p>{profile.degree}</p>
          <p className="muted">{profile.universityLocation}</p>
          <p className="muted">Expected graduation: {profile.expectedGraduation}</p>
        </article>
        <article className="shell-panel">
          <h3>{achievement.event}</h3>
          <p><strong className="accent">{achievement.rank}th</strong> among {achievement.teams} teams</p>
        </article>
      </div>
    </Section>
  )
}
