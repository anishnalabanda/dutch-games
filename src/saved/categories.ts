import { lookupWord, normaliseWord } from '../games/glossary'
import { WORD_CATEGORY } from './wordCategories'

/**
 * The ready-made categories a saved word lands in: word types for the small
 * words, topics for the nouns. Not tied to any game: `nl.knm.wonen` words go to
 * Housing only if they are about housing.
 */
export const CATEGORIES = [
  { id: 'verbs', label: 'Verbs' },
  { id: 'adjectives', label: 'Adjectives' },
  { id: 'adverbs', label: 'Connectors and adverbs' },
  { id: 'pronouns', label: 'Pronouns and articles' },
  { id: 'prepositions', label: 'Prepositions' },
  { id: 'questions', label: 'Question words' },
  { id: 'numbers', label: 'Numbers and amounts' },
  { id: 'time', label: 'Time and dates' },
  { id: 'people', label: 'People and family' },
  { id: 'health', label: 'Health and body' },
  { id: 'home', label: 'Housing and neighbourhood' },
  { id: 'work', label: 'Work and money' },
  { id: 'school', label: 'School and learning' },
  { id: 'government', label: 'Government and law' },
  { id: 'history', label: 'Geography and history' },
  { id: 'places', label: 'Places and travel' },
  { id: 'shopping', label: 'Shopping and food' },
  { id: 'social', label: 'Social life' },
  { id: 'everyday', label: 'Everyday things' },
  { id: 'other', label: 'Other' },
] as const

export type CategoryId = (typeof CATEGORIES)[number]['id']

export const CATEGORY_LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label])) as Record<
  CategoryId,
  string
>

/**
 * Where a word goes when it is saved. Verbs come from the glossary's own `verb`
 * flag; every other glossary word is listed in `wordCategories.ts`, which
 * `npm run check:content` keeps complete.
 */
export function defaultCategory(raw: string): CategoryId {
  if (lookupWord(raw)?.verb) return 'verbs'
  return WORD_CATEGORY[normaliseWord(raw)] ?? 'other'
}
