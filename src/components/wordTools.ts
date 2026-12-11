import { createContext } from 'react'

/**
 * When true, every glossed word's tooltip carries its tools: ＋ to save the word
 * to the saved-words sidebar, and 🔊 to hear it in Dutch. Off by default; a
 * game turns them on by wrapping its screen in `<WordToolsContext.Provider value>`.
 * The KNM and Spreken games do so far.
 */
export const WordToolsContext = createContext(false)
