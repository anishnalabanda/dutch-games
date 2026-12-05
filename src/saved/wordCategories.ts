import type { CategoryId } from './categories'

/**
 * The ready-made category of every glossary word that is not a verb (verbs go
 * to Verbs by their `verb` flag). A word added to a glossary needs a line here:
 * `npm run check:content` lists any that are missing. Sorted by Claude from the
 * gloss, so a word may sit in a debatable place: the sidebar lets it be moved.
 */
const BY_CATEGORY: Record<Exclude<CategoryId, 'verbs'>, string> = {
  adjectives: `
    aangenaam aangepaste aangrenzend aanvullende aanwezig aardig aardige actief acute afgelopen
    afhankelijk afwezig alfabetische algemeen algemene alleenstaand alleenstaande allergisch anoniem
    aparte arbeidsongeschikt automatisch autovrije bacteriële bang basis begane bekend bekende
    belangrijk belangrijke belangrijker belangrijkste beleefd bepaalde bereikbaar beroemde
    beschikbare best beter betrokken bewolkt bewust bezorgd bijtende bijzondere blauw blauwe blij
    blije boos bovenste bruin bruine bruto buitenschoolse burgerlijke centraal ceremoniële chemisch
    christelijk chronische collectieve creatieve dagelijks dappere dicht dichtbevolkt dichtst dik
    dommer donker donkerder dood droog druk duidelijk duitse duizelig duur duurder duurzaam duurzame
    economisch eenzaam eenzame eerlijk elektrische energiezuinig enkele erge ernstig ernstige
    europees europese eventuele extra favoriete fijn fijne financiële fit fitter fixus flexibel
    fossiele gebroken gebruikelijk gebruikte geel geestelijke gehandicapt geheim geheime
    gekwalificeerd geldig gele gelijk gelijke gelukkig gemeentelijke gepaste gereguleerd geschikt
    gesloten gevaarlijk gevaarlijke gevallen gewond gewone gezamenlijk gezamenlijke gezellig gezond
    gezonde gezonder geïnteresseerd glad glazen goed goede goedkoop goedkoopst goedkoopste goedkope
    goedkoper golvende gouden goudse gratis grijs grijze groen groene grof groot grootste grote
    groter grotere hard harde harder hartelijk hele hindoestaanse hoge hoger hogere homoseksueel
    hoofdverantwoordelijk hoog hoogste horizontale huidige huishoudelijk huishoudelijke huwelijkse
    illegaal impulsief indiase innovatieve interessant internationaal jaarlijkse jammer jong jonge
    jonger juiste juridisch juridische kale kapot kapotte klaar klein kleine kleiner kleinere knus
    komende kort korte korter koud koude kwijt laag laatste lager lagere landelijke lang langdurig
    langdurige lange langer lastig late lawaaierig leeg leerplichtig legaal lege lek lekke lekker
    lekkere leuk leukste levensbeschouwelijke lichamelijk licht lichte lichter lief lokale lopend
    losse maandelijkse maatschappelijk maatschappelijke makkelijk makkelijke maximale medische
    middelbare mis misselijk moe moeilijk moeilijke mogelijk mogelijke mooi mooie mooist mooiste
    naamloos nat nationale nauwkeurig netto neutraal nieuw nieuwe nodig normaal normale officieel
    officiële olympische onaardig onafhankelijk onbepaalde oneerlijk ongevaarlijke ongevraagd
    onroerende ontvlambaar onverschillig open openbaar openbare oprechte oranje origineel oud oude
    oudere parlementaire particuliere passief pedagogisch persoonlijke politieke praktijkgerichte
    praktische prenatale prima provinciale psychische rechtsprekende religieuze rijke rode rood ruim
    rustig rustige schoon slecht slechte sneller snelst sociaal sociale speciaal speciale
    spoedeisende spoedig standaard stil strafbare streng strikte succesvol tachtigjarige
    teleurgesteld tijdelijk traag transparant trouw typisch uitvoerende universitair up-to-date
    vaste vastgestelde veelvoorkomende veilig veilige ver verantwoordelijk verbaal verboden
    verbonden verdiende verdrietig verenigde vergelijkbaar vergrijzende verhinderd verkeerd
    verkeerde verkouden verplicht verre verschillend verschillende vervelend vervuild verzekerd vies
    vloeibaar vol voldoende volgend volle voorbereidend voortgezet vorig vreemd vriendelijk
    vriendelijke vrij vrijblijvend vrije vrijstaand vrijwillige vroeg vroege vroegere warm
    waterbouwkundig werkloos wetenschappelijk wetgevende wilde willekeurige wit witte zacht zachter
    zakelijke zeker zelfstandig zenuwachtig zichtbaar ziek zieke zilver zonnig zuidelijke zwaar
    zwaarder zwanger zware zwart zwarte`,
  adverbs: `
    af al alleen allerlei als altijd alvast anders apart bijna bijvoorbeeld binnenkort boven buiten
    daar daaraan daardoor daarna daarom daaromheen daarover daarvoor dan deels dichtbij dichterbij
    dichtstbij direct doorgaans dus echt echter eens eerder eerst eigenlijk en eraan erachter erg
    erna erover eruit ervan ervoor even fulltime geleden gemiddeld gewoon graag haast heel heen
    helaas helemaal hier hierbij hiernaast hieronder hiervandaan inderdaad juist langzaam liefst
    liever maar maximaal mee meestal meteen misschien naartoe nadat natuurlijk nergens net niet nog
    nooit nou nu of omdat omgaande omhoog omlaag omver onderweg ongeveer ooit ook opnieuw overal
    overeind pas plus precies rechtstreeks samen snel soms steeds straks te tegelijkertijd tegemoet
    terecht terug terwijl tevoren thuis toch toe toen totdat trouwens vaak vaker vandaan vanzelf
    vast verder verderop vlak vlakbij vooral voorbij voordat voorin waarbij waardoor waarin waarop
    waarschijnlijk want weer wel zo zoals zowel`,
  pronouns: `
    alle allebei allemaal alles ander andere anderen andermans beide dat de der deze dezelfde die
    diegene dit een eigen elk elkaar elkaars elke er ergens geen haar hem hen het hetzelfde hij hun
    iedere iedereen iemand iets ik je jezelf jij jijzelf jou jouw jullie me mezelf mij mijn niemand
    niets niks ons onze sommige u uw uzelf we wij ze zelf zich zichzelf zij zo'n`,
  prepositions: `
    aan achter bij binnen door in inclusief langs met na naar naast om onder ongeacht op over per
    rond rondom sinds tegen tegenover ten tijdens tot tussen uit van vanaf vanuit vanwege via
    volgens voor vóór zonder`,
  questions: `
    hoe hoelang hoeveel hoezo waar waarheen waarmee waarom waarover waarvoor wanneer wat welk welke
    wie`,
  numbers: `
    aantal acht achtenveertig achthonderd achttien anderhalf beetje cent deel derde dertien dertig
    drie driehonderd drieënvijftig duizend e eenentwintig eenenveertig eerste elf evenveel eén
    gedeelte genoeg gewicht graden half halve helft honderd hoogte kilo kilometer km kwart m meer
    meerdere meest meeste meter minder minimaal minimumaantal minste minstens negen negenendertig
    negenennegentig negenentachtig negenenzestig negentien negentienzevenentachtig
    negentienzevenenzeventig negentig nul numerus nummer paar pond procent ste stuk stukje tachtig
    tien totaal totale twaalf twee tweede tweehonderdvijftig twintig veel veertien veertig vele
    verdeling vier vierentachtig vierentwintig vierhonderd vijf vijfendertig vijfennegentig
    vijfentwintig vijfentwintigste vijfenveertig vijftien vijftig weinig zes zesennegentig zestien
    zestig zeven zevenentwintig zevenenzeventig zeventien zeventig zoveel één`,
  time: `
    aanvang agenda april augustus avond avonds dag dagen datum december dinsdag dinsdagavond
    dinsdagochtend donderdag doordeweeks eergisteren eeuw einddatum februari feestdag gisteravond
    gisteren herfst jaar januari jaren juli juni keer keren kwartaal kwartier later leeftijd lente
    lievelingsseizoen maand maandag maandagavond maandagochtend maanden maart mei middag middags
    minuten moment morgen morgenavond morgenmiddag morgenochtend nacht nachts november ochtend
    ochtends oktober openingstijden oudejaarsdag overdag overmorgen pauze s seizoen september
    termijn tijd tijden toekomst uren uur uurtje vakanties vanavond vandaag vanmiddag vanmorgen
    vannacht vanochtend volgende vorige vrijdag vrijdagavond vrijdagmiddag vrijdagochtend vroeger
    week weekend weken werkdagen winter woensdag woensdagavond woensdagmiddag zaterdag zaterdagavond
    zaterdagmiddag zaterdagochtend zomer zondag zondagavond zondagochtend`,
  people: `
    aanwezigen asielzoekers baby baby's broer broers buitenlanders buren burgers buur buurjongen
    buurman buurmeisje buurvrouw christenen cliënt criticus dochter dochters doden duitsers familie
    filosoof gasten geboorte gepensioneerden geslacht gezin gezinnen heer homoseksuelen immigrant
    immigranten inwoners jeugd jongen jongens jongeren journalisten kind kinderen klaar-overs
    kleuters leden leider leiders mama man meisje meisjes meneer mensen mevrouw moeder nederlander
    nederlanders nieuwkomers oma onbekende opa ouder ouderen ouders personen persoon pestkoppen
    peuters raadslieden relaties rijken scheiding slachtoffer vader volwassenen vriend vrienden
    vriendin vrouw vrouwen werkenden werkzoekenden zoon zus`,
  health: `
    abortus aids alarmnummer allergie ambulance apotheek apotheker arm arts artsen basisverzekering
    bedrijfsarts been behandeling benen beperking besnijdenis bevalling bevallingen bewegen
    bijsluiter bloed bloeddruk bloedonderzoek bloedtest borstvoeding botox bril buik buikpijn
    chromosoomafwijkingen complicatie condoom consultatiebureau declaratie declaratieformulier
    depressie diabetes diagnose dierenarts dierenkliniek dokter doorverwijzing dtp-prik echo ehbo
    foliumzuur fysiotherapeut fysiotherapie gebit gebitsproblemen geboortes gewrichtsklachten
    gezondheid gezondheidsproblemen gezondheidszorg ggd ggz griep griepprik groeiboekje groeicurve
    groeilijn gynaecoloog hand handen hepatitis hoest hoestdrank honger hoofd hoofdpijn huid
    huisarts huisartsenpost huisartsenpraktijk indicatie indicatiestelling infectie keel keelpijn
    keizersnede kies kiespijn kinderarts kinkhoest klachten knie koorts koortsprik kraamhulp
    kraamzorg laboratoriumonderzoek lactatiekundige last levensverwachting maag mantelzorg
    mantelzorger medicijn medicijnen nipt-test ogen onderzoek ongelukken oogarts oogziekten operatie
    opname oren overgewicht patiënt patiëntenpas pijn pijnstiller pil pillen polikliniek ponsplaatje
    praktijk preventie prik prikken psychiater psycholoog psychotherapeut recept recepten rug
    röntgenonderzoek seks slaap slaapje slapengaan soa specialist spier spiraaltje spoed spoedhulp
    spreekuur stress tandarts tandartsbehandelingen tandartsbezoek tandartsenpraktijk
    tandartsverzekering tandpijn therapie thuiszorg tukje uitslag vaccinatie vaccinaties verkoudheid
    verloskundige verpleegadres verpleeghuis verpleegkunde verpleegkundige verpleegster verwijsbrief
    verwijzing verzekering verzorgingshuis vitamine vliezen voet wachtkamer wang wekenecho wekenprik
    welzijn wijkverpleegkundige wond ziekenhuis ziekte ziektekosten ziektes zorg zorgen zorgkosten
    zorgstelsel zorgtoeslag zorgverzekeraar zorgverzekering zwangerschap zwangerschapsdiabetes
    zwangerschapskleding zwangerschapsvergiftiging`,
  home: `
    aansluiting achterstandswijken adres afval afvalcontainer afvalkalender afvalstoffenheffing
    afvoer ammonia anti-kraak apparaat appartement bad badkamer balkon bed benedenwoning berging
    bewoner bewoners bezichtiging bloemen bod boomhut bovenburen brandstoffen brandveiligheid
    brandverzekering brievenbus bronnen buizen buurt container dak dakkapel daltarief deksel deur
    deuren doorstromers douche dozen droger duurzaamheid eengezinswoning eigenaren elektriciteit
    elektriciteits elektriciteitsnet energie energiebedrijf energiekosten energielabel
    energiemaatschappij energierekening energiezuinigheid financiering flat fruitschillen gang gas
    gasfornuis gasmeters geluidsoverlast gereedschap gft gft-afval gft-bak gft-container glasbak
    gootsteen grofvuil hoofdkraan huis huisbaas huishouden huishoudens huisnummer huisvuil huizen
    huur huurbaas huurcontract huurder huurhuis huurkosten huurprijs huurtoeslag huurwoning
    huurwoningen hypotheek inboedel inboedelverzekering internetabonnement inzameling
    inzamelingsbakken kamer kamers kasten kca keuken kliko koelkast koffiezetapparaat kopjes
    kortsluiting kraan lamp lampen lawaai lekkage loodgieter makelaar meterkast meterstand meubels
    milieu moestuin moestuinen muur nieuwbouwhuis onderverhuur onroerendezaakbelasting ontstopper
    opstalverzekering opzegtermijn overbelasting overlast ozb pakket piek piektarief plafond planten
    post postcode prullenbakken raam radiator ramen renteaftrek reparatie reparatieformulier
    reparaties reparatieverzoek restafval rijtjeshuis riolering riool rioolheffing scheefwonen
    schoonmaak schoonmaakmiddelen schuur serviceflat servicekosten slaapkamer slaapkamers sleutel
    sleutels slot starters stekker stoel stoelen stopcontact storingsdienst stroom stroomstoring
    tafel tafels tegels theepot thermostaat tocht toilet trap tuin tuinafval tuinhek tussenwoning
    urgentieverklaring verbouwing verdieping verf verhuizers verhuizing verhuurder verhuurders
    verkoopakte verwarming verzekeringsmaatschappij villa vuil vuilnis vuilniszak vuilniszakken vve
    warmte warmtepomp wasmachine wc's wc-reiniger wijk wijkkrant woning woningbouwvereniging
    woningcorporatie woningen woningmarkt woningnood woningzoekende woongroep woonkamer woonkosten
    woonplaats woz-waarde zaakbelasting zolder zonlicht zonnepanelen`,
  work: `
    aanmaning acceptgiro administratie advertentie afdeling aftrekpost ambtenaar aow aow-uitgaven
    aow-uitkering arbeidsconflict arbeidsmarkt arbeidsongeschiktheidsverzekering arbeidsovereenkomst
    arbeidsvoorwaarden arbeidswensen arbo-formulier arbodienst arbowet assistente avonddienst baan
    baas banen banken bankpasje bankrekeningnummer bedrijf bedrijfskleding bedrijfskosten bedrijven
    belasting belastingaangifte belastingbedrag belastingen belastingformulier belastingkorting
    belastingontduiking beroep betaalrekening betaling betalingsbewijs betalingsherinnering
    bevallingsverlof bijstand bijstandsuitkering biljetten bouw brutolonen brutosalaris caissière
    cao chef cheque collega collega's contract crowdfunding cv dienst directeur economie ervaring
    fabriek fabrieken fabriekswerk financiën functie functie-eisen functioneren
    functioneringsgesprek gastarbeiders geheimhouding geld geldbedrag gift handel hiërarchie
    industrie inkomen inkomsten inkomstenbelasting inkoop instructiebrief internetbankieren
    investeerders jaaropgave jaarrekening kantine kantoor kinderbijslag kinderopvangtoeslag
    koophandel kwalificaties leiding leidinggevende lening loon loondienst loonheffing
    loonheffingskorting loonstrookje machtiging magazijn manager marketingstrategie medewerker
    medewerkers minimumloon missie monteur munten nachtdienst nachtshift naheffingen nettosalaris
    notulist ondernemer ondernemers onderneming ondernemingsplan ondernemingsraad onkostenvergoeding
    ontslag oproepbasis or overleg overuren parttime pensioen pensioenbetalingen pensioenfonds
    pensioenleeftijd pensioenuitgaven personeel personeelsvereniging planning ploegendiensten premie
    premies presentatie proeftijd professional professionals programmeur re-integratiebedrijf
    referenties rekeningen rekeningnummer rente rookkamer rooster salaris salarisstrook saldo
    samenwerking schoonmaakwerk schoonmaker schuld schulden sector sollicitatie sollicitatiebrieven
    sollicitatieformulier sollicitatiegesprek strategieën subsidie taken terugbetaling toeslag
    toeslagen uitkering uitkeringen uitzendbureau vaardigheden vacature vacatures vakantiedagen
    vakantiegeld vakbond vakkenvuller vergadering vergaderkamer vergoeding vergoedingen verkoop
    verlof verslag verzekeraar verzekeringen vrijwilligers vrijwilligerswerk wajong werk werkbriefje
    werkdienst werker werkervaring werkgever werkgevers werkhervatting werkkleding werkloosheid
    werkloosheidsuitkering werknemer werknemers werkoverleg werktijden werkvloer wia winst
    winstverwachting ww ww-uitkering zaken zakgeld zelfstandigen ziekmelding ziekmeldingsformulier
    ziekteprotocol ziekteverzuim zwangerschapsverlof zzp'er`,
  school: `
    aantekeningen aardrijkskunde alfabet antwoord bachelor bacheloropleiding basisonderwijs
    basisscholen basisschool begeleider beurs bibliotheekpasje bladzijde boek brugklas cijfer
    cijfers cito-toets computercursus computerklas curriculum cursus diploma docent eindtoets engels
    examen fietscursus gastouderbureau geschiedenis groepen gym gymdocent gymles havo hbo hindi
    hoofdstuk huiswerk inburgering inburgeringscursus informatieavond juf kinderdagverblijf
    kinderopvang klas knutselmiddag leerling leerlingen leerplicht leerproblemen leraar les lesgeld
    lessen lestijden letter letters lokaal masteropleiding mbo mbo-niveau medecursist meester mentor
    minutengesprek muziekles muziekschool nederlands nederlandse niveau oefenexamen oefening
    onderwijs onderwijsinspectie opleiding opleidingen opleidingsinstituut oppas opvang ouderavond
    ouderbijdrage peuterspeelzaal prestatiebeurs rapport rapportavond rekenen rekentoets rijexamen
    rijschool roc scholen school schoolgids schooljaar schoolplanner schoolplein schoolreis
    schoolreisje schoolreisjes schooltas schrift sollicitatiecursus stage student studente studenten
    studentenreisproduct studie studiefinanciering studieleningen studielink studieportaal taal
    taalcafé taalcursus taalklas taalles taaltoets talen techniek test toelatingseisen toets
    trainingen universiteit vak vakken vervolgonderwijs vmbo voltijdopleiding vraag vwo werkwoord
    werkwoorden wiskunde woord woorden woordenboek zin zinnen`,
  government: `
    aangifte aangifteformulier aanmeldformulier aanmelding aanmerking aansprakelijkheidsverzekering
    aanvraag advocaat akte ambtsketens amendement antidiscriminatiebureau balie basisregistratie
    begroting bekeuring belastingdienst belastinginkomsten belastingtarief belastingzone besluit
    bestemmingsplannen bestuur bestuurders bestuurslagen bewindspersoon bezwaar blaastest boete
    boetes brand brandweer brp burgemeester burgemeesters burgerservicenummer burgerzaken ciz coa
    coalitie commissie consensus controle criminaliteit defensiebeleid democratie digid-code
    discriminatie document documenten duo eerwraak emancipatie enquête eu eu-landen eu-lidstaten
    feiten fietsdiefstal formulier formulieren fraude geboorteaangifte geboorteakte gegevens
    gelijkheid gemeente gemeentehuis gemeenten gemeenteraad gerechtshof geschillen gevangenis
    gevangenisstraffen geweld gezag grenscontroles grondwet homohuwelijk identiteit
    identiteitsbewijs identiteitskaart immigratie ind inschrijfformulier inschrijving instantie
    instanties instelling jeugdzorg jury justitie kabinet kadaster kiesdrempel kiesrecht kiezer
    legitimatiebewijs macht machten melding meldingsformulier meningsuiting milieubeleid minister
    minister-president ministerie ministerraad ministers ministersposten misdaad misdaden misdrijf
    mishandeling motie naleving nationaliteit naturalisatie naturalisatiedienst notaris ombudsman
    onafhankelijkheid ontheffing oordelen orde orgaan organisatie ouderdomswet overheid
    overheidsuitgaven overtreding papieren parkeervergunning parlement partij partijen pasfoto
    paspoort paspoortcontrole paspoorten persoonsgegevens persvrijheid politica politie politieagent
    politiebureau politiek premier privacy provinciebestuur publiekszaken raad raadsleden recht
    rechtbank rechtbanken rechten rechter rechters rechtsorgaan rechtsstaat rechtszaak rechtszaal
    rechtszaken referendum regering rekenkamer rijbewijs rijbewijzen rijksoverheid rijkswaterstaat
    samenleving secretaris-generaal slachtofferhulp solidariteit staatshoofd staatssecretaris stand
    state staten stemmen stemrecht straf strafrecht svb toekenning toestemming toezicht trias
    troonrede uittreksel unie uwv veiligheid verblijfsdocument verblijfsvergunning verdrag
    vergrijzing vergunning vergunningaanvraag verkiezing verkiezingen verklaring verkrachting
    verliesformulier verplichtingen vertrouwen verzekeringsbank vluchtelingenwerk volksstemming
    volksverzekering voorstel voorwaarden voorzitter vrijheid wantrouwen waterschap wegenbelasting
    wegenverkeerswet wet wetboek wethouder wetsvoorstellen wetten zetels`,
  history: `
    achterhuis afsluitdijk amerika armoede australië beelden beeldenstorm belgië bergen bevolking
    bevrijdingsdag bezetting bombardement bos buurlanden christendom compagnie concentratiekamp
    concentratiekampen culturen cultuur dagboek deltawerken denemarken dijk dijken dodenherdenking
    domtoren dorpen duinen duitsland elfstedentocht engeland europoort flevopolder frankrijk
    friesland geloof god godsdienst goud gracht grenzen groot-brittannië haven hemelvaart
    hemelvaartsdag hindoeïsme hoofdstad ierland ijsland indië indonesië islam italië joden kanaal
    kasteel katholieke kerstboom kerstmis kersttoespraak kerstvakantie koets kolonie koloniën koning
    koningin koningsdag koninklijk koninkrijk kunstbeweging kunstwerken landbouw landen landschap
    londen marokko middeleeuwen molens multiculturalisme naties navo nazi's nederland nederlanden
    noord-holland noordzee oliebollen ontdekkingsreiziger oorlog oostenrijk oostindische oprichters
    oprichting opstand overstroming overstromingen pasen piraat polder poldermodel polders polen
    prinsjesdag protestant protestanten provincie randstad religie rivier rusland schengengebied
    schilder schilderij schrijver slavernij sneeuwstorm spanje storm syrië turkije veeteelt verbond
    vlag voc volk volkslied vrede vulkanen waddenzee watersnoodramp wederopbouw wereld wereldoorlog
    wereldoorlogen wilhelmus woestijnen zee zeeheld zeeniveau zeevaarder zilvervloot zuid-holland
    zuiderzee zwijger`,
  places: `
    afslag afstand auto auto's autogordel automaat bankjes beneden benzine bibliotheek bioscoop
    bocht boerderij brug bruggen buitenland bus busbedrijf bushalte busje buurthuis camping centrum
    chauffeur conducteur damesfiets dienstregeling dierentuin dorp familiekamer fiets fietspad
    fietspaden file garage gebied gebouw halte hoek hotel hotelkamer ingang kaart kaartautomaten
    kaartje kaartjes kant kerk kerken kruispunt lift lijn linkerhand links linksaf locatie loket
    midden museum noorden ns omgeving omleiding oosten ov-chipkaart overkant oversteekplaats paleis
    park parkeergarage parkeerkaart parkeerplaats perron plaats plein plek postkantoor receptie
    rechtdoor rechterhand rechts rechtsaf reis reiskosten reisverzekering reizen reizigers
    reservering retour retourtje retourtjes richting rotonde route snelweg spoor spoorwegen
    sportcentrum sporthal station stoep stoplicht stoplichten storing straat strand straten
    tankstation taxi terras tram trein treinen uitgang verbinding verkeer verkeersbord vertraging
    vervoer vijver vliegen vliegtuig vliegveld vrachtwagen wa-verzekering wachtruimte waterweg
    waterwegen weg wegen werkzaamheden westen wijken zaal zalen zebrapad zone zuiden zwembad`,
  shopping: `
    aanbieding aankoop aardbeien abonnement alcohol appel appels appeltaart avondeten bakker
    bakkerij bankpas bedrag beschuit bestelling bon bonen boodschappen boterham braderie brie broek
    broeken brood buffet capuchon cheddar chinees contant curry drogist ei eieren eierkoeken
    etenswaren etiket euro factuur fruit garantie gehakt geldautomaat gerecht groente groentesoep
    ham ijsje ingrediënten italiaan jas jassen kaas kaneel kapper kassa kip kipfilets klant klanten
    klantenkaart klantenservice kleding kledingwinkel kleren koffie koopavond koopzondag koper kopje
    korting kortingen kortingskaart kraam krentenbollen kringloopwinkel kruiden lekkers levering
    lievelingseten lollies lunch maat markt marktprijs melk model muisjes munteenheid nootmuskaat
    noten olijven ontbijt overhemd pakketje paskamers patat patatje peper pinautomaat pincode pinpas
    pitten pizza portemonnee prijs prijzen product producten rekening restaurant rijst rommelmarkt
    salade schoenen slager snackbar specerijen spijkerbroek stroopwafel suiker supermarkt
    supermarkten taart tasje thee tomaten totaalbedrag trui uitverkocht uitverkoop verkoper
    verpakking vlees voeding voedselbank water webwinkel wijn wijnflessen wikkel winkel winkelketens
    winterjas zuinigheid`,
  social: `
    aanhef afsluiting afspraken app autorijden bedankje bedrijfsfeestjes begroeting bericht
    beterschap bezoek bezoekers bijeenkomst bijnaam brief briefje bruiloft buurtactiviteiten
    buurtfeest cadeau cadeautje café confrontaties contact contributie cricket deelneming directheid
    e-mail e-mailadres eenzaamheid etentje evenement evenementen excuses feest feestje film fitness
    foto's gecondoleerd gesprek gesprekje gevoelens gezelligheid gitaar groepsles groet groeten
    groetjes harte hobby hoop houding hulp informatiebijeenkomsten interactie internet jarig jarige
    journaal kijkwijzer klachtenformulier kledinginzamelingsactie komedie krantenartikelen
    levensstijl levensstijlen lid lidmaatschap liedjes liefs lievelingsplek loyaliteit mail marathon
    mening mop muziek muziekfestivals omgang online openheid optreden overtuiging piano plannen
    popmuziek praatje privé programma publicatie punctualiteit radio reactie respect ruzie schaatsen
    schilderijen serie spel spijt sport sportevenementen sportlessen sportschool succes telefonisch
    telefoon telefoonnummer televisie tennis tennisvereniging theater tip tolerantie tv uitnodiging
    vakantie vandalisme verantwoordelijkheid verdraagzaamheid vereniging verhaal verjaardag
    verjaardagsfeest videoband visite voetbal voetbalvereniging voicemail website welkom wensen
    zelfredzaamheid zelfreflectie zoenen zwemles zwemvereniging`,
  everyday: `
    aanpassing abonnementen achterkant achternaam advies adviezen afkomst afspraak apparaten
    apparatuur bal band bank bedoeling beeld begeleiding behoeften belangen benadering beslissingen
    betrouwbaarheid beurt bewijs bibliotheekboek bibliotheekpas bijdrage bijdragen boeken bomen boom
    bord bordje bureau certificaat combinatie computer computers contactgegevens creativiteit
    diensten dier digitalisering dingen doel doelen drukte eenden effect eind einde eisen envelop
    ervaringen fles flessen flexibiliteit foto fout fouten geboortedatum geboorteplaats geheimen
    geluid geluidsopname gevaar gevolg glas groei groep groepje grond handtekening hindernissen
    hittegolf hond honden horloge huisdier icoontje idee ideeën indruk informatie inhoud instructie
    kans kansen kat katten kenmerk kennis keuze kinderwagen klacht kleur kleuren knop kookboeken kop
    kopie krant label land laptop leven lijst link lucht machine manier mannen materialen middel
    middelen mogelijkheid naam nieuws nood notitieboek nummertje onderdeel ondersteuning onderwerp
    onderwerpen ongeluk ontvangst ontwikkeling onweer oplossing oplossingen opties overzicht pak
    pakken papier paraplu partner pasje pasnummer pen pictogram pictogrammen plaatje plaatjes plan
    plastic poging polis postzegel principe printer privézaak probleem problemen proces project punt
    punten reden regel regels regen rij risico risico's rol romans rugzak ruil ruimte samenvatting
    scanner schade schaduw scherm slag smartphone soort soorten spullen stad steden steun stof
    stoffen struiken symbool systeem taak tas technologie tekort tekst temperatuur tent testen
    toetsen trek type uitdaging uitleg uitvoering uniform verschil verschillen verzet verzoek visie
    vlam volgorde voorbeeld voorbehoud voorbereiding voorkomen voornaam voorwerpen vorm vormen vuur
    waarde waarheid waarschuwing wachtwoord weersverwachting wind zekerheid zicht zon`,
  other: `
    a alsjeblieft alstublieft b bedankt beste bv dank doei extract geachte gefeliciteerd goedemiddag
    goedemorgen goedenavond hallo hoi hoogachtend ja jawel k l lieve nee o oei oké opzichte pardon
    sorry start vitae`,
}

export const WORD_CATEGORY: Record<string, CategoryId> = Object.fromEntries(
  Object.entries(BY_CATEGORY).flatMap(([category, words]) =>
    words.split(/\s+/).filter(Boolean).map((word) => [word, category as CategoryId]),
  ),
)
