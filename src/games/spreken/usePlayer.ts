import { useCallback, useRef, useState } from 'react'
import { pauseDutch, resumeDutch, type DutchSpeech } from '../luisteren/speech'

export type PlayerState = 'idle' | 'playing' | 'paused'

export interface Clip {
  text: string
  slow?: boolean
}

export interface Player {
  state: PlayerState
  /** Play the clips one after another, cutting off whatever was playing. */
  play: (clips: Clip[]) => void
  pause: () => void
  resume: () => void
  stop: () => void
}

/**
 * The Dutch voice with pause, resume and stop, and whether it is playing. Each
 * play gets a number, so the end of a clip that was cut off does not mark the
 * new one as finished.
 */
export function usePlayer(speech: DutchSpeech): Player {
  const [state, setState] = useState<PlayerState>('idle')
  const playing = useRef(0)
  const { speak, stop: stopSpeech } = speech

  const play = useCallback(
    (clips: Clip[]) => {
      const mine = ++playing.current
      setState('playing')
      clips.forEach((clip, i) =>
        speak(clip.text, {
          slow: clip.slow,
          queue: i > 0,
          onEnd: i === clips.length - 1 ? () => playing.current === mine && setState('idle') : undefined,
        }),
      )
    },
    [speak],
  )

  const pause = useCallback(() => {
    pauseDutch()
    setState('paused')
  }, [])

  const resume = useCallback(() => {
    resumeDutch()
    setState('playing')
  }, [])

  const stop = useCallback(() => {
    playing.current++
    stopSpeech()
    setState('idle')
  }, [stopSpeech])

  return { state, play, pause, resume, stop }
}
