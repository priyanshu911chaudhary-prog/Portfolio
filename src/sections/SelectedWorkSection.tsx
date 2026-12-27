import { useSyncExternalStore } from 'react'
import type { CSSProperties } from 'react'
import { Section } from '../components/layout/Section'
import { featuredProjects, type FeaturedProject } from '../content/site'
import type { ResolvedTheme } from '../hooks/useTheme'
import MagicBento, { MagicBentoArtwork, type MagicBentoItem } from '../components/react-bits/MagicBento/MagicBento'
import ElectricBorder from '../components/react-bits/ElectricBorder/ElectricBorder'
import ScrollFloat from '../components/react-bits/ScrollFloat/ScrollFloat'
import AnimatedContent from '../components/react-bits/AnimatedContent/AnimatedContent'
import FadeContent from '../components/react-bits/FadeContent/FadeContent'
import '../styles/selected-work.css'

type Layout = 'wide' | 'medium' | 'compact'
const wideQuery = '(min-width: 1080px)'
const mediumQuery = '(min-width: 760px)'
const motionQuery = '(min-width: 760px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

function subscribeLayout(change: () => void) {
  const queries = [window.matchMedia(wideQuery), window.matchMedia(mediumQuery)]
  queries.forEach(query => query.addEventListener('change', change))
  return () => queries.forEach(query => query.removeEventListener('change', change))
}

function getLayout(): Layout {
  if (window.matchMedia(wideQuery).matches) return 'wide'
  return window.matchMedia(mediumQuery).matches ? 'medium' : 'compact'
}

function subscribeMotion(change: () => void) {
  const query = window.matchMedia(motionQuery)
  query.addEventListener('change', change)
  return () => query.removeEventListener('change', change)
}

function motionEnabled() {
  return window.matchMedia(motionQuery).matches
}

function ProjectCard({ project, motion }: { project: FeaturedProject; motion: boolean }) {
  const technologies = (
    <ul className="work-card__technologies" aria-label={project.name + ' technologies'}>
      {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
    </ul>
  )
  return (
    <article className={'work-card work-card--' + project.id} aria-labelledby={'project-' + project.id}>
      <div className="work-card__art">
        {project.image ? (
          <img className="work-card__image" src={project.image.src} alt={project.image.alt} loading="lazy" decoding="async" />
        ) : (
          <>
            <MagicBentoArtwork visual={project.artwork} />
            {project.id !== 'fit-pro' && <span className="work-card__art-label">Illustration</span>}
          </>
        )}
      </div>
      <div className="work-card__summary">
        <p className="work-card__category">{project.category}</p>
        <h3 id={'project-' + project.id}>{project.name}</h3>
        <p className="work-card__description">{project.description}</p>
      </div>
      {motion ? (
        <FadeContent duration={0.48} initialOpacity={0.75} threshold={0.06} once>
          {technologies}
        </FadeContent>
      ) : technologies}
      <div className="work-card__links">
        <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" aria-label={'View ' + project.name + ' repository on GitHub'}>
          Repository <span aria-hidden="true">&#8599;</span>
        </a>
        {project.liveUrl && (
          <a className="work-card__live" href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={'Open ' + project.name + ' live app'}>
            Live app <span aria-hidden="true">&#8599;</span>
          </a>
        )}
      </div>
    </article>
  )
}

const bentoStyle = {
  '--mb-surface': 'var(--color-surface)',
  '--mb-ink': 'var(--color-text)',
  '--mb-muted': 'var(--color-muted)',
  '--mb-edge': 'var(--color-border)',
  '--mb-focus': 'var(--color-accent)',
} as CSSProperties

export function SelectedWorkSection({ theme }: { theme: ResolvedTheme }) {
  const layout = useSyncExternalStore(subscribeLayout, getLayout, (): Layout => 'compact')
  const motion = useSyncExternalStore(subscribeMotion, motionEnabled, () => false)
  const columns = layout === 'wide' ? 5 : layout === 'medium' ? 2 : 1
  const items: MagicBentoItem[] = featuredProjects.map(project => ({
    id: project.id,
    title: project.name,
    content: <ProjectCard project={project} motion={motion} />,
    cellDecoration: project.id === 'archon' && motion && layout === 'wide' ? (
      <ElectricBorder
        className="work-electric"
        color={theme === 'dark' ? '#5D9FFF' : '#215DC1'}
        glowColor={theme === 'dark' ? '#5D9FFF' : '#215DC1'}
        theme={theme}
        speed={0.5}
        chaos={0.19}
        spread={0.16}
        thickness={0.85}
        strands={1}
        glow={0.25}
        intensity={0.48}
        arcs={0}
        flicker={0}
        borderRadius={22}
        offset={-2}
        intro={false}
        interactive={false}
      />
    ) : undefined,
    colSpan: layout === 'wide' ? (project.id === 'archon' ? 3 : 2) : layout === 'medium' && project.id === 'archon' ? 2 : 1,
    rowSpan: layout === 'wide' && project.id === 'archon' ? 2 : 1,
  }))

  const grid = (
      <MagicBento
        key={layout + '-' + (motion ? 'motion' : 'static')}
        className="portfolio-bento"
        items={items}
        columns={columns}
        rowHeight={layout === 'wide' ? 376 : layout === 'medium' ? 382 : 360}
        gap={16}
        radius={22}
        theme={theme}
        glowColor={theme === 'dark' ? '#5D9FFF' : '#215DC1'}
        textAutoHide={false}
        enableBorderGlow={motion}
        enableSpotlight={motion}
        spotlightRadius={300}
        enableStars={false}
        enableTilt={false}
        enableMagnetism={false}
        clickEffect={false}
        intro={false}
        disableAnimations={!motion}
        style={bentoStyle}
      />
  )
  return (
    <Section
      id="work"
      title="Selected work."
      className="selected-work"
      heading={motion ? (
        <ScrollFloat
          id="work-heading"
          containerClassName="section-heading work-heading-float"
          effect="float"
          distance={40}
          stretch={1.15}
          stagger={0.035}
          ease="power2.out"
          scrollStart="top 95%"
          scrollEnd="top 74%"
          animationDuration={0.55}
        >Selected work.</ScrollFloat>
      ) : undefined}
    >
      {motion ? (
        <AnimatedContent
          key={layout}
          targetSelector=".magic-bento__cell"
          distance={16}
          duration={0.55}
          initialOpacity={0.6}
          stagger={0.09}
          threshold={0.09}
          once
        >
          {grid}
        </AnimatedContent>
      ) : grid}
    </Section>
  )
}
