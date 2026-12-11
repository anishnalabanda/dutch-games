import { useEffect, useMemo, useState } from 'react'
import { Shell } from '../../../components/Shell'
import { Button } from '../../../components/Button'
import { FeedbackBox } from '../../../components/FeedbackBox'
import { GlossedText } from '../../../components/GlossedText'
import { StreakBadge } from '../../../components/StreakBadge'
import { Tag } from '../../../components/Tag'
import { useDrill } from '../../useDrill'
import { useDutchSpeech } from '../../luisteren/speech'
import { VoiceSettings } from '../../luisteren/VoiceSettings'
import { useRecognition } from '../useRecognition'
import { GoldenRules, MicButton } from '../parts'
import { SECTION_ABOUT, SECTION_LABEL, SECTIONS, patterns, type Section } from './data'
import '../spreken.css'

const STORE_KEY = 'nl.spreken.patronen'

type Filter = Section | 'all'

/**
 * Hear a model sentence slowly, say it out loud, and mark yourself. Got it the
 * first time an item is shown masters it; Again sends it back into the queue.
 * The mic, where the browser has one, shows what it heard: a hint, not a grade.
 */
export function PatronenNazeggen() {
  const [filter, setFilter] = useState<Filter>('all')
  const pool = useMemo(() => (filter === 'all' ? patterns : patterns.filter((p) => p.section === filter)), [filter])
  const drill = useDrill(STORE_KEY, patterns, pool)
  const speech = useDutchSpeech()
  const mic = useRecognition()
  // Set by Got it / Again; the next render advances, once the drill has seen the mark.
  const [judged, setJudged] = useState(false)
  const current = drill.current
  const currentId = current?.id
  const { speak, stop } = speech
  const { reset } = mic

  useEffect(() => {
    reset()
    if (current) speak(current.text, { slow: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentId, drill.round])

  useEffect(() => {
    if (!judged) return
    setJudged(false)
    drill.advance()
  }, [judged, drill])

  if (!drill.loaded) return null

  const mastered = new Set(drill.state.mastered)
  const count = (section: Section) => {
    const list = patterns.filter((p) => p.section === section)
    return `${list.filter((p) => mastered.has(p.id)).length}/${list.length}`
  }

  function judge(gotIt: boolean) {
    stop()
    reset()
    if (gotIt) drill.hit()
    else drill.miss()
    setJudged(true)
  }

  function choose(next: Filter) {
    stop()
    reset()
    setFilter(next)
  }

  return (
    <Shell
      title="Patronen nazeggen"
      backTo="/spreken"
      progress={{ value: drill.mastered, max: drill.total }}
      countLabel="said right first time"
    >
      <div className="g-chips" role="group" aria-label="Exam part to practise">
        <button
          type="button"
          className={`g-chip ${filter === 'all' ? 'g-chip-selected' : ''}`}
          aria-pressed={filter === 'all'}
          onClick={() => choose('all')}
        >
          All
        </button>
        {SECTIONS.map((section) => (
          <button
            key={section}
            type="button"
            lang="nl"
            title={SECTION_ABOUT[section]}
            className={`g-chip ${filter === section ? 'g-chip-selected' : ''}`}
            aria-pressed={filter === section}
            onClick={() => choose(section)}
          >
            {SECTION_LABEL[section]} <span className="sp-chip-count">{count(section)}</span>
          </button>
        ))}
      </div>

      {current ? (
        <>
          <div className="g-row">
            <span className="sp-type">
              <Tag>{SECTION_LABEL[current.section]}</Tag>
              <span className="g-hint">{SECTION_ABOUT[current.section]}</span>
            </span>
            <StreakBadge label="Streak" value={drill.state.streak} />
          </div>

          <div className="sp-board">
            <p className="sp-target" lang="nl">
              <GlossedText text={current.text} />
            </p>
            <div className="sp-frame">
              <span className="g-label">Pattern</span>
              <p lang="nl">
                <GlossedText text={current.frame} />
              </p>
              <p className="g-hint">{current.note}</p>
            </div>
            {speech.supported && (
              <div className="g-actions">
                <Button onClick={() => speak(current.text, { slow: true })}>&#9654; Slow</Button>
                <Button variant="secondary" onClick={() => speak(current.text)}>
                  Normal speed
                </Button>
              </div>
            )}
          </div>

          <div className="sp-say">
            <p className="g-prompt">Now say it out loud.</p>
            {mic.supported && (
              <>
                <MicButton mic={mic} onStart={stop} />
                <Heard target={current.text} heard={mic.text} interim={mic.interim} />
                {mic.error && <p className="sp-error">{mic.error}</p>}
              </>
            )}
          </div>

          <div className="g-actions">
            <Button onClick={() => judge(true)} disabled={judged}>
              Got it
            </Button>
            <Button variant="secondary" onClick={() => judge(false)} disabled={judged}>
              Again
            </Button>
          </div>
        </>
      ) : drill.state.done ? (
        <div className="g-done">
          <FeedbackBox
            correct
            message={`Done. You said all ${patterns.length} sentences right first time. Best streak: ${drill.state.bestStreak}. Now try them in Examen oefenen.`}
          />
          <div className="g-actions">
            <Button variant="secondary" onClick={drill.restart}>
              Practise again
            </Button>
          </div>
        </div>
      ) : (
        <div className="g-done">
          <FeedbackBox
            correct
            message={`Every sentence in ${filter === 'all' ? 'this set' : SECTION_LABEL[filter]} is done for now. Pick another part above.`}
          />
          {filter !== 'all' && (
            <div className="g-actions">
              <Button onClick={() => choose('all')}>All parts</Button>
            </div>
          )}
        </div>
      )}

      <p className="g-hint sp-honest">
        The browser cannot grade pronunciation. If it hears a different word, that is a warning
        sign, not a verdict. Practise with a person and the DUO oefenexamens too.
      </p>

      <GoldenRules />
      <VoiceSettings speech={speech} />
    </Shell>
  )
}

const norm = (word: string) => word.toLowerCase().replace(/[^a-z0-9à-ÿ]/g, '')

/**
 * What the mic heard, with each word that is not in the sentence marked, and
 * the sentence's words it did not hear listed under it.
 */
function Heard({ target, heard, interim }: { target: string; heard: string; interim: string }) {
  if (heard === '' && interim === '') return null
  const targetWords = target.split(/\s+/).map(norm).filter(Boolean)
  const heardWords = heard.split(/\s+/).filter((w) => norm(w) !== '')
  const heardSet = new Set(heardWords.map(norm))
  const targetSet = new Set(targetWords)
  const missing = heard === '' ? [] : [...new Set(targetWords.filter((w) => !heardSet.has(w)))]
  return (
    <div className="sp-heard" aria-live="polite">
      <span className="g-label">Heard</span>
      <p lang="nl">
        {heardWords.map((word, i) => (
          <span key={i} className={targetSet.has(norm(word)) ? '' : 'sp-heard-off'}>
            <GlossedText text={word} />{' '}
          </span>
        ))}
        {interim && <span className="sp-interim">{interim}</span>}
      </p>
      {missing.length > 0 && (
        <p className="g-hint">
          Not heard:{' '}
          <span lang="nl">
            <GlossedText text={missing.join(', ')} />
          </span>
        </p>
      )}
      {heard !== '' && missing.length === 0 && heardWords.every((w) => targetSet.has(norm(w))) && (
        <p className="sp-heard-ok">Every word was heard.</p>
      )}
    </div>
  )
}
