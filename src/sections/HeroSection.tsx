import { profile } from '../content/site'

export function HeroSection() {
  return (
    <section id="home" className="shell-hero" aria-labelledby="hero-heading">
      <div className="page-container hero-inner">
        <p className="availability"><span className="availability-dot" aria-hidden="true" />{profile.availability}</p>
        <h1 id="hero-heading">
          <span>{profile.firstName}</span>
          <span className="accent">{profile.lastName}.</span>
        </h1>
        <p className="hero-role">{profile.role}</p>
        <div className="shell-links">
          <a className="shell-primary-link" href="#work">Explore my work</a>
          <a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub &#8599;</a>
        </div>
      </div>
    </section>
  )
}
