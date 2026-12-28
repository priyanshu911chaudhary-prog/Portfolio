import { useEffect, useRef, useState } from 'react'
import { Section } from '../components/layout/Section'
import AnimatedContent from '../components/react-bits/AnimatedContent/AnimatedContent'
import { profile } from '../content/site'
import '../styles/contact.css'

function EmailLink() {
  const address = useRef<HTMLSpanElement>(null)
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle')

  useEffect(() => {
    if (status === 'idle') return
    const timer = window.setTimeout(() => setStatus('idle'), status === 'copied' ? 2500 : 6000)
    return () => window.clearTimeout(timer)
  }, [status])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      if (address.current) window.getSelection()?.selectAllChildren(address.current)
      setStatus('manual')
    }
  }

  return (
    <div className="contact-email">
      <a href={'mailto:' + profile.email}>
        <span ref={address}>{profile.email}</span>
        <span aria-hidden="true">↗</span>
      </a>
      <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {status === 'copied' ? <path d="m4 12 5 5L20 6" /> : (
            <>
              <rect x="8" y="8" width="13" height="13" rx="3" />
              <path d="M15 5a3 3 0 0 0-3-2H6a3 3 0 0 0-3 3v6a3 3 0 0 0 2 3" />
            </>
          )}
        </svg>
      </button>
      <span className="contact-feedback" role="status">
        {status === 'copied' && 'Email copied'}
        {status === 'manual' && 'Copy the highlighted address manually.'}
      </span>
    </div>
  )
}

export function ContactSection() {
  return (
    <Section id="contact" title="Let’s build something together." className="contact" heading={
      <AnimatedContent className="contact-content" distance={18} duration={0.55}
        initialOpacity={0.65} stagger={0.08}>
        <p className="contact-availability">
          <span className="availability-dot" aria-hidden="true" />
          {profile.availability}
        </p>
        <h2 id="contact-heading">
          Let’s build something <span className="accent">together.</span>
        </h2>
        <p className="contact-intro muted">
          Have a full-stack or generative AI project in mind? I’d love to hear about it.
        </p>
      </AnimatedContent>
    }>
      <EmailLink />
      <div className="contact-socials">
        <a href={profile.linkedInUrl} target="_blank" rel="noopener noreferrer">
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
        <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </Section>
  )
}
