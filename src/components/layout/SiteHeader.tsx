import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { CSSProperties } from 'react'
import type { ResolvedTheme, ThemePreference } from '../../hooks/useTheme'
import { navigation } from '../../content/site'
import PillNav from '../react-bits/PillNav/PillNav'
import SquishSwitch from '../react-bits/SquishSwitch/SquishSwitch'

type SiteHeaderProps = {
  onThemeChange: (theme: ThemePreference) => void
  theme: ResolvedTheme
}

const navItems = navigation.map(({ id, label }) => ({ label, href: '#' + id }))
const compactQuery = '(max-width: 740px)'
const navStyle = {
  '--pn-inner': '44px',
  '--pn-h': '54px',
  '--pn-pad': '5px',
  '--pn-x': '16px',
  '--pn-mark': '30px',
  '--pn-ring': 'var(--color-accent)',
  '--pn-edge': 'var(--color-border)',
  '--pn-text': 'var(--color-muted)',
} as CSSProperties

function subscribeCompact(change: () => void) {
  const media = window.matchMedia(compactQuery)
  media.addEventListener('change', change)
  return () => media.removeEventListener('change', change)
}

function isCompact() {
  return window.matchMedia(compactQuery).matches
}

export function SiteHeader({ onThemeChange, theme }: SiteHeaderProps) {
  const compact = useSyncExternalStore(subscribeCompact, isCompact, () => true)
  const headerRef = useRef<HTMLElement | null>(null)
  const [activeHref, setActiveHref] = useState('#home')
  const dark = theme === 'dark'

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const threshold = Math.max(120, (headerRef.current?.getBoundingClientRect().bottom ?? 0) + 24)
      let current = '#home'
      for (const { id } of navigation) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= threshold) current = '#' + id
      }
      setActiveHref(current)
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('hashchange', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header ref={headerRef} className="floating-header">
      <div className="floating-header__inner">
        <a className="floating-brand" href="#home" aria-label="Priyanshu home">
          <svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true">
            <use href="/favicon.svg?v=2#signature" />
          </svg>
        </a>
        <div className="floating-header__nav-slot">
          <PillNav
            items={navItems}
            activeHref={activeHref}
            onItemClick={(item) => { if (item.href) setActiveHref(item.href) }}
            theme={theme}
            layout="joined"
            size="lg"
            surface="glass"
            itemStyle="plain"
            hoverEffect="glide"
            indicator="pill"
            highlightColor={dark ? '#5D9FFF' : '#195BD6'}
            highlightTextColor={dark ? '#09090B' : '#FFFFFF'}
            barColor={dark ? 'rgba(21, 21, 24, 0.94)' : 'rgba(255, 255, 255, 0.84)'}
            textColor={dark ? '#F5F5F1' : '#102449'}
            bounce={0.2}
            stretch={0.3}
            intro={false}
            collapse={compact ? 'always' : 'never'}
            ariaLabel="Main navigation"
            className="portfolio-pill-nav"
            style={navStyle}
          />
        </div>
        <div className="floating-theme" title={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
          <SquishSwitch
            ariaLabel="Dark mode"
            checked={dark}
            onChange={enabled => onThemeChange(enabled ? 'dark' : 'light')}
            width={76}
            height={40}
            radius={20}
            trackColor="#d5e4f9"
            trackOnColor="#1b1c23"
            thumbColor="#ffffff"
            thumbOnColor="#5d9fff"
            stretch={62}
          />
          <svg width="76" height="40" viewBox="0 0 76 40" fill="none" stroke="currentColor"
            strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <g className="theme-sun">
              <circle cx="20" cy="20" r="4" />
              <path d="M20 10v2m0 16v2m10-10h-2m-16 0h-2m17-7-1.5 1.5m-11 11L13 27m0-14 1.5 1.5m11 11L27 27" />
            </g>
            <path className="theme-moon" d="M64 22a8.4 8.4 0 0 1-10-10 8.4 8.4 0 1 0 10 10Z" />
          </svg>
        </div>
      </div>
    </header>
  )
}
