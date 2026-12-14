import { useEffect, useRef, useState } from 'react'
import { Shell } from '../../../components/Shell'
import { Button } from '../../../components/Button'
import { FeedbackBox } from '../../../components/FeedbackBox'
import { GlossedText } from '../../../components/GlossedText'
import { StreakBadge } from '../../../components/StreakBadge'
import { Tag } from '../../../components/Tag'
import { ClaudePanel, type ClaudePanelCopy } from '../../../ai/ClaudePanel'
import { VERDICT } from '../../../ai/ClaudeReview'
import { FixDiff } from '../../../ai/FixDiff'
import { useClaudeKey } from '../../../ai/key'
import { claudeSpeakingReview, type SpeakingReview } from '../../../ai/speaking'
import { ClaudeError } from '../../../ai/claude'
import { useDutchSpeech } from '../../luisteren/speech'
import { VoiceSettings } from '../../luisteren/VoiceSettings'
import { useRecognition } from '../useRecognition'
import { GoldenRules, MicButton, PartTabs, Pictures, PronunciationKey, SpokenText, StructureCard } from '../parts'
import { useParts } from '../useParts'
import { WordToolsContext } from '../../../components/wordTools'
import { STRUCTURES } from '../structures'
import { GOLDEN_RULES, QUESTION_TYPES, SELF_CHECK, TYPE_INFO, type QuestionType } from '../types'
import { ANSWER_SECONDS, PREP_SECONDS, questions, type ExamQuestion } from './data'
import '../../../ai/ai.css'
import '../spreken.css'

const STORE_KEY = 'nl.spreken.examen'

const typeOf = (question: ExamQuestion) => question.type
const PART_LABEL = Object.fromEntries(QUESTION_TYPES.map((t) => [t, TYPE_INFO[t].label])) as Record<QuestionType, string>
const PART_ABOUT = Object.fromEntries(QUESTION_TYPES.map((t) => [t, TYPE_INFO[t].about])) as Record<QuestionType, string>

type Phase = 'listen' | 'prep' | 'answer' | 'check' | 'feedback'

const PANEL_COPY: ClaudePanelCopy = {
  on: 'Get feedback sends the question and your transcript to Claude, which marks it the way a DUO examiner would and writes a safe model answer. Each check costs a few cents on your own Anthropic account.',
  off: 'Without a key you see the model answer and a checklist, and mark yourself. With your own Anthropic API key, Claude reads your transcript and marks it against the A2 criteria.',
}

/** The golden rules that apply to this part, for Claude: the general ones plus its own. */
const PART_RULES: Record<QuestionType, string[]> = {
  video: ['Answer about your own life, in the first sentence.'],
  een: [
    'Describe the picture, or say what you would say or do in it. Use u to a stranger, shop assistant, official or boss.',
    'Most questions ask two things: what you see, then a "Vertel ook" part (why, what comes next, or about yourself). Both must be answered.',
  ],
  twee: [GOLDEN_RULES[5], 'Give a reason, with want or in a second short sentence.'],
  drie: [GOLDEN_RULES[6], GOLDEN_RULES[4]],
}

/**
 * Exam-style speaking questions: hear the question, a short pause to think,
 * then answer into the mic against a visible timer that never cuts you off.
 * The transcript can be corrected before it is checked, by Claude with a key,
 * or by the owner against the model answer without one. Mastered means likely
 * to pass (or marked right) the first time the question is asked.
 */
export function ExamenOefenen() {
  const parts = useParts(STORE_KEY, questions, QUESTION_TYPES, typeOf)
  const { drill, section, next } = parts
  const speech = useDutchSpeech()
  const mic = useRecognition()
  const key = useClaudeKey()
  const [phase, setPhase] = useState<Phase>('listen')
  const [slow, setSlow] = useState(true)
  const [startedAt, setStartedAt] = useState(0)
  const [now, setNow] = useState(0)
  const [transcript, setTranscript] = useState('')
  const [edited, setEdited] = useState(false)
  const [review, setReview] = useState<SpeakingReview | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [judged, setJudged] = useState<'pass' | 'fail' | null>(null)
  const round = useRef(0)
  const phaseNow = useRef<Phase>('listen')
  phaseNow.current = phase
  const current = drill.current
  const currentId = current?.id
  const { speak, stop } = speech
  const { reset: resetMic } = mic

  function beginPrep() {
    setStartedAt(Date.now())
    setNow(Date.now())
    setPhase('prep')
  }

  function beginAnswer() {
    stop()
    setStartedAt(Date.now())
    setNow(Date.now())
    setTranscript('')
    setEdited(false)
    setPhase('answer')
    if (mic.supported) mic.start()
  }

  // A new question: say it, then the preparation pause.
  useEffect(() => {
    round.current += 1
    const mine = round.current
    resetMic()
    setPhase('listen')
    setTranscript('')
    setEdited(false)
    setReview(null)
    setError(null)
    setJudged(null)
    if (!current) return
    if (!speech.supported) {
      beginPrep()
      return
    }
    // Only from the listening screen: Skip may already have moved on.
    speak(current.question, { slow, onEnd: () => round.current === mine && phaseNow.current === 'listen' && beginPrep() })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentId, drill.round])

  // The clock, only while it is shown.
  const ticking = phase === 'prep' || phase === 'answer'
  useEffect(() => {
    if (!ticking) return
    const id = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(id)
  }, [ticking])

  const elapsed = Math.max(0, Math.floor((now - startedAt) / 1000))

  useEffect(() => {
    if (phase === 'prep' && elapsed >= PREP_SECONDS) beginAnswer()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, elapsed])

  // What the mic settles after Stop still lands in the box, until it is edited by hand.
  useEffect(() => {
    if (phase === 'check' && !edited && mic.text !== '') setTranscript(mic.text)
  }, [phase, edited, mic.text])

  if (!drill.loaded || section === null) return null

  function choosePart(part: QuestionType) {
    stop()
    resetMic()
    parts.choose(part)
  }

  const tabs = <PartTabs parts={parts} label={PART_LABEL} about={PART_ABOUT} onChoose={choosePart} />

  if (!current) {
    return (
      <Shell title="Examen oefenen" backTo="/spreken" progress={{ value: drill.mastered, max: drill.total }} countLabel="passed first time">
        {tabs}
        <div className="g-done">
          {drill.state.done ? (
            <>
              <FeedbackBox
                correct
                message={`Done. All ${questions.length} questions passed first time. Best streak: ${drill.state.bestStreak}. Now do a DUO oefenexamen Spreken, out loud, and practise with a person.`}
              />
              <div className="g-actions">
                <Button
                  variant="secondary"
                  onClick={() => {
                    drill.restart()
                    choosePart(QUESTION_TYPES[0])
                  }}
                >
                  Practise again from the start
                </Button>
              </div>
            </>
          ) : (
            <>
              <FeedbackBox
                correct
                message={`${PART_LABEL[section]} is done: every question passed first time.${next ? ` Next: ${PART_LABEL[next]}.` : ''}`}
              />
              {next && (
                <div className="g-actions">
                  <Button onClick={() => choosePart(next)}>Next: {PART_LABEL[next]}</Button>
                </div>
              )}
            </>
          )}
        </div>
      </Shell>
    )
  }


  const question = current
  const info = TYPE_INFO[question.type]
  // Typed instead of heard: no recognition here, or it failed this time.
  const typing = !mic.supported || mic.error !== null

  function finishAnswer() {
    mic.stop()
    const heard = [mic.text, mic.interim].filter(Boolean).join(' ')
    if (heard !== '' && !edited) setTranscript(heard)
    setPhase('check')
  }

  function mark(pass: boolean) {
    if (judged !== null) return
    setJudged(pass ? 'pass' : 'fail')
    if (pass) drill.hit()
    else drill.miss()
  }

  async function check() {
    stop()
    setError(null)
    if (!key) {
      setPhase('feedback')
      return
    }
    setBusy(true)
    try {
      const result = await claudeSpeakingReview(
        key,
        {
          part: info.about,
          question: question.question,
          pictures: question.pictures.map((p) => p.caption),
          rules: [
            ...PART_RULES[question.type],
            `The answer structure being practised: ${STRUCTURES[question.structure].steps.map((st, i) => `${i + 1}. ${st.role} (${st.frame})`).join(' ')}`,
          ],
        },
        transcript,
      )
      setReview(result)
      mark(result.verdict === 'likely_pass')
    } catch (err) {
      setError(err instanceof ClaudeError ? err.message : 'Claude could not be reached.')
    } finally {
      setBusy(false)
      setPhase('feedback')
    }
  }

  function tryAgain() {
    setReview(null)
    setError(null)
    beginAnswer()
  }

  function nextQuestion() {
    stop()
    resetMic()
    drill.advance()
  }

  return (
    <WordToolsContext.Provider value>
    <Shell title="Examen oefenen" backTo="/spreken" progress={{ value: drill.mastered, max: drill.total }} countLabel="passed first time">
      {tabs}
      <div className="g-row">
        <span className="sp-type">
          <Tag>{info.label}</Tag>
          <span className="g-hint">{info.about}</span>
        </span>
        <StreakBadge label="Streak" value={drill.state.streak} />
      </div>

      <div className="sp-board">
        <Pictures pictures={question.pictures} />
        <p className="sp-question" lang="nl">
          <GlossedText text={question.question} />
        </p>
        {speech.supported && (
          <div className="g-actions">
            <Button variant="secondary" onClick={() => speak(question.question, { slow })}>
              &#9654; Hear the question
            </Button>
            <label className="ai-check">
              <input type="checkbox" checked={slow} onChange={(e) => setSlow(e.target.checked)} />
              Slow voice
            </label>
          </div>
        )}
      </div>

      {phase === 'listen' && (
        <div className="g-actions">
          <Button onClick={beginPrep}>Skip to preparation</Button>
        </div>
      )}

      {phase === 'prep' && (
        <>
          <Timer label="Think first" left={PREP_SECONDS - elapsed} total={PREP_SECONDS} />
          <div className="g-actions">
            <Button onClick={beginAnswer}>Start answering now</Button>
          </div>
        </>
      )}

      {phase === 'answer' && (
        <>
          <Timer label="Answer" left={ANSWER_SECONDS[question.type] - elapsed} total={ANSWER_SECONDS[question.type]} />
          {mic.supported && (
            <div className="sp-heard" aria-live="polite">
              <span className="g-label">{mic.listening ? 'Listening…' : 'Heard'}</span>
              <p lang="nl">
                {mic.text}
                {mic.interim && <span className="sp-interim"> {mic.interim}</span>}
                {mic.text === '' && mic.interim === '' && (
                  <span className="sp-interim">{mic.listening ? 'Start speaking.' : 'Nothing heard.'}</span>
                )}
              </p>
            </div>
          )}
          {typing && (
            <>
              <p className="g-hint">
                {mic.error ?? 'This browser has no speech recognition.'} Say your answer out loud, then type what you said.
              </p>
              <TranscriptBox value={transcript} onChange={(v) => { setTranscript(v); setEdited(true) }} />
            </>
          )}
          <div className="g-actions">
            <Button onClick={finishAnswer}>Done answering</Button>
            {mic.supported && !mic.listening && <MicButton mic={mic} onStart={stop} label="Listen again" />}
          </div>
        </>
      )}

      {phase === 'check' && (
        <>
          <p className="g-hint">
            Speech recognition makes mistakes. Fix any word it got wrong, so the check reads what you
            really said, but do not improve your answer.
          </p>
          <TranscriptBox value={transcript} onChange={(v) => { setTranscript(v); setEdited(true) }} />
          {busy && <p className="ai-status" role="status">Claude is listening to your answer…</p>}
          <div className="g-actions">
            <Button onClick={check} disabled={busy || transcript.trim() === ''}>
              {key ? 'Get feedback' : 'Check my answer'}
            </Button>
            <Button variant="secondary" onClick={tryAgain} disabled={busy}>
              Answer again
            </Button>
          </div>
        </>
      )}

      {phase === 'feedback' && (
        <>
          <div className="sp-heard">
            <span className="g-label">What you said</span>
            <p lang="nl">
              <GlossedText text={transcript} />
            </p>
          </div>
          {error && <p className="ai-error" role="status">{error} Mark it yourself instead.</p>}
          {review ? (
            <Review review={review} question={question} onSay={(text) => speak(text, { slow })} />
          ) : (
            <SelfCheck question={question} judged={judged} onMark={mark} onSay={(text) => speak(text, { slow })} />
          )}
          {judged !== null && (
            <div className="g-actions">
              <Button onClick={nextQuestion}>Next question</Button>
              {judged === 'fail' && (
                <Button variant="secondary" onClick={tryAgain}>
                  Try this one again
                </Button>
              )}
            </div>
          )}
        </>
      )}

      <p className="g-hint sp-honest">
        The browser cannot grade pronunciation, and Claude only reads a transcript. A computer voice
        and a timer are not the exam: do the DUO oefenexamens Spreken out loud, and practise with a person.
      </p>

      <GoldenRules />
      <ClaudePanel copy={PANEL_COPY} />
      <VoiceSettings speech={speech} />
    </Shell>
    </WordToolsContext.Provider>
  )
}

/** Time left, then time over: a guide, it never stops the answer. */
function Timer({ label, left, total }: { label: string; left: number; total: number }) {
  const over = left < 0
  return (
    <div className={`sp-timer ${over ? 'sp-timer-over' : ''}`} role="timer" aria-label={`${label}: ${Math.max(left, 0)} seconds left`}>
      <span className="g-label">{over ? 'Time is up: finish your sentence' : label}</span>
      <span className="sp-timer-num">{over ? `+${-left}` : left}</span>
      <span className="sp-timer-bar">
        <span className="sp-timer-fill" style={{ width: `${Math.max(0, Math.min(100, (left / total) * 100))}%` }} />
      </span>
    </div>
  )
}

function TranscriptBox({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className="ai-field">
      <span className="g-label">Your answer, as you said it</span>
      <textarea
        className="sp-transcript"
        lang="nl"
        value={value}
        placeholder="Type what you said"
        spellCheck={false}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}

function ModelAnswer({ text, title, onSay }: { text: string; title: string; onSay: (text: string) => void }) {
  return (
    <div className="g-worksheet">
      <h4>{title}</h4>
      <p className="sp-step-example" lang="nl">
        <SpokenText text={text} />
      </p>
      <Button onClick={() => onSay(text)}>&#9654; Hear it</Button>
      <PronunciationKey />
    </div>
  )
}

/** Claude's marking: the verdict, what to fix, and a safe answer to say next time. */
function Review({ review, question, onSay }: { review: SpeakingReview; question: ExamQuestion; onSay: (text: string) => void }) {
  const verdict = VERDICT[review.verdict] ?? VERDICT.borderline
  return (
    <section className="ai-review" aria-label="Claude's review">
      <div className="ai-review-head">
        <span className="g-label">Claude's review</span>
        <span className={`ai-verdict ${verdict.tone}`}>{verdict.label}</span>
      </div>
      <p>{review.summary}</p>
      {!review.answered && <p className="ai-error">The question itself was not answered. Answer it in your first sentence.</p>}

      <span className="g-label">Corrections</span>
      {review.corrections.length > 0 ? (
        <ul className="ai-fixes">
          {review.corrections.map((c, i) => (
            <li key={`${i}-${c.said}`}>
              {c.misheard && <span className="sp-misheard">Possibly misheard</span>}
              <FixDiff original={c.said} corrected={c.fix} />
              <p>{c.reason}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="ai-small">None: nothing an examiner would mark.</p>
      )}

      {review.model.trim() !== '' && <ModelAnswer text={review.model} title="A safe answer, from Claude" onSay={onSay} />}
      <StructureCard structure={question.structure} question={question.question} type={question.type} />
      <p className="ai-small">
        Claude reads a transcript, not your voice, and it can be wrong too. Likely to pass on the first
        try masters the question; borderline and not yet bring it back later.
      </p>
    </section>
  )
}

/** Without a key: the stored model answer and the part's checklist, then mark yourself. */
function SelfCheck({
  question,
  judged,
  onMark,
  onSay,
}: {
  question: ExamQuestion
  judged: 'pass' | 'fail' | null
  onMark: (pass: boolean) => void
  onSay: (text: string) => void
}) {
  return (
    <>
      <StructureCard structure={question.structure} model={question.model} onSay={onSay} question={question.question} type={question.type} />
      <div className="g-actions">
        <Button onClick={() => onSay(question.model)}>&#9654; Hear the answer</Button>
      </div>
      <div>
        <span className="g-label">Check yourself</span>
        <ul className="sp-checklist">
          {SELF_CHECK[question.type].map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
      {judged === null ? (
        <div className="g-actions">
          <Button onClick={() => onMark(true)}>I got it right</Button>
          <Button variant="secondary" onClick={() => onMark(false)}>
            Not yet
          </Button>
        </div>
      ) : (
        <p className="g-hint">{judged === 'pass' ? 'Marked as right.' : 'Marked as not yet: it comes back later.'}</p>
      )}
    </>
  )
}
