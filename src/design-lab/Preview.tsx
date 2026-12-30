import { useLayoutEffect, useSyncExternalStore, type CSSProperties } from 'react'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/fraunces/wght-italic.css'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource/anton/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import { params, studies, studyIndex } from './catalog'
import { Redshift, Fieldnotes } from './Print'
import { Circuit, SoftPress, Afterimage } from './Studio'
import './preview.css'
import './studio.css'

const media = matchMedia('(prefers-reduced-motion: reduce)')
const subscribe = (cb: () => void) => {
  media.addEventListener('change', cb)
  return () => media.removeEventListener('change', cb)
}
const index = studyIndex('frame')
const Study = [Redshift, Fieldnotes, Circuit, SoftPress, Afterimage][index]
const theme = params.get('theme') === 'dark' ? 'dark' : 'light'
const [bg, ink, muted, accent] = studies[index][theme]
document.title = studies[index].name + ' · Identity study'
document.body.style.background = bg

export function Preview() {
  const reduced = useSyncExternalStore(subscribe, () => media.matches)
  useLayoutEffect(() => {
    if (parent === window) return
    document.documentElement.style.overflow = 'hidden'
    const observer = new ResizeObserver(([entry]) => {
      parent.postMessage({ height: Math.ceil(entry.contentRect.height) }, location.origin)
    })
    observer.observe(document.getElementById('root')!)
    return () => observer.disconnect()
  }, [])
  return (
    <main
      className={theme}
      style={{ '--bg': bg, '--ink': ink, '--muted': muted, '--accent': accent } as CSSProperties}
    >
      <Study key={String(reduced)} reduced={reduced} />
    </main>
  )
}
