import { HugeiconsIcon } from '@hugeicons/react'
import { GithubIcon, Linkedin01Icon, ArrowUpRight01Icon, File01Icon } from '@hugeicons/core-free-icons'
import { profile } from '../../content/site'
import type { ResolvedTheme } from '../../hooks/useTheme'
import { EmailOptions } from '../HeroActions'
import AnimatedContent from '../react-bits/AnimatedContent/AnimatedContent'
import StarBorder from '../react-bits/StarBorder/StarBorder'
import '../../styles/footer.css'

const copyrightYear = new Date().getFullYear()
const socials = [
  { label: 'GitHub', href: profile.githubUrl, icon: GithubIcon },
  { label: 'LinkedIn', href: profile.linkedInUrl, icon: Linkedin01Icon },
]
const resumeUrl = Object.values(import.meta.glob<string>('../../assets/resume.pdf', {
  eager: true, query: '?url', import: 'default',
}))[0]

function Horizon() {
  return (
    <svg className="footer-horizon" aria-hidden="true" viewBox="0 0 1440 550" preserveAspectRatio="none"
      fill="none" stroke="currentColor">
      {Array.from({ length: 32 }, (_, i) => (
        <path key={i} opacity={.14 + i * .011}
          d={`M-20 ${94 + 10*i} C190 ${48 + 15*i} 242 ${382 - 5*i} 465 ${362 + 3*i}
              S790 ${420 - 2*i} 990 ${313 + 4*i} S1260 ${20 + 14*i} 1460 ${81 + 8*i}`} />
      ))}
    </svg>
  )
}

export function SiteFooter({ theme }: { theme: ResolvedTheme }) {
  return (
    <footer id="footer" className="site-footer">
      <Horizon />
      <div className="page-container footer-inner">
        <AnimatedContent targetSelector=".footer-invite, .footer-socials" className="footer-contact"
          distance={32} duration={.7} stagger={.1} initialOpacity={.5}>
          <button type="button" className="footer-invite" popoverTarget="footer-email"
            aria-label="Let’s talk. Choose an email app">
            <span>Let’s talk<span className="accent">.</span></span>
            <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
              <path d="M13 35 35 13M13 13h22v22" />
            </svg>
          </button>
          <div className="footer-socials">
            {socials.map(({ label, href, icon }) => (
              <StarBorder key={label} as="a" href={href} target="_blank" rel="noopener noreferrer"
                theme={theme} radius={24} hover="reveal" duration={2.6} thickness={1.5}
                color={theme === 'dark' ? '#5d9fff' : '#195bd6'} backgroundColor="var(--color-surface)"
                borderColor="var(--color-border)" textColor="var(--color-text)">
                <HugeiconsIcon icon={icon} size={19} aria-hidden="true" />
                {label}
                <HugeiconsIcon icon={ArrowUpRight01Icon} size={15} aria-hidden="true" />
              </StarBorder>
            ))}
            {resumeUrl ? (
              <a className="footer-resume" href={resumeUrl} download="Priyanshu-Resume.pdf">
                <HugeiconsIcon icon={File01Icon} size={18} aria-hidden="true" />
                Download résumé
              </a>
            ) : (
              <button type="button" className="footer-resume" disabled>
                <HugeiconsIcon icon={File01Icon} size={18} aria-hidden="true" />
                Résumé <span>Coming soon</span>
              </button>
            )}
          </div>
        </AnimatedContent>
        <EmailOptions id="footer-email" />
        <div className="footer-bottom">
          <p>© {copyrightYear} {profile.firstName}</p>
          <StarBorder as="a" href="#home" theme={theme} radius={24} sparkle={false} hover="lap"
            color={theme === 'dark' ? '#5d9fff' : '#195bd6'} backgroundColor="var(--color-surface)"
            borderColor="var(--color-border)" textColor="var(--color-text)">
            Back to top <span aria-hidden="true">↑</span>
          </StarBorder>
        </div>
      </div>
    </footer>
  )
}
