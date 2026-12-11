/**
 * How to answer each kind of exam question: a few numbered steps, each one
 * sentence of the answer. Questions of the same kind share a structure, so the
 * owner learns "this kind of question, this shape of answer", not one answer.
 * Every model answer has exactly one sentence per step (`npm run check:content`).
 */
export type StructureId =
  | 'doen'
  | 'verleden'
  | 'toekomst'
  | 'hoe'
  | 'janee'
  | 'mening'
  | 'waarom'
  | 'vertel'
  | 'beschrijf'
  | 'zeggen'
  | 'reageren'
  | 'kiezen'
  | 'verhaal'
  | 'nood'

export interface Step {
  /** English: what this sentence does. */
  role: string
  /** Dutch, with … for the part you fill in; / between alternatives. */
  frame: string
}

export interface AnswerStructure {
  /** English: the kind of question, as the owner would recognise it. */
  kind: string
  /** English: the one thing to remember. */
  tip: string
  steps: Step[]
}

export const STRUCTURES: Record<StructureId, AnswerStructure> = {
  doen: {
    kind: '"What do you do?" questions',
    tip: 'Take the verb from the question and put Ik in front: Wat eet je? Ik eet …',
    steps: [
      { role: 'Answer the question', frame: 'Ik … graag … / Ik … in het weekend.' },
      { role: 'Add one more thing', frame: 'Ik … ook …' },
      { role: 'Say what you think of it', frame: 'Dat is leuk / lekker / gezond.' },
    ],
  },
  verleden: {
    kind: '"What did you do?" questions (the past)',
    tip: 'The question says heb je … gedaan, so answer with Ik heb …, the participle at the end. Going somewhere: Ik ben … gegaan.',
    steps: [
      { role: 'What you did', frame: 'Ik heb … gewerkt / gekookt. / Ik ben naar … gegaan.' },
      { role: 'What came next', frame: 'Daarna heb ik … / Daar heb ik …' },
      { role: 'How it was', frame: 'Dat was leuk / gezellig / lekker.' },
    ],
  },
  toekomst: {
    kind: '"What are you going to do?" questions',
    tip: 'Ik ga, and the second verb at the very end: Ik ga morgen werken.',
    steps: [
      { role: 'Answer the question', frame: 'Ik ga … (werken / sporten / koken).' },
      { role: 'One more plan', frame: 'Daarna ga ik … / Ik ga ook …' },
      { role: 'Say what you think of it', frame: 'Dat vind ik leuk / gezellig.' },
    ],
  },
  hoe: {
    kind: '"How, when, where, how often?" questions',
    tip: 'Give the fact the question asks for in the first sentence: a time, a place, a way.',
    steps: [
      { role: 'Give the fact', frame: 'Ik ga met de … / Ik sta om … uur op. / Ik … twee keer per week.' },
      { role: 'Add one detail', frame: 'Dat duurt … / Dat is dichtbij. / Dan …' },
    ],
  },
  janee: {
    kind: 'Yes/no questions',
    tip: 'Never just Ja or Nee: say the question back as an Ik sentence. Nee with a thing is geen.',
    steps: [
      { role: 'Ja or Nee, and the question as a sentence', frame: 'Ja, ik … / Nee, ik heb geen …' },
      { role: 'Add one fact', frame: 'Ze zijn … / Ik vind … wel leuk.' },
    ],
  },
  mening: {
    kind: '"What do you think of …?" questions',
    tip: 'Ik vind, the thing, then the word for what you think: Ik vind mijn wijk mooi.',
    steps: [
      { role: 'Your opinion', frame: 'Ik vind … leuk / mooi / moeilijk.' },
      { role: 'Why, in one short sentence', frame: 'Het is … / Mensen …' },
    ],
  },
  waarom: {
    kind: '"Why …?" questions',
    tip: 'Give the reason with want: the word order after want stays normal.',
    steps: [
      { role: 'Answer with want', frame: 'Ik …, want ik … / want het is …' },
      { role: 'One more reason', frame: 'Ik wil ook … / Het is ook …' },
    ],
  },
  vertel: {
    kind: '"Tell me about …" questions',
    tip: 'Three facts, three short sentences. Start each one with Ik, Het or Ze.',
    steps: [
      { role: 'Who or what', frame: 'Ik heb … / Ik woon in … / Ik werk als …' },
      { role: 'One detail', frame: 'Ze wonen … / Het is … / Ik werk …' },
      { role: 'What you do or think', frame: 'Ik … elke week. / Ik vind het …' },
    ],
  },
  beschrijf: {
    kind: '"What do you see?" (one picture)',
    tip: 'Say who and where first, then what they do, then one more thing you see.',
    steps: [
      { role: 'Who and where', frame: 'Ik zie een … in de … / De man is bij …' },
      { role: 'What happens', frame: 'Hij … / Ze … / Er zijn veel …' },
      { role: 'One more thing', frame: 'Het is druk / rustig. / Hij heeft …' },
    ],
  },
  zeggen: {
    kind: '"What do you say?" (one picture)',
    tip: 'Talk to the person in the picture, not about them. Say u to a stranger, a shop or an official.',
    steps: [
      { role: 'Start politely', frame: 'Goedemiddag. / Pardon. / Sorry.' },
      { role: 'Say what you want or what happened', frame: 'Ik wil graag … / Ik zoek … / Ik ben …' },
      { role: 'Ask or add one thing', frame: 'Hoeveel kost dat? / Kunt u mij helpen? / Waar is …?' },
    ],
  },
  reageren: {
    kind: '"What do you do?" (one picture)',
    tip: 'Say what you do, with Ik, then what happens next.',
    steps: [
      { role: 'What you do', frame: 'Ik blijf … / Ik bel …' },
      { role: 'What comes next', frame: 'Ik … / Hij …' },
    ],
  },
  kiezen: {
    kind: 'Two pictures: choose one',
    tip: 'Choose one, and only one, in the first sentence. Give the reason with want.',
    steps: [
      { role: 'Choose, with a reason', frame: 'Ik kies …, want dat is …' },
      { role: 'One more reason, or why not the other', frame: 'Het is ook … / … is te duur / te koud.' },
    ],
  },
  verhaal: {
    kind: 'Three pictures: tell the story',
    tip: 'One sentence per picture, in order. After Eerst, Dan and Daarna: the verb first, then the person.',
    steps: [
      { role: 'Picture 1', frame: 'Eerst … de man / de vrouw …' },
      { role: 'Picture 2', frame: 'Dan … hij / ze …' },
      { role: 'Picture 3', frame: 'Daarna … hij / ze …' },
    ],
  },
  nood: {
    kind: 'When you are stuck',
    tip: 'Silence scores nothing. Say you find it hard, then still give a simple answer.',
    steps: [
      { role: 'Say so', frame: 'Ik weet het niet precies. / Dat vind ik moeilijk. / Sorry, ik begrijp het niet.' },
      { role: 'Still answer something', frame: 'Ik denk … / Ik kies … / Kunt u de vraag herhalen?' },
    ],
  },
}
