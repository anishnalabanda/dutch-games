import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react'
import { Button } from '../../components/Button'
import { GlossedText } from '../../components/GlossedText'
import { GOLDEN_RULES } from './types'
import { STRUCTURES, type StructureId } from './structures'
import { pronounce, PRONUNCIATION_KEY } from './pronounce'
import { because, spot, CHECKS, type Check } from './spot'
import type { QuestionType } from './types'
import type { Picture } from './questions'
import type { SpeechInput } from './useRecognition'
import type { Parts } from './useParts'

/** A model answer cut into its sentences: one per step of its structure. */
export function sentencesOf(text: string): string[] {
  return text.trim().split(/(?<=[.?!])\s+/)
}

const WORD = /[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*/

/**
 * A Dutch answer with a rough English-style respelling under every word, so
 * the owner can read how it sounds. Each word keeps its glossed tooltip.
 */
export function SpokenText({ text }: { text: string }) {
  const chunks = text.trim().split(/\s+/)
  return (
    <span className="sp-pron-line">
      {chunks.map((chunk, i) => {
        const word = chunk.match(WORD)?.[0]
        return (
          <span key={i} className="sp-pron-word">
            <GlossedText text={chunk} />
            <span className="sp-pron" aria-hidden="true">
              {word ? pronounce(word) : '\u00a0'}
            </span>
          </span>
        )
      })}
    </span>
  )
}

/** How to read the grey respelling line, folded away until wanted. */
export function PronunciationKey() {
  return (
    <details className="sp-pron-key">
      <summary>How to read the grey line</summary>
      <p>Read it as English. It is a rough guide: copy the voice (&#9654; or a word's 🔊), not the spelling.</p>
      <ul>
        {PRONUNCIATION_KEY.map((k) => (
          <li key={k.sound}>
            <b>{k.sound}</b> {k.says}
          </li>
        ))}
      </ul>
    </details>
  )
}

/** Where each step sits in the answer, for the one-line pattern. */
function placeOf(i: number, count: number): string {
  if (i === 0) return 'Start'
  if (i === count - 1) return 'End'
  return 'Middle'
}

/**
 * How to answer this kind of question: first the whole pattern on one line
 * (start, middle, end), then numbered steps, each with what it does (English)
 * and its Dutch frame. With a model answer, each step shows the sentence of
 * the example that fills it, with a play button for that sentence alone when
 * `onSay` is given.
 */
export function StructureCard({
  structure,
  model,
  onSay,
  number,
  collapsed = false,
  onToggle,
  question,
  type,
}: {
  structure: StructureId
  /** Given with `type`, the card says which words in the question point to this pattern. */
  question?: string
  type?: QuestionType
  model?: string
  onSay?: (text: string) => void
  /** Its number in the part's pattern list, when one is shown. */
  number?: number
  /** Show only the pattern, so the answer is said from memory. */
  collapsed?: boolean
  /** Given, the card has a button to hide or show the answer. */
  onToggle?: () => void
}) {
  const info = STRUCTURES[structure]
  const spotted = question && type ? spot(type, question) : null
  const sentences = model ? sentencesOf(model) : []
  const aligned = sentences.length === info.steps.length
  const toggle = onToggle && (
    <button type="button" className="sp-card-toggle" aria-expanded={!collapsed} onClick={onToggle}>
      {collapsed ? 'Show the answer' : 'Hide the answer'}
    </button>
  )
  return (
    <div className={`g-worksheet sp-structure${collapsed ? ' sp-structure-collapsed' : ''}`}>
      <h4>
        {number !== undefined && <span className="sp-structure-n">Pattern {number}</span>}
        How to answer: {info.kind}
      </h4>
      {!collapsed && spotted && (
        <p className="sp-structure-spot">
          <b>Spot it</b> {because(spotted, CHECKS[type!].length === 1)}
        </p>
      )}
      {!collapsed && <p className="sp-structure-tip">{info.tip}</p>}
      {!collapsed && (
        <p className="sp-structure-why">
          <b>Why this shape</b> {info.why}
        </p>
      )}
      <ol className="sp-pattern" aria-label="The pattern">
        {info.steps.map((step, i) => (
          <li key={step.role}>
            <span className="sp-pattern-place">{placeOf(i, info.steps.length)}</span>
            <span className="sp-pattern-chunk" lang="nl">
              {i > 0 && (
                <span className="sp-pattern-arrow" aria-hidden="true">
                  →
                </span>
              )}
              <GlossedText text={step.short} />
            </span>
          </li>
        ))}
      </ol>
      {toggle}
      {collapsed ? null : (
        <>
      <ol className="sp-steps">
        {info.steps.map((step, i) => (
          <li key={step.role} className="sp-step">
            <span className="sp-step-n" aria-hidden="true">
              {i + 1}
            </span>
            <div>
              <span className="sp-step-role">{step.role}</span>
              <p className="sp-step-frame" lang="nl">
                <GlossedText text={step.frame} />
              </p>
              {aligned && (
                <div className="sp-step-line">
                  <p className="sp-step-example" lang="nl">
                    <SpokenText text={sentences[i]} />
                  </p>
                  {onSay && (
                    <button
                      type="button"
                      className="sp-step-play"
                      aria-label={`Play sentence ${i + 1}`}
                      title="Play this sentence"
                      onClick={() => onSay(sentences[i])}
                    >
                      &#9654;
                    </button>
                  )}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
      {model && !aligned && (
        <p className="sp-step-example" lang="nl">
          <SpokenText text={model} />
        </p>
      )}
      {model && <PronunciationKey />}
        </>
      )}
    </div>
  )
}

/**
 * The exam question, with the words that give its pattern away marked, so the
 * eye learns where to look. Without a part (the emergency answers) it is plain.
 */
export function SpottedQuestion({ text, type }: { text: string; type?: QuestionType }) {
  const match = type ? spot(type, text)?.match : undefined
  const at = match ? text.indexOf(match) : -1
  if (!match || at < 0) return <GlossedText text={text} />
  return (
    <>
      {at > 0 && <GlossedText text={text.slice(0, at)} />}
      <mark className="sp-spot-mark" title="This tells you the pattern">
        <GlossedText text={match} />
      </mark>
      <GlossedText text={text.slice(at + match.length)} />
    </>
  )
}

/**
 * One card per picture, numbered when there are three and the order matters.
 * Three pictures show no caption: the captions are the answer's sentences, so
 * the owner tells the story from the pictures alone (the owner's choice).
 */
export function Pictures({ pictures }: { pictures: Picture[] }) {
  if (pictures.length === 0) return null
  const story = pictures.length === 3
  return (
    <div className={`sp-pictures sp-pictures-${pictures.length}`}>
      {pictures.map((picture, i) => (
        <figure key={i} className="sp-picture" aria-label={story ? `Picture ${i + 1}` : undefined}>
          {story && <span className="sp-picture-n">{i + 1}</span>}
          <span className="sp-picture-emoji" aria-hidden="true">
            {picture.emoji}
          </span>
          {!story && (
            <figcaption className="sp-picture-caption" lang="nl">
              <GlossedText text={picture.caption} />
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  )
}

/** The golden rules, folded away under the game: the checks a safe answer passes. */
export function GoldenRules() {
  return (
    <details className="sp-rules">
      <summary>Golden rules for a safe A2 answer</summary>
      <ol>
        {GOLDEN_RULES.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ol>
    </details>
  )
}

/** Start and stop the microphone. `onStart` stops the voice first, so the mic does not hear it. */
export function MicButton({ mic, onStart, label = 'Say it' }: { mic: SpeechInput; onStart?: () => void; label?: string }) {
  if (!mic.supported) return null
  return mic.listening ? (
    <Button className="sp-mic sp-mic-on" onClick={mic.stop}>
      <span className="sp-mic-dot" aria-hidden="true" /> Stop listening
    </Button>
  ) : (
    <Button
      variant="secondary"
      className="sp-mic"
      onClick={() => {
        onStart?.()
        mic.start()
      }}
    >
      <span aria-hidden="true">🎤</span> {label}
    </Button>
  )
}

/**
 * The exam's parts as numbered tabs, in order. A part still locked says how
 * many of the part before it to do first. Used by both Spreken games with `useParts`.
 */
export function PartTabs<S extends string>({
  parts,
  label,
  about,
  onChoose,
  active = true,
  children,
}: {
  parts: Parts<{ id: string }, S>
  label: Record<S, string>
  about: Record<S, string>
  onChoose: (section: S) => void
  /** False while another view (the bookmarks) is shown: no part looks selected. */
  active?: boolean
  /** More chips after the parts, such as the bookmarks. */
  children?: ReactNode
}) {
  return (
    <div className="g-chips" role="group" aria-label="Exam part">
      {parts.sections.map((part, i) => {
        const open = parts.open(part)
        return (
          <button
            key={part}
            type="button"
            lang="nl"
            title={open ? about[part] : `Do ${parts.needed(parts.sections[i - 1])} of ${label[parts.sections[i - 1]]} first`}
            className={`g-chip ${active && parts.section === part ? 'g-chip-selected' : ''}`}
            aria-pressed={active && parts.section === part}
            disabled={!open}
            onClick={() => onChoose(part)}
          >
            {open ? `${i + 1}. ` : '🔒 '}
            {label[part]} <span className="sp-chip-count">{parts.count(part)}</span>
          </button>
        )
      })}
      {children}
    </div>
  )
}

const WIDE = '(min-width: 1200px)'
const subscribeWide = (cb: () => void) => {
  const query = window.matchMedia(WIDE)
  query.addEventListener('change', cb)
  return () => query.removeEventListener('change', cb)
}
/** True when the window has room for the patterns beside the game column. */
function useWide(): boolean {
  return useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => false)
}

/**
 * Every answer pattern ("formula") used in one part, numbered, with the
 * current question's highlighted: the part's whole toolkit at a glance. On a
 * wide window it is a panel pinned to the left edge, like the saved-words
 * drawer on the right, and the page moves over to make room; on a narrow one
 * it folds above the board.
 */
export function PatternSidebar({
  structures,
  current,
  title,
  checks = [],
}: {
  structures: { id: StructureId; count: number }[]
  current: StructureId
  title: string
  /** The part's checks, in the order to ask them: how to find a question's pattern. */
  checks?: Check[]
}) {
  const wide = useWide()
  const asideRef = useRef<HTMLElement>(null)

  // Make room for the pinned panel, so it never covers the game column.
  useEffect(() => {
    if (!wide) return
    document.body.classList.add('sp-side-open')
    return () => document.body.classList.remove('sp-side-open')
  }, [wide])

  // Keep the highlighted pattern in view inside the panel's own scroll.
  useEffect(() => {
    const aside = asideRef.current
    const on = aside?.querySelector<HTMLElement>('.sp-side-on')
    if (!aside || !on) return
    if (on.offsetTop < aside.scrollTop || on.offsetTop + on.offsetHeight > aside.scrollTop + aside.clientHeight) {
      aside.scrollTop = on.offsetTop - aside.clientHeight / 3
    }
  }, [current, wide])

  const numberOf = (id: StructureId) => structures.findIndex((entry) => entry.id === id) + 1
  const finder = checks.length > 1 && (
    <div className="sp-find">
      <h3>Find the pattern</h3>
      <p className="sp-side-hint">Ask these in order. The first yes is the pattern.</p>
      <ol className="sp-find-list">
        {checks.map((check) => (
          <li key={check.structure} className={check.structure === current ? 'sp-find-on' : undefined}>
            <span className="sp-find-ask">
              {check.ask} <b className="sp-find-to">→ {numberOf(check.structure)}</b>
            </span>
            <span className="sp-side-words" lang="nl">
              {check.look.split(',').map((word) => (
                <span key={word} className="sp-side-word">
                  <GlossedText text={word.trim()} />
                </span>
              ))}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )

  const list = (
    <ol className="sp-side-list">
      {structures.map(({ id, count }, i) => {
        const info = STRUCTURES[id]
        const on = id === current
        return (
          <li key={id} className={`sp-side-item ${on ? 'sp-side-on' : ''}`} aria-current={on ? 'true' : undefined}>
            <span className="sp-side-n" aria-hidden="true">
              {i + 1}
            </span>
            <div className="sp-side-body">
              <span className="sp-side-kind">{info.kind}</span>
              <ol className="sp-side-steps">
                {info.steps.map((step, j) => (
                  <li key={step.role}>
                    <span className="sp-side-place">{placeOf(j, info.steps.length)}</span>
                    <span className="sp-side-line" lang="nl">
                      <GlossedText text={step.short} />
                    </span>
                    <span className="sp-side-words" lang="nl">
                      {step.words.split(',').map((word) => (
                        <span key={word} className="sp-side-word">
                          <GlossedText text={word.trim()} />
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ol>
              <span className="sp-side-count">
                {count} {count === 1 ? 'question' : 'questions'}
                {on && <b> · this question</b>}
              </span>
            </div>
          </li>
        )
      })}
    </ol>
  )
  if (wide) {
    return (
      <aside className="sp-side" ref={asideRef} aria-label={`Patterns for ${title}`}>
        <div className="sp-side-head">
          <h2>Patterns</h2>
          <span className="sp-side-total">{structures.length}</span>
          <span className="sp-side-for">for {title}</span>
        </div>
        {structures.length === 1 ? (
          <p className="sp-side-hint">One pattern for every question in this part: nothing to choose.</p>
        ) : (
          <p className="sp-side-hint">Learn these {structures.length}. Read a question, then find its number.</p>
        )}
        {finder}
        {list}
      </aside>
    )
  }
  return (
    <details className="sp-side-fold">
      <summary>
        {structures.length === 1 ? 'The pattern' : `All ${structures.length} patterns, and how to find one,`} for {title}
      </summary>
      {finder}
      {list}
    </details>
  )
}
