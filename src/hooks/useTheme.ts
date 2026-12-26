import { useLayoutEffect, useState, useSyncExternalStore } from 'react'

export type ThemePreference = 'system' | 'dark' | 'light'
export type ResolvedTheme = 'dark' | 'light'

const STORAGE_KEY = 'portfolio-theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

function getInitialPreference(): ThemePreference {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'dark' || saved === 'light' || saved === 'system') {
      return saved
    }
  } catch {
    // Theme selection still works if storage access is unavailable.
  }
  return 'system'
}

function getSystemDark(): boolean {
  return window.matchMedia(DARK_QUERY).matches
}

function subscribeToSystemTheme(onChange: () => void): () => void {
  const media = window.matchMedia(DARK_QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

export function useTheme() {
  const [preference, setPreference] = useState<ThemePreference>(getInitialPreference)
  const prefersDark = useSyncExternalStore(subscribeToSystemTheme, getSystemDark, () => true)
  const resolvedTheme: ResolvedTheme =
    preference === 'system' ? (prefersDark ? 'dark' : 'light') : preference

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme
    try {
      window.localStorage.setItem(STORAGE_KEY, preference)
    } catch {
      // The selected theme remains active for this page session.
    }
  }, [preference, resolvedTheme])

  return { preference, setPreference, resolvedTheme }
}
