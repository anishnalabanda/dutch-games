import { useContext, type KeyboardEvent, type MouseEvent } from 'react'
import { WordToolsContext } from './wordTools'
import { speakDutch, speechSupported } from '../games/luisteren/speech'
import { useSavedWords } from '../saved/SavedWords'

interface WordTileProps {
  word: string
  gloss?: string
  isVerb?: boolean
}

/** Dutch word shown clean; English gloss appears as a keyboard-focusable tooltip. */
export function WordTile({ word, gloss, isVerb }: WordTileProps) {
  const tools = useContext(WordToolsContext)
  const savedWords = useSavedWords()
  const saving = tools && savedWords !== null
  const speaking = tools && speechSupported
  if (!gloss) {
    return <span className={isVerb ? 'word-tile word-tile-verb' : 'word-tile'}>{word}</span>
  }
  const saved = saving && savedWords.isSaved(word)
  // The tile can sit inside an answer chip: using a tool must not pick that answer.
  const run = (action: () => void) => (e: MouseEvent) => {
    e.stopPropagation()
    action()
  }
  const keepKeys = (e: KeyboardEvent) => e.stopPropagation()
  return (
    <span className={`word-tile ${isVerb ? 'word-tile-verb' : ''}`} tabIndex={0}>
      {word}
      <span className={`word-tile-gloss ${saving || speaking ? 'word-tile-gloss-tools' : ''}`} role="tooltip">
        {gloss}
        {saving && (
          <button
            type="button"
            className={`word-tile-tool ${saved ? 'word-tile-tool-on' : ''}`}
            aria-label={saved ? `Remove ${word} from saved words` : `Save ${word}`}
            aria-pressed={saved}
            title={saved ? 'Saved: press to remove' : 'Save to come back to'}
            onClick={run(() => savedWords.toggle(word))}
            onKeyDown={keepKeys}
          >
            <span aria-hidden="true">{saved ? '✓' : '＋'}</span>
          </button>
        )}
        {speaking && (
          <button
            type="button"
            className="word-tile-tool"
            aria-label={`Hear ${word}`}
            title="Hear it in Dutch"
            onClick={run(() => speakDutch(word))}
            onKeyDown={keepKeys}
          >
            <span aria-hidden="true">🔊</span>
          </button>
        )}
      </span>
    </span>
  )
}
