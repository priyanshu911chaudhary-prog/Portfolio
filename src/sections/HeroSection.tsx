import { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { EmailActions, SocialButtons } from '../components/HeroActions'
import TechText from '../components/react-bits/TechText/TechText'
import type { ResolvedTheme } from '../hooks/useTheme'
import { builds, profile } from '../content/site'
import RotatingText from '../components/react-bits/RotatingText/RotatingText'
import '../styles/hero.css'

const displayFont = '"Space Grotesk Variable", Arial, sans-serif'
const buildList = new Intl.ListFormat('en').format(builds)
const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)')
const compactQuery = window.matchMedia('(max-width: 640px)')
const Topography = lazy(() => import('../components/react-bits/Topography/Topography'))
const candidate = import.meta.env.DEV ? new URLSearchParams(location.search).get('bg') : null
const BackgroundPreview = import.meta.env.DEV && (candidate === 'aurora' || candidate === 'lines')
  ? lazy(() => import('../design-lab/BackgroundPreview'))
  : null

function subscribeMedia(change: () => void) {
  motionQuery.addEventListener('change', change)
  compactQuery.addEventListener('change', change)
  return () => {
    motionQuery.removeEventListener('change', change)
    compactQuery.removeEventListener('change', change)
  }
}

function documentVisible() {
  return document.visibilityState === 'visible'
}

function subscribeVisibility(change: () => void) {
  document.addEventListener('visibilitychange', change)
  return () => document.removeEventListener('visibilitychange', change)
}

const palette = {
  dark: { text: '#F5F5F1', accent: '#5D9FFF' },
  light: { text: '#102449', accent: '#195BD6' },
} as const

type HeroSectionProps = { theme: ResolvedTheme }

export function HeroSection({ theme }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null)
  const motionAllowed = useSyncExternalStore(subscribeMedia, () => motionQuery.matches)
  const compact = useSyncExternalStore(subscribeMedia, () => compactQuery.matches)
  const pageVisible = useSyncExternalStore(subscribeVisibility, documentVisible, () => true)
  const [heroVisible, setHeroVisible] = useState(true)
  const [canvasReady, setCanvasReady] = useState(false)
  const colors = palette[theme]
  const light = theme === 'light'
  const enhanced = motionAllowed && canvasReady
  const active = enhanced && heroVisible && pageVisible

  useEffect(() => {
    let alive = true
    const ready = async () => {
      try {
        await document.fonts.ready
        const testCanvas = document.createElement('canvas')
        const supported = Boolean(testCanvas.getContext('2d'))
        if (alive) setCanvasReady(supported)
      } catch {
        // The real HTML heading remains visible if canvas setup fails.
      }
    }
    void ready()
    return () => { alive = false }
  }, [])

  useEffect(() => {
    const hero = heroRef.current
    if (!hero || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting))
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={heroRef} id="home" className="cinematic-hero" aria-labelledby="hero-heading">
      <div className="hero-dot-fallback" aria-hidden="true" />
      <Suspense fallback={null}>
        {BackgroundPreview && motionAllowed ? (
          <BackgroundPreview name={candidate} theme={theme} compact={compact} />
        ) : (
          <div className="hero-terrain" aria-hidden="true">
            <Topography
              key={motionAllowed ? 'animated' : 'static'}
              color={colors.accent}
              lightMode={light}
              intro={false}
              speed={.12}
              lineCount={16}
              lineWidth={light ? 1.5 : 1.35}
              depthOfField={.06}
              brightness={light ? 1.75 : 1.4}
              elevation={.8}
              mouseInteraction={motionAllowed && !compact}
              clickEffect="none"
              glow={light ? 0 : .52}
              fog={.17}
              opacity={light ? .92 : 1}
              dpr={1}
            />
          </div>
        )}
      </Suspense>
      <div className="page-container cinematic-hero__inner">
        <p className="hero-status">
          <span className="availability-dot" aria-hidden="true" />
          Open to internships
        </p>
        <div className="hero-name-stage">
          <h1 id="hero-heading" className={enhanced ? 'hero-sr-only' : 'hero-name-static'}>
            {profile.firstName}
          </h1>
          {enhanced && (
            <div className="hero-tech" aria-hidden="true">
              <TechText
                text={profile.firstName}
                fontFamily={displayFont}
                fontWeight={700}
                fontSize={216}
                letterSpacing={-0.052}
                color={colors.text}
                accentColor={colors.accent}
                intro="metrics"
                introDuration={1.15}
                reach={compact ? 52 : 140}
                strokeWidth={compact ? 1.2 : 2}
                dashLength={compact ? 3 : 5}
                speed={0.9}
                labels={!compact}
                draggable={!compact}
              />
            </div>
          )}
        </div>

        <p className="hero-sr-only">I build {buildList}.</p>
        <div className="hero-build" aria-hidden="true">
          I build
          {enhanced ? (
            <RotatingText
              texts={builds}
              effect="slide"
              direction="up"
              highlight
              highlightColor="var(--hero-blue)"
              animatePresenceMode="sync"
              staggerFrom="last"
              staggerDuration={0.007}
              splitLevelClassName="hero-build-word"
              rotationInterval={3400}
              transition={{ type: 'tween', ease: [0.4, 0, 0.2, 1], duration: 0.42 }}
              auto={active}
              pauseOnHover
            />
          ) : (
            <span className="hero-build-static">{builds[0]}</span>
          )}
        </div>

        <p className="hero-intro">
          I’m a computer science student at <strong>{profile.university}</strong> with a love for
          full-stack development, applied AI, and creative coding for the web.
        </p>

        <EmailActions />
        <SocialButtons />
      </div>
    </section>
  )
}
