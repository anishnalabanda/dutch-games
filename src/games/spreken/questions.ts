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
  v('v-weekend', 'nu', 'Wat doe je in het weekend?', 'Ik speel in het weekend tennis. Ik ga ook naar de markt. Dat is leuk.'),
  v('v-vrijetijd', 'nu', 'Wat doe je in je vrije tijd?', 'Ik speel graag tennis. Ik kijk ook graag films. Dat is leuk.'),
  v('v-eten', 'nu', 'Wat eet je graag?', 'Ik eet graag curry met rijst. Ik eet ook graag pasta. Dat is lekker.'),
  v('v-drinken', 'nu', 'Wat drink je graag?', 'Ik drink graag koffie. Ik drink ook veel water. Dat is gezond.'),
  v('v-nawerk', 'nu', 'Wat doe je na je werk?', 'Ik speel na mijn werk tennis. Ik kook ook eten. Dat is fijn.'),
  v('v-verjaardag', 'nu', 'Wat doe je op je verjaardag?', 'Ik eet met mijn vrienden. Ik krijg ook cadeaus. Dat is gezellig.'),
  v('v-ontbijt', 'nu', 'Wat eet je bij het ontbijt?', 'Ik eet brood met kaas. Ik drink ook koffie. Dat is lekker.'),
  // What did you do?
  v('v-gisteren', 'verleden', 'Wat heb je gisteren gedaan?', 'Ik heb gisteren gewerkt. Daarna heb ik gekookt. Dat was leuk.'),
  v('v-vorigweekend', 'verleden', 'Wat heb je vorig weekend gedaan?', 'Ik heb mijn vrienden bezocht. Daarna heb ik met ze gegeten. Dat was gezellig.'),
  v('v-zaterdag', 'verleden', 'Waar ben je zaterdag geweest?', 'Ik ben naar de markt gegaan. Daarna heb ik thuis gekookt. Dat was leuk.'),
  v('v-vakantie', 'verleden', 'Waar ben je op vakantie geweest?', 'Ik ben naar India gegaan. Daarna heb ik mijn familie bezocht. Dat was fijn.'),
  // What are you going to do?
  v('v-morgen', 'toekomst', 'Wat ga je morgen doen?', 'Ik ga morgen werken. Daarna ga ik tennissen. Dat vind ik leuk.'),
  v('v-zomer', 'toekomst', 'Wat ga je deze zomer doen?', 'Ik ga deze zomer naar India. Daarna ga ik mijn familie bezoeken. Dat vind ik fijn.'),
  v('v-ditweekend', 'toekomst', 'Wat ga je dit weekend doen?', 'Ik ga dit weekend boodschappen doen. Daarna ga ik naar mijn vrienden. Dat vind ik gezellig.'),
  v('v-vanavond', 'toekomst', 'Wat ga je vanavond eten?', 'Ik ga vanavond curry koken. Daarna ga ik een film kijken. Dat vind ik fijn.'),
  // How, when, where, how often?
  v('v-werkreis', 'nu', 'Hoe ga je naar je werk?', 'Ik ga met de trein naar mijn werk. Ik lees ook mijn e-mail in de trein. Dat is handig.'),
  v('v-opstaan', 'nu', 'Hoe laat sta je op?', 'Ik sta om zeven uur op. Ik drink dan ook koffie. Dat is fijn.'),
  v('v-boodschappen', 'nu', 'Waar doe je boodschappen?', 'Ik doe boodschappen bij de supermarkt. Ik ga ook soms naar de markt. Dat is dichtbij.'),
  v('v-leren', 'nu', 'Hoe leer je Nederlands?', 'Ik leer Nederlands met een app. Ik oefen ook elke dag. Dat is goed.'),
  v('v-lang', 'nu', 'Hoe lang woon je al in Nederland?', 'Ik woon al een paar jaar in Nederland. Ik werk hier ook graag. Dat is fijn.'),
  v('v-sporten', 'nu', 'Hoe vaak sport je?', 'Ik speel twee keer per week tennis. Ik speel ook met vrienden. Dat is leuk.'),
  // Yes or no
  v('v-buren', 'nu', 'Ken je je buren?', 'Ja, ik ken mijn buren. Ik praat ook soms met ze. Dat is gezellig.'),
  v('v-huisdier', 'nu', 'Heb je een huisdier?', 'Nee, ik heb geen huisdier. Ik wil ook geen huisdier. Dat is te veel werk.'),
  v('v-werkleuk', 'nu', 'Vind je je werk leuk?', 'Ja, ik vind mijn werk leuk. Ik vind mijn collega\'s ook aardig. Dat is fijn.'),
  v('v-auto', 'nu', 'Heb je een auto?', 'Nee, ik heb geen auto. Ik ga ook graag met de trein. Dat is makkelijk.'),
  // What do you think?
  v('v-wijk', 'nu', 'Wat vind je van je wijk?', 'Ik vind mijn wijk mooi. Ik vind het ook rustig. Dat is fijn.'),
  v('v-moeilijk', 'nu', 'Wat vind je moeilijk aan Nederlands?', 'Ik vind luisteren moeilijk. Ik vind spreken ook moeilijk. Dat is lastig, want mensen praten snel.'),
  v('v-weer', 'nu', 'Wat voor weer vind je leuk?', 'Ik vind zon leuk. Ik vind warm weer ook fijn. Dat is lekker.'),
  // Why?
  v('v-nederlands', 'waarom', 'Waarom leer je Nederlands?', 'Ik leer Nederlands voor het examen. Dat is belangrijk, want ik woon hier. Ik wil ook met mijn buren praten.'),
  v('v-waaromnl', 'waarom', 'Waarom woon je in Nederland?', 'Ik woon in Nederland voor mijn werk. Dat is fijn, want mijn werk is leuk. Ik vind Nederland ook mooi.'),
  // Tell me about …
  v('v-familie', 'nu', 'Vertel iets over je familie.', 'Ik heb een broer en een zus in India. Ik bel ze ook elke week. Dat is fijn.'),
  v('v-huis', 'nu', 'Vertel iets over je huis.', 'Ik woon in een appartement. Ik woon ook dichtbij het station. Dat is handig.'),
  v('v-werk', 'nu', 'Vertel iets over je werk.', 'Ik werk als software engineer. Ik maak ook websites en apps. Dat is leuk.'),

  // A scene, then a question with a second part: "Vertel ook …"
  v('v-afval', 'ookvraag', 'Ik breng mijn afval op maandag weg. Wanneer brengt u uw afval weg? Vertel ook hoe u dat doet.', 'Ik breng mijn afval op zondag weg. Ik gooi het in de container naast mijn huis. Ik scheid ook het papier.'),
  v('v-kookwat', 'ookvraag', 'Ik kook elke dag. Wat kookt u graag? Vertel ook hoe u dat maakt.', 'Ik kook graag curry met rijst. Ik bak eerst kip en groente in een pan. Ik kook ook de rijst.'),
  v('v-schoonmaken', 'ookvraag', 'Ik maak mijn huis op zaterdag schoon. Wanneer maakt u uw huis schoon? Vertel ook wat u dan doet.', 'Ik maak mijn huis op zaterdag schoon. Ik stofzuig en ik maak de keuken schoon. Ik maak ook de badkamer schoon.'),
  v('v-boodschapdag', 'ookvraag', 'Ik doe op vrijdag boodschappen. Wanneer doet u boodschappen? Vertel ook wat u koopt.', 'Ik doe op zaterdag boodschappen. Ik koop groente, rijst en melk. Ik koop ook eten voor de hele week.'),
  v('v-huisarts', 'ookvraag', 'Ik moet morgen naar de dokter. Hoe vaak gaat u naar de dokter? Vertel ook hoe u een afspraak maakt.', 'Ik ga niet vaak naar de dokter. Ik bel de huisarts voor een afspraak. Ik maak ook soms een afspraak online.'),
  v('v-tandarts', 'ookvraag', 'Ik ga twee keer per jaar naar de tandarts. Hoe vaak gaat u naar de tandarts? Vertel ook wat de tandarts doet.', 'Ik ga een keer per jaar naar de tandarts. Ik laat mijn tanden controleren. Ik vind dat ook belangrijk.'),
  v('v-kapper', 'ookvraag', 'Ik ga elke maand naar de kapper. Hoe vaak gaat u naar de kapper? Vertel ook wat de kapper doet.', 'Ik ga elke maand naar de kapper. Ik laat mijn haar kort knippen. Ik vind kort haar ook makkelijk.'),
  v('v-burenhelpen', 'ookvraag', 'Mijn buurvrouw helpt mij vaak. Helpt u uw buren weleens? Vertel ook wat u doet.', 'Ja, ik help mijn buren soms. Ik neem een pakket voor ze aan. Ik geef ook water aan hun planten.'),
  v('v-online', 'ookvraag', 'Ik krijg vaak pakketjes. Koopt u weleens iets online? Vertel ook wat u koopt.', 'Ja, ik koop vaak iets online. Ik koop kleren en boeken. Ik koop ook soms een cadeau.'),
  v('v-gemeente', 'ookvraag', 'Ik moet morgen naar de gemeente. Wanneer bent u naar de gemeente gegaan? Vertel ook wat u daar gedaan hebt.', 'Ik ben vorig jaar naar de gemeente gegaan. Ik heb daar mijn nieuwe adres gegeven. Ik had ook een afspraak.'),
  v('v-verhuisd', 'ookvraag', 'Ik ben vorige maand verhuisd. Bent u weleens verhuisd? Vertel ook hoe dat ging.', 'Ja, ik ben twee jaar geleden verhuisd. Ik vond het makkelijk, want mijn vrienden hebben geholpen. Ik had ook veel dozen.'),
  v('v-feest', 'ookvraag', 'Ik geef zaterdag een feest. Wanneer geeft u een feest? Vertel ook wie er komen.', 'Ik geef een feest op mijn verjaardag. Ik nodig mijn vrienden en collega\'s uit. Ik kook ook voor ze.'),
  v('v-uiteten', 'ookvraag', 'Ik ga vaak uit eten. Gaat u weleens uit eten? Vertel ook waar u dan eet.', 'Ja, ik ga soms uit eten. Ik eet graag in een Indiaas restaurant. Ik eet daar ook graag curry.'),
  v('v-welkesport', 'ookvraag', 'Ik speel voetbal. Welke sport doet u? Vertel ook waar u dat doet.', 'Ik speel tennis. Ik speel bij een tennisclub in de buurt. Ik speel ook met vrienden.'),
  v('v-ziek', 'ookvraag', 'Ik was vorige week ziek. Wat doet u als u ziek bent? Vertel ook wie u belt.', 'Ik blijf thuis in bed. Ik bel mijn manager. Ik bel ook soms de huisarts.'),
  v('v-thuiswerken', 'ookvraag', 'Ik werk soms thuis. Werkt u weleens thuis? Vertel ook hoe dat gaat.', 'Ja, ik werk twee dagen per week thuis. Ik vind het fijn, want het is rustig thuis. Ik werk dan ook met mijn laptop.'),
  v('v-pauze', 'ookvraag', 'Ik eet vaak met mijn collega\'s. Wat doet u in de pauze? Vertel ook met wie.', 'Ik eet een broodje in de pauze. Ik eet met mijn collega\'s. Ik praat ook veel met ze.'),
  v('v-treinbetalen', 'ookvraag', 'Ik reis veel met de trein. Hoe betaalt u in de trein? Vertel ook hoe u dat doet.', 'Ik betaal met mijn bankpas. Ik houd mijn pas bij het poortje. Ik heb ook geen kaartje nodig.'),
  v('v-regen', 'ookvraag', 'Het regent vandaag. Wat vindt u van het weer in Nederland? Vertel ook wat u doet bij regen.', 'Ik vind het weer hier vaak koud. Ik blijf bij regen graag thuis. Ik kijk ook een film.'),
  v('v-kleren', 'ookvraag', 'Ik koop vaak kleren. Waar koopt u kleren? Vertel ook wat u graag draagt.', 'Ik koop kleren in de stad. Ik draag graag een spijkerbroek en een trui. Ik koop ook soms kleren online.'),
  v('v-was', 'ookvraag', 'Ik doe elke week de was. Wanneer doet u de was? Vertel ook hoe u dat doet.', 'Ik doe de was op zondag. Ik gebruik de wasmachine in mijn appartement. Ik hang de kleren ook zelf op.'),
  v('v-bibliotheek', 'ookvraag', 'Ik ga vaak naar de bibliotheek. Gaat u weleens naar de bibliotheek? Vertel ook wat u leest.', 'Nee, ik ga niet vaak naar de bibliotheek. Ik lees boeken op mijn telefoon. Ik lees ook graag over sport en reizen.'),
  v('v-muziek', 'ookvraag', 'Ik luister graag naar muziek. Naar welke muziek luistert u? Vertel ook wanneer u luistert.', 'Ik luister graag naar Indiase muziek. Ik luister elke ochtend in de trein. Ik luister ook bij het koken.'),
  v('v-feestvieren', 'ookvraag', 'Ik vier graag Kerst. Welk feest viert u? Vertel ook wat u dan doet.', 'Ik vier Diwali. Ik eet dan met familie en vrienden. Ik geef ook cadeaus.'),
  v('v-wandelen', 'ookvraag', 'Ik wandel vaak in het park. Waar wandelt u graag? Vertel ook met wie.', 'Ik wandel graag in het park. Ik wandel met een vriend. Ik vind het ook rustig.'),
  // More two-part questions: the exam's usual shape (Vertel ook waarom / wanneer / wat / met wie)
  v('v-brood', 'waarom', 'Waar koopt u meestal brood? Vertel ook waarom.', 'Ik koop mijn brood bij de supermarkt. Dat is makkelijk, want de supermarkt is dichtbij. Ik vind het brood daar ook lekker.'),
  v('v-apotheek', 'ookvraag', 'Gaat u weleens naar de apotheek? Vertel ook wanneer.', 'Ja, ik ga soms naar de apotheek. Ik ga als ik ziek ben. Ik haal daar ook medicijnen.'),
  v('v-woonplek', 'waarom', 'Woont u liever in de stad of in een dorp? Vertel ook waarom.', 'Ik woon liever in de stad. Dat is fijn, want alles is dichtbij. Ik woon ook graag bij het station.'),
  v('v-reisliefst', 'waarom', 'Hoe reist u het liefst? Vertel ook waarom.', 'Ik reis het liefst met de trein. Dat is fijn, want ik kan dan lezen. Ik vind de trein ook snel.'),
  v('v-seizoen', 'waarom', 'Welk seizoen vindt u het leukst? Vertel ook waarom.', 'Ik vind de zomer het leukst. Dat is fijn, want het is dan warm. Ik speel dan ook buiten tennis.'),
  v('v-eigeneten', 'waarom', 'Kookt u vaak eten uit uw eigen land? Vertel ook waarom.', 'Ja, ik kook vaak Indiaas eten. Dat is lekker, want het is pittig. Ik kook ook graag pasta.'),
  v('v-marktofsuper', 'waarom', 'Doet u boodschappen op de markt of in de supermarkt? Vertel ook waarom.', 'Ik doe boodschappen in de supermarkt. Dat is makkelijk, want hij is elke dag open. Ik koop ook groente en fruit op de markt.'),
  v('v-lievelingseten', 'waarom', 'Wat is uw lievelingseten? Vertel ook waarom.', 'Ik eet het liefst biryani. Dat is lekker, want het is pittig. Ik kook het ook zelf.'),
  v('v-nlleuk', 'waarom', 'Wat vindt u leuk aan Nederland? Vertel ook waarom.', 'Ik vind fietsen in Nederland leuk. Dat is fijn, want alles is dichtbij. Ik vind het ook gezond.'),
  v('v-nlmoeilijk', 'waarom', 'Wat vindt u moeilijk in Nederland? Vertel ook waarom.', 'Ik vind het weer moeilijk. Dat is lastig, want het regent vaak. Ik vind het ook vaak koud.'),
  v('v-hobby', 'waarom', 'Wat is uw hobby? Vertel ook waarom u dat leuk vindt.', 'Ik speel graag tennis. Dat is leuk, want ik speel met vrienden. Ik vind het ook gezond.'),
  v('v-vroeglaat', 'waarom', 'Staat u liever vroeg of laat op? Vertel ook waarom.', 'Ik sta liever vroeg op. Dat is fijn, want dan heb ik veel tijd. Ik drink dan ook rustig koffie.'),
  v('v-kamer', 'waarom', 'Welke kamer in uw huis vindt u het fijnst? Vertel ook waarom.', 'Ik vind de woonkamer het fijnst. Dat is gezellig, want er is veel licht. Ik kijk daar ook tv.'),
  v('v-programma', 'waarom', 'Naar welk programma kijkt u graag? Vertel ook waarom.', 'Ik kijk graag naar het nieuws. Dat is belangrijk, want ik wil weten wat er gebeurt. Ik kijk ook graag films.'),
  v('v-winkelonline', 'waarom', 'Koopt u liever in een winkel of online? Vertel ook waarom.', 'Ik koop liever online. Dat is makkelijk, want het pakket komt thuis. Ik vind het ook vaak goedkoper.'),
  v('v-taalthuis', 'waarom', 'Welke taal spreekt u thuis? Vertel ook waarom.', 'Ik spreek thuis Engels. Dat is makkelijk, want ik spreek het goed. Ik oefen ook Nederlands.'),
  v('v-cadeau', 'waarom', 'Wat geeft u als cadeau op een verjaardag? Vertel ook waarom.', 'Ik geef vaak bloemen of een boek. Dat is fijn, want iedereen vindt dat leuk. Ik vind het ook niet duur.'),
  v('v-huisdierwil', 'waarom', 'Wilt u een huisdier? Vertel ook waarom.', 'Nee, ik wil geen huisdier. Dat is lastig, want ik werk veel. Ik heb ook een klein appartement.'),
  v('v-fietsbus', 'waarom', 'Gaat u met de fiets of met de bus naar de stad? Vertel ook waarom.', 'Ik ga met de fiets naar de stad. Dat is fijn, want het is snel. Ik vind het ook gezond.'),
  v('v-betalen', 'waarom', 'Hoe betaalt u in de winkel? Vertel ook waarom.', 'Ik betaal meestal met mijn telefoon. Dat is makkelijk, want ik heb hem altijd bij me. Ik heb ook bijna nooit contant geld.'),
  v('v-ziekenhuis', 'waarom', 'Bent u weleens in het ziekenhuis geweest? Vertel ook waarom.', 'Ja, ik ben vorig jaar in het ziekenhuis geweest. Dat was nodig, want ik had pijn aan mijn knie. Ik was ook snel weer beter.'),
  v('v-bericht', 'waarom', 'Belt u liever of stuurt u liever een bericht? Vertel ook waarom.', 'Ik stuur liever een bericht. Dat is makkelijk, want het gaat snel. Ik bel ook wel met mijn familie.'),
  v('v-vrijwilliger', 'waarom', 'Doet u vrijwilligerswerk? Vertel ook waarom.', 'Nee, ik doe geen vrijwilligerswerk. Dat is lastig, want ik werk veel. Ik wil het later ook wel doen.'),
  v('v-uitgeven', 'waarom', 'Waar geeft u veel geld aan uit? Vertel ook waarom.', 'Ik geef veel geld uit aan huur. Dat is veel, want huizen zijn duur in Nederland. Ik geef ook veel geld uit aan eten.'),
  v('v-koffiethee', 'waarom', 'Drinkt u liever koffie of thee? Vertel ook waarom.', 'Ik drink liever koffie. Dat is lekker, want het is sterk. Ik drink ook elke ochtend een kop.'),
  v('v-mooistad', 'waarom', 'Welke stad in Nederland vindt u mooi? Vertel ook waarom.', 'Ik vind Amsterdam mooi. Dat is leuk, want er zijn veel grachten. Ik vind de musea ook mooi.'),
  v('v-werkkleding', 'waarom', 'Wat draagt u naar uw werk? Vertel ook waarom.', 'Ik draag een spijkerbroek en een trui. Dat is fijn, want het zit makkelijk. Ik vind dat ook normaal op mijn werk.'),
  v('v-contactgemeente', 'waarom', 'Hoe neemt u contact op met de gemeente? Vertel ook waarom.', 'Ik ga naar de website van de gemeente. Dat is makkelijk, want daar staat veel informatie. Ik bel ook soms.'),
  v('v-politie', 'waarom', 'Heeft u weleens de politie gebeld? Vertel ook waarom.', 'Nee, ik heb nooit de politie gebeld. Dat was niet nodig, want er is niets gebeurd. Ik weet ook het nummer.'),
  v('v-sinterklaas', 'waarom', 'Viert u Sinterklaas? Vertel ook waarom.', 'Nee, ik vier geen Sinterklaas. Dat is normaal, want het is geen feest uit mijn land. Ik vind het ook leuk om te zien.'),
  v('v-rijbewijs', 'waarom', 'Heeft u een rijbewijs? Vertel ook waarom.', 'Ja, ik heb een rijbewijs. Dat is handig, want soms huur ik een auto. Ik ga ook vaak met de trein.'),
  v('v-pauzevaak', 'ookvraag', 'Hoe vaak neemt u pauze op uw werk? Vertel ook wat u dan doet.', 'Ik neem twee keer per dag pauze. Ik drink dan koffie met een collega. Ik loop ook even buiten.'),
  v('v-markt', 'ookvraag', 'Gaat u weleens naar de markt? Vertel ook wat u daar koopt.', 'Ja, ik ga soms naar de markt. Ik koop daar groente en fruit. Ik koop ook soms bloemen.'),
  v('v-post', 'ookvraag', 'Hoe vaak krijgt u post? Vertel ook wat voor post.', 'Ik krijg een paar keer per week post. Ik krijg vaak brieven van de bank en de gemeente. Ik krijg ook soms pakketjes.'),
  v('v-sportschool', 'ookvraag', 'Gaat u weleens naar de sportschool? Vertel ook wat u daar doet.', 'Nee, ik ga niet naar de sportschool. Ik speel liever tennis met vrienden. Ik vind dat ook leuker.'),
  v('v-buurtfeest', 'ookvraag', 'Is er weleens een feest in uw straat? Vertel ook wat u dan doet.', 'Ja, ik ga elke zomer naar een buurtfeest. Ik eet en praat dan met mijn buren. Ik leer ook nieuwe buren kennen.'),
  v('v-lawaai', 'ookvraag', 'Maken uw buren weleens lawaai? Vertel ook wat u dan doet.', 'Ja, ik hoor soms lawaai van mijn buren. Ik bel dan aan en vraag het rustig. Ik blijf ook altijd vriendelijk.'),
  v('v-sleutel', 'ookvraag', 'Bent u weleens uw sleutel kwijt geweest? Vertel ook wat u toen deed.', 'Ja, ik was een keer mijn sleutel kwijt. Ik heb de huisbaas gebeld. Ik heb nu ook een sleutel bij een vriend.'),
  v('v-kapot', 'ookvraag', 'Is er weleens iets kapot in uw huis? Vertel ook wat u dan doet.', 'Ja, ik heb soms een probleem in huis. Ik bel dan de huisbaas. Ik stuur ook een foto.'),
  v('v-verwarming', 'ookvraag', 'Wanneer zet u de verwarming aan? Vertel ook hoe warm.', 'Ik zet de verwarming in oktober aan. Ik zet hem op twintig graden. Ik draag ook een trui.'),
  v('v-energie', 'ookvraag', 'Let u op uw energie thuis? Vertel ook hoe.', 'Ja, ik let op mijn energie. Ik doe het licht uit in een lege kamer. Ik zet ook de verwarming lager.'),
  v('v-scheiden', 'ookvraag', 'Scheidt u uw afval? Vertel ook hoe u dat doet.', 'Ja, ik scheid mijn afval. Ik doe papier, glas en plastic apart. Ik vind dat ook goed voor het milieu.'),
  v('v-vakantieland', 'ookvraag', 'Waar gaat u graag op vakantie? Vertel ook wat u daar doet.', 'Ik ga graag naar India op vakantie. Ik bezoek daar mijn familie. Ik eet daar ook lekker Indiaas eten.'),
  v('v-mooiweer', 'ookvraag', 'Wat doet u als het mooi weer is? Vertel ook met wie.', 'Ik speel tennis bij mooi weer. Ik speel met vrienden. Ik drink ook iets met ze.'),
  v('v-kou', 'ookvraag', 'Wat doet u als het koud is? Vertel ook wat u aantrekt.', 'Ik blijf vaak thuis als het koud is. Ik trek een dikke jas en een sjaal aan. Ik drink ook veel koffie.'),
  v('v-bezoek', 'ookvraag', 'Krijgt u vaak bezoek? Vertel ook wat u dan doet.', 'Ja, ik krijg soms bezoek van vrienden. Ik kook dan iets lekkers voor ze. Ik praat ook veel met ze.'),
  v('v-contact', 'ookvraag', 'Hoe houdt u contact met uw familie? Vertel ook hoe vaak.', 'Ik bel mijn familie met mijn telefoon. Ik bel ze elke week. Ik stuur ook berichten.'),
  v('v-vriendennl', 'ookvraag', 'Heeft u vrienden in Nederland? Vertel ook wat u samen doet.', 'Ja, ik heb een paar vrienden in Nederland. Ik speel tennis met ze. Ik eet ook soms met ze.'),
  v('v-cursus', 'ookvraag', 'Volgt u een cursus? Vertel ook wat u leert.', 'Ja, ik volg een MBA aan de universiteit. Ik leer over bedrijven en management. Ik leer ook Nederlands met een app.'),
  v('v-school', 'ookvraag', 'Hoe was school in uw land? Vertel ook wat u leerde.', 'Ik vond school in India leuk. Ik heb daar wiskunde en Engels geleerd. Ik had ook veel vrienden.'),
  v('v-eerstebaan', 'ookvraag', 'Wat was uw eerste baan? Vertel ook wat u deed.', 'Ik had mijn eerste baan in India. Ik heb websites gemaakt voor een bedrijf. Ik heb ook veel geleerd.'),
  v('v-klaar', 'ookvraag', 'Hoe laat bent u klaar met werken? Vertel ook wat u daarna doet.', 'Ik ben om zes uur klaar met werken. Ik kook dan eten. Ik speel ook soms tennis.'),
  v('v-internet', 'ookvraag', 'Wat doet u op internet? Vertel ook hoe vaak.', 'Ik lees het nieuws op internet. Ik doe dat elke dag. Ik kijk ook films.'),
  v('v-krant', 'ookvraag', 'Leest u weleens de krant? Vertel ook wat u leest.', 'Nee, ik lees geen papieren krant. Ik lees het nieuws op mijn telefoon. Ik lees ook over sport en politiek.'),
  v('v-afzeggen', 'ookvraag', 'Moest u weleens een afspraak afzeggen? Vertel ook hoe u dat deed.', 'Ja, ik moest een keer een afspraak afzeggen. Ik heb de tandarts gebeld. Ik heb ook een nieuwe afspraak gemaakt.'),
  v('v-telaat', 'ookvraag', 'Bent u weleens te laat gekomen? Vertel ook wat u toen deed.', 'Ja, ik was een keer te laat voor mijn werk. Ik heb mijn manager een bericht gestuurd. Ik heb ook sorry gezegd.'),
  v('v-vertraging', 'ookvraag', 'Heeft uw trein weleens vertraging? Vertel ook wat u dan doet.', 'Ja, ik heb soms vertraging met de trein. Ik stuur dan een bericht naar mijn team. Ik werk ook in de trein.'),
  v('v-huishouden', 'ookvraag', 'Wie doet het huishouden bij u thuis? Vertel ook wat u doet.', 'Ik doe het huishouden zelf. Ik kook, ik was en ik maak schoon. Ik vind dat ook niet moeilijk.'),
  v('v-lunch', 'ookvraag', 'Wat eet u tussen de middag? Vertel ook waar.', 'Ik eet tussen de middag een broodje. Ik eet in de kantine van mijn werk. Ik drink ook koffie.'),
  v('v-bioscoop', 'ookvraag', 'Gaat u weleens naar de bioscoop? Vertel ook met wie.', 'Ja, ik ga soms naar de bioscoop. Ik ga met vrienden. Ik eet ook popcorn.'),
  v('v-museum', 'ookvraag', 'Bent u weleens naar een museum geweest? Vertel ook wat u zag.', 'Ja, ik ben naar het Rijksmuseum geweest. Ik heb daar mooie schilderijen gezien. Ik wil ook nog een keer gaan.'),
  v('v-hoofdpijn', 'ookvraag', 'Wat doet u als u hoofdpijn heeft? Vertel ook wanneer u naar de dokter gaat.', 'Ik neem een paracetamol bij hoofdpijn. Ik ga na drie dagen naar de dokter. Ik drink ook veel water.'),
  v('v-gezondblijven', 'ookvraag', 'Wat doet u om gezond te blijven? Vertel ook hoe vaak.', 'Ik sport en ik eet veel groente. Ik speel twee keer per week tennis. Ik slaap ook genoeg.'),
  v('v-bed', 'ookvraag', 'Hoe laat gaat u naar bed? Vertel ook wat u daarvoor doet.', 'Ik ga om elf uur naar bed. Ik lees eerst een boek. Ik drink ook een kop thee.'),
  v('v-huisartsgevonden', 'ookvraag', 'Heeft u een huisarts in Nederland? Vertel ook hoe u die gevonden heeft.', 'Ja, ik heb een huisarts. Ik heb hem op internet gevonden. Ik vind hem ook aardig.'),
  v('v-bus', 'waarom', 'Hoe vaak reist u met de bus? Vertel ook waarom.', 'Ik reis bijna nooit met de bus. Dat is niet nodig, want de trein is sneller. Ik ga ook vaak met de fiets.'),
  v('v-gevlogen', 'ookvraag', 'Wanneer heeft u voor het laatst gevlogen? Vertel ook waarheen.', 'Ik heb vorig jaar gevlogen. Ik ben naar India gegaan. Ik heb ook mijn familie gezien.'),
  v('v-koningsdag', 'ookvraag', 'Wat doet u op Koningsdag? Vertel ook met wie.', 'Ik ga op Koningsdag naar de stad. Ik ga met vrienden naar de vrijmarkt. Ik draag ook iets oranje.'),
  v('v-oudnieuw', 'ookvraag', 'Wat doet u met oud en nieuw? Vertel ook waar.', 'Ik eet oliebollen met oud en nieuw. Ik ben dan bij vrienden thuis. Ik kijk ook naar het vuurwerk.'),
  v('v-planten', 'ookvraag', 'Heeft u planten in huis? Vertel ook wie ze water geeft.', 'Ja, ik heb een paar planten. Ik geef ze zelf water. Ik geef ze ook niet te veel water.'),
  v('v-huisgevonden', 'ookvraag', 'Hoe heeft u uw huis gevonden? Vertel ook hoe lang dat duurde.', 'Ik heb mijn huis op internet gevonden. Ik heb twee maanden gezocht. Ik vond het ook lang.'),
  v('v-werkdag', 'ookvraag', 'Wat doet u op een gewone werkdag? Vertel ook hoe laat u begint.', 'Ik maak software op een gewone werkdag. Ik begin om negen uur. Ik ben ook om zes uur klaar.'),

  // More about your own days
  v('v-zondag', 'nu', 'Wat doe je op zondag?', 'Ik slaap lang op zondag. Ik bel ook mijn familie. Dat is fijn.'),
  v('v-ochtend', 'nu', 'Wat doe je in de ochtend?', 'Ik drink koffie in de ochtend. Ik lees ook het nieuws. Dat is fijn.'),
  v('v-telefoon', 'nu', 'Wat doe je met je telefoon?', 'Ik bel met mijn telefoon. Ik stuur ook berichten. Dat is handig.'),
  v('v-gisteravond', 'verleden', 'Wat heb je gisteravond gegeten?', 'Ik heb gisteravond curry gegeten. Daarna heb ik een film gekeken. Dat was lekker.'),
  v('v-laatstdokter', 'verleden', 'Wanneer ben je voor het laatst bij de dokter geweest?', 'Ik ben vorig jaar bij de dokter geweest. Daarna heb ik medicijnen gehaald. Dat was snel.'),
  v('v-gekocht', 'verleden', 'Wat heb je laatst gekocht?', 'Ik heb een nieuwe jas gekocht. Daarna heb ik koffie gedronken. Dat was leuk.'),
  v('v-volgendjaar', 'toekomst', 'Wat ga je volgend jaar doen?', 'Ik ga volgend jaar mijn examen halen. Daarna ga ik meer Nederlands praten. Dat vind ik belangrijk.'),
  v('v-kerst', 'toekomst', 'Wat ga je met Kerst doen?', 'Ik ga met Kerst naar vrienden. Daarna ga ik een paar dagen weg. Dat vind ik leuk.'),
  v('v-begin', 'nu', 'Hoe laat begin je met werken?', 'Ik begin om negen uur. Ik drink ook eerst koffie. Dat is fijn.'),
  v('v-reistijd', 'nu', 'Hoe lang reis je naar je werk?', 'Ik reis een half uur met de trein. Ik lees ook in de trein. Dat is niet lang.'),
  v('v-kookvaak', 'nu', 'Hoe vaak kook je?', 'Ik kook vijf keer per week. Ik kook ook voor twee dagen. Dat is handig.'),
  v('v-fiets', 'nu', 'Heb je een fiets?', 'Ja, ik heb een fiets. Ik fiets ook naar het station. Dat is snel.'),
  v('v-club', 'nu', 'Ben je lid van een club?', 'Ja, ik ben lid van een tennisclub. Ik speel ook met vrienden. Dat is leuk.'),
  v('v-nleten', 'nu', 'Wat vind je van het Nederlandse eten?', 'Ik vind het Nederlandse eten lekker. Ik eet ook graag stamppot. Dat is lekker in de winter.'),
  v('v-treinmening', 'nu', 'Wat vind je van de trein in Nederland?', 'Ik vind de trein goed. Ik vind hem ook snel. Dat is fijn.'),
  v('v-waaromtrein', 'waarom', 'Waarom ga je met de trein naar je werk?', 'Ik ga met de trein naar mijn werk. Dat is fijn, want de trein is snel. Ik kan ook werken in de trein.'),
  v('v-collegas', 'nu', 'Vertel iets over je collega\'s.', 'Ik heb collega\'s uit veel landen. Ik vind ze ook aardig. Dat is leuk.'),

  // Part 2: one picture
  // What do you see?
  q('e-winkel', 'een', 'beschrijf', 'Kijk naar de foto. Wat ziet u?', 'Ik zie een man in de winkel. Hij koopt brood. Het is rustig.', [pic('🧑🛒', 'Een man in de winkel')]),
  q('e-dokter', 'een', 'beschrijf', 'Kijk naar de foto. Wat is er met de man?', 'Ik zie een man bij de dokter. Hij heeft hoofdpijn. Het is niet leuk.', [pic('🤒🩺', 'Een man bij de dokter')]),
  q('e-station', 'een', 'beschrijf', 'Kijk naar de foto. Wat ziet u?', 'Ik zie een station. Er zijn veel mensen. Het is druk.', [pic('🚉👥', 'Een druk station')]),
  q('e-weer', 'een', 'beschrijf', 'Kijk naar de foto. Hoe is het weer?', 'Ik zie een vrouw met een paraplu. Ze loopt naar huis. Het is slecht weer.', [pic('🌧️☂️', 'Het regent. Een vrouw heeft een paraplu.')]),
  q('e-park', 'een', 'beschrijf', 'Kijk naar de foto. Wat doen de mensen?', 'Ik zie een familie in het park. Ze eten samen. Het is mooi weer.', [pic('🌳🧺👨‍👩‍👧', 'Een familie in het park')]),
  // What do you say?
  q('e-bakker', 'een', 'zeggen', 'U bent in de bakkerij. Wat zegt u?', 'Goedendag. Ik wil graag een brood. Hoeveel kost dat?', [pic('🧑‍🍳🥖', 'Een man in de bakkerij')]),
  q('e-laat', 'een', 'zeggen', 'U komt te laat op uw werk. Wat zegt u tegen uw chef?', 'Sorry. Ik ben te laat. Ik had vertraging met de trein.', [pic('⏰🏢', 'Een vrouw komt te laat op haar werk')]),
  q('e-buurman', 'een', 'zeggen', 'Het is laat. Uw buurman maakt veel lawaai. Wat zegt u?', 'Sorry. Ik wil graag slapen. Kunt u de muziek zachter zetten?', [pic('🔊🏠', 'De buurman maakt veel lawaai')]),
  q('e-gemeente', 'een', 'zeggen', 'U bent bij de gemeente. U wilt een nieuw paspoort. Wat zegt u?', 'Goedendag. Ik wil graag een nieuw paspoort. Kunt u mij helpen?', [pic('🏛️📄', 'Een balie bij de gemeente')]),
  q('e-school', 'een', 'zeggen', 'Uw kind is ziek. U belt de school. Wat zegt u?', 'Goedendag. Ik bel voor mijn zoon. Ik houd hem vandaag thuis, want hij is ziek.', [pic('🤒🧒📞', 'Een ziek kind. U belt de school.')]),
  q('e-weg', 'een', 'zeggen', 'U bent op straat. U zoekt het station. Wat zegt u?', 'Pardon. Ik zoek het station. Kunt u mij helpen?', [pic('🧭🚉', 'Een vrouw zoekt de weg')]),
  q('e-melk', 'een', 'zeggen', 'U zoekt melk in de supermarkt. Wat zegt u tegen de medewerker?', 'Pardon. Ik zoek melk. Kunt u mij helpen?', [pic('🥛🛒', 'Een medewerker in de supermarkt')]),
  // What do you do?
  q('e-regen', 'een', 'reageren', 'Het regent hard. Wat doet u vandaag?', 'Ik blijf thuis. Ik kijk een film.', [pic('🌧️🏠', 'Het regent hard')]),
  q('e-sleutel', 'een', 'reageren', 'U bent uw sleutel kwijt. Wat doet u?', 'Ik bel de huisbaas. Hij heeft een sleutel.', [pic('🔑❓', 'De sleutel is weg')]),

  // Part 3: two pictures, choose one and say why
  q('t-reizen', 'twee', 'kiezen', 'Hoe gaat u liever naar uw werk? Waarom?', 'Ik kies de trein, want dat is makkelijk. Het is ook snel.', [pic('🚆', 'De trein'), pic('🚲', 'De fiets')]),
  q('t-avond', 'twee', 'kiezen', 'Wat doet u liever op zaterdagavond? Waarom?', 'Ik kies de film thuis, want dat is rustig. De bioscoop is te duur.', [pic('🎬🍿', 'Naar de bioscoop'), pic('🛋️📺', 'Een film thuis')]),
  q('t-eten', 'twee', 'kiezen', 'Wat doet u liever: zelf koken of eten bestellen? Waarom?', 'Ik kies koken, want ik kook graag. Het is ook goedkoper.', [pic('🍳', 'Zelf koken'), pic('🍕🛵', 'Eten bestellen')]),
  q('t-winkel', 'twee', 'kiezen', 'Waar doet u liever boodschappen? Waarom?', 'Ik kies de markt, want het eten is vers. Het is ook gezellig.', [pic('🥕🧺', 'De markt'), pic('🛒', 'De supermarkt')]),
  q('t-vakantie', 'twee', 'kiezen', 'Waar gaat u liever op vakantie? Waarom?', 'Ik kies het strand, want ik zwem graag. Het is ook warm.', [pic('🏖️', 'Op vakantie naar het strand'), pic('🏔️', 'Op vakantie naar de bergen')]),
  q('t-sport', 'twee', 'kiezen', 'Waar sport u liever? Waarom?', 'Ik kies het park, want dat is gratis. Het is ook lekker buiten.', [pic('🏃🌳', 'Hardlopen in het park'), pic('🏋️', 'Naar de sportschool')]),
  q('t-wonen', 'twee', 'kiezen', 'Waar woont u liever? Waarom?', 'Ik kies de stad, want dat is gezellig. Een dorp is te rustig.', [pic('🏙️', 'Wonen in de stad'), pic('🌳🏡', 'Wonen in een dorp')]),
  q('t-tv', 'twee', 'kiezen', 'Wat doet u liever: sporten of tv kijken? Waarom?', 'Ik kies sporten, want dat is gezond. Tv kijken is te saai.', [pic('🏃', 'Sporten'), pic('📺', 'Tv kijken')]),
  q('t-drinken', 'twee', 'kiezen', 'Wat drinkt u liever: koffie of thee? Waarom?', 'Ik kies koffie, want dat is lekker. Het is ook sterk.', [pic('☕', 'Koffie'), pic('🍵', 'Thee')]),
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
