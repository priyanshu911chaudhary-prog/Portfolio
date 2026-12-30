import AgentRelay from '../components/react-bits/AgentRelay/AgentRelay'
import { useState } from 'react'
import { Section } from '../components/layout/Section'
import { Contours } from '../components/Contours'
import PillNav from '../components/react-bits/PillNav/PillNav'
import ScrollFloat from '../components/react-bits/ScrollFloat/ScrollFloat'
import StarBorder from '../components/react-bits/StarBorder/StarBorder'
import FadeContent from '../components/react-bits/FadeContent/FadeContent'
import { featuredProjects, type FeaturedProject } from '../content/site'
import { buildNotes } from '../content/buildNotes'
import '../styles/behind-build.css'

const projects = featuredProjects.map(({ name }) => ({ label: name }))

function FlowDiagram({ id }: { id: FeaturedProject['id'] }) {
  const note = buildNotes[id]
  const [scenario, setScenario] = useState(1)
  const agents = note.options.map((name, i) => ({
    id: String(i), name, task: note.tasks[i], color: 'var(--color-accent)',
  }))

  return (
    <div className="build-figure">
      <Contours className="build-terrain" />
      <div className="build-board">
        <p className="build-prompt">Choose a scenario</p>
        <AgentRelay agents={agents} label={note.sourceLabel} width={620} spacing={30}
          ariaLabel={note.topic + ' scenario'} value={String(scenario)}
          onChange={value => setScenario(Number(value))} />
        <p aria-live="polite">{note.results[scenario]}</p>
      </div>
    </div>
  )
}

export function BehindBuildSection({ theme }: { theme: 'dark' | 'light' }) {
  const [index, setIndex] = useState(0)
  const project = featuredProjects[index]
  const note = buildNotes[project.id]
  const base = project.repositoryUrl + '/blob/' + note.revision + '/'
  const accent = theme === 'dark' ? '#5d9fff' : '#195bd6'
  const heading = (
    <div className="build-heading">
      <ScrollFloat id="build-heading" containerClassName="section-heading" distance={38}
        stretch={1.1} ease="power2.out" scrollStart="top 96%" scrollEnd="top 79%">
        Behind the build.
      </ScrollFloat>
      <PillNav items={projects} onItemClick={(_, i) => setIndex(i)} theme={theme}
        layout="joined" size="md" surface="glass" itemStyle="plain" hoverEffect="glide"
        indicator="pill" collapse="never" intro={false} highlightColor={accent}
        highlightTextColor={theme === 'dark' ? '#09090b' : '#fff'}
        ariaLabel="Choose a project" />
    </div>
  )

  return (
    <Section id="build" className="behind-build" title="Behind the build." heading={heading}>
      <FadeContent key={project.id} className="build-story" trigger="mount" duration={.4}>
        <article>
          <div className="build-topic">0{index + 1}<span />{note.topic}</div>
          <h3>{note.title}</h3>
          <p>{note.challenge}</p>
          <p>{note.decision}</p>
          <div className="build-links">
            <StarBorder as="a" href={base + note.source} target="_blank" rel="noopener noreferrer"
              radius={26} theme={theme} color={accent} sparkle={false}
              backgroundColor="var(--color-surface)" borderColor="var(--color-border)" textColor="var(--color-text)">
              Read code ↗
            </StarBorder>
            <a href={base + note.test} target="_blank" rel="noopener noreferrer">See test ↗</a>
          </div>
        </article>
        <FlowDiagram id={project.id} />
      </FadeContent>
    </Section>
  )
}
