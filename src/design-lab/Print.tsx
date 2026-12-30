import { useState } from 'react'
import { featuredProjects as work, profile } from '../content/site'
import AnimatedContent from '../components/react-bits/AnimatedContent/AnimatedContent'
import Magnet from './bits/Magnet'
import BlurText from './bits/BlurText'

const pi = Math.PI
// Draw the back fins first. Each blade has its own radial orientation and light level.
function Sculpture({ form }: { form: number }) {
  const blades = Array.from({ length: 96 }, (_, i) => {
    const t = ((i + 0.5) * pi) / 48
    const c = Math.cos(t),
      s = Math.sin(t)
    const twist = form === 0 ? t / 2 : form === 1 ? 1.5 * t : 2 * t
    const u = Math.cos(twist),
      v = Math.sin(twist)
    const depth = 0.68
    const r = 161 + (form === 2 ? 20 * Math.sin(4 * t) : 0)
    const transform = [
      c * u - s * 0.22 * v,
      s * 0.68 * u + v * depth,
      -c * v - s * 0.22 * u,
      -s * 0.68 * v + u * depth,
      r * c,
      r * 0.68 * s,
    ]
    return {
      i,
      z: s,
      transform: 'matrix(' + transform.join(' ') + ')',
      shade: 0.11 + 0.46 * (0.5 + 0.5 * Math.sin(2 * twist + t + 0.25)),
    }
  }).sort((a, b) => a.z - b.z)
  return (
    <svg viewBox="-283 -258 566 516" aria-hidden="true" key={form} className="sculpture">
      <defs>
        <linearGradient id="fin" x1="0" y1="0" x2="1" y2=".8">
          <stop stopColor="#ff7953" />
          <stop offset=".36" stopColor="#fd3712" />
          <stop offset=".79" stopColor="#c21b06" />
          <stop offset="1" stopColor="#6d0d02" />
        </linearGradient>
      </defs>
      <g transform="rotate(-30)">
        {blades.map((b) => (
          <g key={b.i} transform={b.transform}>
            <rect
              x="-91"
              y="-55"
              width="182"
              height="110"
              rx="12"
              fill="url(#fin)"
              stroke="#6f1508"
              strokeWidth="3"
            />
            <rect
              x="-91"
              y="-55"
              width="182"
              height="110"
              rx="12"
              fill="#360d03"
              fillOpacity={b.shade}
              stroke="#ff5425"
              strokeWidth="2.6"
            />
            <path d="M-91 43V-43Q-91 -55 -79 -55H79" stroke="#ff9161" strokeWidth="1.5" fill="none" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export function Redshift({ reduced }: { reduced: boolean }) {
  const [form, turn] = useState(0)
  const [selected, set] = useState(0)
  const project = work[selected]
  return (
    <div className="red">
      <div className="red-top micro">
        <b>
          <i /> P / ENGINEERING
        </b>
        <span>Greater Noida, IN</span>
      </div>
      <div className="red-grid">
        <AnimatedContent trigger="mount" duration={0.6} distance={20} stagger={0.07} initialOpacity={0.5}>
          <h1>
            Priyanshu<span>.</span>
          </h1>
          <p>
            Computer science student building tools for code review, analysis and applied AI.
          </p>
          <a className="rule-link" href={'mailto:' + profile.email}>
            Get in touch ↗
          </a>
        </AnimatedContent>
        <button className="exhibit" onClick={() => turn((form + 1) % 3)} aria-label="Change sculpture">
          <Magnet disabled={reduced} padding={12} magnetStrength={16} maxOffset={12} tilt={12}>
            <Sculpture form={form} />
          </Magnet>
          <span className="micro">FIG. 0{form + 1} &nbsp; / &nbsp; Change form ↻</span>
        </button>
      </div>
      <section className="red-work">
        <h2 className="micro">Project index</h2>
        <div>
          {work.map((p, i) => (
            <button key={p.id} onClick={() => set(i)} aria-pressed={selected === i}>
              <sup>0{i + 1}</sup>
              {p.name}
            </button>
          ))}
        </div>
        <div key={project.id} aria-live="polite">
          <p>{project.description}</p>
          <a className="rule-link" href={project.repositoryUrl} target="_blank" rel="noreferrer">
            Source ↗
          </a>
        </div>
      </section>
    </div>
  )
}

// The line work is fixed. Only the sun moves as the range input changes.
const ridges = Array.from({ length: 6 }, (_, layer) => {
  const points = Array.from({ length: 241 }, (_, i) => {
    const x = i * 5
    const elevation =
      Math.cos(x * 0.009 + layer * 1.3) * 24 +
      Math.sin(x * 0.015 + layer) * 9 +
      Math.cos(x * 0.003 + layer * 2) * 34 +
      Math.sin(x * 0.046 + layer * 4) * 3 +
      2 * Math.sin(x * 0.19)
    return [x, 125 + layer * 32 + elevation * (1 - layer * 0.05)]
  })
  return 'M' + points.map(([x, y]) => x + ',' + y.toFixed(1)).join(' L') + ' V390 H0Z'
})
function Etching({ hour }: { hour: number }) {
  return (
    <svg viewBox="0 0 1200 305" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        {ridges.map((_, i) => (
          <pattern
            id={'lines' + i}
            key={i}
            width={6 - i * 0.6}
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform={'rotate(' + (32 - i * 13) + ')'}
          >
            <path d="M0 0V8" stroke="var(--ink)" strokeWidth={1 + i * 0.46} />
          </pattern>
        ))}
      </defs>
      <circle cx={160 + hour * 8.8} cy={143 - Math.sin((hour * pi) / 100) * 90} r="46" fill="var(--accent)" />
      {ridges.map((d, i) => (
        <g key={i}>
          <path d={d} fill="var(--bg)" />
          <path d={d} stroke="var(--ink)" strokeWidth="1.5" fill={'url(#lines' + i + ')'} />
        </g>
      ))}
    </svg>
  )
}
export function Fieldnotes({ reduced }: { reduced: boolean }) {
  const [hour, set] = useState(64)
  return (
    <div className="field">
      <div className="folio micro">
        <span>Engineering journal</span>
        <span aria-hidden="true">✳</span>
        <span>Greater Noida, India</span>
      </div>
      <h1>
        <em>Priyanshu</em>
      </h1>
      {reduced ? (
        <p className="subtitle">Full-stack engineering, AI & creative development</p>
      ) : (
        <BlurText
          text="Full-stack engineering, AI & creative development"
          trigger="load"
          delay={50}
          stepDuration={0.24}
          distance={10}
          blur={4}
          className="subtitle"
        />
      )}
      <div className="land">
        <Etching hour={hour} />
      </div>
      <div className="caption">
        <span>Plate I &nbsp; / &nbsp; The ridge</span>
        <label>
          Sun position{' '}
          <input
            type="range"
            aria-label="Sun position"
            min="0"
            max="100"
            value={hour}
            onChange={(e) => set(+e.target.value)}
          />
        </label>
      </div>
      <section className="journal">
        <div>
          <h2>
            Selected <em>work</em>
          </h2>
          <p>
            I study computer science at {profile.university}. My projects explore how people read code, review
            changes and make sense of their own data.
          </p>
        </div>
        <div>
          {work.map((p, i) => (
            <details key={p.id} open={i === 0}>
              <summary>
                <small>0{i + 1}</small>
                {p.name}
              </summary>
              <p>{p.description}</p>
              <a href={p.repositoryUrl} target="_blank" rel="noreferrer">
                Read the source ↗
              </a>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
