import { useEffect, useState } from 'react'
import { Shell } from '../../../components/Shell'
import { Button } from '../../../components/Button'
import { FeedbackBox } from '../../../components/FeedbackBox'
import { GlossedText } from '../../../components/GlossedText'
import { StreakBadge } from '../../../components/StreakBadge'
import { Tag } from '../../../components/Tag'
import { useDutchSpeech } from '../../luisteren/speech'
import { VoiceSettings } from '../../luisteren/VoiceSettings'
import { useRecognition } from '../useRecognition'
import { GoldenRules, MicButton, PartTabs, Pictures, StructureCard } from '../parts'
import { usePlayer } from '../usePlayer'
import { WordToolsContext } from '../../../components/wordTools'
import { useParts } from '../useParts'
import { SECTION_ABOUT, SECTION_LABEL, SECTIONS, patterns, type Pattern, type Section } from './data'
import '../spreken.css'

const STORE_KEY = 'nl.spreken.patronen'

const sectionOf = (item: Pattern) => item.section

/**
 * The learn step: an exam question, how to answer that kind of question (its
 * structure, step by step) and a model answer filling it in. Hear it, say the
 * whole answer out loud into the mic. Examen oefenen then asks the same
 * questions with no help. The parts come in exam order, each opening once the
 * one before is finished. Correct opens only when the mic has heard every word
 * of the answer (or when the browser cannot listen); pressed the first time an
 * item is shown, it masters it. Again keeps the same question on screen to say
 * once more; it can no longer be mastered this time round, so it comes back
 * later. Skip moves on with nothing recorded: the question comes back at the
 * end of the part.
 */
export function PatronenNazeggen() {
  const parts = useParts(STORE_KEY, patterns, SECTIONS, sectionOf)
  const { drill, section, next } = parts
  const speech = useDutchSpeech()
  const mic = useRecognition()
  // Set by Correct; the next render advances, once the drill has seen the mark.
  const [judged, setJudged] = useState(false)
  const current = drill.current
  const currentId = current?.id
  const player = usePlayer(speech)
  const { play, stop } = player
  const { reset } = mic

  useEffect(() => {
    reset()
    if (current) playBoth(current.question, current.model)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentId, drill.round])

  useEffect(() => {
    if (!judged) return
    setJudged(false)
    drill.advance()
  }, [judged, drill])

  if (!drill.loaded || section === null) return null

  // The mic gates Correct; where it cannot listen, the owner judges.
  const micUsable = mic.supported && !mic.error
  const heardAll = mic.text !== '' && current !== null && compare(current.model, mic.text).missing.length === 0
  const canCorrect = heardAll || !micUsable

  /** The question as it is asked, then the answer slowly. */
  function playBoth(question: string, answer: string) {
    play([{ text: question }, { text: answer, slow: true }])
  }

  /** One sentence or one line, slowly: to repeat a part without the whole answer. */
  const say = (text: string) => play([{ text, slow: true }])

  function correct() {
    stop()
    reset()
    drill.hit()
    setJudged(true)
  }

  /** Move on without a mark: the question comes back at the end of the part. */
  function skip() {
    stop()
    reset()
    drill.advance()
  }

  /** Stay on this sentence and say it again. Only the first miss is recorded. */
  function again() {
    if (!drill.missed) drill.miss()
    reset()
    if (current) say(current.model)
  }

  function choose(part: Section) {
    stop()
    reset()
    parts.choose(part)
  }

  return (
    <WordToolsContext.Provider value>
    <Shell
      title="Patronen nazeggen"
      backTo="/spreken"
      progress={{ value: drill.mastered, max: drill.total }}
      countLabel="said right first time"
    >
      <PartTabs parts={parts} label={SECTION_LABEL} about={SECTION_ABOUT} onChoose={choose} />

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
            <Pictures pictures={current.pictures} />
            <div className="sp-asked">
              <span className="g-label">{current.section === 'nood' ? 'A question that is hard to answer' : 'The exam question'}</span>
              <p className="sp-question" lang="nl">
                <GlossedText text={current.question} />
              </p>
            </div>
            <StructureCard structure={current.structure} model={current.model} onSay={speech.supported ? say : undefined} />
            {speech.supported && (
              <>
                <div className="g-actions">
                  <Button onClick={() => say(current.model)}>&#9654; Whole answer, slow</Button>
                  <Button variant="secondary" onClick={() => play([{ text: current.model }])}>
                    Normal speed
                  </Button>
                  <Button variant="secondary" onClick={() => play([{ text: current.question }])}>
                    Question
                  </Button>
                  <Button variant="secondary" onClick={() => playBoth(current.question, current.model)}>
                    Question and answer
                  </Button>
                </div>
                <div className="g-actions">
                  {player.state === 'paused' ? (
                    <Button variant="secondary" onClick={player.resume}>
                      &#9654; Resume
                    </Button>
                  ) : (
                    <Button variant="secondary" onClick={player.pause} disabled={player.state === 'idle'}>
                      &#10074;&#10074; Pause
                    </Button>
                  )}
                  <Button variant="secondary" onClick={stop} disabled={player.state === 'idle'}>
                    &#9632; Stop
                  </Button>
                </div>
                <p className="g-hint">Tap a word to hear just that word (🔊).</p>
              </>
            )}
          </div>

          <div className="sp-say">
            <p className="g-prompt">
              {mic.supported
                ? 'Now press the mic and say the whole answer out loud.'
                : 'Now say the whole answer out loud.'}
            </p>
            {mic.supported && (
              <>
                <MicButton mic={mic} onStart={stop} />
                <Heard target={current.model} heard={mic.text} interim={mic.interim} />
                {mic.error && <p className="sp-error">{mic.error}</p>}
              </>
            )}
          </div>

          {drill.missed && (
            <p className="g-hint">
              Say it again as often as you like. This one comes back later: only Correct on the
              first try counts.
            </p>
          )}
          <div className="g-actions">
            <Button onClick={correct} disabled={judged || !canCorrect}>
              {drill.missed ? 'Correct now: next' : 'Correct'}
            </Button>
            <Button variant="secondary" onClick={again} disabled={judged}>
              Again
            </Button>
            <Button variant="secondary" onClick={skip} disabled={judged}>
              Skip
            </Button>
          </div>
          <p className="g-hint">
            {micUsable
              ? 'Correct opens when the mic has heard every word of the answer. Stuck on a word? Skip: the question comes back at the end of this part.'
              : 'The mic cannot listen here, so Correct is open: press it only when you said every word. Stuck? Skip: it comes back at the end of this part.'}
          </p>
        </>
      ) : drill.state.done ? (
        <div className="g-done">
          <FeedbackBox
            correct
            message={`Done. You said all ${patterns.length} answers right first time. Best streak: ${drill.state.bestStreak}. Now answer the same questions on your own in Examen oefenen.`}
          />
          <div className="g-actions">
            <Button
              variant="secondary"
              onClick={() => {
                drill.restart()
                choose(SECTIONS[0])
              }}
            >
              Practise again from the start
            </Button>
          </div>
        </div>
      ) : (
        <div className="g-done">
          <FeedbackBox
            correct
            message={`${SECTION_LABEL[section]} is done: every answer said right first time.${next ? ` Next: ${SECTION_LABEL[next]}.` : ''}`}
          />
          {next && (
            <div className="g-actions">
              <Button onClick={() => choose(next)}>Next: {SECTION_LABEL[next]}</Button>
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
    </WordToolsContext.Provider>
  )
}

const NUMBERS: Record<string, string> = {
  0: 'nul', 1: 'een', 2: 'twee', 3: 'drie', 4: 'vier', 5: 'vijf', 6: 'zes', 7: 'zeven', 8: 'acht', 9: 'negen',
  10: 'tien', 11: 'elf', 12: 'twaalf', 13: 'dertien', 14: 'veertien', 15: 'vijftien', 16: 'zestien',
  17: 'zeventien', 18: 'achttien', 19: 'negentien', 20: 'twintig', 30: 'dertig', 40: 'veertig',
  50: 'vijftig', 60: 'zestig', 70: 'zeventig', 80: 'tachtig', 90: 'negentig', 100: 'honderd',
}

/**
 * A word as the comparison sees it: lowercase, accents and punctuation off
 * (`één` is `een`, `collega's` is `collegas`), and a number the recogniser
 * wrote as digits (`7`) read as the word in the answer (`zeven`).
 */
const norm = (word: string) => {
  const w = word.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '')
  return NUMBERS[w] ?? w
}

/** The answer's words the mic did not hear, and which heard words are in the answer. */
function compare(target: string, heard: string) {
  const targetWords = target.split(/\s+/).map(norm).filter(Boolean)
  const heardSet = new Set(heard.split(/\s+/).map(norm).filter(Boolean))
  return {
    targetSet: new Set(targetWords),
    missing: [...new Set(targetWords.filter((w) => !heardSet.has(w)))],
  }
}

/**
 * What the mic heard, with each word that is not in the sentence marked, and
 * the sentence's words it did not hear listed under it.
 */
function Heard({ target, heard, interim }: { target: string; heard: string; interim: string }) {
  if (heard === '' && interim === '') return null
  const heardWords = heard.split(/\s+/).filter((w) => norm(w) !== '')
  const { targetSet, missing: notHeard } = compare(target, heard)
  const missing = heard === '' ? [] : notHeard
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
