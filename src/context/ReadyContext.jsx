import { createContext, useContext } from 'react'

// Flips to true once the preloader has left the screen.
// Sections wait for it before running their intro animations.
export const ReadyContext = createContext(false)

// eslint-disable-next-line react-refresh/only-export-components
export const useReady = () => useContext(ReadyContext)
