import { useEffect, useRef, useState } from 'react'
import { params, phases, studies, studyIndex, type Theme } from './catalog'
import './lab.css'
const devices = { Desktop: 1280, Tablet: 820, Mobile: 390 }
type Device = keyof typeof devices
const sizes = Object.keys(devices) as Device[]
const initial =
  sizes.find((key) => key === params.get('size')) ??
  (innerWidth < 600 ? 'Mobile' : innerWidth < 1000 ? 'Tablet' : 'Desktop')

function Artboard({ id, theme, size }: { id: number; theme: Theme; size: Device }) {
  const host = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [width, setWidth] = useState(0)
  const [height, setHeight] = useState(800)
  useEffect(() => {
    const resize = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    resize.observe(host.current!)
    const receive = (event: MessageEvent) => {
      if (
        event.origin === location.origin &&
        event.source === frame.current?.contentWindow &&
        Number.isFinite(event.data?.height)
      )
        setHeight(event.data.height)
    }
    window.addEventListener('message', receive)
    return () => {
      resize.disconnect()
      window.removeEventListener('message', receive)
    }
  }, [])
  const pixels = devices[size]
  const zoom = Math.min(width / pixels, 1)
  const src = '/design-lab?frame=' + (id + 1) + '&theme=' + theme
  return (
    <div ref={host} className="artboard">
      <div className="ruler">
        <strong>
          0{id + 1} / {studies[id].name}
        </strong>
        <span>
          {pixels} px · {Math.round(zoom * 100)}%
        </span>
        <a href={src} target="_blank" rel="noreferrer">
          Full size ↗
        </a>
      </div>
      <div
        className="paper"
        style={{ width: pixels * zoom, height: Math.ceil(height * zoom), background: studies[id][theme][0] }}
      >
        {width > 0 && (
          <iframe
            title={studies[id].name + ' identity'}
            src={src}
            ref={frame}
            style={{ width: pixels, height, transform: 'scale(' + zoom + ')' }}
          />
        )}
      </div>
    </div>
  )
}
function Specs({ id, theme }: { id: number; theme: Theme }) {
  const study = studies[id]
  return (
    <article>
      <strong>{study.name}</strong>
      <div className="palette">
        {study[theme].map((color) => (
          <span key={color}>
            <i style={{ background: color }} /> {color}
          </span>
        ))}
      </div>
      <p>{study.note}</p>
      <p>{study.try}</p>
      <p>
        {study.type} · {study.spacing}
      </p>
      <p>React Bits · {study.bits}</p>
    </article>
  )
}
export function Lab() {
  const [id, pick] = useState(studyIndex('concept'))
  const [other, pair] = useState(studyIndex('with', (id + 1) % 5))
  const [compare, split] = useState(params.has('with') && id !== other)
  const [size, resize] = useState<Device>(initial)
  const [theme, tint] = useState<Theme>(params.get('theme') === 'dark' ? 'dark' : 'light')
  const [iteration, replay] = useState(0)
  const [info, explain] = useState(false)
  const scroll = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const query = new URLSearchParams({ concept: String(id + 1), size, theme })
    if (compare) query.set('with', String(other + 1))
    history.replaceState(null, '', '?' + query)
    scroll.current?.scrollTo(0, 0)
  }, [id, size, theme, compare, other, iteration])
  const columns = compare ? [id, other] : [id]
  return (
    <main className="lab">
      <header>
        <div className="brand">
          <svg
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5" />
          </svg>{' '}
          Design Lab
        </div>
        <select aria-label="Portfolio phase" defaultValue="0">
          {phases.map((p, i) => (
            <option key={p} disabled={i > 0} value={i}>
              {String(i + 1).padStart(2, '0')} · {p}
              {i > 0 ? ' (locked)' : ''}
            </option>
          ))}
        </select>
        <div className="tools">
          <div role="group" aria-label="Preview size">
            {sizes.map((d) => (
              <button key={d} aria-pressed={d === size} onClick={() => resize(d)}>
                {d}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Preview theme">
            {(['light', 'dark'] as const).map((t) => (
              <button key={t} aria-pressed={t === theme} onClick={() => tint(t)}>
                {t === 'light' ? 'Light' : 'Dark'}
              </button>
            ))}
          </div>
          <button onClick={() => replay((n) => n + 1)} title="Replay animations" aria-label="Replay">
            ↻ <span>Replay</span>
          </button>
          <button aria-pressed={compare} onClick={() => split(!compare)} aria-label="Compare" title="Compare">
            <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" aria-hidden="true">
              <rect x="1" y="2" width="6" height="14" rx="1" />
              <rect x="11" y="2" width="6" height="14" rx="1" />
            </svg>
            <span>Compare</span>
          </button>
        </div>
      </header>
      <nav aria-label="Identity studies">
        {studies.map((s, i) => (
          <button
            key={s.name}
            aria-pressed={id === i}
            onClick={() => {
              if (i === other) pair(id)
              pick(i)
            }}
          >
            <i style={{ background: s.dark[3] }} />
            {s.name}
          </button>
        ))}
      </nav>
      <div className="context">
        <span>
          React Bits{' '}
          <b>
            {studies[id].bits}
            {compare && ' / ' + studies[other].bits}
          </b>
        </span>
        {compare && (
          <label>
            vs{' '}
            <select aria-label="Compare with" value={other} onChange={(e) => pair(Number(e.target.value))}>
              {studies.map((s, i) => (
                <option key={s.name} disabled={i === id} value={i}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <button
          aria-expanded={info}
          onClick={() => {
            explain(!info)
            scroll.current?.scrollTo(0, 0)
          }}
        >
          Design notes {info ? '−' : '+'}
        </button>
      </div>
      <div ref={scroll} className="workspace">
        {info && (
          <div className="columns notes">
            {columns.map((n) => (
              <Specs key={n} id={n} theme={theme} />
            ))}
          </div>
        )}
        <div className="columns">
          {columns.map((n, i) => (
            <Artboard
              key={i + '-' + iteration + '-' + n + '-' + theme + '-' + size}
              id={n}
              theme={theme}
              size={size}
            />
          ))}
        </div>
      </div>
    </main>
  )
}
