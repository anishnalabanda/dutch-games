import { Button } from '../../components/Button'
import { GlossedText } from '../../components/GlossedText'
import { GOLDEN_RULES } from './types'
import { STRUCTURES, type StructureId } from './structures'
import type { Picture } from './questions'
import type { SpeechInput } from './useRecognition'
import type { Parts } from './useParts'

/** A model answer cut into its sentences: one per step of its structure. */
export function sentencesOf(text: string): string[] {
  return text.trim().split(/(?<=[.?!])\s+/)
}

/**
 * How to answer this kind of question: numbered steps, each with what it does
 * (English) and its Dutch frame. With a model answer, each step shows the
 * sentence of the example that fills it.
 */
export function StructureCard({ structure, model }: { structure: StructureId; model?: string }) {
  const info = STRUCTURES[structure]
  const sentences = model ? sentencesOf(model) : []
  const aligned = sentences.length === info.steps.length
  return (
    <div className="g-worksheet sp-structure">
      <h4>How to answer: {info.kind}</h4>
      <p className="sp-structure-tip">{info.tip}</p>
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
                <p className="sp-step-example" lang="nl">
                  <GlossedText text={sentences[i]} />
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
      {model && !aligned && (
        <p className="sp-step-example" lang="nl">
          <GlossedText text={model} />
        </p>
      )}
    </div>
  )
}

/** One card per picture, numbered when there are three and the order matters. */
export function Pictures({ pictures }: { pictures: Picture[] }) {
  if (pictures.length === 0) return null
  const numbered = pictures.length === 3
  return (
    <div className={`sp-pictures sp-pictures-${pictures.length}`}>
      {pictures.map((picture, i) => (
        <figure key={i} className="sp-picture">
          {numbered && <span className="sp-picture-n">{i + 1}</span>}
          <span className="sp-picture-emoji" aria-hidden="true">
            {picture.emoji}
          </span>
          <figcaption className="sp-picture-caption" lang="nl">
            <GlossedText text={picture.caption} />
          </figcaption>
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
 * The exam's parts as numbered tabs, in order. A part still locked says which
 * one to finish first. Used by both Spreken games with `useParts`.
 */
export function PartTabs<S extends string>({
  parts,
  label,
  about,
  onChoose,
}: {
  parts: Parts<{ id: string }, S>
  label: Record<S, string>
  about: Record<S, string>
  onChoose: (section: S) => void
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
            title={open ? about[part] : `Finish ${label[parts.sections[i - 1]]} first`}
            className={`g-chip ${parts.section === part ? 'g-chip-selected' : ''}`}
            aria-pressed={parts.section === part}
            disabled={!open}
            onClick={() => onChoose(part)}
          >
            {open ? `${i + 1}. ` : '🔒 '}
            {label[part]} <span className="sp-chip-count">{parts.count(part)}</span>
          </button>
        )
      })}
    </div>
  )
}
