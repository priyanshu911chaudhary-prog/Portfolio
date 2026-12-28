import { Section } from '../components/layout/Section'
import AnimatedContent from '../components/react-bits/AnimatedContent/AnimatedContent'
import ScrollFloat from '../components/react-bits/ScrollFloat/ScrollFloat'
import { achievement, profile } from '../content/site'
import '../styles/about.css'

function RankMark() {
  return (
    <div className="about-rank">
      <svg viewBox="0 0 120 90" fill="currentColor" aria-hidden="true">
        <defs>
          <g id="about-laurel">
            <path d="M54 83C20 76 6 50 20 17" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M18 23Q16 11 30 4Q28 16 18 23
                     M15 36Q5 29 9 16Q17 25 15 36
                     M15 38Q16 25 28 22Q25 33 15 38
                     M17 53Q5 49 3 35Q14 41 17 53
                     M18 53Q14 42 24 34Q26 46 18 53
                     M28 68Q14 68 8 55Q20 57 28 68
                     M28 67Q19 57 28 46Q33 55 28 67
                     M45 79Q33 84 21 73Q32 71 45 79
                     M45 79Q32 75 33 60Q44 66 45 79" />
          </g>
        </defs>
        <use href="#about-laurel" />
        <use href="#about-laurel" transform="translate(120 0) scale(-1 1)" />
      </svg>
      <strong>{achievement.rank}<sup>th</sup></strong>
    </div>
  )
}

export function AboutSection() {
  return (
    <Section id="about" title="About me." className="about" heading={
      <div className="about-story">
        <ScrollFloat id="about-heading" containerClassName="section-heading"
          distance={40} stretch={1.15} stagger={0.035} ease="power2.out"
          scrollStart="top 95%" scrollEnd="top 74%">About me.</ScrollFloat>
        <p className="about-intro">
          I’m <span className="accent">{profile.firstName} {profile.lastName}</span>, a computer science
          student building developer tools, AI applications and interactive websites.
        </p>
        <p className="muted">
          I like finding ways to make complex ideas easier to explore. In Archon, that meant
          turning code dependencies into a map. In PRism, it meant helping developers
          follow a review finding from one revision to the next.
        </p>
      </div>
    }>
      <AnimatedContent className="about-details" distance={16} duration={0.55}
        initialOpacity={0.65} stagger={0.1}>
        <article>
          <div>
            <p className="about-label">Education</p>
            <h3>{profile.university}</h3>
            <p>{profile.degree}</p>
            <p className="muted">{profile.universityLocation}</p>
            <p className="muted">Expected graduation {profile.expectedGraduation}</p>
          </div>
          <svg className="about-cap" viewBox="0 0 100 80" fill="none" stroke="currentColor"
            strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
            <path d="M4 30 50 9 96 30 50 51Z" />
            <path d="M21 38V58Q50 79 79 58V38M50 30 89 47V64M86 70 89 64 92 70" />
          </svg>
        </article>
        <article>
          <div>
            <p className="about-label">Achievement</p>
            <h3>{achievement.event}</h3>
            <p className="muted">Among {achievement.teams} teams</p>
          </div>
          <RankMark />
        </article>
      </AnimatedContent>
    </Section>
  )
}
