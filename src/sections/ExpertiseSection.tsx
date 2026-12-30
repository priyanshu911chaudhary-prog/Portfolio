import { useState, useSyncExternalStore, type CSSProperties } from 'react'
import { PauseIcon, PlayIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Contours } from '../components/Contours'
import FadeContent from '../components/react-bits/FadeContent/FadeContent'
import AnimatedContent from '../components/react-bits/AnimatedContent/AnimatedContent'
import { Section } from '../components/layout/Section'
import LogoLoop from '../components/react-bits/LogoLoop/LogoLoop'
import MagicBento from '../components/react-bits/MagicBento/MagicBento'
import ScrollFloat from '../components/react-bits/ScrollFloat/ScrollFloat'
import { capabilities } from '../content/site'
import type { ResolvedTheme } from '../hooks/useTheme'
import '../styles/expertise.css'

const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)')
function subscribeMotion(change: () => void) {
  motionQuery.addEventListener('change', change)
  return () => motionQuery.removeEventListener('change', change)
}

const tools = [...new Set([...capabilities.flatMap(area => area.technologies), 'JavaScript', 'ts-morph'])]
const initials = new Map([['ts-morph', 'ts'], ['Pinecone', 'P'], ['BullMQ', 'BQ']])
const logos = tools.map(name => {
  const slug = name.toLowerCase().replace('.', '')
  return {
    title: name,
    node: (
      <span className={'tech-mark tech-mark--' + slug}>
        {initials.has(name)
          ? <i aria-hidden="true">{initials.get(name)}</i>
          : <img src={'/tech/' + slug + '.svg'} alt="" draggable={false} />}
        <span>{name}</span>
      </span>
    ),
  }
})

const rows = [logos.filter((_, i) => i % 2 === 0), logos.filter((_, i) => i % 2 === 1)]

function TechStack({ motion }: { motion: boolean }) {
  const [paused, setPaused] = useState(false)
  const running = motion && !paused
  return (
    <div className="tech-stack">
      {running ? (
        <div className="tech-stack__rows">
          {rows.map((row, i) => (
            <LogoLoop key={i} logos={row} direction={i === 0 ? 'left' : 'right'}
              speed={36} logoHeight={34} gap={44} intro={false} pauseOnHover draggable
              fadeOutWidth={.07} ariaLabel={'Technologies I use, row ' + (i + 1)} />
          ))}
        </div>
      ) : (
        <ul className="tech-stack__all" aria-label="Technologies I use">
          {logos.map(({ title, node }) => <li key={title}>{node}</li>)}
        </ul>
      )}
      {motion && (
        <button type="button" onClick={() => setPaused(!paused)}
          title={paused ? 'Resume both logo rows' : 'Pause and show all technologies'}
          aria-label={paused ? 'Resume both logo rows' : 'Pause and show all technologies'}>
          <HugeiconsIcon icon={paused ? PlayIcon : PauseIcon} size={17} strokeWidth={2} />
        </button>
      )}
    </div>
  )
}

const skills = capabilities.map(({ id, name, description, technologies }, index) => ({
  id,
  content: (
    <article className="skill">
      <span className="skill-index">0{index + 1}</span>
      <FadeContent effect="focus" duration={.55} blur={4} initialOpacity={.45}>
        <h3>{name}</h3>
      </FadeContent>
      <p>{description}</p>
      <AnimatedContent className="skill-tools" targetSelector="li" distance={9}
        duration={.45} stagger={.045} initialOpacity={.4}>
        <ul className="skill-tags" aria-label={name + ' technologies'}>
          {technologies.map(tech => <li key={tech}>{tech}</li>)}
        </ul>
      </AnimatedContent>
    </article>
  ),
}))

const gridStyle = {
  gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
  gridAutoRows: 'auto',
  '--mb-surface': 'var(--skill-surface)',
  '--mb-edge': 'var(--color-border)',
  '--mb-ink': 'var(--color-text)',
} as CSSProperties

export function ExpertiseSection({ theme }: { theme: ResolvedTheme }) {
  const motion = useSyncExternalStore(subscribeMotion, () => motionQuery.matches)
  const heading = (
    <ScrollFloat id="expertise-heading" containerClassName="section-heading"
      distance={38} stretch={1.1} ease="power2.out" scrollStart="top 96%" scrollEnd="top 79%">
      Expertise.
    </ScrollFloat>
  )
  return (
    <Section id="expertise" title="Expertise." className="expertise" heading={heading}>
      <div className="expertise-terrain" aria-hidden="true">
        <Contours className="terrain-top" />
        <Contours className="terrain-side" />
        <Contours className="terrain-base" />
      </div>
      <MagicBento items={skills} className="skill-grid" theme={theme} style={gridStyle}
        columns={12} radius={26} gap={20}
        glowColor={theme === 'dark' ? '#5d9fff' : '#195bd6'} spotlightRadius={300}
        textAutoHide={false} clickEffect={false} disableAnimations={!motion} />
      <TechStack motion={motion} />
    </Section>
  )
}
