import { lazy } from 'react'
import type { ResolvedTheme } from '../hooks/useTheme'
import './background-preview.css'

const Aurora = lazy(() => import('../components/react-bits/Aurora/Aurora'))
const FloatingLines = lazy(() => import('../components/react-bits/FloatingLines/FloatingLines'))
const Particles = lazy(() => import('../components/react-bits/Particles/Particles'))

type PreviewProps = { name: string | null; theme: ResolvedTheme; compact: boolean }

export default function BackgroundPreview({ name, theme, compact }: PreviewProps) {
  const lightMode = theme === 'light'
  const common = { intro: false, dpr: 1, lightMode }
  return (
    <div className="hero-background-preview" data-bg={name} aria-hidden="true">
      {name === 'aurora' && (
        <>
          <Aurora {...common} colorStops={['#184BCE', '#4CAEFF', '#2856DE']}
            amplitude={.68} blend={.72} speed={.32} height={.37} glow={.45}
            opacity={lightMode ? .32 : .54} mouseInteraction={!compact} />
          {!compact && (
            <div className="preview-particles">
              <Particles particleCount={122} particleSpread={13} speed={.065}
                particleColors={lightMode ? ['#215DC1', '#7C98BE', '#626269'] : ['#5D9FFF', '#AAC6EE', '#F5F5F1']}
                alphaParticles particleBaseSize={92} sizeRandomness={.65} cameraDistance={24}
                disableRotation pixelRatio={1} glow={.25} twinkle={.17} intro={false}
                opacity={lightMode ? .35 : .58} lightMode={lightMode} />
            </div>
          )}
        </>
      )}
      {name === 'lines' && (
        <FloatingLines {...common} linesGradient={['#2454DD', '#60C0FF', '#367AFF']}
          lineCount={compact ? 5 : 9} lineDistance={8} animationSpeed={.42}
          lineWidth={1.55} brightness={1.4} depthOfField={.15} mixBlendMode="normal"
          interactive={!compact} clickSwirl={false} glow={.85} opacity={lightMode ? .48 : .85} />
      )}
    </div>
  )
}
