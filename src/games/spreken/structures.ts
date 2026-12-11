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
  | 'ookvraag'
  | 'ookwanneer'
  | 'ookwat'
  | 'ookwie'
  | 'ookhoe'
  | 'ookwaarom'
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
  /** Dutch: the shortest form, for the one-line pattern (start, middle, end). */
  short: string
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
      { role: 'Answer the question', frame: 'Ik … graag … / Ik … in het weekend.', short: 'Ik … graag …' },
      { role: 'Add one more thing', frame: 'Ik … ook …', short: 'Ik … ook …' },
      { role: 'Say what you think of it', frame: 'Dat is leuk / lekker / gezond.', short: 'Dat is leuk.' },
    ],
  },
  verleden: {
    kind: '"What did you do?" questions (the past)',
    tip: 'The question says heb je … gedaan, so answer with Ik heb …, the participle at the end. Going somewhere: Ik ben … gegaan.',
    steps: [
      { role: 'What you did', frame: 'Ik heb … gewerkt / gekookt. / Ik ben naar … gegaan.', short: 'Ik heb … gewerkt.' },
      { role: 'What came next', frame: 'Daarna heb ik … / Daar heb ik …', short: 'Daarna heb ik …' },
      { role: 'How it was', frame: 'Dat was leuk / gezellig / lekker.', short: 'Dat was leuk.' },
    ],
  },
  toekomst: {
    kind: '"What are you going to do?" questions',
    tip: 'Ik ga, and the second verb at the very end: Ik ga morgen werken.',
    steps: [
      { role: 'Answer the question', frame: 'Ik ga … (werken / sporten / koken).', short: 'Ik ga … werken.' },
      { role: 'One more plan', frame: 'Daarna ga ik … / Ik ga ook …', short: 'Daarna ga ik …' },
      { role: 'Say what you think of it', frame: 'Dat vind ik leuk / gezellig.', short: 'Dat vind ik leuk.' },
    ],
  },
  hoe: {
    kind: '"How, when, where, how often?" questions',
    tip: 'Give the fact the question asks for in the first sentence: a time, a place, a way.',
    steps: [
      { role: 'Give the fact', frame: 'Ik ga met de … / Ik sta om … uur op. / Ik … twee keer per week.', short: 'Ik ga / Ik sta / Ik doe …' },
      { role: 'Add one detail', frame: 'Dat duurt … / Dat is dichtbij. / Dan …', short: 'Dat is … / Dan …' },
    ],
  },
  janee: {
    kind: 'Yes/no questions',
    tip: 'Never just Ja or Nee: say the question back as an Ik sentence. Nee with a thing is geen.',
    steps: [
      { role: 'Ja or Nee, and the question as a sentence', frame: 'Ja, ik … / Nee, ik heb geen …', short: 'Ja, ik … / Nee, ik … geen …' },
      { role: 'Add one fact', frame: 'Ze zijn … / Ik vind … wel leuk.', short: 'Ze zijn … / Ik vind …' },
    ],
  },
  mening: {
    kind: '"What do you think of …?" questions',
    tip: 'Ik vind, the thing, then the word for what you think: Ik vind mijn wijk mooi.',
    steps: [
      { role: 'Your opinion', frame: 'Ik vind … leuk / mooi / moeilijk.', short: 'Ik vind … mooi.' },
      { role: 'Why, in one short sentence', frame: 'Het is … / Mensen …', short: 'Het is …' },
    ],
  },
  waarom: {
    kind: '"Why …?" questions',
    tip: 'Give the reason with want: the word order after want stays normal.',
    steps: [
      { role: 'Answer with want', frame: 'Ik …, want ik … / want het is …', short: 'Ik …, want …' },
      { role: 'One more reason', frame: 'Ik wil ook … / Het is ook …', short: 'Het is ook …' },
    ],
  },
  vertel: {
    kind: '"Tell me about …" questions',
    tip: 'Three facts, three short sentences. Start each one with Ik, Het or Ze.',
    steps: [
      { role: 'Who or what', frame: 'Ik heb … / Ik woon in … / Ik werk als …', short: 'Ik heb / Ik woon / Ik werk …' },
      { role: 'One detail', frame: 'Ze wonen … / Het is … / Ik werk …', short: 'Het is … / Ze …' },
      { role: 'What you do or think', frame: 'Ik … elke week. / Ik vind het …', short: 'Ik vind het …' },
    ],
  },
  ookwanneer: {
    kind: '"… Vertel ook wanneer." questions',
    tip: 'Wanneer asks for a time: a day, a time of day, or als ik ziek ben. Sentence 1 answers the first question, sentence 2 exactly what Vertel ook asks: those two pass. Sentence 3 adds one more detail.',
    steps: [
      { role: 'Answer the question: its verb, with ik', frame: 'Ik [werkwoord] … / Ja, ik … / Nee, ik … niet …', short: 'Ik [werkwoord] …' },
      { role: 'Say when', frame: 'Ik doe dat op zaterdag. / Ik … elke ochtend. / Ik ga als ik ziek ben.', short: 'Ik doe dat op …' },
      { role: 'One more detail on the same point', frame: 'Ik … ook … / Soms … ik … / Dat is …, want …', short: 'Ik … ook …' },
    ],
  },
  ookwat: {
    kind: '"… Vertel ook wat …" questions',
    tip: 'Wat asks for things or actions: name one or two. Sentence 1 answers the first question, sentence 2 exactly what Vertel ook asks: those two pass. Sentence 3 adds one more detail.',
    steps: [
      { role: 'Answer the question: its verb, with ik', frame: 'Ik [werkwoord] … / Ja, ik … / Nee, ik … niet …', short: 'Ik [werkwoord] …' },
      { role: 'Say what', frame: 'Ik koop … en … / Ik lees … / De kapper knipt …', short: 'Ik koop … en …' },
      { role: 'One more detail on the same point', frame: 'Ik … ook … / Soms … ik … / Dat is …, want …', short: 'Ik … ook …' },
    ],
  },
  ookwie: {
    kind: '"… Vertel ook met wie / wie …" questions',
    tip: 'Wie asks for people: name them. Sentence 1 answers the first question, sentence 2 exactly what Vertel ook asks: those two pass. Sentence 3 adds one more detail.',
    steps: [
      { role: 'Answer the question: its verb, with ik', frame: 'Ik [werkwoord] … / Ja, ik … / Nee, ik … niet …', short: 'Ik [werkwoord] …' },
      { role: 'Say who', frame: 'Ik … met mijn vrienden. / Mijn collega\'s komen. / Ik bel mijn …', short: 'Ik … met mijn …' },
      { role: 'One more detail on the same point', frame: 'Ik … ook … / Soms … ik … / Dat is …, want …', short: 'Ik … ook …' },
    ],
  },
  ookhoe: {
    kind: '"… Vertel ook hoe …" questions',
    tip: 'Hoe asks for the way: what you use, or the first step. Sentence 1 answers the first question, sentence 2 exactly what Vertel ook asks: those two pass. Sentence 3 adds one more detail.',
    steps: [
      { role: 'Answer the question: its verb, with ik', frame: 'Ik [werkwoord] … / Ja, ik … / Nee, ik … niet …', short: 'Ik [werkwoord] …' },
      { role: 'Say how', frame: 'Ik … met de … / Eerst … ik … / Het ging goed.', short: 'Ik … met … / Eerst …' },
      { role: 'One more detail on the same point', frame: 'Ik … ook … / Soms … ik … / Dat is …, want …', short: 'Ik … ook …' },
    ],
  },
  ookvraag: {
    kind: '"… Vertel ook waar / hoe vaak / hoe lang …" questions',
    tip: 'Answer exactly the question word: waar is a place, hoe vaak how often, hoe lang how long. Sentence 1 answers the first question, sentence 2 exactly what Vertel ook asks: those two pass. Sentence 3 adds one more detail.',
    steps: [
      { role: 'Answer the question: its verb, with ik', frame: 'Ik [werkwoord] … / Ja, ik … / Nee, ik … niet …', short: 'Ik [werkwoord] …' },
      { role: 'Answer the Vertel ook word', frame: 'Ik eet in de kantine. / Ik bel elke week. / Het duurt een uur.', short: 'Ik … in … / elke week' },
      { role: 'One more detail on the same point', frame: 'Ik … ook … / Soms … ik … / Dat is …, want …', short: 'Ik … ook …' },
    ],
  },
  ookwaarom: {
    kind: '"… Vertel ook waarom." questions',
    tip: 'Vertel ook waarom asks for a reason: answer first, then give the reason in the second sentence, with want.',
    steps: [
      { role: 'Answer the question', frame: 'Ik koop … bij … / Ik vind … het leukst. / Ik … liever …', short: 'Ik … liever …' },
      { role: 'Say why, with want', frame: 'Dat vind ik fijn, want … / Dat is makkelijk, want …', short: 'Dat is …, want …' },
      { role: 'Add one more thing', frame: 'Het is ook … / Ik … ook …', short: 'Het is ook …' },
    ],
  },
  beschrijf: {
    kind: '"What do you see?" (one picture)',
    tip: 'Say who and where first, then what they do, then one more thing you see.',
    steps: [
      { role: 'Who and where', frame: 'Ik zie een … in de … / De man is bij …', short: 'Ik zie een …' },
      { role: 'What happens', frame: 'Hij … / Ze … / Er zijn veel …', short: 'Hij … / Ze …' },
      { role: 'One more thing', frame: 'Het is druk / rustig. / Hij heeft …', short: 'Het is …' },
    ],
  },
  zeggen: {
    kind: '"What do you say?" (one picture)',
    tip: 'Talk to the person in the picture, not about them. Say u to a stranger, a shop or an official.',
    steps: [
      { role: 'Start politely', frame: 'Goedemiddag. / Pardon. / Sorry.', short: 'Goedemiddag.' },
      { role: 'Say what you want or what happened', frame: 'Ik wil graag … / Ik zoek … / Ik ben …', short: 'Ik wil graag …' },
      { role: 'Ask or add one thing', frame: 'Hoeveel kost dat? / Kunt u mij helpen? / Waar is …?', short: 'Kunt u …?' },
    ],
  },
  reageren: {
    kind: '"What do you do?" (one picture)',
    tip: 'Say what you do, with Ik, then what happens next.',
    steps: [
      { role: 'What you do', frame: 'Ik blijf … / Ik bel …', short: 'Ik …' },
      { role: 'What comes next', frame: 'Ik … / Hij …', short: 'Ik … / Hij …' },
    ],
  },
  kiezen: {
    kind: 'Two pictures: choose one',
    tip: 'Choose one, and only one, in the first sentence. Give the reason with want.',
    steps: [
      { role: 'Choose, with a reason', frame: 'Ik kies …, want dat is …', short: 'Ik kies …, want …' },
      { role: 'One more reason, or why not the other', frame: 'Het is ook … / … is te duur / te koud.', short: 'Het is ook … / … is te …' },
    ],
  },
  verhaal: {
    kind: 'Three pictures: tell the story',
    tip: 'One sentence per picture, in order. After Eerst, Dan and Daarna: the verb first, then the person.',
    steps: [
      { role: 'Picture 1', frame: 'Eerst … de man / de vrouw …', short: 'Eerst … de man …' },
      { role: 'Picture 2', frame: 'Dan … hij / ze …', short: 'Dan … hij …' },
      { role: 'Picture 3', frame: 'Daarna … hij / ze …', short: 'Daarna … hij …' },
    ],
  },
  nood: {
    kind: 'When you are stuck',
    tip: 'Silence scores nothing. Say you find it hard, then still give a simple answer.',
    steps: [
      { role: 'Say so', frame: 'Ik weet het niet precies. / Dat vind ik moeilijk. / Sorry, ik begrijp het niet.', short: 'Ik weet het niet precies.' },
      { role: 'Still answer something', frame: 'Ik denk … / Ik kies … / Kunt u de vraag herhalen?', short: 'Ik denk …' },
    ],
  },
}
