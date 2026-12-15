import { useEffect, useRef, useState } from 'react'
import { Shell } from '../../../components/Shell'
import { Button } from '../../../components/Button'
import { FeedbackBox } from '../../../components/FeedbackBox'
import { GlossedText } from '../../../components/GlossedText'
import { StreakBadge } from '../../../components/StreakBadge'
import { Tag } from '../../../components/Tag'
import { useDutchSpeech } from '../../luisteren/speech'
import { VoiceSettings } from '../../luisteren/VoiceSettings'
import { useRecognition } from '../useRecognition'
import { GoldenRules, MicButton, PartTabs, PatternSidebar, Pictures, SpottedQuestion, StructureCard } from '../parts'
import { CHECKS } from '../spot'
import { STRUCTURES, type StructureId } from '../structures'
import { usePlayer } from '../usePlayer'
import { WordToolsContext } from '../../../components/wordTools'
import { useParts } from '../useParts'
import { useGameProgress } from '../../useGameProgress'
import { SECTION_ABOUT, SECTION_LABEL, SECTIONS, patterns, type Pattern, type Section } from './data'
import '../spreken.css'

const STORE_KEY = 'nl.spreken.patronen'
/** Questions the owner marked to come back to, kept apart from mastery. */
const BOOKMARKS_KEY = 'nl.spreken.bookmarks'

interface Bookmarks {
  done: boolean
  ids: string[]
}

const sectionOf = (item: Pattern) => item.section

/**
 * The learn step: an exam question, how to answer that kind of question (its
 * structure, step by step) and a model answer filling it in. Hear it, say the
 * whole answer out loud, and mark yourself. Examen oefenen then asks the same
 * questions with no help. The parts come in exam order, each opening once the
 * one before is finished. Got it the first time an item is shown masters it;
 * the mic only shows what it heard, since recognition misses words. Again
 * keeps the same question on screen to say once more; it can no longer be
 * mastered this time round, so it comes back later. Skip moves on with
 * nothing recorded: the question comes back at the end of the part. Any
 * question can be bookmarked, and the bookmarks are a group of their own to
 * go back through, whether mastered or not.
 */
export function PatronenNazeggen() {
  const parts = useParts(STORE_KEY, patterns, SECTIONS, sectionOf)
  const { drill, section, next } = parts
  const marks = useGameProgress<Bookmarks>(BOOKMARKS_KEY, { done: false, ids: [] })
  const speech = useDutchSpeech()
  const mic = useRecognition()
  // Set by Got it; the next render advances, once the drill has seen the mark.
  const [judged, setJudged] = useState(false)
  // Going through the bookmarks instead of the part: the index shown.
  const [reviewing, setReviewing] = useState<number | null>(null)
  // In the order they were bookmarked; an id no longer in the bank is dropped.
  const bookmarked = marks.state.ids.flatMap((id) => patterns.filter((item) => item.id === id))
  const review = reviewing === null ? null : (bookmarked[Math.min(reviewing, bookmarked.length - 1)] ?? null)
  const current = reviewing === null ? drill.current : review
  const currentId = current?.id
  const player = usePlayer(speech)
  const { play, stop } = player
  const { reset } = mic
  // Hide the answer, leaving the pattern: chosen with the card's button, and
  // also while the mic listens. Stopping the mic puts back the choice.
  const [answerHidden, setAnswerHidden] = useState(false)
  const hiddenBeforeMic = useRef(false)
  useEffect(() => {
    if (mic.listening) {
      hiddenBeforeMic.current = answerHidden
      setAnswerHidden(true)
    } else {
      setAnswerHidden(hiddenBeforeMic.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mic.listening])
  // Three pictures: the pictures carry the story, so each question opens with
  // its answer closed until the owner opens it (the owner's choice).
  const [openedId, setOpenedId] = useState<string | null>(null)
  const pictureStoryClosed = current?.section === 'drie' && openedId !== currentId
  const collapsed = answerHidden || pictureStoryClosed

  // A new question starts silent: nothing plays until a play button is pressed
  // (the owner's choice). Whatever was playing stops.
  useEffect(() => {
    reset()
    stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentId, drill.round])

  useEffect(() => {
    if (!judged) return
    setJudged(false)
    drill.advance()
  }, [judged, drill])

  // The last bookmark removed while going through them: back to the part.
  useEffect(() => {
    if (reviewing !== null && bookmarked.length === 0) setReviewing(null)
  }, [reviewing, bookmarked.length])

  if (!drill.loaded || !marks.loaded || section === null) return null

  /** The question as it is asked, then the answer slowly. */
  function playBoth(question: string, answer: string) {
    play([{ text: question }, { text: answer, slow: true }])
  }

  /** One sentence or one line, slowly: to repeat a part without the whole answer. */
  const say = (text: string) => play([{ text, slow: true }])

  function gotIt() {
    stop()
    reset()
    drill.hit()
    setJudged(true)
  }

  /** Stay on this sentence and say it again. Only the first miss is recorded. */
  function again() {
    if (!drill.missed) drill.miss()
    reset()
    if (current) say(current.model)
  }

  /** Move on without a mark: the question comes back at the end of the part. */
  function skip() {
    stop()
    reset()
    drill.advance()
  }

  function choose(part: Section) {
    stop()
    reset()
    setReviewing(null)
    parts.choose(part)
  }

  function toggleMark(id: string) {
    const ids = marks.state.ids.includes(id) ? marks.state.ids.filter((x) => x !== id) : [...marks.state.ids, id]
    marks.save({ done: false, ids })
  }

  function step(by: number) {
    stop()
    if (reviewing === null || bookmarked.length === 0) return
    setReviewing((reviewing + by + bookmarked.length) % bookmarked.length)
  }

  const partItems = patterns.filter((item) => item.section === section)
  // Every pattern in the shown question's part, in the structures' own order.
  const shownPart = current ? patterns.filter((item) => item.section === current.section) : []
  const partPatterns = (Object.keys(STRUCTURES) as StructureId[])
    .map((id) => ({ id, count: shownPart.filter((item) => item.structure === id).length }))
    .filter((entry) => entry.count > 0)
  const doneInPart = partItems.filter((item) => drill.state.mastered.includes(item.id)).length
  const isMarked = current ? marks.state.ids.includes(current.id) : false

  return (
    <WordToolsContext.Provider value>
    <Shell
      title="Patronen nazeggen"
      backTo="/spreken"
      progress={{ value: drill.mastered, max: drill.total }}
      countLabel="said right first time"
    >
      <PartTabs parts={parts} label={SECTION_LABEL} about={SECTION_ABOUT} onChoose={choose} active={reviewing === null}>
        {bookmarked.length > 0 && (
          <button
            type="button"
            className={`g-chip ${reviewing !== null ? 'g-chip-selected' : ''}`}
            aria-pressed={reviewing !== null}
            title="Go back through the questions you bookmarked"
            onClick={() => {
              stop()
              setReviewing(0)
            }}
          >
            ★ Bookmarked <span className="sp-chip-count">{bookmarked.length}</span>
          </button>
        )}
      </PartTabs>

      {current ? (
        <>
          <div className="g-row">
            <span className="sp-type">
              <Tag>{SECTION_LABEL[current.section]}</Tag>
              <span className="sp-position">
                {reviewing !== null
                  ? `Bookmark ${bookmarked.indexOf(current) + 1} of ${bookmarked.length}`
                  : `Question ${Math.min(doneInPart + 1, partItems.length)} of ${partItems.length}`}
              </span>
            </span>
            <span className="sp-type">
              <button
                type="button"
                className={`g-chip sp-mark ${isMarked ? 'g-chip-selected' : ''}`}
                aria-pressed={isMarked}
                onClick={() => toggleMark(current.id)}
              >
                {isMarked ? '★ Bookmarked' : '☆ Bookmark'}
              </button>
              {reviewing === null && <StreakBadge label="Streak" value={drill.state.streak} />}
            </span>
          </div>

          <PatternSidebar
            structures={partPatterns}
            current={current.structure}
            title={SECTION_LABEL[current.section]}
            checks={current.section === 'nood' ? [] : CHECKS[current.section]}
          />

          <div className="sp-board">
            <Pictures pictures={current.pictures} />
            <div className="sp-asked">
              <span className="g-label">{current.section === 'nood' ? 'A question that is hard to answer' : 'The exam question'}</span>
              <p className="sp-question" lang="nl">
                <SpottedQuestion text={current.question} type={current.section === 'nood' ? undefined : current.section} />
              </p>
            </div>
            <StructureCard
              structure={current.structure}
              question={current.question}
              type={current.section === 'nood' ? undefined : current.section}
              model={current.model}
              onSay={speech.supported ? say : undefined}
              number={partPatterns.findIndex((entry) => entry.id === current.structure) + 1}
              collapsed={collapsed}
              onToggle={() => {
                if (pictureStoryClosed) setOpenedId(current.id)
                hiddenBeforeMic.current = !collapsed
                setAnswerHidden(!collapsed)
              }}
            />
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
            <p className="g-prompt">Now say the whole answer out loud.</p>
            {mic.supported && (
              <>
                <MicButton mic={mic} onStart={stop} />
                <Heard target={current.model} heard={mic.text} interim={mic.interim} hideMissing={answerHidden && mic.listening} />
                {mic.error && <p className="sp-error">{mic.error}</p>}
              </>
            )}
          </div>

          {reviewing !== null ? (
            <div className="g-actions">
              <Button variant="secondary" onClick={() => step(-1)} disabled={bookmarked.length < 2}>
                ← Previous
              </Button>
              <Button variant="secondary" onClick={() => step(1)} disabled={bookmarked.length < 2}>
                Next →
              </Button>
              <Button onClick={() => choose(section)}>Back to {SECTION_LABEL[section]}</Button>
            </div>
          ) : (
            <>
              {drill.missed && (
                <p className="g-hint">
                  Say it again as often as you like. This one comes back later: only Got it on the
                  first try counts.
                </p>
              )}
              <div className="g-actions">
                <Button onClick={gotIt} disabled={judged}>
                  {drill.missed ? 'Got it now: next' : 'Got it'}
                </Button>
                <Button variant="secondary" onClick={again} disabled={judged}>
                  Again
                </Button>
                <Button variant="secondary" onClick={skip} disabled={judged}>
                  Skip
                </Button>
              </div>
              <p className="g-hint">
                Got it marks this question done. Skip: it comes back at the end of this part.
                Bookmark it to find it again under ★ Bookmarked.
              </p>
            </>
          )}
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
        The browser cannot grade pronunciation, and it often misses words. If it hears a different
        word, that is a warning sign, not a verdict. Practise with a person and the DUO
        oefenexamens too.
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
function Heard({
  target,
  heard,
  interim,
  hideMissing,
}: {
  target: string
  heard: string
  interim: string
  /** While the answer is hidden and the mic listens, the missing words would give it away. */
  hideMissing: boolean
}) {
  if (heard === '' && interim === '') return null
  const heardWords = heard.split(/\s+/).filter((w) => norm(w) !== '')
  const { targetSet, missing: notHeard } = compare(target, heard)
  const missing = heard === '' || hideMissing ? [] : notHeard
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
      {heard !== '' && !hideMissing && missing.length === 0 && heardWords.every((w) => targetSet.has(norm(w))) && (
        <p className="sp-heard-ok">Every word was heard.</p>
      )}
    </div>
  )
}
