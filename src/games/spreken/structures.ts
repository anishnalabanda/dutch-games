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
  | 'fotowaarom'
  | 'fotodaarna'
  | 'fotoik'
  | 'zeggen'
  | 'reageren'
  | 'kiezen'
  | 'kiezenook'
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
  // Part 2, one picture. The first four describe the picture and share their
  // first two steps (Ik zie … / Hij …); the "Vertel ook" part picks the third.
  beschrijf: {
    kind: '"Wat ziet u?" or "Noem twee dingen" (one picture)',
    tip: 'Spot it: Wat ziet u, or Noem … dingen. Who and where, what they do, then name the things with Ik zie ook.',
    steps: [
      { role: 'Who and where', frame: 'Ik zie een man in de winkel. / Ik zie een markt.', short: 'Ik zie …', words: 'een man, een vrouw, in de winkel, op straat, thuis' },
      { role: 'What happens', frame: 'Hij koopt brood. / Ze doet de was. / Er zijn veel mensen.', short: 'Hij … / Ze … / De … / Het … / Er …', words: 'koopt, wacht, werkt, eet, er zijn, er is' },
      { role: 'Name the things you see', frame: 'Ik zie ook een tafel en een stoel.', short: 'Ik zie ook …', words: 'ook, een tafel, een tas, een boom, en' },
    ],
  },
  fotowaarom: {
    kind: '"Vertel ook waarom" or "hoe voelt …" (one picture)',
    tip: 'Spot it: Vertel ook waarom, or how someone feels. Ik zie …, what they do, then the reason with want.',
    steps: [
      { role: 'Who and where', frame: 'Ik zie een man bij de dokter.', short: 'Ik zie …', words: 'een man, een vrouw, bij de dokter, op straat' },
      { role: 'What happens', frame: 'Hij praat met de dokter. / Ze wacht.', short: 'Hij … / Ze … / De … / Het … / Er …', words: 'praat, wacht, loopt, draagt, rent' },
      { role: 'The reason or the feeling, with want', frame: 'Hij is daar, want hij is ziek. / Ze is blij, want het is feest.', short: '…, want …', words: 'want, blij, moe, bang, ziek, het regent' },
    ],
  },
  fotodaarna: {
    kind: '"Wat kan … doen?" or "daarna" (one picture)',
    tip: 'Spot it: kan doen, nu doen or daarna. Ik zie …, what happens, then what comes next with kan or Daarna.',
    steps: [
      { role: 'Who and where', frame: 'Ik zie een man bij de fietsenmaker.', short: 'Ik zie …', words: 'een man, een vrouw, op het station, thuis' },
      { role: 'What happens', frame: 'De fiets is kapot. / Het regent hard.', short: 'Hij … / Ze … / De … / Het … / Er …', words: 'is kapot, werkt niet, wacht, zoekt' },
      { role: 'What comes next', frame: 'Hij kan de bus nemen. / Daarna gaat ze naar huis.', short: 'Hij kan … / Ze kan … / Daarna …', words: 'kan, daarna, bellen, wachten, gaan, nemen' },
    ],
  },
  fotoik: {
    kind: '"Wat vindt u …?" or "Wanneer doet u dat?" (one picture, about you)',
    tip: 'Spot it: the Vertel ook part asks about u (wat vindt u, hoe vaak, waar, wanneer). Two sentences about the picture, then one about yourself with Ik.',
    steps: [
      { role: 'Who and where', frame: 'Ik zie een vrouw in de keuken.', short: 'Ik zie …', words: 'een man, een vrouw, in de keuken, in het park' },
      { role: 'What happens', frame: 'Ze kookt groente in een pan.', short: 'Hij … / Ze … / De … / Het … / Er …', words: 'kookt, leest, werkt, fietst, belt' },
      { role: 'Answer the Vertel ook part about you', frame: 'Ik vind koken leuk. / Ik maak op zaterdag schoon.', short: 'Ik … [Vertel ook]', words: 'vind, handig, leuk, op zaterdag, elke week' },
    ],
  },
  zeggen: {
    kind: '"Wat zegt u?" or "Wat vraagt u?" (one picture)',
    tip: 'Spot it: Wat zegt u, Wat vraagt u. Talk to the person, not about them, and say u. Greet, say what you want, end with a polite question.',
    steps: [
      { role: 'Start politely', frame: 'Goedendag. / Pardon. / Sorry.', short: 'Goedendag / Pardon / Sorry.', words: 'goedendag, pardon, sorry' },
      { role: 'Say what you want or what happened', frame: 'Ik wil graag een brood. / Ik zoek het station. / Ik ben te laat.', short: 'Ik …', words: 'wil graag, zoek, heb, ben te laat, bel over' },
      { role: 'Ask a polite question', frame: 'Kunt u mij helpen? / Mag ik pinnen? / Hoeveel kost dat?', short: 'Kunt u …? / Mag ik …? / Hoeveel …?', words: 'kunt u, mag ik, hoeveel kost, helpen, betalen' },
    ],
  },
  reageren: {
    kind: '"Wat doet u?" (one picture)',
    tip: 'Spot it: Wat doet u, or Wat gaat u doen. What you do with Ik, why with want, then Daarna (or Lukt het niet, dan) with the verb straight after it.',
    steps: [
      { role: 'What you do', frame: 'Ik bel de huisbaas. / Ik help het kind.', short: 'Ik …', words: 'bel, neem, breng, help, blijf' },
      { role: 'Why, with want', frame: 'Dat is handig, want hij heeft een sleutel.', short: '…, want …', words: 'want, handig, slim, belangrijk, aardig' },
      { role: 'What you do next, or if it fails', frame: 'Daarna ga ik naar huis. / Lukt het niet, dan bel ik de huisbaas.', short: 'Daarna … / Lukt het niet, dan …', words: 'daarna, wacht ik, ga ik, bel ik, lukt het niet' },
    ],
  },
  // Part 3, two pictures: always a choice. Both start with Ik kies …; the
  // Vertel ook part decides the rest.
  kiezen: {
    kind: '"Wat doet u liever?" + waarom (two pictures)',
    tip: 'Spot it: two pictures, liever, fijner or Welke … kiest u, and Vertel ook waarom. Choose one, only one, in sentence 1. Then the reason with want. End with one more thing, or why not the other.',
    steps: [
      { role: 'Choose one', frame: 'Ik kies de trein. / Ik kies het boek.', short: 'Ik kies …', words: 'kies, de trein, het boek, thuis' },
      { role: 'The reason, with want', frame: 'Dat is fijn, want het is snel. / Dat is gezond, want ik beweeg veel.', short: 'Dat is …, want …', words: 'want, makkelijk, fijn, gezond, goedkoop, snel' },
      { role: 'One more thing, or why not the other', frame: 'Ik lees ook in de trein. / Een dorp is te rustig.', short: 'Ik … ook … / … is te …', words: 'ook, te duur, te druk, te koud, te saai' },
    ],
  },
  kiezenook: {
    kind: '"Welke kiest u?" + wanneer, waar, met wie or hoe vaak (two pictures)',
    tip: 'Spot it: two pictures and Vertel ook, but not waarom. Choose in sentence 1, answer the Vertel ook part in sentence 2, then still give a reason with want.',
    steps: [
      { role: 'Choose one', frame: 'Ik kies tennis. / Ik kies de markt.', short: 'Ik kies …', words: 'kies, de markt, tennis, thuis' },
      { role: 'Answer the Vertel ook part', frame: 'Ik speel op zaterdag. / Ik ga met vrienden.', short: 'Ik … [Vertel ook]', words: 'op zaterdag, in de zomer, met vrienden, elke week' },
      { role: 'The reason, with want', frame: 'Dat is leuk, want het is gezellig.', short: 'Dat is …, want …', words: 'want, leuk, fijn, gezellig, vers' },
    ],
  },
  verhaal: {
    kind: '"Vertel wat … doet" (three pictures)',
    tip: 'Spot it: three pictures and "Vertel iets over alle plaatjes". One short sentence per picture, in order. After Eerst, Daarna and Tot slot the verb comes first, then the person.',
    steps: [
      { role: 'Picture 1', frame: 'Eerst staat Sam op. / Eerst koopt Anna eieren.', short: 'Eerst …', words: 'eerst, gaat, koopt, staat op' },
      { role: 'Picture 2', frame: 'Daarna ontbijt hij. / Daarna bakt ze een taart.', short: 'Daarna …', words: 'daarna, pakt, eet, kookt' },
      { role: 'Picture 3', frame: 'Tot slot gaat hij naar huis. / Tot slot eet ze de taart.', short: 'Tot slot …', words: 'tot slot, betaalt, gaat naar huis' },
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
