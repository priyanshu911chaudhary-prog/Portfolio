import type { ThemePreference } from '../../hooks/useTheme'
import { navigation } from '../../content/site'

type SiteHeaderProps = {
  preference: ThemePreference
  onThemeChange: (theme: ThemePreference) => void
}

export function SiteHeader({ preference, onThemeChange }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="page-container site-header-inner">
        <a className="site-brand" href="#home" aria-label="Priyanshu Chaudhary home">PC.</a>
        <nav className="site-navigation" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.id} href={'#' + item.id}>{item.label}</a>
          ))}
        </nav>
        <label className="theme-picker">
          <span>Theme</span>
          <select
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
