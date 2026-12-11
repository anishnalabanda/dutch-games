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

  // A scene, then a question with a second part: "Vertel ook …"
  v('v-afval', 'ookvraag', 'Ik breng mijn afval op maandag weg. Wanneer brengt u uw afval weg? Vertel ook hoe u dat doet.', 'Ik breng mijn afval op zondag weg. Ik gooi het in de container naast mijn huis. Dat is makkelijk, want het is dichtbij.'),
  v('v-kookwat', 'ookvraag', 'Ik kook elke dag. Wat kookt u graag? Vertel ook hoe u dat maakt.', 'Ik kook graag curry met rijst. Ik maak het met kip en groente. Ik vind het lekker, want het is pittig.'),
  v('v-schoonmaken', 'ookvraag', 'Ik maak mijn huis op zaterdag schoon. Wanneer maakt u uw huis schoon? Vertel ook wat u dan doet.', 'Ik maak mijn huis op zaterdag schoon. Ik stofzuig en ik maak de keuken schoon. Dat is fijn, want dan is alles schoon.'),
  v('v-boodschapdag', 'ookvraag', 'Ik doe op vrijdag boodschappen. Wanneer doet u boodschappen? Vertel ook wat u koopt.', 'Ik doe op zaterdag boodschappen. Ik koop groente, rijst en melk. Ik ga lopend, want de supermarkt is dichtbij.'),
  v('v-huisarts', 'ookvraag', 'Ik moet morgen naar de dokter. Hoe vaak gaat u naar de dokter? Vertel ook hoe u een afspraak maakt.', 'Ik ga niet vaak naar de dokter. Ik bel de huisarts voor een afspraak. Dat gaat snel, want de huisarts is dichtbij.'),
  v('v-tandarts', 'ookvraag', 'Ik ga twee keer per jaar naar de tandarts. Hoe vaak gaat u naar de tandarts? Vertel ook wat de tandarts doet.', 'Ik ga een keer per jaar naar de tandarts. De tandarts kijkt naar mijn tanden. Dat is belangrijk, want ik wil gezonde tanden.'),
  v('v-kapper', 'ookvraag', 'Ik ga elke maand naar de kapper. Hoe vaak gaat u naar de kapper? Vertel ook wat de kapper doet.', 'Ik ga elke maand naar de kapper. De kapper knipt mijn haar kort. Dat vind ik fijn, want kort haar is makkelijk.'),
  v('v-burenhelpen', 'ookvraag', 'Mijn buurvrouw helpt mij vaak. Helpt u uw buren weleens? Vertel ook wat u doet.', 'Ja, ik help mijn buren soms. Ik neem een pakket voor ze aan. Dat vind ik fijn, want ze zijn aardig.'),
  v('v-online', 'ookvraag', 'Ik krijg vaak pakketjes. Koopt u weleens iets online? Vertel ook wat u koopt.', 'Ja, ik koop vaak iets online. Ik koop kleren en boeken. Dat is makkelijk, want het pakket komt thuis.'),
  v('v-gemeente', 'ookvraag', 'Ik moet morgen naar de gemeente. Wanneer bent u naar de gemeente gegaan? Vertel ook wat u daar gedaan hebt.', 'Ik ben vorig jaar naar de gemeente gegaan. Ik heb daar mijn nieuwe adres gegeven. Dat ging snel, want ik had een afspraak.'),
  v('v-verhuisd', 'ookvraag', 'Ik ben vorige maand verhuisd. Bent u weleens verhuisd? Vertel ook hoe dat ging.', 'Ja, ik ben twee jaar geleden verhuisd. Mijn vrienden hebben mij geholpen. Dat was fijn, want ik had veel dozen.'),
  v('v-feest', 'ookvraag', 'Ik geef zaterdag een feest. Wanneer geeft u een feest? Vertel ook wie er komen.', 'Ik geef een feest op mijn verjaardag. Mijn vrienden en collega\'s komen. Dat is gezellig, want we eten samen.'),
  v('v-uiteten', 'ookvraag', 'Ik ga vaak uit eten. Gaat u weleens uit eten? Vertel ook waar u dan eet.', 'Ja, ik ga soms uit eten. Ik eet graag in een Indiaas restaurant. Dat vind ik lekker, want het eten is pittig.'),
  v('v-welkesport', 'ookvraag', 'Ik speel voetbal. Welke sport doet u? Vertel ook waar u dat doet.', 'Ik speel tennis. Ik speel bij een tennisclub in de buurt. Dat is leuk, want ik speel met vrienden.'),
  v('v-ziek', 'ookvraag', 'Ik was vorige week ziek. Wat doet u als u ziek bent? Vertel ook wie u belt.', 'Ik blijf thuis in bed. Ik bel mijn manager. Dat moet, want mijn team moet het weten.'),
  v('v-thuiswerken', 'ookvraag', 'Ik werk soms thuis. Werkt u weleens thuis? Vertel ook hoe dat gaat.', 'Ja, ik werk twee dagen per week thuis. Ik werk dan met mijn laptop. Dat is fijn, want ik hoef niet te reizen.'),
  v('v-pauze', 'ookvraag', 'Ik eet vaak met mijn collega\'s. Wat doet u in de pauze? Vertel ook met wie.', 'Ik eet een broodje in de pauze. Ik eet met mijn collega\'s. Dat is gezellig, want we praten veel.'),
  v('v-treinbetalen', 'ookvraag', 'Ik reis veel met de trein. Hoe betaalt u in de trein? Vertel ook hoe u dat doet.', 'Ik betaal met mijn bankpas. Ik houd mijn pas bij het poortje. Dat is makkelijk, want ik heb geen kaartje nodig.'),
  v('v-regen', 'ookvraag', 'Het regent vandaag. Wat vindt u van het weer in Nederland? Vertel ook wat u doet bij regen.', 'Ik vind het weer hier vaak koud. Bij regen blijf ik graag thuis. Dat is fijn, want dan kook ik iets lekkers.'),
  v('v-kleren', 'ookvraag', 'Ik koop vaak kleren. Waar koopt u kleren? Vertel ook wat u graag draagt.', 'Ik koop kleren in de stad. Ik draag graag een spijkerbroek en een trui. Dat vind ik fijn, want het is makkelijk.'),
  v('v-was', 'ookvraag', 'Ik doe elke week de was. Wanneer doet u de was? Vertel ook hoe u dat doet.', 'Ik doe de was op zondag. Ik gebruik de wasmachine in mijn appartement. Dat is makkelijk, want ik hoef niet weg.'),
  v('v-bibliotheek', 'ookvraag', 'Ik ga vaak naar de bibliotheek. Gaat u weleens naar de bibliotheek? Vertel ook wat u leest.', 'Nee, ik ga niet vaak naar de bibliotheek. Ik lees boeken op mijn telefoon. Dat is makkelijk, want ik heb mijn telefoon altijd bij me.'),
  v('v-muziek', 'ookvraag', 'Ik luister graag naar muziek. Naar welke muziek luistert u? Vertel ook wanneer u luistert.', 'Ik luister graag naar Indiase muziek. Ik luister in de trein. Dat is fijn, want de reis duurt lang.'),
  v('v-feestvieren', 'ookvraag', 'Ik vier graag Kerst. Welk feest viert u? Vertel ook wat u dan doet.', 'Ik vier Diwali. Ik eet dan met familie en vrienden. Dat is gezellig, want we zijn samen.'),
  v('v-wandelen', 'ookvraag', 'Ik wandel vaak in het park. Waar wandelt u graag? Vertel ook met wie.', 'Ik wandel graag in het park. Ik wandel met een vriend. Dat is fijn, want het is rustig.'),
  // More two-part questions: the exam's usual shape (Vertel ook waarom / wanneer / wat / met wie)
  v('v-brood', 'ookwaarom', 'Waar koopt u meestal brood? Vertel ook waarom.', 'Ik koop mijn brood meestal bij de supermarkt. Dat is makkelijk, want de supermarkt is dichtbij. Het brood is daar ook goedkoop.'),
  v('v-apotheek', 'ookvraag', 'Gaat u weleens naar de apotheek? Vertel ook wanneer.', 'Ja, ik ga soms naar de apotheek. Ik ga als ik medicijnen nodig heb. Dat is makkelijk, want de apotheek is dichtbij.'),
  v('v-woonplek', 'ookwaarom', 'Woont u liever in de stad of in een dorp? Vertel ook waarom.', 'Ik woon liever in de stad. Dat vind ik fijn, want alles is dichtbij. Er is ook een station.'),
  v('v-reisliefst', 'ookwaarom', 'Hoe reist u het liefst? Vertel ook waarom.', 'Ik reis het liefst met de trein. Dat vind ik fijn, want ik kan dan lezen. De trein is ook snel.'),
  v('v-seizoen', 'ookwaarom', 'Welk seizoen vindt u het leukst? Vertel ook waarom.', 'Ik vind de zomer het leukst. Dat vind ik fijn, want het is dan warm. Ik kan dan ook buiten tennissen.'),
  v('v-eigeneten', 'ookwaarom', 'Kookt u vaak eten uit uw eigen land? Vertel ook waarom.', 'Ja, ik kook vaak Indiaas eten. Dat doe ik, want ik vind het heel lekker. Het is ook makkelijk voor mij.'),
  v('v-marktofsuper', 'ookwaarom', 'Doet u boodschappen op de markt of in de supermarkt? Vertel ook waarom.', 'Ik doe boodschappen in de supermarkt. Dat is makkelijk, want hij is elke dag open. De markt is alleen op zaterdag.'),
  v('v-lievelingseten', 'ookwaarom', 'Wat is uw lievelingseten? Vertel ook waarom.', 'Mijn lievelingseten is biryani. Dat vind ik lekker, want het is pittig. Mijn moeder maakt het ook vaak.'),
  v('v-nlleuk', 'ookwaarom', 'Wat vindt u leuk aan Nederland? Vertel ook waarom.', 'Ik vind fietsen in Nederland leuk. Dat is fijn, want alles is dichtbij. Het is ook gezond.'),
  v('v-nlmoeilijk', 'ookwaarom', 'Wat vindt u moeilijk in Nederland? Vertel ook waarom.', 'Ik vind het weer moeilijk. Dat is lastig, want het regent vaak. Het is ook vaak koud.'),
  v('v-hobby', 'ookwaarom', 'Wat is uw hobby? Vertel ook waarom u dat leuk vindt.', 'Mijn hobby is tennis. Ik vind het leuk, want ik speel met vrienden. Het is ook gezond.'),
  v('v-vroeglaat', 'ookwaarom', 'Staat u liever vroeg of laat op? Vertel ook waarom.', 'Ik sta liever vroeg op. Dat vind ik fijn, want dan heb ik veel tijd. Ik drink dan rustig koffie.'),
  v('v-kamer', 'ookwaarom', 'Welke kamer in uw huis vindt u het fijnst? Vertel ook waarom.', 'Ik vind de woonkamer het fijnst. Het is daar gezellig, want er is veel licht. Ik kijk daar ook tv.'),
  v('v-programma', 'ookwaarom', 'Naar welk programma kijkt u graag? Vertel ook waarom.', 'Ik kijk graag naar het nieuws. Dat vind ik belangrijk, want ik wil weten wat er gebeurt. Ik kijk ook graag films.'),
  v('v-winkelonline', 'ookwaarom', 'Koopt u liever in een winkel of online? Vertel ook waarom.', 'Ik koop liever online. Dat is makkelijk, want het pakket komt thuis. Het is ook vaak goedkoper.'),
  v('v-taalthuis', 'ookwaarom', 'Welke taal spreekt u thuis? Vertel ook waarom.', 'Ik spreek thuis Engels en een beetje Nederlands. Ik oefen Nederlands, want ik wil het goed leren. Het is soms nog moeilijk.'),
  v('v-cadeau', 'ookwaarom', 'Wat geeft u als cadeau op een verjaardag? Vertel ook waarom.', 'Ik geef vaak bloemen of een boek. Dat is fijn, want iedereen vindt dat leuk. Het is ook niet duur.'),
  v('v-huisdierwil', 'ookwaarom', 'Wilt u een huisdier? Vertel ook waarom.', 'Nee, ik wil geen huisdier. Dat is lastig, want ik werk veel. Mijn appartement is ook klein.'),
  v('v-fietsbus', 'ookwaarom', 'Gaat u met de fiets of met de bus naar de stad? Vertel ook waarom.', 'Ik ga met de fiets naar de stad. Dat vind ik fijn, want het is snel. Het is ook gratis.'),
  v('v-betalen', 'ookwaarom', 'Hoe betaalt u in de winkel? Vertel ook waarom.', 'Ik betaal meestal met mijn telefoon. Dat is makkelijk, want ik heb hem altijd bij me. Ik heb bijna nooit contant geld.'),
  v('v-ziekenhuis', 'ookwaarom', 'Bent u weleens in het ziekenhuis geweest? Vertel ook waarom.', 'Ja, ik ben vorig jaar in het ziekenhuis geweest. Ik was daar, want ik had pijn aan mijn knie. Het was snel weer goed.'),
  v('v-bericht', 'ookwaarom', 'Belt u liever of stuurt u liever een bericht? Vertel ook waarom.', 'Ik stuur liever een bericht. Dat is makkelijk, want het gaat snel. Met mijn familie bel ik wel.'),
  v('v-vrijwilliger', 'ookwaarom', 'Doet u vrijwilligerswerk? Vertel ook waarom.', 'Nee, ik doe geen vrijwilligerswerk. Dat lukt nu niet, want ik werk veel. Ik wil het later wel doen.'),
  v('v-uitgeven', 'ookwaarom', 'Waar geeft u veel geld aan uit? Vertel ook waarom.', 'Ik geef veel geld uit aan huur. Dat is veel, want huizen zijn duur in Nederland. Eten is ook duur.'),
  v('v-koffiethee', 'ookwaarom', 'Drinkt u liever koffie of thee? Vertel ook waarom.', 'Ik drink liever koffie. Dat vind ik lekker, want het is sterk. Ik drink elke ochtend een kop.'),
  v('v-mooistad', 'ookwaarom', 'Welke stad in Nederland vindt u mooi? Vertel ook waarom.', 'Ik vind Amsterdam mooi. Het is mooi, want er zijn veel grachten. Er zijn ook veel musea.'),
  v('v-werkkleding', 'ookwaarom', 'Wat draagt u naar uw werk? Vertel ook waarom.', 'Ik draag een spijkerbroek en een trui. Dat is fijn, want het zit makkelijk. Op mijn werk is dat normaal.'),
  v('v-contactgemeente', 'ookwaarom', 'Hoe neemt u contact op met de gemeente? Vertel ook waarom.', 'Ik ga naar de website van de gemeente. Dat is makkelijk, want daar staat veel informatie. Soms bel ik ook.'),
  v('v-politie', 'ookwaarom', 'Heeft u weleens de politie gebeld? Vertel ook waarom.', 'Nee, ik heb nooit de politie gebeld. Dat was niet nodig, want er is niets gebeurd. Ik weet wel het nummer.'),
  v('v-sinterklaas', 'ookwaarom', 'Viert u Sinterklaas? Vertel ook waarom.', 'Nee, ik vier geen Sinterklaas. Dat doe ik niet, want het is geen feest uit mijn land. Ik vind het wel leuk om te zien.'),
  v('v-rijbewijs', 'ookwaarom', 'Heeft u een rijbewijs? Vertel ook waarom.', 'Nee, ik heb geen Nederlands rijbewijs. Ik heb het niet nodig, want ik ga met de trein. Een auto is ook duur.'),
  v('v-pauzevaak', 'ookvraag', 'Hoe vaak neemt u pauze op uw werk? Vertel ook wat u dan doet.', 'Ik neem twee keer per dag pauze. Ik drink dan koffie met een collega. Dat is goed, want ik zit veel achter de computer.'),
  v('v-markt', 'ookvraag', 'Gaat u weleens naar de markt? Vertel ook wat u daar koopt.', 'Ja, ik ga soms naar de markt. Ik koop daar groente en fruit. Dat is fijn, want het is vers.'),
  v('v-post', 'ookvraag', 'Hoe vaak krijgt u post? Vertel ook wat voor post.', 'Ik krijg bijna elke dag post. Ik krijg vaak brieven van de bank en de gemeente. Dat is niet leuk, want het zijn vaak rekeningen.'),
  v('v-sportschool', 'ookvraag', 'Gaat u weleens naar de sportschool? Vertel ook wat u daar doet.', 'Nee, ik ga niet naar de sportschool. Ik speel liever tennis met vrienden. Dat vind ik leuker, want het is samen.'),
  v('v-buurtfeest', 'ookvraag', 'Is er weleens een feest in uw straat? Vertel ook wat u dan doet.', 'Ja, er is elke zomer een buurtfeest. Ik eet en praat dan met mijn buren. Dat is gezellig, want ik leer mijn buren kennen.'),
  v('v-lawaai', 'ookvraag', 'Maken uw buren weleens lawaai? Vertel ook wat u dan doet.', 'Ja, mijn buren hebben soms een feest. Ik bel dan aan en vraag het rustig. Dat helpt, want ze zijn aardig.'),
  v('v-sleutel', 'ookvraag', 'Bent u weleens uw sleutel kwijt geweest? Vertel ook wat u toen deed.', 'Ja, ik was een keer mijn sleutel kwijt. Ik heb de huisbaas gebeld. Dat was fijn, want hij had een andere sleutel.'),
  v('v-kapot', 'ookvraag', 'Is er weleens iets kapot in uw huis? Vertel ook wat u dan doet.', 'Ja, soms is er iets kapot. Ik bel dan de huisbaas. Dat is makkelijk, want hij komt snel.'),
  v('v-verwarming', 'ookvraag', 'Wanneer zet u de verwarming aan? Vertel ook hoe warm.', 'Ik zet de verwarming in oktober aan. Ik zet hem op twintig graden. Dat is genoeg, want ik draag ook een trui.'),
  v('v-energie', 'ookvraag', 'Let u op uw energie thuis? Vertel ook hoe.', 'Ja, ik let op mijn energie. Ik doe het licht uit in een lege kamer. Dat is goed, want energie is duur.'),
  v('v-scheiden', 'ookvraag', 'Scheidt u uw afval? Vertel ook hoe u dat doet.', 'Ja, ik scheid mijn afval. Ik doe papier, glas en plastic apart. Dat is goed, want het is beter voor het milieu.'),
  v('v-vakantieland', 'ookvraag', 'Waar gaat u graag op vakantie? Vertel ook wat u daar doet.', 'Ik ga graag naar India op vakantie. Ik bezoek daar mijn familie. Dat is fijn, want ik zie ze niet vaak.'),
  v('v-mooiweer', 'ookvraag', 'Wat doet u als het mooi weer is? Vertel ook met wie.', 'Bij mooi weer ga ik naar buiten. Ik speel tennis met vrienden. Dat is leuk, want we praten ook veel.'),
  v('v-kou', 'ookvraag', 'Wat doet u als het koud is? Vertel ook wat u aantrekt.', 'Bij kou blijf ik vaak thuis. Ik trek een dikke jas en een sjaal aan. Dat is fijn, want dan heb ik het niet koud.'),
  v('v-bezoek', 'ookvraag', 'Krijgt u vaak bezoek? Vertel ook wat u dan doet.', 'Ja, ik krijg soms bezoek van vrienden. Ik kook dan iets lekkers voor ze. Dat is gezellig, want we eten samen.'),
  v('v-contact', 'ookvraag', 'Hoe houdt u contact met uw familie? Vertel ook hoe vaak.', 'Ik bel mijn familie met mijn telefoon. Ik bel ze elke week. Dat is fijn, want ik mis ze soms.'),
  v('v-vriendennl', 'ookvraag', 'Heeft u vrienden in Nederland? Vertel ook wat u samen doet.', 'Ja, ik heb een paar vrienden in Nederland. We spelen samen tennis. Dat is leuk, want we lachen veel.'),
  v('v-cursus', 'ookvraag', 'Volgt u een cursus? Vertel ook wat u leert.', 'Nee, ik volg geen cursus. Ik leer Nederlands met een app. Dat is makkelijk, want ik kan het overal doen.'),
  v('v-school', 'ookvraag', 'Hoe was school in uw land? Vertel ook wat u leerde.', 'Mijn school in India was groot. Ik had veel lessen in het Engels. Het was leuk, want ik had veel vrienden.'),
  v('v-eerstebaan', 'ookvraag', 'Wat was uw eerste baan? Vertel ook wat u deed.', 'Mijn eerste baan was in India. Ik heb websites gemaakt voor een bedrijf. Het was leuk, want ik heb veel geleerd.'),
  v('v-klaar', 'ookvraag', 'Hoe laat bent u klaar met werken? Vertel ook wat u daarna doet.', 'Ik ben om zes uur klaar met werken. Daarna kook ik eten. Dat is fijn, want ik kook graag.'),
  v('v-internet', 'ookvraag', 'Wat doet u op internet? Vertel ook hoe vaak.', 'Ik lees het nieuws op internet. Ik doe dat elke dag. Dat is handig, want het gaat snel.'),
  v('v-krant', 'ookvraag', 'Leest u weleens de krant? Vertel ook wat u leest.', 'Nee, ik lees geen papieren krant. Ik lees het nieuws op mijn telefoon. Dat is makkelijk, want ik heb hem altijd bij me.'),
  v('v-afzeggen', 'ookvraag', 'Moest u weleens een afspraak afzeggen? Vertel ook hoe u dat deed.', 'Ja, ik moest een keer een afspraak afzeggen. Ik heb de tandarts gebeld. Dat was goed, want ze hebben een nieuwe afspraak gemaakt.'),
  v('v-telaat', 'ookvraag', 'Bent u weleens te laat gekomen? Vertel ook wat u toen deed.', 'Ja, ik was een keer te laat voor mijn werk. Ik heb mijn manager een bericht gestuurd. Dat was belangrijk, want we hadden een vergadering.'),
  v('v-vertraging', 'ookvraag', 'Heeft uw trein weleens vertraging? Vertel ook wat u dan doet.', 'Ja, mijn trein heeft soms vertraging. Ik stuur dan een bericht naar mijn team. Dat is belangrijk, want ze wachten op mij.'),
  v('v-huishouden', 'ookvraag', 'Wie doet het huishouden bij u thuis? Vertel ook wat u doet.', 'Ik doe het huishouden zelf. Ik kook, ik was en ik maak schoon. Dat is niet moeilijk, want mijn appartement is klein.'),
  v('v-lunch', 'ookvraag', 'Wat eet u tussen de middag? Vertel ook waar.', 'Ik eet tussen de middag een broodje. Ik eet in de kantine van mijn werk. Dat is fijn, want het is goedkoop.'),
  v('v-bioscoop', 'ookvraag', 'Gaat u weleens naar de bioscoop? Vertel ook met wie.', 'Ja, ik ga soms naar de bioscoop. Ik ga met vrienden. Dat is leuk, want we eten ook popcorn.'),
  v('v-museum', 'ookvraag', 'Bent u weleens naar een museum geweest? Vertel ook wat u zag.', 'Ja, ik ben naar het Rijksmuseum geweest. Ik heb daar mooie schilderijen gezien. Dat was leuk, want het museum is groot.'),
  v('v-hoofdpijn', 'ookvraag', 'Wat doet u als u hoofdpijn heeft? Vertel ook wanneer u naar de dokter gaat.', 'Bij hoofdpijn neem ik een paracetamol. Na drie dagen ga ik naar de dokter. Dat is goed, want dan weet ik wat het is.'),
  v('v-gezondblijven', 'ookvraag', 'Wat doet u om gezond te blijven? Vertel ook hoe vaak.', 'Ik sport en ik eet veel groente. Ik speel twee keer per week tennis. Dat is goed, want ik zit veel op mijn werk.'),
  v('v-bed', 'ookvraag', 'Hoe laat gaat u naar bed? Vertel ook wat u daarvoor doet.', 'Ik ga om elf uur naar bed. Daarvoor lees ik een boek. Dat is fijn, want dan slaap ik goed.'),
  v('v-huisartsgevonden', 'ookvraag', 'Heeft u een huisarts in Nederland? Vertel ook hoe u die gevonden heeft.', 'Ja, ik heb een huisarts. Ik heb hem op internet gevonden. Dat was makkelijk, want hij zit dichtbij mijn huis.'),
  v('v-bus', 'ookvraag', 'Hoe vaak reist u met de bus? Vertel ook waarom.', 'Ik reis bijna nooit met de bus. Ik ga meestal met de trein of de fiets. Dat is fijn, want dat is sneller.'),
  v('v-gevlogen', 'ookvraag', 'Wanneer heeft u voor het laatst gevlogen? Vertel ook waarheen.', 'Ik heb vorig jaar gevlogen. Ik ben naar India gegaan. Dat was fijn, want ik heb mijn familie gezien.'),
  v('v-koningsdag', 'ookvraag', 'Wat doet u op Koningsdag? Vertel ook met wie.', 'Op Koningsdag ga ik naar de stad. Ik ga met vrienden naar de vrijmarkt. Dat is leuk, want het is heel gezellig.'),
  v('v-oudnieuw', 'ookvraag', 'Wat doet u met oud en nieuw? Vertel ook waar.', 'Met oud en nieuw eet ik oliebollen. Ik ben dan bij vrienden thuis. Dat is gezellig, want we kijken naar het vuurwerk.'),
  v('v-planten', 'ookvraag', 'Heeft u planten in huis? Vertel ook wie ze water geeft.', 'Ja, ik heb een paar planten. Ik geef ze zelf water. Dat is makkelijk, want ze hebben weinig water nodig.'),
  v('v-huisgevonden', 'ookvraag', 'Hoe heeft u uw huis gevonden? Vertel ook hoe lang dat duurde.', 'Ik heb mijn huis op internet gevonden. Het heeft twee maanden geduurd. Dat was lang, want er zijn weinig huizen.'),
  v('v-werkdag', 'ookvraag', 'Wat doet u op een gewone werkdag? Vertel ook hoe laat u begint.', 'Ik werk op een gewone werkdag met mijn laptop. Ik begin om negen uur. Dat is fijn, want ik hoef niet vroeg op.'),

  // More about your own days
  v('v-zondag', 'doen', 'Wat doe je op zondag?', 'Ik slaap lang op zondag. Ik bel ook mijn familie. Dat is fijn.'),
  v('v-ochtend', 'doen', 'Wat doe je in de ochtend?', 'Ik drink koffie in de ochtend. Ik lees ook het nieuws. Dat is fijn.'),
  v('v-telefoon', 'doen', 'Wat doe je met je telefoon?', 'Ik bel met mijn telefoon. Ik stuur ook berichten. Dat is handig.'),
  v('v-gisteravond', 'verleden', 'Wat heb je gisteravond gegeten?', 'Ik heb gisteravond curry gegeten. Daarna heb ik tv gekeken. Dat was lekker.'),
  v('v-laatstdokter', 'verleden', 'Wanneer ben je voor het laatst bij de dokter geweest?', 'Ik ben vorig jaar bij de dokter geweest. Daar heb ik een griepprik gekregen. Dat was snel.'),
  v('v-gekocht', 'verleden', 'Wat heb je laatst gekocht?', 'Ik heb een nieuwe jas gekocht. Daarna heb ik koffie gedronken. Dat was leuk.'),
  v('v-volgendjaar', 'toekomst', 'Wat ga je volgend jaar doen?', 'Ik ga volgend jaar mijn examen halen. Ik ga ook meer Nederlands praten. Dat vind ik belangrijk.'),
  v('v-kerst', 'toekomst', 'Wat ga je met Kerst doen?', 'Ik ga met Kerst naar vrienden. Daarna ga ik een paar dagen weg. Dat vind ik leuk.'),
  v('v-begin', 'hoe', 'Hoe laat begin je met werken?', 'Ik begin om negen uur. Dan drink ik eerst koffie.'),
  v('v-reistijd', 'hoe', 'Hoe lang reis je naar je werk?', 'Ik reis een half uur met de trein. Dat is niet lang.'),
  v('v-kookvaak', 'hoe', 'Hoe vaak kook je?', 'Ik kook vijf keer per week. Dan kook ik voor twee dagen.'),
  v('v-fiets', 'janee', 'Heb je een fiets?', 'Ja, ik heb een fiets. Ik fiets naar het station.'),
  v('v-club', 'janee', 'Ben je lid van een club?', 'Ja, ik ben lid van een tennisclub. Ik speel daar met vrienden.'),
  v('v-nleten', 'mening', 'Wat vind je van het Nederlandse eten?', 'Ik vind het Nederlandse eten niet zo lekker. Het is niet pittig.'),
  v('v-treinmening', 'mening', 'Wat vind je van de trein in Nederland?', 'Ik vind de trein goed. Hij is bijna altijd op tijd.'),
  v('v-waaromtrein', 'waarom', 'Waarom ga je met de trein naar je werk?', 'Ik ga met de trein, want dat is snel. Ik kan ook werken in de trein.'),
  v('v-collegas', 'vertel', 'Vertel iets over je collega\'s.', 'Ik heb veel collega\'s. Ze komen uit veel landen. Ik vind ze aardig.'),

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
