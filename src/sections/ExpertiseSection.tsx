import { useState } from 'react'
import { Section } from '../components/layout/Section'
import ScrollFloat from '../components/react-bits/ScrollFloat/ScrollFloat'
import { capabilities, technologyTracks } from '../content/site'
import '../styles/expertise.css'

function LayerDiagram() {
  return (
    <svg className="expertise-diagram" viewBox="0 0 320 226" fill="none" aria-hidden="true">
      <defs>
        <pattern id="expertise-grid" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="matrix(1 .45 -1 .45 160 0)">
          <path d="M0 20V0H20" stroke="currentColor" strokeOpacity=".5" />
        </pattern>
      </defs>
      {capabilities.map(({ name }, index) => (
        <g key={name} transform={`translate(0 ${(3 - index) * 32})`}>
          <g className="expertise-plane">
            <path d="M20 65 160 2 300 65 160 128Z" fill="var(--color-bg)" fillOpacity=".82" stroke="currentColor" />
            <path d="M20 65 160 2 300 65 160 128Z" fill="url(#expertise-grid)" />
            <circle cx="160" cy="128" r="2" fill="currentColor" />
          </g>
        </g>
      ))}
    </svg>
  )
}

function TechnologyTracks() {
  const [paused, setPaused] = useState(false)
  return (
    <div className="expertise-tools" data-paused={paused}>
      <div className="expertise-caption">
        Technologies
        <button type="button" onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play technology tracks' : 'Pause technology tracks'}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? 'M4 2L14 8 4 14Z' : 'M3 2H6V14H3ZM10 2H13V14H10Z'} />
          </svg>
        </button>
      </div>
      {technologyTracks.map(track => (
        <div className="expertise-track" key={track[0]}>
          {[0, 1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1}>
              {track.map(name => <li key={name}>{name}</li>)}
            </ul>
          ))}
        </div>
      ))}
    </div>
  )
}

export function ExpertiseSection() {
  return (
    <Section id="expertise" title="How I build." className="expertise" heading={
      <div className="expertise-intro">
        <p className="expertise-caption">Engineering expertise</p>
        <ScrollFloat id="expertise-heading" containerClassName="section-heading"
          distance={40} stretch={1.15} stagger={0.035} ease="power2.out"
          scrollStart="top 95%" scrollEnd="top 74%">How I build.</ScrollFloat>
        <LayerDiagram />
      </div>
    }>
      <ol className="expertise-list">
        {capabilities.map(({ name, description }, index) => (
          <li key={name}>
            <span aria-hidden="true">0{index + 1}</span>
            <div>
              <h3>{name}</h3>
              <p className="muted">{description}</p>
            </div>
          </li>
        ))}
      </ol>
      <TechnologyTracks />
    </Section>
  )
}
