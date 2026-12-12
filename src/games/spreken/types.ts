/**
 * Shared by the Spreken games: the exam's four question types and the golden
 * rules both games teach. The exam is 16 questions, 4 per part.
 */
export type QuestionType = 'video' | 'een' | 'twee' | 'drie'

export interface TypeInfo {
  /** Dutch, as a section name. */
  label: string
  /** English: what the part asks. */
  about: string
}

export const QUESTION_TYPES: QuestionType[] = ['video', 'een', 'twee', 'drie']

export const TYPE_INFO: Record<QuestionType, TypeInfo> = {
  video: { label: 'Video', about: 'Part 1: someone asks about your own life. Answer in 2 or 3 short sentences.' },
  een: { label: 'Eén plaatje', about: 'Part 2: one picture. Say what you see and answer the Vertel ook part, or say what you would say or do.' },
  twee: { label: 'Twee plaatjes', about: 'Part 3: two pictures. Choose one and give a reason.' },
  drie: { label: 'Drie plaatjes', about: 'Part 4: three pictures. Tell them in order as a short story.' },
}

/** English. The checks a safe A2 answer passes; type-specific ones last. */
export const GOLDEN_RULES: string[] = [
  'Answer the question in your first sentence.',
  '2 or 3 short sentences, one idea per sentence.',
  'Start with Ik, Hij, Ze or De man / De vrouw: the verb then comes second without thinking.',
  'Give a reason with "want", not "omdat": want keeps the normal word order.',
  'After Eerst, Dan, Daarna, Tot slot or a time at the front, the verb comes before the subject: "Eerst staat hij op".',
  'Two pictures: clearly choose one. Start with "Ik kies …".',
  'Three pictures: one sentence per picture, all three, in order.',
]

/** English, per type: what to check yourself when no Claude key is set. */
export const SELF_CHECK: Record<QuestionType, string[]> = {
  video: [
    'My first sentence answers the question.',
    'I said 2 or 3 short sentences, each starting with Ik.',
    'Past question: I used heb/ben + the participle at the end.',
  ],
  een: [
    'I said what I see (Ik zie …), or what I would say or do, in the first sentence.',
    'I answered the Vertel ook part too: the reason with want, what comes next, or about me.',
    'Talking to someone in the picture, I said u and ended with a polite question.',
  ],
  twee: [
    'I clearly chose one: "Ik kies …".',
    'I gave a reason with want, or in a second short sentence.',
    'I did not choose both, or switch halfway.',
  ],
  drie: [
    'I said something about all three pictures, in order.',
    'After Eerst, Daarna and Tot slot the verb came before hij/ze.',
    'One short sentence per picture.',
  ],
}
