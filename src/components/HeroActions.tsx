import { useEffect, useState } from 'react'
import {
  Copy01Icon, GithubIcon, GoogleIcon, Linkedin01Icon, Mail01Icon, MicrosoftIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import CallChip, { type CallChipStatus } from './react-bits/CallChip/CallChip'
import FoldSend from './react-bits/FoldSend/FoldSend'
import SlingButton from './react-bits/SlingButton/SlingButton'
import { profile } from '../content/site'
import '../styles/hero-actions.css'

const copyLabels = { idle: 'Copy email', running: 'Copying…', done: 'Copied', error: 'Retry copy' } as const

function CopyEmail({ onError }: { onError: () => void }) {
  const [status, setStatus] = useState<CallChipStatus>('idle')

  useEffect(() => {
    if (status !== 'done') return
    const timer = window.setTimeout(() => setStatus('idle'), 2400)
    return () => window.clearTimeout(timer)
  }, [status])

  async function copyEmail() {
    if (status === 'running') return
    setStatus('running')
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('done')
    } catch {
      setStatus('error')
      onError()
    }
  }

  return (
    <>
      <button type="button" className="hero-copy" onClick={copyEmail}
        aria-label="Copy email address" aria-busy={status === 'running'}>
        <span aria-hidden="true">
          <CallChip
            name=""
            argument=""
            status={status}
            icon={<HugeiconsIcon icon={Copy01Icon} size={20} />}
            showTimer={false}
            size={48}
            radius={24}
            color="var(--color-text)"
            surfaceColor="var(--color-surface)"
            doneColor="var(--color-success)"
            progressColor="var(--color-accent)"
          />
        </span>
        <span className="hero-action-label" aria-hidden="true">{copyLabels[status]}</span>
      </button>
      <span role="status" className="hero-sr-only">
        {status === 'done' && 'Email address copied'}
        {status === 'error' && 'Could not copy. Select the address below to copy it manually.'}
      </span>
    </>
  )
}

const socials = [
  { label: 'LinkedIn', url: profile.linkedInUrl, icon: Linkedin01Icon },
  { label: 'GitHub', url: profile.githubUrl, icon: GithubIcon },
] as const

export function EmailOptions({ id }: { id: string }) {
  const recipient = encodeURIComponent(profile.email)
  return (
    <div id={id} className="email-options" popover="auto" role="group" aria-label="Compose email">
      <p>{profile.email}</p>
      <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}`} target="_blank" rel="noopener noreferrer">
        <HugeiconsIcon icon={GoogleIcon} size={18} aria-hidden="true" />
        Gmail <span aria-hidden="true">↗</span>
      </a>
      <a href={`https://outlook.live.com/mail/0/deeplink/compose?to=${recipient}`} target="_blank" rel="noopener noreferrer">
        <HugeiconsIcon icon={MicrosoftIcon} size={18} aria-hidden="true" />
        Outlook <span aria-hidden="true">↗</span>
      </a>
      <a href={`mailto:${profile.email}`}>
        <HugeiconsIcon icon={Mail01Icon} size={18} aria-hidden="true" />
        Default mail app <span aria-hidden="true">↗</span>
      </a>
    </div>
  )
}

export function EmailActions() {
  const [showAddress, setShowAddress] = useState(false)

  return (
    <div className="hero-email">
      <FoldSend
        label="Email me"
        popoverTarget="email-options"
        pendingLabel=""
        foldDuration={260}
        flightDuration={340}
        width={156}
        height={48}
        radius={24}
        background="var(--color-accent)"
        color="var(--color-on-accent)"
      />
      <EmailOptions id="email-options" />
      <CopyEmail onError={() => setShowAddress(true)} />
      {showAddress && <p className="hero-address">{profile.email}</p>}
    </div>
  )
}

export function SocialButtons() {
  return (
    <div className="hero-socials">
      {socials.map(({ label, url, icon }) => (
        <div key={label}>
          <SlingButton
            ariaLabel={label}
            onSend={() => window.open(url, '_blank', 'noopener,noreferrer')}
            size={44}
            armAt={36}
            maxPull={90}
            padColor="var(--color-surface)"
            iconColor="var(--color-text)"
            accentColor="var(--color-accent)"
            wellColor="color-mix(in srgb, var(--color-border) 55%, transparent)"
            bandColor="var(--color-accent)"
          >
            <HugeiconsIcon icon={icon} size={23} />
          </SlingButton>
          <span className="hero-action-label" aria-hidden="true">{label}</span>
        </div>
      ))}
      <span className="hero-pull-hint" aria-hidden="true">
        Pull &amp; release
        <svg width="27" height="27" viewBox="0 0 27 27" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 24Q23 23 21 3m-6 7 6-7 5 8" />
        </svg>
      </span>
    </div>
  )
}
