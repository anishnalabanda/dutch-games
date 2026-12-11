/**
 * How to answer each kind of exam question: a few numbered steps, each one
 * sentence of the answer. Questions of the same kind share a structure, so the
 * owner learns "this kind of question, this shape of answer", not one answer.
 * Every model answer has exactly one sentence per step (`npm run check:content`).
 */
export type StructureId =
  | 'nu'
  | 'verleden'
  | 'toekomst'
  | 'ookvraag'
  | 'waarom'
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
  /** Dutch: common words for this step, comma-separated, shown under it in the patterns panel. */
  words: string
}

export interface AnswerStructure {
  /** English: the kind of question, as the owner would recognise it. */
  kind: string
  /** English: the one thing to remember. */
  tip: string
  steps: Step[]
}

export const STRUCTURES: Record<StructureId, AnswerStructure> = {
  nu: {
    kind: 'One question, about now',
    tip: 'Spot it: one question, no Vertel ook, not about the past or the future. Answer it, add one thing with ook, end with Dat is … .',
    steps: [
      { role: 'Answer the question', frame: 'Ik speel graag tennis. / Ja, ik ken mijn buren. / Nee, ik heb geen auto.', short: 'Ik … / Ja, ik … / Nee, ik …', words: 'vind, heb, speel, woon, ga, eet' },
      { role: 'Add one thing, with ook', frame: 'Ik kijk ook graag films. / Ik praat ook met ze.', short: 'Ik … ook …', words: 'ook, graag, soms, vaak, elke week' },
      { role: 'End: what it is like', frame: 'Dat is leuk. / Dat is fijn. / Dat is lekker.', short: 'Dat is …', words: 'leuk, fijn, lekker, gezellig, aardig, handig, gezond' },
    ],
  },
  verleden: {
    kind: 'One question, about the past',
    tip: 'Spot it: heb je … gedaan, ben je … geweest, gisteren, vorig weekend. Answer with Ik heb or Ik ben, the participle at the end.',
    steps: [
      { role: 'What you did', frame: 'Ik heb gisteren gewerkt. / Ik ben naar de markt gegaan.', short: 'Ik heb … / Ik ben …', words: 'heb gewerkt, heb gekookt, heb gegeten, ben gegaan, ben geweest' },
      { role: 'What came next', frame: 'Daarna heb ik gekookt. / Daarna ben ik naar huis gegaan.', short: 'Daarna heb ik … / Daarna ben ik …', words: 'daarna, gekocht, bezocht, gekeken' },
      { role: 'End: how it was', frame: 'Dat was leuk. / Dat was gezellig. / Dat was lekker.', short: 'Dat was …', words: 'leuk, gezellig, lekker, fijn, druk' },
    ],
  },
  toekomst: {
    kind: 'One question, about the future',
    tip: 'Spot it: ga je … doen, morgen, dit weekend, deze zomer. Ik ga, and the second verb at the very end.',
    steps: [
      { role: 'Your plan', frame: 'Ik ga morgen werken. / Ik ga deze zomer naar India.', short: 'Ik ga …', words: 'ga werken, ga koken, ga tennissen, morgen, dit weekend' },
      { role: 'Your next plan', frame: 'Daarna ga ik tennissen. / Daarna ga ik koken.', short: 'Daarna ga ik …', words: 'daarna, ga, naar, bezoeken' },
      { role: 'End: what you think of it', frame: 'Dat vind ik leuk. / Dat vind ik fijn.', short: 'Dat vind ik …', words: 'leuk, fijn, gezellig, belangrijk' },
    ],
  },
  ookvraag: {
    kind: 'A question with Vertel ook (wat, wanneer, waar, met wie, hoe)',
    tip: 'Spot it: Vertel ook, but not waarom. Sentence 1 answers the first question, sentence 2 the Vertel ook part. Those two pass; sentence 3 adds one thing with ook.',
    steps: [
      { role: 'Answer the first question', frame: 'Ik doe op zaterdag boodschappen. / Ja, ik help mijn buren.', short: 'Ik … / Ja, ik … / Nee, ik …', words: 'ja, nee, soms, vaak, meestal' },
      { role: 'Answer the Vertel ook part', frame: 'Ik koop groente en rijst. / Ik ga met vrienden. / Ik begin om negen uur.', short: 'Ik … [Vertel ook]', words: 'koop, bel, met, op zaterdag, om negen uur' },
      { role: 'Add one thing, with ook', frame: 'Ik koop ook brood. / Ik vind dat ook fijn.', short: 'Ik … ook …', words: 'ook, soms, vind, fijn' },
    ],
  },
  waarom: {
    kind: 'Waarom, or Vertel ook waarom',
    tip: 'Spot it: waarom. Answer it, then the reason: Dat is …, want … (want keeps the normal word order). End with one thing with ook.',
    steps: [
      { role: 'Answer the question', frame: 'Ik koop mijn brood bij de supermarkt. / Nee, ik wil geen huisdier.', short: 'Ik … / Ja, ik … / Nee, ik …', words: 'liever, het liefst, vind, ja, nee' },
      { role: 'The reason, with want', frame: 'Dat is makkelijk, want het is dichtbij. / Dat was nodig, want …', short: 'Dat is …, want … / Dat was …, want …', words: 'want, makkelijk, fijn, dichtbij, goedkoop, snel' },
      { role: 'Add one thing, with ook', frame: 'Ik vind het ook goedkoop. / Ik heb ook een fiets.', short: 'Ik … ook …', words: 'ook, vind, gezond, lekker' },
    ],
  },
  beschrijf: {
    kind: '"What do you see?" (one picture)',
    tip: 'Say who you see and where, then what they do, then one more thing about the picture.',
    steps: [
      { role: 'Who and where', frame: 'Ik zie een man in de winkel. / Ik zie een station.', short: 'Ik zie …', words: 'een man, een vrouw, in de winkel, in het park' },
      { role: 'What happens', frame: 'Hij koopt brood. / Ze eten samen. / Er zijn veel mensen.', short: 'Hij … / Ze … / Er …', words: 'koopt, loopt, eet, er zijn' },
      { role: 'One more thing', frame: 'Het is druk. / Het is mooi weer.', short: 'Het is …', words: 'druk, rustig, mooi weer' },
    ],
  },
  zeggen: {
    kind: '"What do you say?" (one picture)',
    tip: 'Talk to the person in the picture, not about them, and say u. Goedendag fits any time of day.',
    steps: [
      { role: 'Start politely', frame: 'Goedendag. / Pardon. / Sorry.', short: 'Goedendag / Pardon / Sorry.', words: 'goedendag, pardon, sorry' },
      { role: 'Say what you want or what happened', frame: 'Ik wil graag een brood. / Ik zoek het station. / Ik ben te laat.', short: 'Ik …', words: 'wil graag, zoek, ben te laat' },
      { role: 'Ask, or add one thing', frame: 'Kunt u mij helpen? / Hoeveel kost dat? / Ik had vertraging.', short: 'Kunt u …? / Hoeveel …? / Ik …', words: 'kunt u, hoeveel kost, helpen' },
    ],
  },
  reageren: {
    kind: '"What do you do?" (one picture)',
    tip: 'Say what you do, with Ik, then what happens next.',
    steps: [
      { role: 'What you do', frame: 'Ik blijf thuis. / Ik bel de huisbaas.', short: 'Ik …', words: 'blijf thuis, bel, ga' },
      { role: 'What comes next', frame: 'Ik kijk een film. / Hij heeft een sleutel.', short: 'Ik … / Hij …', words: 'kijk, heeft, komt' },
    ],
  },
  kiezen: {
    kind: 'Two pictures: choose one',
    tip: 'Choose one, and only one, in the first sentence. Give the reason with want.',
    steps: [
      { role: 'Choose, with a reason', frame: 'Ik kies de trein, want dat is makkelijk.', short: 'Ik kies …, want …', words: 'kies, want, makkelijk, gezond, goedkoop' },
      { role: 'One more reason, or why not the other', frame: 'Het is ook snel. / Tv kijken is te saai.', short: 'Het is ook … / … is te …', words: 'ook, te duur, te koud, saai' },
    ],
  },
  verhaal: {
    kind: 'Three pictures: tell the story',
    tip: 'One sentence per picture, in order. After Eerst, Dan and Daarna: the verb first, then the person.',
    steps: [
      { role: 'Picture 1', frame: 'Eerst staat de man op. / Eerst gaat de vrouw …', short: 'Eerst …', words: 'eerst, staat op, gaat' },
      { role: 'Picture 2', frame: 'Dan ontbijt hij. / Dan koopt ze …', short: 'Dan …', words: 'dan, koopt, eet' },
      { role: 'Picture 3', frame: 'Daarna gaat hij … / Daarna betaalt ze …', short: 'Daarna …', words: 'daarna, betaalt, gaat naar huis' },
    ],
  },
  nood: {
    kind: 'When you are stuck',
    tip: 'Silence scores nothing. Say it is hard, then still give a simple answer, or ask for the question again.',
    steps: [
      { role: 'Say so', frame: 'Dat vind ik moeilijk. / Sorry, ik begrijp het niet.', short: 'Dat vind ik moeilijk. / Sorry, …', words: 'moeilijk, sorry, begrijp' },
      { role: 'Still answer something', frame: 'Ik denk vijftig. / Kunt u de vraag herhalen?', short: 'Ik denk … / Kunt u …?', words: 'denk, kunt u, herhalen' },
    ],
  },
}
