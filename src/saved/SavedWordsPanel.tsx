import { useEffect, useRef, useState, type FormEvent } from 'react'
import { lookupWord } from '../games/glossary'
import { speakDutch, speechSupported } from '../games/luisteren/speech'
import { TOPICS, TOPIC_LABEL, WORD_TYPES, defaultCategory } from './categories'
import { useSavedWords, type CustomCategory, type SavedWord } from './SavedWords'
import './SavedWords.css'

/**
 * The saved-words sidebar, on every page: a button in the corner opens a drawer
 * with the words grouped by topic, then word type, your own categories first.
 */
export function SavedWordsPanel() {
  const saved = useSavedWords()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = saved?.open ?? false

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
    <>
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

            {saved.words.length === 0 && (
              <p className="saved-empty">
                Nothing saved yet. In a KNM game, hover or tap a word and press ＋ in its tooltip.
              </p>
            )}

            {custom.map((c) => (
              <CustomGroup key={c.id} category={c} words={inCustom(c)} />
            ))}

            {TOPICS.map((t) => {
              const words = ready.filter((w) => defaultCategory(w.word).topic === t.id)
              if (words.length === 0) return null
              return (
                <details key={t.id} className="saved-group" open>
                  <summary>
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
          </aside>
        </>
      )}
    </>
  )
}

function CustomGroup({ category, words }: { category: CustomCategory; words: SavedWord[] }) {
  const saved = useSavedWords()!
  const [renaming, setRenaming] = useState(false)
  const [name, setName] = useState(category.name)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    saved.renameCategory(category.id, name)
    setRenaming(false)
  }

  return (
    <details className="saved-group saved-group-custom" open>
      <summary>
        {category.name} <span className="saved-group-count">{words.length}</span>
        <span className="saved-group-tag">yours</span>
      </summary>
      {renaming ? (
        <form className="saved-form" onSubmit={submit}>
          <input
            aria-label="Category name"
            value={name}
            autoFocus
            onChange={(e) => setName(e.target.value)}
          />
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
  return (
    <ul className="saved-list">
      {words.map((w) => (
        <li key={w.word} className="saved-word">
          <div className="saved-word-text">
            <span lang="nl" className="saved-word-nl">
              {w.word}
            </span>
            <span className="saved-word-gloss">{lookupWord(w.word)?.gloss ?? ''}</span>
          </div>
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
      ))}
    </ul>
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
