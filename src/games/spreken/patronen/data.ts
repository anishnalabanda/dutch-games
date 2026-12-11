import { questions, type ExamQuestion } from '../questions'
import { TYPE_INFO, type QuestionType } from '../types'

/**
 * Patronen nazeggen: every question of the shared bank, shown with how to
 * answer that kind of question and a model answer to repeat, plus the
 * emergency sentences for when you are stuck. Examen oefenen then asks the
 * same questions with no help.
 */
export type Section = QuestionType | 'nood'

export interface Pattern extends Omit<ExamQuestion, 'type'> {
  section: Section
}

export const SECTION_LABEL: Record<Section, string> = {
  video: TYPE_INFO.video.label,
  een: TYPE_INFO.een.label,
  twee: TYPE_INFO.twee.label,
  drie: TYPE_INFO.drie.label,
  nood: 'Noodzinnen',
}

export const SECTION_ABOUT: Record<Section, string> = {
  video: 'Part 1: a question about your own life',
  een: 'Part 2: one picture',
  twee: 'Part 3: two pictures, choose one',
  drie: 'Part 4: three pictures, tell them in order',
  nood: 'When you are stuck: say something, silence scores nothing',
}

export const SECTIONS: Section[] = ['video', 'een', 'twee', 'drie', 'nood']

const nood = (id: string, question: string, model: string): Pattern => ({
  id,
  section: 'nood',
  question,
  pictures: [],
  structure: 'nood',
  model,
})

/** Questions that are hard to answer, with a way out that still scores. */
const stuck: Pattern[] = [
  nood('n-weet', 'Hoeveel mensen wonen er in uw straat?', 'Ik weet het niet precies. Ik denk vijftig.'),
  nood('n-moeilijk', 'Gaat u liever met de trein of met de auto? Waarom?', 'Dat vind ik moeilijk. Ik kies de trein, want dat is makkelijk.'),
  nood('n-vaak', 'Hoe vaak gaat u naar het theater?', 'Ik doe dat niet vaak. Ik kijk liever een film thuis.'),
  nood('n-herhalen', 'Wat vindt u van het openbaar vervoer in uw stad?', 'Sorry, ik begrijp het niet. Kunt u de vraag herhalen?'),
]

export const patterns: Pattern[] = [...questions.map(({ type, ...rest }) => ({ ...rest, section: type })), ...stuck]
