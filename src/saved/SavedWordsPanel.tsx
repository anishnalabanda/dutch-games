import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import { lookupWord } from '../games/glossary'
import { speakDutch, speechSupported } from '../games/luisteren/speech'
import { TOPICS, TOPIC_LABEL, WORD_TYPES, defaultCategory } from './categories'
import { useSavedWords, type CustomCategory, type SavedWord } from './SavedWords'
import { wordParts, type WordParts } from './wordParts'
import { pronounce } from '../games/spreken/pronounce'
import { readGuessOn, readMarks, writeGuessOn, writeMarks, type Mark } from './guessMarks'
import './SavedWords.css'

/**
 * Guess mode: the English is blurred until tapped, then the word is marked
 * right or wrong. The switch and the marks are kept on this device
 * (`guessMarks.ts`): turning the mode off and on again, or reloading, keeps
 * every tick; only Reset or sign out clears them.
 */
interface Guess {
  on: boolean
  revealed: Set<string>
  marks: Record<string, Mark>
  reveal: (word: string) => void
  mark: (word: string, m: Mark) => void
}
const GuessContext = createContext<Guess | null>(null)

/** Lowercase, accents stripped, so `cafe` finds `café` and `Werk` finds `werk`. */
const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

/**
 * Saved words whose Dutch or English contains the query. A word that starts
 * with it, in either language or in any word of its meaning, comes first;
 * last, a compound whose parts' English has it (`huisarts`: house · doctor).
 */
function searchWords(words: SavedWord[], query: string): SavedWord[] {
  const q = fold(query)
  const tokens = (s: string) => s.split(/[^a-z0-9']+/)
  const rank = (w: SavedWord) => {
    const nl = fold(w.word)
    const en = fold(lookupWord(w.word)?.gloss ?? '')
    if (nl === q || tokens(en).includes(q)) return 0
    if (nl.startsWith(q) || tokens(en).some((t) => t.startsWith(q))) return 1
    if (nl.includes(q) || en.includes(q)) return 2
    if (wordParts(w.word)?.some(([, partEn]) => fold(partEn).includes(q))) return 3
    return -1
  }
  return words
    .map((w) => ({ w, r: rank(w) }))
    .filter((x) => x.r >= 0)
    .sort((a, b) => a.r - b.r || a.w.word.localeCompare(b.w.word, 'nl'))
    .map((x) => x.w)
}

/**
 * The saved-words sidebar, on every page: a button in the corner opens a drawer
 * with the words grouped by topic, then word type, your own categories first.
 */
export function SavedWordsPanel() {
  const saved = useSavedWords()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = saved?.open ?? false
  const [guessOn, setGuessOn] = useState(readGuessOn)
  const [marks, setMarks] = useState(readMarks)
  // A marked word has been seen, so it opens with its meaning showing.
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set(Object.keys(marks)))
  const [query, setQuery] = useState('')
  // One group open at a time, and none when the drawer opens (the owner's choice).
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const groupProps = (id: string) => ({
    open: openGroup === id,
    onSummaryClick: (e: MouseEvent) => {
      e.preventDefault()
      setOpenGroup(openGroup === id ? null : id)
    },
  })
  // Each opening starts on the whole list, not on the last search.
  useEffect(() => {
    if (!open) {
      setQuery('')
      setOpenGroup(null)
    }
  }, [open])

  const resetGuess = () => {
    setRevealed(new Set())
    setMarks({})
    writeMarks({})
  }
  const toggleGuess = () => {
    setGuessOn(!guessOn)
    writeGuessOn(!guessOn)
  }
  const guess: Guess = {
    on: guessOn,
    revealed,
    marks,
    reveal: (word) => setRevealed((s) => new Set(s).add(word)),
    mark: (word, m) =>
      setMarks((all) => {
        const next = { ...all, [word]: m }
        writeMarks(next)
        return next
      }),
  }
  // Counted over the words still saved, so removing a marked word cannot skew the tally.
  const current = saved?.words.map((w) => marks[w.word]) ?? []
  const right = current.filter((m) => m === 'right').length
  const wrong = current.filter((m) => m === 'wrong').length

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') saved?.setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, saved])

  if (!saved) return null
  const close = () => {
    saved.setOpen(false)
    toggleRef.current?.focus()
  }

  const custom = saved.custom
  const inCustom = (c: CustomCategory) => saved.words.filter((w) => w.category === c.id)
  const known = new Set(custom.map((c) => c.id))
  // A word whose custom category is gone (deleted on another device) falls back to its ready-made one.
  const ready = saved.words.filter((w) => !w.category || !known.has(w.category))

  return (
    <GuessContext.Provider value={guess}>
      <button
        ref={toggleRef}
        type="button"
        className="saved-toggle"
        aria-expanded={open}
        onClick={() => saved.setOpen(!open)}
      >
        Saved words <span className="saved-toggle-count">{saved.words.length}</span>
      </button>

      {open && (
        <>
          <div className="saved-backdrop" onClick={close} />
          <aside className="saved-panel" role="dialog" aria-modal="true" aria-label="Saved words">
            <header className="saved-head">
              <h2>Saved words</h2>
              <span className="saved-head-count">{saved.words.length}</span>
              <button ref={closeRef} type="button" className="saved-icon" aria-label="Close" onClick={close}>
                ✕
              </button>
            </header>

            {saved.words.length > 0 && (
              <div className="saved-guess-bar">
                <button
                  type="button"
                  className="saved-guess-toggle"
                  role="switch"
                  aria-checked={guessOn}
                  onClick={toggleGuess}
                >
                  <span className="saved-guess-knob" aria-hidden="true" />
                  Guess mode
                </button>
                {guessOn && (
                  <>
                    <span className="saved-guess-score" aria-live="polite">
                      <span className="saved-guess-right">✓ {right}</span>
                      <span className="saved-guess-wrong">✗ {wrong}</span>
                      <span className="saved-guess-left">{saved.words.length - right - wrong} left</span>
                    </span>
                    <button type="button" className="saved-text-btn" onClick={resetGuess}>
                      Reset
                    </button>
                  </>
                )}
              </div>
            )}

            {saved.words.length === 0 && (
              <p className="saved-empty">
                Nothing saved yet. In a KNM game, hover or tap a word and press ＋ in its tooltip.
              </p>
            )}

            {saved.words.length > 0 && (
              <div className="saved-form saved-search" role="search">
                <input
                  type="search"
                  aria-label="Search saved words, in Dutch or English"
                  placeholder="Search in Dutch or English"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    // Escape clears the search first; a second Escape closes the drawer.
                    if (e.key === 'Escape' && query) {
                      e.stopPropagation()
                      setQuery('')
                    }
                  }}
                />
              </div>
            )}

            {query.trim() ? (
              <SearchResults words={searchWords(saved.words, query)} />
            ) : (
              <>
                {custom.map((c) => (
                  <CustomGroup key={c.id} category={c} words={inCustom(c)} {...groupProps(`custom:${c.id}`)} />
                ))}

                {TOPICS.map((t) => {
                  const words = ready.filter((w) => defaultCategory(w.word).topic === t.id)
                  if (words.length === 0) return null
                  const group = groupProps(`topic:${t.id}`)
                  return (
                    <details key={t.id} className="saved-group" open={group.open}>
                      <summary onClick={group.onSummaryClick}>
                        {t.label} <span className="saved-group-count">{words.length}</span>
                      </summary>
                      {WORD_TYPES.map((type) => {
                        const ofType = words.filter((w) => defaultCategory(w.word).type === type.id)
                        if (ofType.length === 0) return null
                        return (
                          <section key={type.id} className="saved-type">
                            <h3 className="saved-type-head">{type.label}</h3>
                            <WordList words={ofType} />
                          </section>
                        )
                      })}
                    </details>
                  )
                })}

                <NewCategory />
              </>
            )}
          </aside>
        </>
      )}
    </GuessContext.Provider>
  )
}

function SearchResults({ words }: { words: SavedWord[] }) {
  return (
    <section className="saved-search-results" aria-live="polite">
      <h3 className="saved-type-head">
        {words.length === 1 ? '1 match' : `${words.length} matches`}
      </h3>
      {words.length === 0 ? (
        <p className="saved-empty">No saved word has that in its Dutch or its English.</p>
      ) : (
        <WordList words={words} />
      )}
    </section>
  )
}

function CustomGroup({
  category,
  words,
  open,
  onSummaryClick,
}: {
  category: CustomCategory
  words: SavedWord[]
  open: boolean
  onSummaryClick: (e: MouseEvent) => void
}) {
  const saved = useSavedWords()!
  const [renaming, setRenaming] = useState(false)
  const [name, setName] = useState(category.name)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    saved.renameCategory(category.id, name)
    setRenaming(false)
  }

  return (
    <details className="saved-group saved-group-custom" open={open}>
      <summary onClick={onSummaryClick}>
        {category.name} <span className="saved-group-count">{words.length}</span>
        <span className="saved-group-tag">yours</span>
      </summary>
      {renaming ? (
        <form className="saved-form" onSubmit={submit}>
          <input aria-label="Category name" value={name} autoFocus onChange={(e) => setName(e.target.value)} />
          <button type="submit" className="saved-text-btn">
            Save
          </button>
          <button type="button" className="saved-text-btn" onClick={() => setRenaming(false)}>
            Cancel
          </button>
        </form>
      ) : (
        <div className="saved-group-actions">
          <button type="button" className="saved-text-btn" onClick={() => setRenaming(true)}>
            Rename
          </button>
          <button type="button" className="saved-text-btn" onClick={() => saved.deleteCategory(category.id)}>
            Delete category
          </button>
        </div>
      )}
      {words.length === 0 ? (
        <p className="saved-empty">Empty. Move a word here with its 📁 button.</p>
      ) : (
        <WordList words={words} />
      )}
    </details>
  )
}

function WordList({ words }: { words: SavedWord[] }) {
  const saved = useSavedWords()!
  const guess = useContext(GuessContext)!
  return (
    <ul className="saved-list">
      {words.map((w) => {
        const gloss = lookupWord(w.word)?.gloss ?? ''
        const hidden = guess.on && !guess.revealed.has(w.word)
        const mark = guess.on ? guess.marks[w.word] : undefined
        return (
          <li key={w.word} className={`saved-word${mark ? ` saved-word-${mark}` : ''}`}>
            <div className="saved-word-text">
              <span lang="nl" className="saved-word-nl">
                {w.word}
              </span>
              {/* A rough English-style respelling, as under the Spreken answers. Not a
                  giveaway in guess mode, so always shown. */}
              <span className="saved-word-pron" aria-hidden="true">
                {w.word.split(/\s+/).map(pronounce).join(' ')}
              </span>
              {hidden ? (
                <button
                  type="button"
                  className="saved-word-gloss saved-word-blur"
                  aria-label={`Show the meaning of ${w.word}`}
                  onClick={() => guess.reveal(w.word)}
                >
                  <span aria-hidden="true">{gloss}</span>
                </button>
              ) : (
                <span className="saved-word-gloss">{gloss}</span>
              )}
              {/* Hidden with the meaning in guess mode: the parts would give it away. */}
              {!hidden && <Parts parts={wordParts(w.word)} />}
            </div>
            {guess.on && !hidden && (
              <span className="saved-mark" role="group" aria-label={`Did you know ${w.word}?`}>
                <button
                  type="button"
                  className="saved-icon saved-mark-right"
                  aria-label="I got it right"
                  aria-pressed={mark === 'right'}
                  title="I got it right"
                  onClick={() => guess.mark(w.word, 'right')}
                >
                  ✓
                </button>
                <button
                  type="button"
                  className="saved-icon saved-mark-wrong"
                  aria-label="I got it wrong"
                  aria-pressed={mark === 'wrong'}
                  title="I got it wrong"
                  onClick={() => guess.mark(w.word, 'wrong')}
                >
                  ✗
                </button>
              </span>
            )}
            {speechSupported && (
              <button
                type="button"
                className="saved-icon"
                aria-label={`Hear ${w.word}`}
                title="Hear it in Dutch"
                onClick={() => speakDutch(w.word)}
              >
                <span aria-hidden="true">🔊</span>
              </button>
            )}
            {/* A folder icon over the browser's own menu, made invisible: the
              phone's native picker and keyboard use, at the size of an icon.
              With no categories of your own there is nowhere to move a word. */}
            {saved.custom.length > 0 && (
              <span className="saved-icon saved-move" title="Move to a category">
                <span aria-hidden="true">📁</span>
                <select
                  aria-label={`Move ${w.word} to a category`}
                  value={w.category && saved.custom.some((c) => c.id === w.category) ? w.category : ''}
                  onChange={(e) => saved.move(w.word, e.target.value || null)}
                >
                  <option value="">{TOPIC_LABEL[defaultCategory(w.word).topic]} (ready-made)</option>
                  {saved.custom.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </span>
            )}
            <button
              type="button"
              className="saved-icon"
              aria-label={`Remove ${w.word}`}
              title="Remove"
              onClick={() => saved.remove(w.word)}
            >
              ✕
            </button>
          </li>
        )
      })}
    </ul>
  )
}

/** A compound as the words it is written with: each part over its own English. */
function Parts({ parts }: { parts: WordParts | null }) {
  if (!parts) return null
  return (
    <span className="saved-parts" aria-label={`Built from ${parts.map(([nl, en]) => `${nl} (${en})`).join(' + ')}`}>
      {parts.map(([nl, en], i) => (
        <span key={i} className="saved-part" aria-hidden="true">
          {i > 0 && <span className="saved-part-plus">+</span>}
          <span className="saved-part-col">
            <span lang="nl" className="saved-part-nl">
              {nl}
            </span>
            <span className="saved-part-en">{en}</span>
          </span>
        </span>
      ))}
    </span>
  )
}

function NewCategory() {
  const saved = useSavedWords()!
  const [name, setName] = useState('')
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    saved.addCategory(name)
    setName('')
  }
  return (
    <form className="saved-form saved-new" onSubmit={submit}>
      <input
        aria-label="New category name"
        placeholder="New category, e.g. Exam traps"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit" className="saved-text-btn" disabled={!name.trim()}>
        Add
      </button>
    </form>
  )
}
