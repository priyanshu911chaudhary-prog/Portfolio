import { useState } from 'react'
import { featuredProjects as work, creativeProjects, profile, capabilities } from '../content/site'
import AnimatedContent from '../components/react-bits/AnimatedContent/AnimatedContent'
import FadeContent from '../components/react-bits/FadeContent/FadeContent'
import Magnet from './bits/Magnet'
import BlurText from './bits/BlurText'

const tech: Record<string, string> = {
  'Next.js': 'Web application framework',
  Fastify: 'HTTP server framework',
  PostgreSQL: 'Relational database',
  'ts-morph': 'TypeScript code analysis',
  Gemini: 'Generative AI model',
  RabbitMQ: 'Message broker',
  LangGraph: 'AI workflow orchestration',
  MongoDB: 'Document database',
  Redis: 'In-memory data store',
}
const positions = [
  [50, 15],
  [80, 38],
  [69, 81],
  [31, 81],
  [20, 38],
]
export function Circuit() {
  const [id, select] = useState(0)
  const [node, inspect] = useState(0)
  const p = work[id]
  return (
    <div className="circuit">
      <div className="signal">
        <span aria-hidden="true">⌘</span> P / Systems <span>{profile.availability}</span>
      </div>
      <div className="console-title">
        <h1>
          Priyanshu<span>_</span>
        </h1>
        <p>Computer science student exploring backend infrastructure, generative AI and developer tools.</p>
      </div>
      <div className="console">
        <div className="rail">
          <h2 className="micro">Projects / 03</h2>
          {work.map((item, i) => (
            <button
              key={item.id}
              onClick={() => {
                select(i)
                inspect(0)
              }}
              aria-pressed={id === i}
            >
              <small>0{i + 1}</small>
              {item.name}
            </button>
          ))}
        </div>
        <div className="plot">
          <div className="micro">Technology map</div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {positions.map(([x, y], i) => (
              <path d={'M50 50 L' + x + ' ' + y} key={i} className={node === i ? 'current' : ''} />
            ))}
          </svg>
          <strong>{p.name}</strong>
          {p.technologies.map((t, i) => (
            <button
              key={t}
              onClick={() => inspect(i)}
              aria-pressed={node === i}
              style={{ left: positions[i][0] + '%', top: positions[i][1] + '%' }}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="inspect" aria-live="polite">
          <AnimatedContent trigger="mount" distance={10} duration={0.38} key={id} initialOpacity={0.55}>
            <h2>{p.name}</h2>
            <p>{p.description}</p>
            <a href={p.repositoryUrl} target="_blank" rel="noreferrer">
              Repository ↗
            </a>
          </AnimatedContent>
          <FadeContent trigger="mount" duration={0.35} key={p.technologies[node]} initialOpacity={0.55}>
            <b>{p.technologies[node]}</b>
            <p>{tech[p.technologies[node]]}</p>
          </FadeContent>
        </div>
      </div>
      <div className="terminal-end">
        Select a technology to inspect its role.{' '}
        <a href={profile.githubUrl} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
      </div>
    </div>
  )
}

const paints = ['#f9c931', '#a98af6', '#86dcb0', '#ff907a']
function Sticker({ i }: { i: number }) {
  const shape = [
    'M100 4Q123 4 125 38 Q150 11 170 30 Q189 50 162 75 Q196 77 196 100 Q196 123 162 125 Q189 150 170 170 Q150 189 125 162 Q123 196 100 196 Q77 196 75 162 Q50 189 30 170 Q11 150 38 125 Q4 123 4 100 Q4 77 38 75 Q11 50 30 30 Q50 11 75 38 Q77 4 100 4Z',
    'M8 56 100 10 192 56 192 144 100 190 8 144Z',
    'M100 3 Q116 84 197 100 Q116 116 100 197 Q84 116 3 100 Q84 84 100 3Z',
    'M10 112 Q-5 45 61 50 Q95 -23 142 42 Q207 32 182 104 Q211 157 145 156 Q111 211 67 161 Q4 177 10 112Z',
  ][i]
  return (
    <svg viewBox="-5 -5 216 216" stroke="#241833" strokeWidth="4" strokeLinejoin="round" aria-hidden="true">
      <path d={shape} fill="#241833" transform="translate(3 7)" />
      <path d={shape} fill={paints[i]} />
      {i === 1 ? (
        <g fill="none">
          <path d="M8 56 100 103 192 56M100 103V190M8 85 100 132 192 85M8 114 100 161 192 114" />
          <ellipse cx="100" cy="56" rx="33" ry="16" fill="#f9c931" />
        </g>
      ) : (
        <g transform={i === 2 ? 'translate(40 40) scale(.6)' : 'rotate(-9 100 100)'}>
          <ellipse cx="81" cy="88" rx="6" ry="15" fill="#241833" />
          <ellipse cx="118" cy="88" rx="6" ry="15" fill="#241833" />
          <path d="M68 115Q100 150 132 115" strokeLinecap="round" fill="none" strokeWidth="5" />
        </g>
      )}
    </svg>
  )
}

export function SoftPress({ reduced }: { reduced: boolean }) {
  const [id, set] = useState(0)
  const [offset, shuffle] = useState(0)
  return (
    <div className="soft">
      <div className="playhead">
        <span>Priyanshu</span>
        <a href={'mailto:' + profile.email}>Say hello ↗</a>
      </div>
      <div className="pinboard">
        <div className="hello">
          <h1>
            Code with
            <br />
            <em>character.</em>
          </h1>
          <p>
            I’m Priyanshu, a computer science student who likes building developer tools as much as playful 3D
            experiences.
          </p>
        </div>
        <div className="toys">
          {[0, 1, 2, 3].map((i) => (
            <button
              key={i}
              title={capabilities[i].name}
              aria-label={capabilities[i].name}
              aria-pressed={id === i}
              className={'slot pos' + ((i + offset) % 4)}
              onClick={() => set(i)}
            >
              <Magnet maxOffset={8} tilt={10} scale={1.05} padding={8} disabled={reduced}>
                <Sticker i={i} />
              </Magnet>
            </button>
          ))}
        </div>
      </div>
      <div className="play-footer">
        <button className="shuffle" onClick={() => shuffle((offset + 1) % 4)}>
          Shuffle ↻
        </button>
        <div aria-live="polite">
          {reduced ? (
            <h2>{capabilities[id].name}</h2>
          ) : (
            <BlurText
              key={id}
              text={capabilities[id].name}
              className="play-name"
              trigger="load"
              effect="tilt"
              delay={50}
              distance={13}
              stepDuration={0.22}
            />
          )}
          <p>{capabilities[id].description}</p>
        </div>
        <button onClick={() => set((id + 1) % 4)} aria-label="Next discipline">
          0{id + 1} / 04 &nbsp; →
        </button>
      </div>
    </div>
  )
}

export function Afterimage() {
  const [index, select] = useState(0)
  const project = creativeProjects[index]
  const change = (by: number) => select((index + by + creativeProjects.length) % creativeProjects.length)
  return (
    <div className="film">
      <div className="film-top micro">
        <b>
          P <span>/</span> Creative development
        </b>
        <span>Full-stack engineering &amp; AI</span>
      </div>
      <h1>Priyanshu</h1>
      <div className="photo">
        <FadeContent key={project.name} trigger="mount" duration={0.52} initialOpacity={0.55} effect="fade">
          <img
            src={project.preview}
            alt={
              index ? 'Net-Craft Studio’s typeset home page' : 'Colorful Fizzi soda cans on a wooden table'
            }
          />
        </FadeContent>
        <div className="frame-label micro">Frame 0{index + 1} / 02</div>
      </div>
      <div className="strip">
        <div className="thumbs">
          {creativeProjects.map((p, i) => (
            <button
              key={p.name}
              aria-pressed={index === i}
              aria-label={'Show ' + p.name}
              onClick={() => select(i)}
            >
              <img src={p.preview} alt="" />
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <a href={project.url} target="_blank" rel="noreferrer">
            {project.name} ↗
          </a>
          <p>{project.description}</p>
        </div>
        <div className="next">
          <button aria-label="Previous frame" onClick={() => change(-1)}>
            ←
          </button>
          <button aria-label="Next frame" onClick={() => change(1)}>
            →
          </button>
        </div>
      </div>
    </div>
  )
}
