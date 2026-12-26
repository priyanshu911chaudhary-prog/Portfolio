import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { CSSProperties } from 'react'
import type { ResolvedTheme, ThemePreference } from '../../hooks/useTheme'
import { navigation } from '../../content/site'
import PillNav from '../react-bits/PillNav/PillNav'

type SiteHeaderProps = {
  preference: ThemePreference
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

export function SiteHeader({ preference, onThemeChange, theme }: SiteHeaderProps) {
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
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        current = '#contact'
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
        <div className="floating-header__nav-slot">
          <PillNav
            logo={<span className="floating-brand">PC.</span>}
            logoAlt="Priyanshu Chaudhary home"
            logoHref="#home"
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
            highlightColor={dark ? '#5D9FFF' : '#215DC1'}
            highlightTextColor={dark ? '#09090B' : '#FFFFFF'}
            barColor={dark ? 'rgba(21, 21, 24, 0.94)' : 'rgba(255, 255, 255, 0.94)'}
            textColor={dark ? '#F5F5F1' : '#18181B'}
            bounce={0.2}
            stretch={0.3}
            intro={false}
            collapse={compact ? 'always' : 'auto'}
            ariaLabel="Main navigation"
            className="portfolio-pill-nav"
            style={navStyle}
          />
        </div>
        <label className="floating-theme">
          <span className="hero-sr-only">Color theme</span>
          <select
            aria-label="Color theme"
            value={preference}
            onChange={(event) => onThemeChange(event.target.value as ThemePreference)}
          >
            <option value="system">System</option>
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
        </label>
      </div>
    </header>
  )
}
