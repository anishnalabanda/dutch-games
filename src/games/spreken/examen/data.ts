import type { QuestionType } from '../types'

/**
 * Examen oefenen: exam-style speaking questions, the four parts of the DUO A2
 * Spreken exam, on everyday themes. Pictures are emoji with a short Dutch
 * caption (no image files). Every question carries a safe model answer in the
 * style of Patronen nazeggen: 2 or 3 short sentences that follow the golden
 * rules. These are written for practice, not taken from DUO.
 */
export interface Picture {
  emoji: string
  /** Dutch. */
  caption: string
}

export interface ExamQuestion {
  id: string
  type: QuestionType
  /** Dutch, as the examiner asks it. */
  question: string
  /** None for a video question, one, two or three for the picture parts. */
  pictures: Picture[]
  /** Dutch: a safe A2 answer, 2 or 3 short sentences. */
  model: string
}

/** Seconds to think before answering, then a guide for the answer itself. Never a hard stop. */
export const PREP_SECONDS = 5
export const ANSWER_SECONDS: Record<QuestionType, number> = { video: 30, een: 30, twee: 45, drie: 45 }

/** How many pictures each part shows. */
export const PICTURE_COUNT: Record<QuestionType, number> = { video: 0, een: 1, twee: 2, drie: 3 }

const q = (id: string, type: QuestionType, question: string, model: string, pictures: Picture[] = []): ExamQuestion => ({
  id,
  type,
  question,
  pictures,
  model,
})
const pic = (emoji: string, caption: string): Picture => ({ emoji, caption })

export const questions: ExamQuestion[] = [
  // Part 1: video, a question about your own life
  q('v-weekend', 'video', 'Wat doe je in het weekend?', 'Ik sport in het weekend. Dat is gezond. Ik ga ook naar de markt.'),
  q('v-werk', 'video', 'Hoe ga je naar je werk?', 'Ik ga met de trein naar mijn werk. Dat duurt een half uur.'),
  q('v-gisteren', 'video', 'Wat heb je gisteren gedaan?', 'Ik heb gisteren gewerkt. Ik heb ook gekookt. Dat was leuk.'),
  q('v-eten', 'video', 'Wat eet je graag?', 'Ik eet graag pasta. Dat is lekker. Ik kook het zelf.'),
  q('v-familie', 'video', 'Vertel iets over je familie.', 'Ik heb een broer en een zus. Ze wonen niet in Nederland. Ik bel ze elke week.'),
  q('v-wonen', 'video', 'Waar woon je?', 'Ik woon in een appartement. Het is niet groot. Ik vind het fijn.'),
  q('v-morgen', 'video', 'Wat ga je morgen doen?', 'Ik ga morgen werken. Daarna ga ik sporten.'),
  q('v-nederlands', 'video', 'Waarom leer je Nederlands?', 'Ik leer Nederlands, want ik woon in Nederland. Ik wil met mijn buren praten.'),

  // Part 2: one picture, describe it or say what you say or do
  q('e-bakker', 'een', 'U bent in de bakkerij. Wat zegt u?', 'Goedemiddag. Ik wil graag een brood. Hoeveel kost dat?', [
    pic('🧑‍🍳🥖', 'Een man in de bakkerij'),
  ]),
  q('e-dokter', 'een', 'Kijk naar de foto. Wat ziet u?', 'De man is bij de dokter. Hij is ziek. Hij heeft hoofdpijn.', [
    pic('🤒🩺', 'Een man bij de dokter'),
  ]),
  q('e-station', 'een', 'Kijk naar de foto. Wat ziet u?', 'Ik zie een station. Er zijn veel mensen. Het is druk.', [
    pic('🚉👥', 'Een druk station'),
  ]),
  q('e-laat', 'een', 'U komt te laat op uw werk. Wat zegt u tegen uw chef?', 'Sorry, ik ben te laat. De trein was te laat.', [
    pic('⏰🏢', 'Een vrouw komt te laat op haar werk'),
  ]),
  q('e-buurman', 'een', 'Het is laat. Uw buurman maakt veel lawaai. Wat zegt u?', 'Goedenavond. De muziek is te hard. Kunt u de muziek zachter zetten?', [
    pic('🔊🏠', 'De buurman maakt veel lawaai'),
  ]),
  q('e-gemeente', 'een', 'U bent bij de gemeente. U wilt een nieuw paspoort. Wat zegt u?', 'Goedemorgen. Ik wil graag een nieuw paspoort. Wat moet ik meenemen?', [
    pic('🏛️📄', 'Een balie bij de gemeente'),
  ]),
  q('e-weer', 'een', 'Kijk naar de foto. Hoe is het weer?', 'Het regent. De vrouw heeft een paraplu. Ze loopt naar huis.', [
    pic('🌧️☂️', 'Het regent. Een vrouw heeft een paraplu.'),
  ]),
  q('e-school', 'een', 'Uw kind is ziek. U belt de school. Wat zegt u?', 'Goedemorgen, met Anish. Mijn zoon is ziek. Hij komt vandaag niet naar school.', [
    pic('🤒🧒📞', 'Een ziek kind. U belt de school.'),
  ]),

  // Part 3: two pictures, choose one and say why
  q('t-reizen', 'twee', 'Hoe gaat u liever naar uw werk? Waarom?', 'Ik kies de fiets, want dat is gezond. Het is ook goedkoop.', [
    pic('🚆', 'De trein'),
    pic('🚲', 'De fiets'),
  ]),
  q('t-avond', 'twee', 'Wat doet u liever op zaterdagavond? Waarom?', 'Ik kies de film thuis, want dat is rustig. De bioscoop is te duur.', [
    pic('🎬🍿', 'Naar de bioscoop'),
    pic('🛋️📺', 'Een film thuis'),
  ]),
  q('t-eten', 'twee', 'Wat doet u liever: zelf koken of eten bestellen? Waarom?', 'Ik kies koken, want ik kook graag. Dat is ook goedkoper.', [
    pic('🍳', 'Zelf koken'),
    pic('🍕🛵', 'Eten bestellen'),
  ]),
  q('t-winkel', 'twee', 'Waar doet u liever boodschappen? Waarom?', 'Ik kies de markt, want het eten is vers. Dat vind ik leuk.', [
    pic('🥕🧺', 'De markt'),
    pic('🛒', 'De supermarkt'),
  ]),
  q('t-vakantie', 'twee', 'Waar gaat u liever op vakantie? Waarom?', 'Ik kies het strand, want ik zwem graag. De bergen zijn te koud.', [
    pic('🏖️', 'Op vakantie naar het strand'),
    pic('🏔️', 'Op vakantie naar de bergen'),
  ]),
  q('t-sport', 'twee', 'Wat doet u liever? Waarom?', 'Ik kies hardlopen in het park, want dat is gratis. Ik ben ook graag buiten.', [
    pic('🏃🌳', 'Hardlopen in het park'),
    pic('🏋️', 'Naar de sportschool'),
  ]),
  q('t-wonen', 'twee', 'Waar woont u liever? Waarom?', 'Ik kies de stad, want dat is gezellig. Een dorp is te rustig.', [
    pic('🏙️', 'Wonen in de stad'),
    pic('🌳🏡', 'Wonen in een dorp'),
  ]),

  // Part 4: three pictures, tell them in order
  q('d-ochtend', 'drie', 'Vertel wat de man doet.', 'Eerst staat de man op. Dan ontbijt hij. Daarna gaat hij met de fiets naar zijn werk.', [
    pic('⏰🛏️', 'De man staat op'),
    pic('🍞☕', 'Hij ontbijt'),
    pic('🚲🏢', 'Hij fietst naar zijn werk'),
  ]),
  q('d-boodschappen', 'drie', 'Vertel wat de vrouw doet.', 'Eerst gaat de vrouw naar de supermarkt. Dan koopt ze groente. Daarna betaalt ze bij de kassa.', [
    pic('🛒', 'De vrouw gaat naar de supermarkt'),
    pic('🥦🥕', 'Ze pakt groente'),
    pic('💳', 'Ze betaalt bij de kassa'),
  ]),
  q('d-ziek', 'drie', 'Vertel wat er gebeurt.', 'Eerst is het kind ziek. Dan gaan ze naar de dokter. Daarna krijgt het kind medicijnen.', [
    pic('🤒🧒', 'Het kind is ziek'),
    pic('🩺', 'Bij de dokter'),
    pic('💊', 'Het kind krijgt medicijnen'),
  ]),
  q('d-koken', 'drie', 'Vertel wat de man doet.', 'Eerst koopt de man eten. Dan kookt hij. Daarna eet hij met zijn vriendin.', [
    pic('🛍️', 'De man koopt eten'),
    pic('🍳', 'Hij kookt'),
    pic('🍽️❤️', 'Hij eet met zijn vriendin'),
  ]),
  q('d-verhuizen', 'drie', 'Vertel wat er gebeurt.', 'Eerst pakt de man dozen in. Dan komt de verhuiswagen. Daarna woont hij in een nieuw huis.', [
    pic('📦', 'De man pakt dozen in'),
    pic('🚚', 'De verhuiswagen komt'),
    pic('🏠', 'Het nieuwe huis'),
  ]),
  q('d-fiets', 'drie', 'Vertel wat er gebeurt.', 'Eerst is de fiets kapot. Dan gaat de man naar de fietsenmaker. Daarna is de fiets weer goed.', [
    pic('🚲💥', 'De fiets is kapot'),
    pic('🔧', 'Bij de fietsenmaker'),
    pic('🚲🙂', 'De fiets is weer goed'),
  ]),
  q('d-regen', 'drie', 'Vertel wat de vrouw doet.', 'Eerst gaat de vrouw wandelen. Dan gaat het regenen. Daarna drinkt ze thuis thee.', [
    pic('☀️🚶‍♀️', 'De vrouw gaat wandelen'),
    pic('🌧️', 'Het gaat regenen'),
    pic('🏠☕', 'Ze drinkt thuis thee'),
  ]),
]
