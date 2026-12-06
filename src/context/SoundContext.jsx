import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { playSound, unlockAudio } from '@/lib/audio'

const SoundContext = createContext({
  enabled: false,
  toggle: () => {},
  play: () => {},
})

const STORAGE_KEY = 'uzofin:sound'

export function SoundProvider({ children }) {
  const [enabled, setEnabled] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'on'
    } catch {
      return false
    }
  })

  const play = useCallback(
    (name) => {
      if (!enabled) return
      // resume() is a no-op once running, and covers the first gesture after reload
      unlockAudio().then(() => playSound(name))
    },
    [enabled],
  )

  const toggle = useCallback(async () => {
    const next = !enabled
    setEnabled(next)
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off')
    } catch {
      /* private mode etc. */
    }
    if (next) {
      await unlockAudio()
      playSound('chime')
    }
  }, [enabled])

  const value = useMemo(() => ({ enabled, toggle, play }), [enabled, toggle, play])

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useSound = () => useContext(SoundContext)
