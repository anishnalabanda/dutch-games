import type { QuestionType } from '../types'

/**
 * Examen oefenen asks the shared question bank (`../questions.ts`) with no
 * help: the same questions Patronen nazeggen teaches with a structure and a
 * model answer.
 */
export { questions, PICTURE_COUNT, type ExamQuestion, type Picture } from '../questions'

/** Seconds to think before answering, then a guide for the answer itself. Never a hard stop. */
export const PREP_SECONDS = 5
export const ANSWER_SECONDS: Record<QuestionType, number> = { video: 45, een: 30, twee: 45, drie: 45 }
