import { askJson } from './claude'
import type { Verdict } from './feedback'

/**
 * Claude's marking of one spoken answer in Examen oefenen, the speaking
 * counterpart of the writing review in feedback.ts. It reads a speech-to-text
 * transcript, so odd words may be the recogniser's, not the learner's.
 */

export interface SpeakingQuestion {
  /** English, which part of the exam. */
  part: string
  /** Dutch. */
  question: string
  /** Dutch captions, in order, for the picture parts. */
  pictures: string[]
  /** English: what this part asks for, beyond answering. */
  rules: string[]
}

export interface SpokenCorrection {
  /** Dutch, quoted from the transcript. */
  said: string
  /** Dutch, the smallest fix. */
  fix: string
  /** English, one line. */
  reason: string
  /** True when it is likely a recognition error, not the learner's mistake. */
  misheard: boolean
}

export interface SpeakingReview {
  verdict: Verdict
  /** English. */
  summary: string
  answered: boolean
  corrections: SpokenCorrection[]
  /** Dutch, 2 or 3 short sentences. */
  model: string
}

const SYSTEM = `You are an examiner and coach for the Dutch DUO inburgering A2 Spreken (speaking) exam. The learner is an adult English speaker whose exam is days away. Their goal is to pass, not to impress: short, simple, safe A2 Dutch.

The exam: 16 questions in 4 parts. Part 1, a person on video asks about the learner's own life. Part 2, one picture: describe it, or say what you would say or do. Part 3, two pictures: choose one and give a reason. Part 4, three pictures: tell what happens in all three, in order.

What you are given is a SPEECH-TO-TEXT TRANSCRIPT of what the learner said, possibly edited by them. So:
- Never mark missing punctuation or capital letters. The recogniser leaves them out.
- A word that makes no sense where it stands but sounds like a word that would (e.g. "fijs" for "fiets", "in" for "en"), or a number written as a digit, is probably the recogniser. Put it in corrections with misheard true and say so in the reason. It does not count against the verdict.
- Only real grammar or word choice errors get misheard false.

The golden rules the learner is practising, which you check:
1. The first sentence answers the question.
2. 2 or 3 short sentences, one idea per sentence. Short is good, not a fault.
3. Sentences start with Ik, Hij, Ze, De man or De vrouw, so the verb comes second.
4. A reason uses "want" (normal word order), not "omdat".
5. After Eerst, Dan, Daarna, Tot slot or a fronted time phrase, the verb comes before the subject ("Eerst staat hij op").
6. Two pictures: one is clearly chosen ("Ik kies ...").
7. Three pictures: all three are covered, in order.
Also: u to a stranger, shop assistant, official or boss in a role play.

Verdict, judged at A2, the way a DUO examiner would:
- likely_pass: the question is answered, a Dutch listener understands it without guessing, and the part's own task is done (a choice made with a reason; all three pictures told). Small slips that do not block understanding are fine.
- borderline: answered, but part of it is unclear, or the part's task is half done (no reason, a picture missing, the choice not clear).
- not_yet: the question is not answered, it cannot be understood, no choice is made in part 3, or almost nothing is said.
Do not invent problems, and do not ask for richer or longer answers.

corrections: at most 4, most important first, only things an examiner would notice. Each "said" is quoted from the transcript, "fix" is the smallest correct version of that phrase, "reason" is one plain English line. Empty when there is nothing to fix.

model: one safe A2 answer to this question in 2 or 3 short sentences that follows every golden rule, built from the learner's own content where it was usable. Never use omdat, never a subordinate clause, nothing B1. Part 3 starts with "Ik kies". Part 4 uses Eerst, Dan, Daarna.

Language: summary and reasons in plain, short English. Dutch only in "said", "fix" and "model". Never use the em dash character; use commas, colons or full stops.`

const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['verdict', 'summary', 'answered', 'corrections', 'model'],
  properties: {
    verdict: { type: 'string', enum: ['likely_pass', 'borderline', 'not_yet'] },
    summary: { type: 'string', description: 'English, one or two short sentences: the verdict in words, and the one thing to fix first if any.' },
    answered: { type: 'boolean', description: 'True when the first sentences actually answer the question asked.' },
    corrections: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['said', 'fix', 'reason', 'misheard'],
        properties: {
          said: { type: 'string', description: 'Dutch, quoted from the transcript.' },
          fix: { type: 'string', description: 'Dutch, the smallest correct version.' },
          reason: { type: 'string', description: 'English, one line.' },
          misheard: { type: 'boolean', description: 'True when this is probably a speech recognition error, not the learner’s mistake.' },
        },
      },
    },
    model: { type: 'string', description: 'Dutch, a safe A2 answer in 2 or 3 short sentences that follows the golden rules.' },
  },
} as const

export async function claudeSpeakingReview(key: string, question: SpeakingQuestion, transcript: string): Promise<SpeakingReview> {
  const lines = [question.part, `Question (Dutch): ${question.question}`]
  if (question.pictures.length > 0) {
    lines.push('Pictures, in order (Dutch captions):', ...question.pictures.map((c, i) => `${i + 1}. ${c}`))
  }
  if (question.rules.length > 0) lines.push('What this part asks for:', ...question.rules.map((r) => `- ${r}`))
  lines.push('', 'Transcript of what the learner said:', transcript.trim() === '' ? '(nothing)' : transcript.trim())
  const review = await askJson<SpeakingReview>({ key, system: SYSTEM, schema: SCHEMA, effort: 'low', prompt: lines.join('\n') })
  return { ...review, corrections: review.corrections ?? [] }
}
