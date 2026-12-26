import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import { SiteHeader } from './components/layout/SiteHeader'
import { SiteFooter } from './components/layout/SiteFooter'
import { useTheme } from './hooks/useTheme'
import { HeroSection } from './sections/HeroSection'
import { SelectedWorkSection } from './sections/SelectedWorkSection'
import { ExpertiseSection } from './sections/ExpertiseSection'
import { CreativeLabSection } from './sections/CreativeLabSection'
import { AboutSection } from './sections/AboutSection'
import { ContactSection } from './sections/ContactSection'
import './styles/layout.css'

export default function App() {
  const { preference, setPreference } = useTheme()
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader preference={preference} onThemeChange={setPreference} />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <SelectedWorkSection />
        <ExpertiseSection />
        <CreativeLabSection />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
