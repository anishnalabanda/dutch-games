import type { QuestionType } from './types'
import type { StructureId } from './structures'

/**
 * How to tell, from the question alone, which answer pattern it takes. Each
 * part has a short list of yes/no checks, asked in order: the first yes is
 * the pattern. The order settles every overlap (a past question with Vertel
 * ook waarom is a waarom question), so one question has one pattern.
 * `npm run check:content` holds every question in the bank to these checks,
 * so what the app says to look for is exactly how the questions are filed.
 */
export interface Check {
  structure: StructureId
  /** English: the yes/no question to ask yourself. */
  ask: string
  /** Dutch: the words in the exam question to look for, comma-separated. */
  look: string
  /** English: what "no" to this check means, for the checks after it. */
  no: string
  /** Matches the exam question when the answer to `ask` is yes. Absent: always yes (the last check). */
  test?: RegExp
}

export const CHECKS: Record<QuestionType, Check[]> = {
  video: [
    {
      structure: 'waarom',
      ask: 'Does it say waarom, anywhere?',
      look: 'waarom, Vertel ook waarom',
      no: 'no waarom',
      test: /\bwaarom\b/i,
    },
    {
      structure: 'ookvraag',
      ask: 'Does it say Vertel ook?',
      look: 'Vertel ook wat, Vertel ook wanneer, Vertel ook waar, Vertel ook met wie, Vertel ook hoe',
      no: 'no Vertel ook',
      test: /\bVertel ook\b/,
    },
    {
      structure: 'verleden',
      ask: 'Is it about the past?',
      look: 'heb je … gedaan, ben je … geweest, gisteren, vorig weekend, laatst',
      no: 'not the past',
      test: /\b(?:heb|ben) je\b[^?]*\b(?:ge[a-z]+[dtn]|geweest)\b|\b(?:gisteren|gisteravond|vorig\w*|laatst)\b/i,
    },
    {
      structure: 'toekomst',
      ask: 'Is it about later? (ga je, and a second verb at the very end)',
      look: 'ga je … doen, ga je … eten, morgen, vanavond, dit weekend, volgend jaar',
      no: 'not later',
      test: /\bga je\b[^?]*\b(?:doen|eten)\?|\b(?:morgen|vanavond|volgend\w*|dit weekend|deze zomer)\b/i,
    },
    {
      structure: 'nu',
      ask: 'None of these: one plain question about now.',
      look: 'Wat doe je, Hoe vaak, Heb je, Ken je, Vind je, Vertel iets over',
      no: '',
    },
  ],
  een: [
    {
      structure: 'zeggen',
      ask: 'Does it end with Wat zegt u or Wat vraagt u?',
      look: 'Wat zegt u, Wat vraagt u, tegen de',
      no: 'you are not talking to someone',
      test: /\bWat (?:zegt|vraagt) u\b/,
    },
    {
      structure: 'reageren',
      ask: 'Does it end with Wat doet u?',
      look: 'Wat doet u',
      no: 'you do not act',
      test: /\bWat doet u\?\s*$/,
    },
    {
      structure: 'beschrijf',
      ask: 'Does it say Noem … dingen?',
      look: 'Noem twee dingen, Noem drie dingen, Wat ziet u',
      no: 'no Noem … dingen',
      test: /\bNoem\b[^.?]*\bdingen\b/,
    },
    {
      structure: 'fotowaarom',
      ask: 'Does the Vertel ook part say waarom, or zich voelt?',
      look: 'Vertel ook waarom, hoe … zich voelt',
      no: 'no waarom or voelt',
      test: /\bwaarom\b|\bzich voel(?:t|en)\b/i,
    },
    {
      structure: 'fotodaarna',
      ask: 'Does it ask what someone kan doen, or does daarna?',
      look: 'wat … kan doen, wat … nu kan doen, wat … daarna doet',
      no: 'no kan doen or daarna',
      test: /\bVertel ook wat\b[^.?]*\b(?:kan|daarna)\b/,
    },
    {
      structure: 'fotoik',
      ask: 'Does the Vertel ook part ask about you (u, uw)?',
      look: 'Vertel ook wat u, wanneer u, hoe vaak u, waar u, of u',
      no: '',
      test: /\bVertel ook\b[^.?]*\b(?:u|uw)\b/,
    },
  ],
  twee: [
    {
      structure: 'kiezen',
      ask: 'Two pictures: always this one pattern.',
      look: 'liever, Welke … kiest u, Kies een van de plaatjes, Vertel ook',
      no: '',
    },
  ],
  drie: [
    {
      structure: 'verhaal',
      ask: 'Three pictures: always this one pattern.',
      look: 'Vertel wat … doet, Vertel iets over alle plaatjes',
      no: '',
    },
  ],
}

export interface Spotted {
  check: Check
  /** The words in the question that gave it away, when there are any. */
  match?: string
  /** English: the earlier checks that said no, e.g. "no waarom, no Vertel ook". */
  ruledOut: string[]
}

/** Which pattern the question takes by the checks, or null when none fits (a data error). */
export function spot(type: QuestionType, question: string): Spotted | null {
  const ruledOut: string[] = []
  for (const check of CHECKS[type]) {
    if (!check.test) return { check, ruledOut }
    const found = question.match(check.test)
    if (found) return { check, match: found[0].replace(/\?$/, ''), ruledOut }
    ruledOut.push(check.no)
  }
  return null
}

/** English: one line on why the question takes its pattern. */
export function because(spotted: Spotted, single: boolean): string {
  const before = spotted.ruledOut.filter(Boolean)
  if (single) return 'Every question in this part takes this pattern.'
  if (spotted.match) return `It says "${spotted.match}".${before.length > 0 ? ` Checked first: ${before.join(', ')}.` : ''}`
  const list = before.join(', ')
  return `${list.charAt(0).toUpperCase()}${list.slice(1)}: so the plain pattern.`
}
