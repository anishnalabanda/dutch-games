import { lookupWord, normaliseWord } from '../games/glossary'
import { WORD_CATEGORY } from './wordCategories'

/**
 * The ready-made categories a saved word lands in: a topic, and inside it the
 * word type. Not tied to any game: a word saved in KNM Wonen goes to Housing
 * only if it is about housing.
 */
export const TOPICS = [
  { id: 'health', label: 'Health' },
  { id: 'home', label: 'Housing' },
  { id: 'work', label: 'Work and money' },
  { id: 'school', label: 'School and children' },
  { id: 'law', label: 'Rules and law' },
  { id: 'talk', label: 'Talking and language' },
  { id: 'shopping', label: 'Shopping and food' },
  { id: 'travel', label: 'Travel and places' },
  { id: 'time', label: 'Time' },
  { id: 'people', label: 'People and feelings' },
  { id: 'body', label: 'Body and senses' },
  { id: 'daily', label: 'Daily life' },
  { id: 'history', label: 'Geography and history' },
  { id: 'small', label: 'Small words' },
] as const

export const WORD_TYPES = [
  { id: 'nouns', label: 'Nouns' },
  { id: 'verbs', label: 'Verbs' },
  { id: 'adjectives', label: 'Adjectives' },
  { id: 'adverbs', label: 'Adverbs and connectors' },
  { id: 'pronouns', label: 'Pronouns and articles' },
  { id: 'prepositions', label: 'Prepositions' },
  { id: 'questions', label: 'Question words' },
  { id: 'numbers', label: 'Numbers and amounts' },
  { id: 'other', label: 'Other' },
] as const

export type TopicId = (typeof TOPICS)[number]['id']
export type WordTypeId = (typeof WORD_TYPES)[number]['id']

export interface WordCategory {
  topic: TopicId
  type: WordTypeId
}

export const TOPIC_LABEL = Object.fromEntries(TOPICS.map((t) => [t.id, t.label])) as Record<TopicId, string>

/**
 * Where a word goes when it is saved: every glossary word is listed in
 * `wordCategories.ts`, which `npm run check:content` keeps complete. A verb's
 * type is always Verbs, from the glossary's own `verb` flag.
 */
export function defaultCategory(raw: string): WordCategory {
  const listed = WORD_CATEGORY[normaliseWord(raw)]
  const verb = lookupWord(raw)?.verb === true
  if (listed) return verb ? { ...listed, type: 'verbs' } : listed
  return { topic: 'daily', type: verb ? 'verbs' : 'other' }
}
