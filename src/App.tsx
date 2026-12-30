import { useEffect, useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import { SiteHeader } from './components/layout/SiteHeader'
import { SiteFooter } from './components/layout/SiteFooter'
import { useTheme } from './hooks/useTheme'
import { HeroSection } from './sections/HeroSection'
import { SelectedWorkSection } from './sections/SelectedWorkSection'
import { ExpertiseSection } from './sections/ExpertiseSection'
import { CreativeLabSection } from './sections/CreativeLabSection'
import { BehindBuildSection } from './sections/BehindBuildSection'
import './styles/layout.css'
import './styles/navigation.css'

export default function App() {
  const { setPreference, resolvedTheme } = useTheme()
  const main = useRef<HTMLElement>(null)

  // Switching case studies or expanding the logo list shifts later scroll reveals.
  useEffect(() => {
    if (!main.current) return
    let height = main.current.offsetHeight
    const observer = new ResizeObserver(([entry]) => {
      const next = Math.round(entry.contentRect.height)
      if (height === next) return
      height = next
      ScrollTrigger.refresh(true)
    })
    observer.observe(main.current)
    return () => observer.disconnect()
  }, [])

  // The initial fragment can resolve before React mounts the section.
  useEffect(() => {
    const id = location.hash.slice(1)
    if (!id) return
    const frame = requestAnimationFrame(() => {
      if (location.hash.slice(1) === id && window.scrollY === 0) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader onThemeChange={setPreference} theme={resolvedTheme} />
      <main ref={main} id="main-content" tabIndex={-1}>
        <HeroSection theme={resolvedTheme} />
        <SelectedWorkSection theme={resolvedTheme} />
        <BehindBuildSection theme={resolvedTheme} />
        <ExpertiseSection theme={resolvedTheme} />
        <CreativeLabSection />
      </main>
      <SiteFooter theme={resolvedTheme} />
    </>
  )
}
