import { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore, type ComponentType } from 'react'
import type { RotatingTextProps } from '../components/react-bits/RotatingText/RotatingText'
import type { ResolvedTheme } from '../hooks/useTheme'
import { profile } from '../content/site'
import ParticleText from '../components/react-bits/ParticleText/ParticleText'
import StarBorder from '../components/react-bits/StarBorder/StarBorder'
import Particles from '../components/react-bits/Particles/Particles'
import '../styles/hero.css'

const HERO_MOTION = '(min-width: 760px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const roles = ['Full-Stack Engineering', 'Generative AI', 'Creative Development']
const RotatingText = lazy<ComponentType<RotatingTextProps>>(() => import('../components/react-bits/RotatingText/RotatingText')
  .catch(() => ({ default: () => <>{roles[0]}</> })))
const displayFont = '"Space Grotesk Variable", Arial, sans-serif'
const nameFontSize = 'clamp(3.25rem, 10vw, 9rem)'

function motionSnapshot() {
  return window.matchMedia(HERO_MOTION).matches
}

function subscribeMotion(change: () => void) {
  const media = window.matchMedia(HERO_MOTION)
  media.addEventListener('change', change)
  return () => media.removeEventListener('change', change)
}

function documentVisible() {
  return document.visibilityState === 'visible'
}

function subscribeVisibility(change: () => void) {
  document.addEventListener('visibilitychange', change)
  return () => document.removeEventListener('visibilitychange', change)
}

const palette = {
  dark: { text: '#F5F5F1', accent: '#5D9FFF', surface: '#151518', border: '#303039', dots: ['#5D9FFF', '#AAC6EE', '#F5F5F1'] },
  light: { text: '#18181B', accent: '#215DC1', surface: '#FFFFFF', border: '#DCDCD6', dots: ['#215DC1', '#7C98BE', '#626269'] },
} as const

type HeroSectionProps = { theme: ResolvedTheme }

export function HeroSection({ theme }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null)
  const motionAllowed = useSyncExternalStore(subscribeMotion, motionSnapshot, () => false)
  const pageVisible = useSyncExternalStore(subscribeVisibility, documentVisible, () => true)
  const [heroVisible, setHeroVisible] = useState(true)
  const [canvasReady, setCanvasReady] = useState(false)
  const [backdropReady, setBackdropReady] = useState(false)
  const colors = palette[theme]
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

  useEffect(() => {
    if (!active) return
    // Give the title time to gather before starting the independent backdrop.
    const id = window.setTimeout(() => setBackdropReady(true), 1550)
    return () => window.clearTimeout(id)
  }, [active])

  return (
    <section ref={heroRef} id="home" className="cinematic-hero" aria-labelledby="hero-heading">
      <div className="hero-dot-fallback" aria-hidden="true" />
      {enhanced && backdropReady && (
        <div className="hero-particle-backdrop" aria-hidden="true">
          <Particles
            particleCount={122}
            particleSpread={13}
            speed={0.065}
            particleColors={[...colors.dots]}
            moveParticlesOnHover={false}
            particleHoverFactor={0}
            alphaParticles
            particleBaseSize={92}
            sizeRandomness={0.65}
            cameraDistance={24}
            disableRotation
            pixelRatio={1}
            glow={0.25}
            twinkle={0.17}
            connections={false}
            clickBurst={false}
            intro={false}
            opacity={theme === 'dark' ? 0.58 : 0.35}
            lightMode={theme === 'light'}
            paused={!active}
          />
        </div>
      )}
      <div className="page-container cinematic-hero__inner">
        <p className="hero-availability">
          <span aria-hidden="true" className="availability-dot" />
          {profile.availability}
        </p>

        <div className="hero-name-stage">
          <h1 id="hero-heading" className={'hero-name-static' + (enhanced ? ' hero-name-static--hidden' : '')}>
            <span>{profile.firstName}</span>
            <span className="accent">{profile.lastName}.</span>
          </h1>
          {enhanced && (
            <div className="hero-particle-name" aria-hidden="true">
              <ParticleText
                text={profile.firstName}
                color={colors.text}
                highlightColor={colors.accent}
                fontFamily={displayFont}
                fontWeight={680}
                fontSize={nameFontSize}
                density={3}
                particleSize={3.4}
                intro="gather"
                scatter={115}
                gatherDuration={1250}
                stagger={220}
                idleDrift={0}
                pointerRepel={26}
                repelRadius={95}
                clickBurst={false}
                glow={false}
                className="hero-particle-line"
              />
              <ParticleText
                text={profile.lastName + '.'}
                color={colors.accent}
                highlightColor={colors.accent}
                fontFamily={displayFont}
                fontWeight={680}
                fontSize={nameFontSize}
                density={3}
                particleSize={3.4}
                intro="gather"
                scatter={115}
                gatherDuration={1250}
                stagger={220}
                idleDrift={0}
                pointerRepel={26}
                repelRadius={95}
                clickBurst={false}
                glow={false}
                className="hero-particle-line"
              />
            </div>
          )}
        </div>

        <p className="hero-role">
          <span className="hero-sr-only">Full-Stack Engineering, Generative AI and Creative Development</span>
          <span className="hero-role-visual" aria-hidden="true">
            {enhanced ? (
              <Suspense fallback={roles[0]}>
                <RotatingText
                  texts={roles}
                  effect="slide"
                  direction="up"
                  rotationInterval={3400}
                  animatePresenceMode="sync"
                  initial={{ y: '22%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: '-22%', opacity: 0 }}
                  transition={{ type: 'tween', duration: 0.36, ease: 'easeInOut' }}
                  staggerDuration={0}
                  splitBy="words"
                  pauseOnHover
                  auto={active}
                  mainClassName="hero-rotating-text"
                />
              </Suspense>
            ) : profile.role}
          </span>
        </p>
        <p className="hero-intro">Building at the intersection of engineering and creativity.</p>

        <div className="hero-actions">
          {enhanced ? (
            <StarBorder
              as="a"
              href="#work"
              className="hero-primary"
              theme={theme}
              color={colors.accent}
              trailColor={colors.accent}
              backgroundColor={colors.surface}
              textColor={colors.text}
              borderColor={colors.border}
              duration={4.7}
              thickness={1.4}
              radius={999}
              trailLength={0.32}
              stars={1}
              glow={0.45}
              sparkle={false}
              hover="brighten"
              clickPulse={false}
            >
              Explore my work <span aria-hidden="true">&rarr;</span>
            </StarBorder>
          ) : (
            <a className="hero-primary hero-primary--static" href="#work">
              Explore my work <span aria-hidden="true">&rarr;</span>
            </a>
          )}
          <a className="hero-secondary" href={profile.githubUrl} target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">&#8599;</span>
          </a>
        </div>
      </div>
      <a className="hero-scroll" href="#work" aria-label="Scroll to selected work">&darr;</a>
    </section>
  )
}
