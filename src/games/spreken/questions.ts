import type { QuestionType } from './types'
import type { StructureId } from './structures'

/**
 * The one bank of exam-style speaking questions both Spreken games use:
 * Patronen nazeggen shows each with its answer structure and a model answer to
 * repeat; Examen oefenen asks the same questions with no help. Pictures are
 * emoji with a short Dutch caption. Written for practice, not taken from DUO.
 * Model answers are short, safe A2: one sentence per step of their structure.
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
  structure: StructureId
  /** Dutch: a safe A2 answer, one sentence per step of the structure. */
  model: string
}

/** How many pictures each part shows. */
export const PICTURE_COUNT: Record<QuestionType, number> = { video: 0, een: 1, twee: 2, drie: 3 }

const v = (id: string, structure: StructureId, question: string, model: string): ExamQuestion => ({
  id,
  type: 'video',
  question,
  pictures: [],
  structure,
  model,
})
const q = (id: string, type: QuestionType, structure: StructureId, question: string, model: string, pictures: Picture[]): ExamQuestion => ({
  id,
  type,
  question,
  pictures,
  structure,
  model,
})
const pic = (emoji: string, caption: string): Picture => ({ emoji, caption })

export const questions: ExamQuestion[] = [
  // Part 1: video, a question about your own life
  // What do you do?
  v('v-weekend', 'doen', 'Wat doe je in het weekend?', 'Ik sport in het weekend. Ik ga ook naar de markt. Dat is leuk.'),
  v('v-vrijetijd', 'doen', 'Wat doe je in je vrije tijd?', 'Ik sport graag. Ik kijk ook graag films. Dat is leuk.'),
  v('v-eten', 'doen', 'Wat eet je graag?', 'Ik eet graag pasta. Ik kook het ook zelf. Dat is lekker.'),
  v('v-drinken', 'doen', 'Wat drink je graag?', 'Ik drink graag koffie. Ik drink ook veel water. Dat is gezond.'),
  v('v-nawerk', 'doen', 'Wat doe je na je werk?', 'Ik ga na mijn werk sporten. Ik bel ook mijn familie. Dat is fijn.'),
  v('v-verjaardag', 'doen', 'Wat doe je op je verjaardag?', 'Ik eet met mijn vrienden. Ik krijg ook cadeaus. Dat is gezellig.'),
  v('v-ontbijt', 'doen', 'Wat eet je bij het ontbijt?', 'Ik eet brood met kaas. Ik drink ook koffie. Dat is lekker.'),
  // What did you do?
  v('v-gisteren', 'verleden', 'Wat heb je gisteren gedaan?', 'Ik heb gisteren gewerkt. Daarna heb ik gekookt. Dat was leuk.'),
  v('v-vorigweekend', 'verleden', 'Wat heb je vorig weekend gedaan?', 'Ik heb mijn vrienden bezocht. Daarna hebben we samen gegeten. Dat was gezellig.'),
  v('v-zaterdag', 'verleden', 'Waar ben je zaterdag geweest?', 'Ik ben naar de markt gegaan. Daar heb ik groente gekocht. Dat was leuk.'),
  v('v-vakantie', 'verleden', 'Waar ben je op vakantie geweest?', 'Ik ben naar India gegaan. Daar heb ik mijn familie bezocht. Dat was fijn.'),
  // What are you going to do?
  v('v-morgen', 'toekomst', 'Wat ga je morgen doen?', 'Ik ga morgen werken. Daarna ga ik sporten. Dat vind ik leuk.'),
  v('v-zomer', 'toekomst', 'Wat ga je deze zomer doen?', 'Ik ga deze zomer naar India. Ik ga ook mijn familie bezoeken. Dat vind ik leuk.'),
  v('v-ditweekend', 'toekomst', 'Wat ga je dit weekend doen?', 'Ik ga dit weekend boodschappen doen. Daarna ga ik naar mijn vrienden. Dat vind ik gezellig.'),
  v('v-vanavond', 'toekomst', 'Wat ga je vanavond eten?', 'Ik ga vanavond pasta eten. Ik ga het zelf koken. Dat vind ik lekker.'),
  // How, when, where, how often?
  v('v-werkreis', 'hoe', 'Hoe ga je naar je werk?', 'Ik ga met de trein naar mijn werk. In de trein lees ik mijn e-mail.'),
  v('v-opstaan', 'hoe', 'Hoe laat sta je op?', 'Ik sta om zeven uur op. Dan ontbijt ik.'),
  v('v-boodschappen', 'hoe', 'Waar doe je boodschappen?', 'Ik doe boodschappen bij de supermarkt. Dat is dichtbij.'),
  v('v-leren', 'hoe', 'Hoe leer je Nederlands?', 'Ik leer Nederlands met een app. Ik oefen elke dag.'),
  v('v-lang', 'hoe', 'Hoe lang woon je al in Nederland?', 'Ik woon al een paar jaar in Nederland. Ik vind het hier fijn.'),
  v('v-sporten', 'hoe', 'Hoe vaak sport je?', 'Ik speel twee keer per week tennis. Dan speel ik met vrienden.'),
  // Yes or no
  v('v-buren', 'janee', 'Ken je je buren?', 'Ja, ik ken mijn buren. Ze zijn aardig.'),
  v('v-huisdier', 'janee', 'Heb je een huisdier?', 'Nee, ik heb geen huisdier. Ik vind katten wel leuk.'),
  v('v-werkleuk', 'janee', 'Vind je je werk leuk?', 'Ja, ik vind mijn werk leuk. Ik maak software.'),
  v('v-auto', 'janee', 'Heb je een auto?', 'Nee, ik heb geen auto. Ik ga met de trein.'),
  // What do you think?
  v('v-wijk', 'mening', 'Wat vind je van je wijk?', 'Ik vind mijn wijk mooi. Het is rustig.'),
  v('v-moeilijk', 'mening', 'Wat vind je moeilijk aan Nederlands?', 'Ik vind luisteren moeilijk. Mensen praten snel.'),
  v('v-weer', 'mening', 'Wat voor weer vind je leuk?', 'Ik vind zon leuk. Het is dan warm.'),
  // Why?
  v('v-nederlands', 'waarom', 'Waarom leer je Nederlands?', 'Ik leer Nederlands, want ik woon in Nederland. Ik wil ook met mijn buren praten.'),
  v('v-waaromnl', 'waarom', 'Waarom woon je in Nederland?', 'Ik woon in Nederland, want ik werk hier. Het is ook een mooi land.'),
  // Tell me about …
  v('v-familie', 'vertel', 'Vertel iets over je familie.', 'Mijn familie woont in India. Ik heb een broer en een zus. Ik bel ze elke week.'),
  v('v-huis', 'vertel', 'Vertel iets over je huis.', 'Ik woon in een appartement. Het is niet groot. Ik vind het fijn.'),
  v('v-werk', 'vertel', 'Vertel iets over je werk.', 'Ik werk als software engineer. Ik maak websites en apps. Ik vind mijn werk leuk.'),

  // Part 2: one picture
  // What do you see?
  q('e-winkel', 'een', 'beschrijf', 'Kijk naar de foto. Wat ziet u?', 'Ik zie een man in de winkel. Hij koopt brood. Het is rustig.', [pic('🧑🛒', 'Een man in de winkel')]),
  q('e-dokter', 'een', 'beschrijf', 'Kijk naar de foto. Wat is er met de man?', 'De man is bij de dokter. Hij is ziek. Hij heeft hoofdpijn.', [pic('🤒🩺', 'Een man bij de dokter')]),
  q('e-station', 'een', 'beschrijf', 'Kijk naar de foto. Wat ziet u?', 'Ik zie een station. Er zijn veel mensen. Het is druk.', [pic('🚉👥', 'Een druk station')]),
  q('e-weer', 'een', 'beschrijf', 'Kijk naar de foto. Hoe is het weer?', 'Het regent. De vrouw heeft een paraplu. Ze loopt naar huis.', [pic('🌧️☂️', 'Het regent. Een vrouw heeft een paraplu.')]),
  q('e-park', 'een', 'beschrijf', 'Kijk naar de foto. Wat doen de mensen?', 'Ik zie een familie in het park. Ze eten samen. Het is mooi weer.', [pic('🌳🧺👨‍👩‍👧', 'Een familie in het park')]),
  // What do you say?
  q('e-bakker', 'een', 'zeggen', 'U bent in de bakkerij. Wat zegt u?', 'Goedemiddag. Ik wil graag een brood. Hoeveel kost dat?', [pic('🧑‍🍳🥖', 'Een man in de bakkerij')]),
  q('e-laat', 'een', 'zeggen', 'U komt te laat op uw werk. Wat zegt u tegen uw chef?', 'Sorry. Ik ben te laat. De trein was te laat.', [pic('⏰🏢', 'Een vrouw komt te laat op haar werk')]),
  q('e-buurman', 'een', 'zeggen', 'Het is laat. Uw buurman maakt veel lawaai. Wat zegt u?', 'Goedenavond. De muziek is te hard. Kunt u de muziek zachter zetten?', [pic('🔊🏠', 'De buurman maakt veel lawaai')]),
  q('e-gemeente', 'een', 'zeggen', 'U bent bij de gemeente. U wilt een nieuw paspoort. Wat zegt u?', 'Goedemorgen. Ik wil graag een nieuw paspoort. Wat moet ik meenemen?', [pic('🏛️📄', 'Een balie bij de gemeente')]),
  q('e-school', 'een', 'zeggen', 'Uw kind is ziek. U belt de school. Wat zegt u?', 'Goedemorgen, met Anish. Mijn zoon is ziek. Hij komt vandaag niet naar school.', [pic('🤒🧒📞', 'Een ziek kind. U belt de school.')]),
  q('e-weg', 'een', 'zeggen', 'U bent op straat. U zoekt het station. Wat zegt u?', 'Pardon. Mag ik iets vragen? Waar is het station?', [pic('🧭🚉', 'Een vrouw zoekt de weg')]),
  q('e-melk', 'een', 'zeggen', 'U zoekt melk in de supermarkt. Wat zegt u tegen de medewerker?', 'Pardon. Ik zoek melk. Kunt u mij helpen?', [pic('🥛🛒', 'Een medewerker in de supermarkt')]),
  // What do you do?
  q('e-regen', 'een', 'reageren', 'Het regent hard. Wat doet u vandaag?', 'Ik blijf thuis. Ik kijk een film.', [pic('🌧️🏠', 'Het regent hard')]),
  q('e-sleutel', 'een', 'reageren', 'U bent uw sleutel kwijt. Wat doet u?', 'Ik bel de huisbaas. Hij heeft een sleutel.', [pic('🔑❓', 'De sleutel is weg')]),

  // Part 3: two pictures, choose one and say why
  q('t-reizen', 'twee', 'kiezen', 'Hoe gaat u liever naar uw werk? Waarom?', 'Ik kies de trein, want dat is makkelijk. In de trein kan ik werken.', [pic('🚆', 'De trein'), pic('🚲', 'De fiets')]),
  q('t-avond', 'twee', 'kiezen', 'Wat doet u liever op zaterdagavond? Waarom?', 'Ik kies de film thuis, want dat is rustig. De bioscoop is te duur.', [pic('🎬🍿', 'Naar de bioscoop'), pic('🛋️📺', 'Een film thuis')]),
  q('t-eten', 'twee', 'kiezen', 'Wat doet u liever: zelf koken of eten bestellen? Waarom?', 'Ik kies koken, want ik kook graag. Het is ook goedkoper.', [pic('🍳', 'Zelf koken'), pic('🍕🛵', 'Eten bestellen')]),
  q('t-winkel', 'twee', 'kiezen', 'Waar doet u liever boodschappen? Waarom?', 'Ik kies de markt, want het eten is vers. Het is ook gezellig.', [pic('🥕🧺', 'De markt'), pic('🛒', 'De supermarkt')]),
  q('t-vakantie', 'twee', 'kiezen', 'Waar gaat u liever op vakantie? Waarom?', 'Ik kies het strand, want ik zwem graag. De bergen zijn te koud.', [pic('🏖️', 'Op vakantie naar het strand'), pic('🏔️', 'Op vakantie naar de bergen')]),
  q('t-sport', 'twee', 'kiezen', 'Waar sport u liever? Waarom?', 'Ik kies het park, want dat is gratis. Ik ben ook graag buiten.', [pic('🏃🌳', 'Hardlopen in het park'), pic('🏋️', 'Naar de sportschool')]),
  q('t-wonen', 'twee', 'kiezen', 'Waar woont u liever? Waarom?', 'Ik kies de stad, want dat is gezellig. Een dorp is te rustig.', [pic('🏙️', 'Wonen in de stad'), pic('🌳🏡', 'Wonen in een dorp')]),
  q('t-tv', 'twee', 'kiezen', 'Wat doet u liever: sporten of tv kijken? Waarom?', 'Ik kies sporten, want dat is gezond. Ik vind tv kijken saai.', [pic('🏃', 'Sporten'), pic('📺', 'Tv kijken')]),
  q('t-drinken', 'twee', 'kiezen', 'Wat drinkt u liever: koffie of thee? Waarom?', 'Ik kies thee, want dat is lekker. Koffie is te sterk.', [pic('☕', 'Koffie'), pic('🍵', 'Thee')]),
  q('t-weer', 'twee', 'kiezen', 'Welk weer vindt u fijner? Waarom?', 'Ik kies de zon, want dat is warm. Sneeuw is te koud.', [pic('☀️', 'Zon'), pic('❄️', 'Sneeuw')]),

  // Part 4: three pictures, tell them in order
  q('d-ochtend', 'drie', 'verhaal', 'Vertel wat de man doet.', 'Eerst staat de man op. Dan ontbijt hij. Daarna gaat hij met de fiets naar zijn werk.', [
    pic('⏰🛏️', 'De man staat op'),
    pic('🍞☕', 'Hij ontbijt'),
    pic('🚲🏢', 'Hij fietst naar zijn werk'),
  ]),
  q('d-boodschappen', 'drie', 'verhaal', 'Vertel wat de vrouw doet.', 'Eerst gaat de vrouw naar de supermarkt. Dan koopt ze groente. Daarna betaalt ze bij de kassa.', [
    pic('🛒', 'De vrouw gaat naar de supermarkt'),
    pic('🥦🥕', 'Ze pakt groente'),
    pic('💳', 'Ze betaalt bij de kassa'),
  ]),
  q('d-ziek', 'drie', 'verhaal', 'Vertel wat er gebeurt.', 'Eerst is het kind ziek. Dan gaan ze naar de dokter. Daarna krijgt het kind medicijnen.', [
    pic('🤒🧒', 'Het kind is ziek'),
    pic('🩺', 'Bij de dokter'),
    pic('💊', 'Het kind krijgt medicijnen'),
  ]),
  q('d-koken', 'drie', 'verhaal', 'Vertel wat de man doet.', 'Eerst koopt de man eten. Dan kookt hij. Daarna eet hij met zijn vriendin.', [
    pic('🛍️', 'De man koopt eten'),
    pic('🍳', 'Hij kookt'),
    pic('🍽️❤️', 'Hij eet met zijn vriendin'),
  ]),
  q('d-verhuizen', 'drie', 'verhaal', 'Vertel wat er gebeurt.', 'Eerst pakt de man dozen in. Dan komt de verhuiswagen. Daarna woont hij in een nieuw huis.', [
    pic('📦', 'De man pakt dozen in'),
    pic('🚚', 'De verhuiswagen komt'),
    pic('🏠', 'Het nieuwe huis'),
  ]),
  q('d-fiets', 'drie', 'verhaal', 'Vertel wat er gebeurt.', 'Eerst is de fiets kapot. Dan gaat de man naar de fietsenmaker. Daarna is de fiets weer goed.', [
    pic('🚲💥', 'De fiets is kapot'),
    pic('🔧', 'Bij de fietsenmaker'),
    pic('🚲🙂', 'De fiets is weer goed'),
  ]),
  q('d-regen', 'drie', 'verhaal', 'Vertel wat de vrouw doet.', 'Eerst gaat de vrouw wandelen. Dan gaat het regenen. Daarna drinkt ze thuis thee.', [
    pic('☀️🚶‍♀️', 'De vrouw gaat wandelen'),
    pic('🌧️', 'Het gaat regenen'),
    pic('🏠☕', 'Ze drinkt thuis thee'),
  ]),
  q('d-trein', 'drie', 'verhaal', 'Vertel wat de vrouw doet.', 'Eerst koopt de vrouw een kaartje. Dan stapt ze in de trein. Daarna is ze in de stad.', [
    pic('🎫', 'De vrouw koopt een kaartje'),
    pic('🚆', 'Ze stapt in de trein'),
    pic('🏙️', 'Ze is in de stad'),
  ]),
]
