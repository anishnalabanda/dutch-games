import { Button } from '../../components/Button'
import { GOLDEN_RULES } from './types'
import type { SpeechInput } from './useRecognition'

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
