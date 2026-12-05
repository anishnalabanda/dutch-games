import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useProgressStore } from '../store/StoreProvider'
import { normaliseWord } from '../games/glossary'

/**
 * Words saved from a tooltip's ＋ button, to come back to. One key for the
 * whole app: it syncs like progress but belongs to no game, so no counter
 * reads it. Like the rest of the `progress` table it is not private.
 */
export const SAVED_WORDS_KEY = 'nl.saved.words'

export interface SavedWord {
  /** The glossary key: lowercase, no punctuation. */
  word: string
  /** A custom category's id; absent means the word's ready-made category. */
  category?: string
  added: number
}

export interface CustomCategory {
  id: string
  name: string
}

interface SavedWordsState {
  words: SavedWord[]
  custom: CustomCategory[]
}

const EMPTY: SavedWordsState = { words: [], custom: [] }

function readState(raw: unknown): SavedWordsState {
  if (!raw || typeof raw !== 'object') return EMPTY
  const v = raw as Partial<SavedWordsState>
  return { words: Array.isArray(v.words) ? v.words : [], custom: Array.isArray(v.custom) ? v.custom : [] }
}

interface SavedWordsValue extends SavedWordsState {
  isSaved: (word: string) => boolean
  toggle: (word: string) => void
  remove: (word: string) => void
  /** Into a custom category, or back to its ready-made one with null. */
  move: (word: string, category: string | null) => void
  addCategory: (name: string) => void
  renameCategory: (id: string, name: string) => void
  /** Its words go back to their ready-made categories. */
  deleteCategory: (id: string) => void
  open: boolean
  setOpen: (open: boolean) => void
}

const SavedWordsContext = createContext<SavedWordsValue | null>(null)

export function SavedWordsProvider({ children }: { children: ReactNode }) {
  const store = useProgressStore()
  const [state, setState] = useState<SavedWordsState>(EMPTY)
  const [open, setOpen] = useState(false)
  const current = useRef(state)
  const writes = useRef(0)

  const load = useCallback(() => {
    // A write since the read started is newer than what the read returns.
    const before = writes.current
    void store.get(SAVED_WORDS_KEY).then((raw) => {
      if (writes.current !== before) return
      current.current = readState(raw)
      setState(current.current)
    })
  }, [store])

  useEffect(load, [load])
  // The cloud merge after sign-in may land after the first read: read again on opening.
  useEffect(() => {
    if (open) load()
  }, [open, load])

  const update = useCallback(
    (change: (s: SavedWordsState) => SavedWordsState) => {
      const next = change(current.current)
      current.current = next
      writes.current += 1
      setState(next)
      void store.set(SAVED_WORDS_KEY, next)
    },
    [store],
  )

  const value = useMemo<SavedWordsValue>(() => {
    const saved = new Set(state.words.map((w) => w.word))
    const without = (s: SavedWordsState, key: string) => s.words.filter((w) => w.word !== key)
    return {
      ...state,
      open,
      setOpen,
      isSaved: (word) => saved.has(normaliseWord(word)),
      toggle: (word) => {
        const key = normaliseWord(word)
        if (!key) return
        update((s) =>
          s.words.some((w) => w.word === key)
            ? { ...s, words: without(s, key) }
            : { ...s, words: [{ word: key, added: Date.now() }, ...s.words] },
        )
      },
      remove: (word) => update((s) => ({ ...s, words: without(s, word) })),
      move: (word, category) =>
        update((s) => ({
          ...s,
          words: s.words.map((w) => {
            if (w.word !== word) return w
            const { category: _old, ...rest } = w
            return category ? { ...rest, category } : rest
          }),
        })),
      addCategory: (name) => {
        const trimmed = name.trim()
        if (!trimmed) return
        update((s) => ({ ...s, custom: [...s.custom, { id: `c${Date.now().toString(36)}`, name: trimmed }] }))
      },
      renameCategory: (id, name) => {
        const trimmed = name.trim()
        if (!trimmed) return
        update((s) => ({ ...s, custom: s.custom.map((c) => (c.id === id ? { ...c, name: trimmed } : c)) }))
      },
      deleteCategory: (id) =>
        update((s) => ({
          custom: s.custom.filter((c) => c.id !== id),
          words: s.words.map((w) => {
            if (w.category !== id) return w
            const { category: _old, ...rest } = w
            return rest
          }),
        })),
    }
  }, [state, open, update])

  return <SavedWordsContext.Provider value={value}>{children}</SavedWordsContext.Provider>
}

/** Null outside the provider (the sign-in screen): no ＋ button there. */
export function useSavedWords(): SavedWordsValue | null {
  return useContext(SavedWordsContext)
}
