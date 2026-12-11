import { TYPE_INFO, type QuestionType } from '../types'

/**
 * Patronen nazeggen: model sentences to hear and say out loud, one per exam
 * part, plus the emergency sentences for when you are stuck. Short, safe A2
 * Dutch on purpose: the aim is to pass, not to impress.
 */
export type Section = QuestionType | 'nood'

export interface Pattern {
  id: string
  section: Section
  /** Dutch: the sentence to say. */
  text: string
  /** Dutch, with … for the part you swap: the frame to reuse. */
  frame: string
  /** English: when to use it, and the rule it shows. */
  note: string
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

const p = (id: string, section: Section, text: string, frame: string, note: string): Pattern => ({
  id,
  section,
  text,
  frame,
  note,
})

export const patterns: Pattern[] = [
  // Part 1: video, about your own life
  p('v-heet', 'video', 'Ik heet Anish.', 'Ik heet …', 'Your name. Answer straight away, no lead-in.'),
  p('v-woon', 'video', 'Ik woon in een appartement.', 'Ik woon in een …', 'Where you live.'),
  p('v-werk', 'video', 'Ik werk als software developer.', 'Ik werk als …', 'Your job: "als" and the job, with no "een".'),
  p('v-trein', 'video', 'Ik ga met de trein.', 'Ik ga met de …', 'How you travel: met de trein, met de bus, met de fiets.'),
  p('v-leuk', 'video', 'Ik vind mijn werk leuk.', 'Ik vind … leuk.', 'Your opinion: leuk, saai or moeilijk goes at the end.'),
  p('v-kook', 'video', 'Ik kook graag.', 'Ik … graag.', 'Something you like doing: graag straight after the verb.'),
  p('v-pasta', 'video', 'Ik eet graag pasta. Dat is lekker.', 'Ik eet graag … Dat is lekker.', 'A second short sentence with "Dat is …" gives a reason without a long clause.'),
  p('v-sport', 'video', 'Ik sport in het weekend. Dat is gezond.', 'Ik … in het weekend. Dat is …', 'Start with Ik and the verb stays in second place. The time comes after the verb.'),
  p('v-elkedag', 'video', 'Ik doe dat elke dag.', 'Ik doe dat elke dag.', 'One safe answer to any "how often" question. Swap in: één keer per week.'),
  p('v-leren', 'video', 'Ik wil graag Nederlands leren.', 'Ik wil graag … leren.', 'After wil, the second verb goes to the end.'),
  p('v-gewerkt', 'video', 'Ik heb gewerkt. Ik heb ook gekookt.', 'Ik heb … Ik heb ook …', 'The past: heb, and the participle (ge…t, ge…d) at the end.'),
  p('v-markt', 'video', 'Ik ben naar de markt gegaan.', 'Ik ben naar … gegaan.', 'Going somewhere in the past takes ben, not heb.'),
  p('v-morgen', 'video', 'Ik ga morgen sporten.', 'Ik ga morgen …', 'The future: ga, then the second verb at the end.'),

  // Part 2: one picture
  p('e-zie', 'een', 'Ik zie een man in de winkel.', 'Ik zie een … in de …', 'Describing a picture: start with "Ik zie".'),
  p('e-dokter', 'een', 'De man is bij de dokter. Hij is ziek. Hij heeft hoofdpijn.', 'De man is bij … Hij is … Hij heeft …', 'Three short sentences: where he is, how he is, what he has.'),
  p('e-station', 'een', 'Ik zie een station. Er zijn veel mensen. Het is druk.', 'Ik zie … Er zijn veel … Het is …', '"Er zijn" for "there are". Finish with Het is druk or Het is rustig.'),
  p('e-brood', 'een', 'Goedemiddag. Ik wil graag een brood. Hoeveel kost dat?', 'Goedemiddag. Ik wil graag … Hoeveel kost dat?', '"What do you say?": greet, ask for it, then one question.'),
  p('e-vragen', 'een', 'Mag ik iets vragen?', 'Mag ik iets vragen?', 'A polite opener for any "what do you say" picture.'),
  p('e-helpen', 'een', 'Kunt u mij helpen?', 'Kunt u mij helpen?', 'Say u to a stranger, a shop assistant or someone at the counter.'),
  p('e-laat', 'een', 'Sorry, ik ben te laat.', 'Sorry, ik ben …', 'An apology: Sorry first, then what happened.'),
  p('e-thuis', 'een', 'Ik blijf thuis. Ik kijk een film.', 'Ik blijf … Ik …', '"What do you do?": two Ik sentences, one idea each.'),

  // Part 3: two pictures, choose one
  p('t-fiets', 'twee', 'Ik kies de fiets, want dat is gezond. Het is ook goedkoop.', 'Ik kies …, want dat is … Het is ook …', 'Choose first, then the reason with want. "Ook" adds a second reason.'),
  p('t-koken', 'twee', 'Ik kies koken. Ik kook graag. Dat is goedkoper.', 'Ik kies … Ik … graag. Dat is …', 'No want needed: short sentences after the choice also give the reason.'),
  p('t-film', 'twee', 'Ik kies de film thuis, want dat is rustig. De bioscoop is te duur.', 'Ik kies …, want dat is … De … is te …', 'Say why not the other one: te duur, te druk, te ver.'),
  p('t-sporten', 'twee', 'Ik kies sporten, want dat is gezond. Ik vind tv kijken saai.', 'Ik kies …, want dat is … Ik vind … saai.', 'Want keeps normal order: "want dat is", the verb does not move to the end.'),
  p('t-markt', 'twee', 'Ik kies de markt. Het eten is vers. Dat vind ik leuk.', 'Ik kies … Het … is … Dat vind ik leuk.', '"Dat vind ik": Dat at the front, so the verb comes before ik.'),

  // Part 4: three pictures, in order
  p('d-ochtend', 'drie', 'Eerst staat de man op. Dan ontbijt hij. Daarna gaat hij met de fiets naar zijn werk.', 'Eerst … de man … Dan … hij … Daarna … hij …', 'After Eerst, Dan and Daarna the verb comes before the person. Opstaan splits: staat … op.'),
  p('d-super', 'drie', 'Eerst gaat de vrouw naar de supermarkt. Dan koopt ze groente. Daarna betaalt ze bij de kassa.', 'Eerst gaat de vrouw … Dan koopt ze … Daarna betaalt ze …', 'One sentence per picture, in the order of the pictures.'),
  p('d-ziek', 'drie', 'Eerst is het kind ziek. Dan gaan ze naar de dokter. Daarna krijgt het kind medicijnen.', 'Eerst is … Dan gaan ze … Daarna krijgt …', 'More than one person: ze gaan, with the plural verb.'),
  p('d-eten', 'drie', 'Eerst koopt de man eten. Dan kookt hij. Daarna eet hij met zijn vriendin.', 'Eerst koopt de man … Dan kookt hij. Daarna eet hij …', 'The same three words every time: Eerst, Dan, Daarna.'),

  // When stuck
  p('n-weet', 'nood', 'Ik weet het niet precies.', 'Ik weet het niet precies.', 'Do not stay silent: say this, then give any simple answer.'),
  p('n-moeilijk', 'nood', 'Dat vind ik moeilijk. Ik kies de trein.', 'Dat vind ik moeilijk. Ik kies …', 'Stuck on a choice: say it is hard, then still choose one.'),
  p('n-vaak', 'nood', 'Ik doe dat niet vaak.', 'Ik doe dat niet vaak.', 'Asked about something you never do: say this, then add one fact.'),
]
