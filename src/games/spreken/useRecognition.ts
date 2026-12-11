import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Browser speech-to-text in Dutch (nl-NL), for the Spreken games. Chrome, Edge
 * and Safari have it, Firefox does not; Chrome sends the audio to Google to
 * recognise it. It is a transcript, not a pronunciation grade: a wrong word can
 * be the recogniser as easily as the speaker.
 */

// Not in TypeScript's DOM types: just the parts used here.
interface RecognitionResult {
  isFinal: boolean
  0: { transcript: string }
}
interface RecognitionEvent {
  results: ArrayLike<RecognitionResult>
}
interface RecognitionErrorEvent {
  error: string
}
interface Recognition {
  lang: string
  continuous: boolean
  interimResults: boolean
  onresult: ((e: RecognitionEvent) => void) | null
  onerror: ((e: RecognitionErrorEvent) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}
type RecognitionCtor = new () => Recognition

const Ctor: RecognitionCtor | undefined =
  typeof window === 'undefined'
    ? undefined
    : ((window as unknown as { SpeechRecognition?: RecognitionCtor }).SpeechRecognition ??
      (window as unknown as { webkitSpeechRecognition?: RecognitionCtor }).webkitSpeechRecognition)

export const recognitionSupported = Ctor !== undefined

const ERRORS: Record<string, string> = {
  'not-allowed': 'The microphone is blocked. Allow it in the browser’s address bar, or type what you said.',
  'service-not-allowed': 'Speech recognition is not allowed here. Type what you said instead.',
  'no-speech': 'Nothing was heard. Try again, a little closer to the microphone.',
  'audio-capture': 'No microphone was found.',
  network: 'Speech recognition needs an internet connection in this browser.',
  'language-not-supported': 'This browser cannot recognise Dutch. Type what you said instead.',
}

export interface SpeechInput {
  supported: boolean
  listening: boolean
  /** Everything recognised and settled so far. */
  text: string
  /** The words still being recognised: they may change. */
  interim: string
  /** English, ready to show. */
  error: string | null
  start: () => void
  stop: () => void
  /** Stops and forgets what was heard. */
  reset: () => void
}

export function useRecognition(): SpeechInput {
  const ref = useRef<Recognition | null>(null)
  const [listening, setListening] = useState(false)
  const [text, setText] = useState('')
  const [interim, setInterim] = useState('')
  const [error, setError] = useState<string | null>(null)

  const reset = useCallback(() => {
    const current = ref.current
    ref.current = null
    current?.abort()
    setListening(false)
    setText('')
    setInterim('')
    setError(null)
  }, [])

  const start = useCallback(() => {
    if (!Ctor) return
    ref.current?.abort()
    const recognition = new Ctor()
    recognition.lang = 'nl-NL'
    recognition.continuous = true
    recognition.interimResults = true
    recognition.onresult = (e) => {
      if (ref.current !== recognition) return
      let settled = ''
      let pending = ''
      for (let i = 0; i < e.results.length; i++) {
        const result = e.results[i]
        if (result.isFinal) settled += `${result[0].transcript} `
        else pending += result[0].transcript
      }
      setText(settled.replace(/\s+/g, ' ').trim())
      setInterim(pending.trim())
    }
    recognition.onerror = (e) => {
      if (ref.current !== recognition || e.error === 'aborted') return
      setError(ERRORS[e.error] ?? 'Speech recognition stopped. Try again, or type what you said.')
    }
    recognition.onend = () => {
      if (ref.current !== recognition) return
      ref.current = null
      setListening(false)
      setInterim('')
    }
    ref.current = recognition
    setText('')
    setInterim('')
    setError(null)
    try {
      recognition.start()
      setListening(true)
    } catch {
      ref.current = null
      setError('Speech recognition could not start. Type what you said instead.')
    }
  }, [])

  const stop = useCallback(() => {
    ref.current?.stop()
  }, [])

  useEffect(() => () => ref.current?.abort(), [])

  return { supported: recognitionSupported, listening, text, interim, error, start, stop, reset }
}
