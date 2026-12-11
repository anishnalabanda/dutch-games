import type { ComponentType } from 'react'
import type { GameMeta } from './types'
import { ZinnenBouwen } from './schrijven/zinnen/ZinnenBouwen'
import { WerkwoordenNu } from './schrijven/werkwoorden/WerkwoordenNu'
import { GisterenGedaan } from './schrijven/voltooid/GisterenGedaan'
import { Spellingmachine } from './schrijven/spelling/Spellingmachine'
import { NietOfGeen } from './schrijven/nietgeen/NietOfGeen'
import { Verbindingswoorden } from './schrijven/voegwoorden/Verbindingswoorden'
import { VragenStellen } from './schrijven/vragen/VragenStellen'
import { UofJe } from './schrijven/uofje/UofJe'
import { BerichtBouwstenen } from './schrijven/bouwstenen/BerichtBouwstenen'
import { Woordenschat } from './schrijven/woorden/Woordenschat'
import { Voorzetsels } from './schrijven/voorzetsels/Voorzetsels'
import { DeOfHet } from './schrijven/dehet/DeOfHet'
import { FormulierInvullen } from './schrijven/formulieren/FormulierInvullen'
import { Wijkkrant } from './schrijven/wijkkrant/Wijkkrant'
import { InformeelBericht } from './schrijven/informeel/InformeelBericht'
import { FormeleEmail } from './schrijven/formeel/FormeleEmail'
import { WoordenLuisteren } from './luisteren/woorden/WoordenLuisteren'
import { RouteVolgen } from './luisteren/route/RouteVolgen'
import { KnmQuiz } from './knm/KnmQuiz'
import { PatronenNazeggen } from './spreken/patronen/PatronenNazeggen'
import { ExamenOefenen } from './spreken/examen/ExamenOefenen'

// Item counts come from the games' own data, so the hub and the exam page can
// never quote a total the game does not actually have.
import { sentences } from './schrijven/zinnen/data'
import { items as werkwoorden } from './schrijven/werkwoorden/data'
import { items as voltooid } from './schrijven/voltooid/data'
import { items as spelling } from './schrijven/spelling/data'
import { items as nietgeen } from './schrijven/nietgeen/data'
import { items as voegwoorden } from './schrijven/voegwoorden/data'
import { items as vragen } from './schrijven/vragen/data'
import { messages } from './schrijven/uofje/data'
import { situations } from './schrijven/bouwstenen/data'
import { items as woorden } from './schrijven/woorden/data'
import { items as voorzetsels } from './schrijven/voorzetsels/data'
import { items as dehet } from './schrijven/dehet/data'
import { forms } from './schrijven/formulieren/data'
import { tasks as wijkkrant } from './schrijven/wijkkrant/data'
import { tasks as informeel } from './schrijven/informeel/data'
import { tasks as formeel } from './schrijven/formeel/data'
import { STORE_PREFIX, THEMES, wordsByTheme } from './luisteren/woorden/data'
import { routes } from './luisteren/route/data'
import { KNM_THEMES, STORE_PREFIX as KNM_PREFIX } from './knm/data'
import { patterns as sprekenPatronen } from './spreken/patronen/data'
import { questions as sprekenExamen } from './spreken/examen/data'

export interface RegisteredGame extends GameMeta {
  component: ComponentType
}

// Central manifest: every game registers itself here, and the hub / per-exam
// pages derive their "X of Y done" counters and routes from this list.
export const games: RegisteredGame[] = [
  {
    id: 'nl.schrijven.zinnen',
    exam: 'schrijven',
    title: 'Zinnen bouwen',
    subtitle: 'Sentence word order',
    core: true,
    total: sentences.length,
    component: ZinnenBouwen,
  },
  {
    id: 'nl.schrijven.werkwoorden',
    exam: 'schrijven',
    title: 'Werkwoorden nu',
    subtitle: 'Present tense',
    core: true,
    total: werkwoorden.length,
    component: WerkwoordenNu,
  },
  {
    id: 'nl.schrijven.spelling',
    exam: 'schrijven',
    title: 'Spellingmachine',
    subtitle: 'Spelling rules',
    core: true,
    total: spelling.length,
    component: Spellingmachine,
  },
  {
    id: 'nl.schrijven.nietgeen',
    exam: 'schrijven',
    title: 'Niet of geen',
    subtitle: 'Negation',
    core: true,
    total: nietgeen.length,
    component: NietOfGeen,
  },
  {
    id: 'nl.schrijven.voegwoorden',
    exam: 'schrijven',
    title: 'Verbindingswoorden',
    subtitle: 'Connectors',
    core: true,
    total: voegwoorden.length,
    component: Verbindingswoorden,
  },
  {
    id: 'nl.schrijven.vragen',
    exam: 'schrijven',
    title: 'Vragen stellen',
    subtitle: 'Asking questions',
    core: true,
    total: vragen.length,
    component: VragenStellen,
  },
  {
    id: 'nl.schrijven.uofje',
    exam: 'schrijven',
    title: 'U of je',
    subtitle: 'Register',
    core: true,
    total: messages.length,
    component: UofJe,
  },
  {
    id: 'nl.schrijven.bouwstenen',
    exam: 'schrijven',
    title: 'Bericht bouwstenen',
    subtitle: 'Message building blocks',
    core: true,
    total: situations.length,
    component: BerichtBouwstenen,
  },
  {
    id: 'nl.schrijven.woorden',
    exam: 'schrijven',
    title: 'Woordenschat per thema',
    subtitle: 'Productive vocabulary',
    core: true,
    total: woorden.length,
    component: Woordenschat,
  },
  {
    id: 'nl.schrijven.voorzetsels',
    exam: 'schrijven',
    title: 'Op maandag om negen uur',
    subtitle: 'Prepositions, dates and times',
    core: true,
    total: voorzetsels.length,
    component: Voorzetsels,
  },
  {
    id: 'nl.schrijven.dehet',
    exam: 'schrijven',
    title: 'De of het',
    subtitle: 'Articles and adjectives',
    core: false,
    total: dehet.length,
    component: DeOfHet,
  },
  {
    id: 'nl.schrijven.voltooid',
    exam: 'schrijven',
    title: 'Gisteren gedaan',
    subtitle: 'Perfect tense',
    core: true,
    total: voltooid.length,
    component: GisterenGedaan,
  },
  {
    id: 'nl.schrijven.formulieren',
    exam: 'schrijven',
    title: 'Formulier invullen',
    subtitle: 'Exam task: a form',
    core: true,
    total: forms.length,
    component: FormulierInvullen,
  },
  {
    id: 'nl.schrijven.wijkkrant',
    exam: 'schrijven',
    title: 'Wijkkrant',
    subtitle: 'Exam task: a short text about yourself',
    core: true,
    total: wijkkrant.length,
    component: Wijkkrant,
  },
  {
    id: 'nl.schrijven.informeel',
    exam: 'schrijven',
    title: 'Informeel bericht',
    subtitle: 'Exam task: a message to a colleague or friend (je)',
    core: true,
    total: informeel.length,
    component: InformeelBericht,
  },
  {
    id: 'nl.schrijven.formeel',
    exam: 'schrijven',
    title: 'Formele e-mail',
    subtitle: 'Exam task: an e-mail to a teacher or manager (u)',
    core: true,
    total: formeel.length,
    component: FormeleEmail,
  },
  // Luisteren: following a spoken route, asked the way the exam asks it. Extra,
  // like the word games: a computer voice reading patterns is not the exam.
  {
    id: 'nl.luisteren.route',
    exam: 'luisteren',
    title: 'Route volgen',
    subtitle: 'Follow spoken directions: which way at each landmark',
    core: false,
    total: routes.length,
    component: RouteVolgen,
  },
  // Luisteren: one word game per theme, all on one component that reads its
  // theme from the id. Extra, not core: knowing the words by ear is not being
  // ready for the listening exam, so these never make Luisteren read "ready".
  ...THEMES.map((theme) => ({
    id: `${STORE_PREFIX}${theme.id}`,
    exam: 'luisteren' as const,
    title: theme.title,
    subtitle: theme.subtitle,
    core: false,
    total: wordsByTheme[theme.id].length,
    component: WoordenLuisteren,
  })),
  // KNM: one game per theme of the owner's book, all on one component that
  // reads its theme from the id. Core: the book is the chosen question source.
  // A theme whose pages are not typed in yet has no questions and no card.
  ...KNM_THEMES.filter((theme) => theme.questions.length > 0).map((theme) => ({
    id: `${KNM_PREFIX}${theme.id}`,
    exam: 'knm' as const,
    title: theme.title,
    subtitle: theme.subtitle,
    core: true,
    total: theme.questions.length,
    component: KnmQuiz,
  })),
  // Spreken: drilled by ear and out loud. The browser cannot grade
  // pronunciation, so the games say so and point to the DUO oefenexamens.
  {
    id: 'nl.spreken.patronen',
    exam: 'spreken',
    title: 'Patronen nazeggen',
    subtitle: 'Hear and repeat the safe answer patterns',
    core: true,
    total: sprekenPatronen.length,
    component: PatronenNazeggen,
  },
  {
    id: 'nl.spreken.examen',
    exam: 'spreken',
    title: 'Examen oefenen',
    subtitle: 'Exam-style questions with a timer and feedback on what you said',
    core: true,
    total: sprekenExamen.length,
    component: ExamenOefenen,
  },
]

export function gameSlug(id: string): string {
  return id.split('.').pop() ?? id
}
