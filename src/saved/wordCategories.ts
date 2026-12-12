import type { TopicId, WordCategory, WordTypeId } from './categories'

/**
 * The ready-made topic and word type of every glossary word, for the saved-words
 * sidebar. A word added to a glossary needs a line here: `npm run check:content`
 * lists any that are missing. Sorted by Claude from the gloss, so a word may sit
 * in a debatable place: the sidebar lets it be moved to your own category.
 */
const WORDS: Record<TopicId, Partial<Record<WordTypeId, string>>> = {
  health: {
    nouns: `
      paracetamol
      abortus aids allergie ambulance apotheek apotheker arts artsen basisverzekering begeleiding
      behandeling belastinginkomsten beperking besnijdenis beterschap bevalling bevallingen
      bevallingsverlof bijsluiter bloed bloeddruk bloedonderzoek bloedtest borstvoeding botox bril
      buikpijn chromosoomafwijkingen complicatie condoom consultatiebureau declaratie
      declaratieformulier depressie diabetes diagnose dierenarts dierenkliniek dokter doorverwijzing
      drogist dtp-prik echo foliumzuur fysiotherapeut fysiotherapie gebitsproblemen geboortes
      gewrichtsklachten gezondheid gezondheidsproblemen gezondheidszorg ggz griep griepprik
      groeiboekje groeicurve groeilijn gynaecoloog hepatitis hoest hoestdrank hoofdpijn huisarts
      huisartsenpost huisartsenpraktijk indicatie indicatiestelling infectie keelpijn keizersnede
      kiespijn kinderarts kinkhoest klachten koorts koortsprik kraamhulp kraamzorg
      laboratoriumonderzoek lactatiekundige last levensverwachting mantelzorg mantelzorger medicijn
      medicijnen medische nipt-test onderzoek ongelukken oogarts oogziekten operatie opname
      overgewicht patiënt patiëntenpas pijn pijnstiller pil pillen polikliniek ponsplaatje praktijk
      premie prenatale preventie prik psychiater psychische psycholoog psychotherapeut recept
      recepten risico röntgenonderzoek specialist spiraaltje spoed spoedhulp spreekuur stress
      tandarts tandartsbehandelingen tandartsbezoek tandartsenpraktijk tandartsverzekering tandpijn
      therapie thuiszorg vaccinatie vaccinaties verkoudheid verloskundige verpleegadres verpleeghuis
      verpleegkunde verpleegkundige verpleegster verwijsbrief verwijzing verzekeraar verzekering
      verzekeringen verzekeringsmaatschappij verzorgingshuis vitamine vliezen wachtkamer wachtruimte
      wekenecho wekenprik welzijn wijkverpleegkundige wond ziekenhuis ziekmelding
      ziekmeldingsformulier ziekte ziektekosten ziekteprotocol ziektes ziekteverzuim zorg zorgen
      zorgkosten zorgstelsel zorgtoeslag zorgverzekeraar zorgverzekering zwangerschap
      zwangerschapsdiabetes zwangerschapskleding zwangerschapsvergiftiging zwangerschapsverlof`,
    verbs: `
      aangeraden afsluiten behandeld behandelen behandelt bestrijden declareert dekt doorverwijzen
      genezen hoesten inleiden inneemt innemen meeverzekerd onderzocht onderzoeken onderzoekt
      overleden prikken roken rookt scheelt screenen slikt vaccineren vergoed verwijst verzorgd
      voorkomen voorschrijven ziekgemeld`,
    adjectives: `
      acute allergisch bacteriële chronische dood duizelig ernstig ernstige geestelijke gehandicapt
      gewond gezond gezonde gezonder misselijk spoedeisende verkouden verzekerd ziek zieke zwanger`,
    other: `
      ciz ehbo ggd soa`,
  },
  home: {
    nouns: `
      afwas plant mand handdoek kast doos doosje spons vloer keukentafel
      pan
      aansluiting achterstandswijken adres afval afvalcontainer afvalkalender afvalstoffenheffing
      afvoer ammonia apparaat apparaten appartement bad badkamer balkon bed benedenwoning berging
      bewoner bewoners bezichtiging bod boomhut bovenburen brandstoffen brandveiligheid
      brandverzekering brievenbus buizen buren buur buurjongen buurman buurmeisje buurt
      buurtactiviteiten buurthuis buurvrouw container dak dakkapel daltarief deksel deur deuren
      doorstromers douche dozen droger duurzaamheid eengezinswoning eigenaren elektriciteit
      elektriciteits elektriciteitsnet energie energiebedrijf energiekosten energielabel
      energiemaatschappij energierekening energiezuinigheid flat fruitschillen gang gas gasfornuis
      gasmeters geluidsoverlast gereedschap gft gft-afval gft-bak gft-container glasbak gootsteen
      grofvuil grond hoofdkraan huis huisbaas huishouden huishoudens huisnummer huisvuil huizen huur
      huurbaas huurcontract huurder huurhuis huurkosten huurprijs huurtoeslag huurwoning
      huurwoningen hypotheek inboedel inboedelverzekering internetabonnement inzameling
      inzamelingsbakken kamer kamers kasten kca keuken kledinginzamelingsactie kliko koelkast
      koffiezetapparaat koper kopjes kortsluiting kraan lamp lampen lawaai lekkage lift loodgieter
      makelaar marktprijs meterkast meterstand meubels moestuin moestuinen monteur muur
      nieuwbouwhuis onderverhuur onroerendezaakbelasting ontstopper opstalverzekering opzegtermijn
      overbelasting overlast ozb piek piektarief plafond plastic prullenbakken raam radiator ramen
      reparatie reparatieformulier reparaties reparatieverzoek restafval rijtjeshuis riolering riool
      rioolheffing ruimte scheefwonen schoonmaak schoonmaakmiddelen schuur serviceflat servicekosten
      slaapkamer slaapkamers sleutel sleutels slot starters stekker stoel stoelen stopcontact
      storingsdienst stroom stroomstoring tafel tafels tegels theepot thermostaat tocht toilet trap
      tuin tuinafval tuinhek tussenwoning urgentieverklaring verbinding verbouwing verdieping verf
      verhuizers verhuizing verhuurder verhuurders verkoopakte verwarming villa vuil vuilnis
      vuilniszak vuilniszakken vve warmte warmtepomp wasmachine wc's wc-reiniger wijk wijken woning
      woningbouwvereniging woningcorporatie woningen woningmarkt woningnood woningzoekende woongroep
      woonkamer woonkosten woonplaats woz-waarde zaakbelasting zolder zonnepanelen`,
    verbs: `
      stofzuigt draai
      bakt ruimt stofzuig
      aangelegd afgesloten beheert binnenlaten bouwen bouwt dekken dichtdoen dichtdraaien
      doorgeslagen gerenoveerd gerepareerd geverfd gewoond hangen hangt hergebruiken huren huurt
      ingebroken inschakelen inwonen inzamelen kraken kweken lekt logeren onderhouden opgewekt
      ophangen opruimen recyclen repareert repareren samenwonen scheiden schildert schoongemaakt
      schoonmaakt schoonmaken spoelen stofzuigen thuisgebleven tuinieren uitgevallen uitzetten
      verbruikt verhuis verhuisd verhuist verhuizen verhuurt verwarmt verwerken vestigen weggooien
      wonen woon woonde woonden woont`,
    adjectives: `
      comfortabel
      aangrenzend anti-kraak begane bovenste duurzaam duurzame elektrische energiezuinig fossiele
      glazen huishoudelijk huishoudelijke kale knus lawaaierig onroerende ruim schoon vies
      vrijstaand`,
    adverbs: `
      beneden boven thuis`,
  },
  work: {
    nouns: `
      team
      software developer engineer websites apps mba management aanmaning aansprakelijkheidsverzekering acceptgiro administratie advertentie afdeling
      aftrekpost aow aow-uitgaven aow-uitkering arbeidsconflict arbeidsmarkt
      arbeidsongeschiktheidsverzekering arbeidsovereenkomst arbeidsvoorwaarden arbeidswensen
      arbo-formulier arbodienst arbowet assistente avonddienst baan baas banen bank banken bankpas
      bankpasje bankrekeningnummer bedrag bedrijf bedrijfsarts bedrijfsfeestjes bedrijfskleding
      bedrijfskosten bedrijven belasting belastingaangifte belastingbedrag belastingdienst
      belastingen belastingformulier belastingkorting belastingontduiking belastingtarief
      belastingzone beroep betaalrekening betaling betalingsbewijs betalingsherinnering bijdrage
      bijdragen bijstand bijstandsuitkering biljetten bouw brutolonen brutosalaris bureau cao chef
      cheque cliënt collega collega's contract crowdfunding curriculum cv dienst diensten directeur
      economie ervaring fabriek fabrieken fabriekswerk factuur financiering financiën flexibiliteit
      functie functie-eisen functioneren functioneringsgesprek gastarbeiders geld geldautomaat
      geldbedrag gepensioneerden handel hiërarchie industrie inkomen inkomsten inkomstenbelasting
      inkoop internetbankieren investeerders jaaropgave jaarrekening kantine kantoor koophandel
      kopie kwalificaties leiding leidinggevende lening loon loondienst loonheffing
      loonheffingskorting loonstrookje machtiging magazijn manager marketingstrategie medewerker
      medewerkers middelen minimumloon missie munteenheid munten nachtdienst nachtshift naheffingen
      nettosalaris notulist ondernemer ondernemers onderneming ondernemingsplan ondernemingsraad
      onkostenvergoeding ontslag oprichters oproepbasis or overuren pasnummer pauze pensioen
      pensioenbetalingen pensioenfonds pensioenleeftijd pensioenuitgaven personeel
      personeelsvereniging pinautomaat pincode pinpas ploegendiensten polis premies presentatie
      proeftijd professional professionals programmeur project re-integratiebedrijf receptie
      referenties rekening rekeningen rekeningnummer rente renteaftrek rookkamer rooster salaris
      salarisstrook saldo samenwerking schoonmaakwerk schoonmaker schuld schulden sector
      sollicitatie sollicitatiebrieven sollicitatiecursus sollicitatieformulier sollicitatiegesprek
      strategieën subsidie taken terugbetaling toeslag toeslagen totaalbedrag uitkering uitkeringen
      uitzendbureau uwv vaardigheden vacature vacatures vakantiedagen vakantiegeld vakbond
      vakkenvuller vergadering vergaderkamer vergoeding vergoedingen verlof verslag visie vitae
      vrijwilligerswerk wajong werk werkbriefje werkdienst werkenden werker werkervaring werkgever
      werkgevers werkhervatting werkkleding werkloosheid werkloosheidsuitkering werknemer werknemers
      werkoverleg werktijden werkvloer werkzaamheden werkzoekenden wia winst winstverwachting ww
      ww-uitkering zaken zelfstandigen zuinigheid zzp'er`,
    verbs: `
      doorwerken
      aannemen aansturen aflossen afsluit besparen besteedt betaal betaald betaalt betalen bijwerken
      blokkeren gefinancierd geleend gespaard gewerkt ingehouden innen invallen leent ontslaan
      ontslagen oplevert overnemen overwerken overwerkt pinnen presteren rondkomt solliciteert
      solliciteren spaar spaarde spaart terugbetalen terugvragen thuiswerken uitbetaald uitgeeft
      verdien verdiende verdienen verdient vergaderen vergadert werken werkt`,
    adjectives: `
      arbeidsongeschikt bruto collectieve contant economisch financiële flexibel gekwalificeerd
      innovatieve netto parttime rijke succesvol werkloos zakelijke zelfstandig`,
    adverbs: `
      fulltime`,
  },
  school: {
    nouns: `
      aantekeningen aardrijkskunde bachelor bacheloropleiding basisonderwijs basisscholen
      basisschool begeleider beurs bibliotheek bibliotheekboek bibliotheekpas bladzijde brugklas
      cijfer cijfers cito-toets computercursus computerklas cursus diploma docent duo eindtoets
      examen fietscursus fouten gastouderbureau gift groepen gym gymdocent gymles havo hbo hoofdstuk
      huiswerk inburgeringscursus informatieavond inschrijfformulier inschrijving jeugdzorg juf
      kinderbijslag kinderdagverblijf kinderopvang kinderopvangtoeslag klaar-overs klas kleuters
      knutselmiddag leerling leerlingen leerproblemen leraar les lesgeld lessen lestijden lokaal
      masteropleiding mbo mbo-niveau medecursist meester mentor minutengesprek muziekles
      muziekschool niveau numerus oefenexamen oefening onderwijs onderwijsinspectie opleiding
      opleidingen opleidingsinstituut oppas opvang ouderavond ouderbijdrage pen pestkoppen peuters
      peuterspeelzaal prestatiebeurs rapport rapportavond rekenen rekentoets roc scholen school
      schoolgids schooljaar schoolplanner schoolplein schoolreis schoolreisje schoolreisjes
      schooltas schrift stage student studente studenten studie studiefinanciering studieleningen
      studielink studieportaal taalcafé taalcursus taalklas taalles taaltoets techniek test
      toelatingseisen toets trainingen universiteit vak vakken vervolgonderwijs vmbo
      voltijdopleiding voorbereiding vwo wiskunde woordenboek zakgeld`,
    verbs: `
      leerde
      behaalt bijleren doornemen gehaald geleerd gelezen gepest geslaagd gespijbeld gestudeerd
      gevolgd gezakt inleveren inschrijven leer leert lees leest leren lesgeven lezen oefen oefenen
      oefent oppassen overblijven spellen spijbelt studeer studeert studeren toegelaten verzuimt
      volg volgen volgt voorbereiden`,
    adjectives: `
      buitenschoolse fixus leerplichtig middelbare pedagogisch praktijkgerichte universitair
      voldoende voorbereidend voortgezet wetenschappelijk`,
  },
  law: {
    nouns: `
      aangifte aangifteformulier aanmeldformulier aanmelding aanmerking aanvraag advocaat akte
      alarmnummer ambtenaar ambtsketens amendement antidiscriminatiebureau asielzoekers
      basisregistratie begroting bekeuring belangen besluit bestemmingsplannen bestuur bestuurders
      bestuurslagen bewijs bewindspersoon bezwaar blaastest boete boetes brand brandweer
      burgemeester burgemeesters burgers burgerservicenummer burgerzaken certificaat coalitie
      commissie consensus controle criminaliteit defensiebeleid democratie digid-code discriminatie
      document documenten eerwraak emancipatie enquête eu eu-lidstaten feiten fietsdiefstal
      formulier formulieren fraude geboorteaangifte geboorteakte geheimhouding gelijkheid gemeente
      gemeentehuis gemeenten gemeenteraad gerechtshof geschillen gevangenis gevangenisstraffen
      geweld gezag grenscontroles grenzen grondwet handtekening homohuwelijk identiteitsbewijs
      identiteitskaart immigrant immigranten immigratie inburgering ind instantie instanties
      instelling jury justitie kabinet kadaster kiesdrempel kiesrecht kiezer kijkwijzer leerplicht
      legitimatiebewijs loket macht machten meldingsformulier meningsuiting milieubeleid minister
      minister-president ministerie ministerraad ministers ministersposten misdaad misdaden misdrijf
      mishandeling motie naleving nationaliteit naturalisatie naturalisatiedienst nieuwkomers
      notaris ombudsman onafhankelijkheid ontheffing oordelen orde orgaan organisatie ouderdomswet
      overheid overheidsuitgaven overtreding papieren parkeervergunning parlement partij partijen
      pasfoto paspoort paspoortcontrole paspoorten persoonsgegevens persvrijheid poldermodel
      politica politie politieagent politiebureau politiek premier privacy provinciebestuur
      publiekszaken raad raadsleden raadslieden recht rechtbank rechtbanken rechten rechter rechters
      rechtsorgaan rechtsstaat rechtszaak rechtszaal rechtszaken referendum regel regels regering
      rekenkamer rijksoverheid rijkswaterstaat samenleving schengengebied secretaris-generaal
      slachtoffer slachtofferhulp staatshoofd staatssecretaris stand state staten stemmen stemrecht
      straf strafrecht svb toekenning toestemming toezicht trias uittreksel unie vandalisme
      veiligheid verantwoordelijkheid verblijfsdocument verblijfsvergunning verdrag vergunning
      vergunningaanvraag verkiezing verkiezingen verklaring verkrachting verplichtingen
      verzekeringsbank vluchtelingenwerk volksstemming volksverzekering voorbehoud voorwaarden
      voorzitter vrijheid waarschuwing wantrouwen wegenverkeerswet wet wetboek wethouder
      wetsvoorstellen wetten zetels`,
    verbs: `
      aangegeven aangemeld aangeven aangevraagd aanmelden aantonen aanvragen afgeschaft afkeuren
      benoemd benoemt bepaald bepaalt beroofd beschermt beslist controleert controleren eisen
      gehouden geldt gestolen goedkeurt handhaaft inburgeren indienen indient ingeschreven ingevuld
      inschrijft interpreteert intrekken invullen keurt legitimeren machtigen meld ondertekenen
      ondertekent opsporen opstellen opvolgen opzeggen protesteren regeert regelt regeren smokkelen
      steelt stellen stemt toegestaan verdedigen verlenen verlengen verlopen vermoord vernieuwen
      verstrekt vertegenwoordigen vertegenwoordigt vervolgen zetelt`,
    adjectives: `
      burgerlijke ceremoniële geldig gelijke gemeentelijke gereguleerd hoofdverantwoordelijk
      illegaal juridisch juridische landelijke legaal lokale maatschappelijke officieel officiële
      onafhankelijk oneerlijk openbaar openbare parlementaire passief politieke rechtsprekende
      strafbare strikte uitvoerende vastgestelde verantwoordelijk verbaal verboden verplicht
      wetgevende`,
    other: `
      brp coa navo`,
  },
  talk: {
    nouns: `
      brieven
      berichten
      aanhef advies adviezen afsluiting alfabet antwoord app bedankje bedoeling begroeting bericht
      brief briefje contact contactgegevens e-mail e-mailadres engels envelop excuses gegevens
      geheimen geluidsopname gesprek gesprekje groet groeten groetjes hindi idee informatie
      informatiebijeenkomsten instructie instructiebrief internet journaal journalisten klacht
      klachtenformulier krant krantenartikelen letter letters link mail melding mening mop
      nederlands nieuws nummer onderwerp onderwerpen ontvangst overleg pakket post postzegel praatje
      publicatie reactie reden samenvatting smartphone taal talen tekst telefoon telefoonnummer
      toetsen uitleg verhaal verzoek voicemail voorstel vraag waarheid wachtwoord website werkwoord
      werkwoorden wijkkrant woord woorden zin zinnen`,
    verbs: `
      bedanken
      aandragen aangeeft adviseert antwoorden antwoordt beantwoord bedank bedoel bedoelt begrijp
      begrijpen begrijpt bekritiseren bel bellen belt beschreven beschrijf beschrijft bespreken
      besproken betekenen betekent bevestig bevestigen communiceren doorgegeven doorgeven
      doorverbinden gebeld geklaagd gemaild gepraat geschreven gesproken gestuurd gevraagd gezegd
      herhalen ingesproken inspreken klaagt klagen leg legt luister luisteren mailen mailt meepraten
      melden meldt navragen noem noemen ontvangen ontvangt opbellen opgebeld opgestuurd opgeven
      opneemt opschrijven opsturen praat praten printen publiceren reageer reageren schrijf schrijft
      schrijven spreek spreekt spreken stel stelt sturen stuur stuurt telefoneren terugbellen typen
      uitleggen verbind versturen vertel verteld vertellen vertelt voorstellen vraagt vragen vroegen
      waarschuwen weigeren zeg zeggen zegt zei`,
    adjectives: `
      alfabetische anoniem bereikbaar beste duidelijk geachte lieve naamloos nederlandse
      vriendelijke`,
    adverbs: `
      hierbij telefonisch`,
    other: `
      goedendag
      hoogachtend liefs`,
  },
  shopping: {
    nouns: `
      yoghurt chocolade sportschoenen regenjas
      winkelwagen bananen ober kaars soep mes zelfscan zelfscannen maaltijd cola tassen pin ijs
      pakketjes
      pasta cadeaus aanbieding aankoop aardbeien abonnement abonnementen alcohol appel appels appeltaart avondeten
      bakker bakkerij beschuit bestelling bon bonen boodschappen boterham braderie brie brood buffet
      caissière cent cheddar chinees curry ei eieren eierkoeken etenswaren etiket euro fles flessen
      fruit garantie gehakt gerecht groente groentesoep ham ijsje ingrediënten italiaan kaas kaneel
      kassa kilo kip kipfilets klant klanten klantenkaart klantenservice kledingwinkel koffie
      kookboeken koopavond koopzondag kopje korting kortingen kortingskaart kraam krentenbollen
      kringloopwinkel kruiden lekkers levering lievelingseten lollies lunch maat markt melk
      nootmuskaat noten olijven ontbijt openingstijden paskamers patat patatje peper pitten pizza
      pond portemonnee prijs prijzen product producten restaurant rijst rommelmarkt salade schoenen
      slager snackbar specerijen spijkerbroek stroopwafel suiker supermarkt supermarkten taart tasje
      terras thee tomaten totaal trui uitverkoop verkoop verkoper verpakking vlees voeding
      voedselbank water webwinkel wijn wijnflessen wikkel winkel winkelketens`,
    verbs: `
      scant
      bestellen bestelt pint aanbieden aanbiedt aangeboden afhalen afrekenen besteld bezorgen bezorgt drink drinken drinkt
      eet eten gedronken gegeten gekocht gekookt gesneden koken kook kookt koop koopt kopen kost
      kosten levert proeven ruil ruilt smaakt snijden terugbrengen terugbrengt teruggeeft teruggeven
      terugkrijgen verkocht verkoopt verkopen winkelen`,
    adjectives: `
      duur duurder goedkoop goedkoopst goedkoopste goedkope goedkoper goudse gratis lekker lekkere
      totale uitverkocht vrijblijvend`,
  },
  travel: {
    nouns: `
      tramhalte pad
      grachten
      poortje
      verhuiswagen fietsenmaker afslag afstand auto auto's autogordel automaat autorijden band bankjes benzine bocht bordje
      brug bruggen bus busbedrijf bushalte busje camping centrum chauffeur conducteur damesfiets
      dienstregeling dorp drukte familiekamer fiets fietspad fietspaden file garage gebouw gracht
      halte haven hoek hotel hotelkamer ingang inwoners kaart kaartautomaten kaartje kaartjes kant
      kerken kilometer kruispunt lijn linkerhand locatie meter midden noorden omgeving omleiding
      ongeluk oosten ov-chipkaart overkant oversteekplaats park parkeergarage parkeerkaart
      parkeerplaats perron plaats plein plek postcode postkantoor rechterhand reis reiskosten
      reisverzekering reizen reizigers reservering retour retourtje retourtjes richting rij
      rijbewijs rijbewijzen rijexamen rijschool rotonde route snelweg spoor spoorwegen stad station
      steden stoep stoplicht stoplichten storing straat straten studentenreisproduct tankstation
      taxi tram trein treinen uitgang verkeer verkeersbord vertraging vervoer vliegen vliegtuig
      vliegveld vrachtwagen wa-verzekering waterweg waterwegen weg wegen wegenbelasting westen
      zebrapad zicht zone zuiden`,
    verbs: `
      gevlogen
      aangekomen aankomen afslaan binnenkomen doorlopen fietsen fietst gebouwd gefietst gereden
      gereisd inchecken ingecheckt ingestapt instappen keuren langsgaan meegaat meerijden omkeren
      overstappen oversteken parkeer parkeren reisde reist reserveren rijd rijden rijdt sla slaan
      slaat stapt steek stopt uitstappen valt verlaat vertrekken vertrekt vertrokken viel vliegt
      weggaan`,
    adjectives: `
      autovrije centraal dichtst enkele glad lek lekke ver verre zuidelijke`,
    adverbs: `
      buiten dichtbij dichterbij dichtstbij heen hiernaast hiervandaan links linksaf naartoe omhoog
      omlaag onderweg rechtdoor rechts rechtsaf verderop vlakbij voorbij voorin`,
    prepositions: `
      tegenover via`,
    other: `
      km ns`,
  },
  time: {
    nouns: `
      sinterklaas vuurwerk vrijmarkt werkdag
      kerst diwali
      sneeuw aanvang afspraak afspraken agenda april augustus avond dag dagen datum december dinsdag
      dinsdagavond dinsdagochtend donderdag eeuw eind einddatum einde februari geboortedatum haast
      herfst jaar januari jaren juli juni keer keren kwartaal kwartier leeftijd lente
      lievelingsseizoen maand maandag maandagavond maandagochtend maanden maart mei middag minuten
      moment nacht november ochtend oktober planning punctualiteit seizoen september termijn tijd
      tijden toekomst uren uur uurtje vakanties verjaardag verzet volgorde vrijdag vrijdagavond
      vrijdagmiddag vrijdagochtend week weekend weken werkdagen winter woensdag woensdagavond
      woensdagmiddag zaterdag zaterdagavond zaterdagmiddag zaterdagochtend zomer zondag zondagavond
      zondagochtend`,
    verbs: `
      geduurd
      afgezegd afspreken afwachten afzeggen begin beginnen begint begonnen duren duurde duurt
      eindigt verplaatst verslapen verzetten wacht wachten`,
    adjectives: `
      afgelopen jaarlijkse jarig komende laatste langdurig late maandelijkse omgaande onbepaalde
      spoedig tijdelijk verhinderd volgend volgende vorig vorige vrije vroeg vroege vroegere`,
    adverbs: `
      weleens laatst
      altijd alvast avonds binnenkort daarna dagelijks doordeweeks doorgaans eerder eergisteren
      eerst erna geleden gisteravond gisteren langzaam later meestal meteen middags morgen
      morgenavond morgenmiddag morgenochtend nachts nadat nooit nu ochtends ooit opnieuw overdag
      overmorgen soms steeds straks tegelijkertijd tevoren toen totdat vaak vaker vanavond vandaag
      vanmiddag vanmorgen vannacht vanochtend vroeger`,
    prepositions: `
      tijdens vanaf`,
    other: `
      e`,
  },
  people: {
    nouns: `
      wandeling
      loopband gewichten tennisbaan voetbalveld
      aanwezigen afkomst anderen baby baby's bal betrouwbaarheid bezoek bezoekers bijeenkomst
      bijnaam bioscoop broer broers bruiloft buurtfeest cadeau cadeautje café confrontaties
      contributie creativiteit cricket deelneming dierentuin directheid dochter dochters eenzaamheid
      etentje evenement evenementen familie feest feestje film fitness gasten geboorte geslacht
      gevoelens gezelligheid gezin gezinnen gitaar groep groepje groepsles heer hobby homoseksuelen
      hoop houding hulp identiteit indruk interactie jarige jeugd jongen jongens jongeren kennis
      kind kinderen kinderwagen komedie leden leider leiders levensstijl levensstijlen lid
      lidmaatschap liedjes lievelingsplek loyaliteit mama man mannen marathon meisje meisjes meneer
      mensen mevrouw moeder muisjes museum muziek muziekfestivals nood oma omgang onbekende opa
      openheid ouder ouderen ouders partner personen persoon piano popmuziek privé privézaak
      relaties respect rijken ruzie schaatsen scheiding seks solidariteit spel spijt sport
      sportcentrum sportevenementen sporthal sportlessen sportschool steun succes tennis
      tennisvereniging theater tolerantie uitnodiging vader verdraagzaamheid vereniging vergrijzing
      verjaardagsfeest vertrouwen visite voetbal voetbalvereniging volwassenen vriend vrienden
      vriendin vrijwilligers vrouw vrouwen zelfredzaamheid zelfreflectie zoenen zoon zus zwembad
      zwemles zwemvereniging`,
    verbs: `
      hou
      bezoeken aangemoedigd begroeten bemoeit beoefenen bevalt bezocht condoleren dansen deelnemen feliciteer
      feliciteren geboren geholpen gespeeld gewaardeerd gezongen gezwommen hardlopen help helpen
      helpt hopen houd houden houdt huilt ken kende kennen kennismaken kent langskomen langskomt
      leiden leidt meedoen negeert negeren nodigen omgaan omgegaan ontmoet ontmoeten overnachten
      respecteren speel speelden speelt spelen sporten trakteert trakteren trouwde trouwen trouwt
      uitgaan uitgenodigd uitnodigen vechten verzorgen verzorgt vieren viert voetballen wandel
      wandelen zorgt zwem zwemmen zwemt zingen`,
    adjectives: `
      persoonlijk nette
      slim
      indiaas
      aangenaam aardig aardige actief alleenstaand alleenstaande bang bekend bekende beleefd bezorgd
      blij blije boos creatieve dappere dommer eenzaam eenzame eerlijk favoriete fijn gelukkig
      gepaste gezellig geïnteresseerd harte hartelijk homoseksueel huwelijkse impulsief jammer jonge
      jonger leuk leukste lief maatschappelijk olympische onaardig ongevraagd onverschillig oprechte
      oudere sociaal sociale streng teleurgesteld trouw verbonden verdrietig vervelend vriendelijk
      vrijwillige zenuwachtig`,
    pronouns: `
      elkaars`,
    other: `
      gecondoleerd`,
  },
  body: {
    nouns: `
      tanden
      arm been benen bewegen buik gebit geluid gewicht hand handen honger hoofd huid keel kies knie
      kop maag ogen oren rug slaap slaapje slapengaan spier tukje voet wang`,
    verbs: `
      beweeg
      aankijken breekt breken duwen gegroeid gehoord gelegen gelopen geslapen gestaan gewogen
      gezeten gezien groeit hoor hoort horen kijk kijken kijkt liggen ligt loop loopt lopen luistert
      opgestaan opsta opstaan raakt ruikt slaapt slapen sliep sta staan staat vallen voel voelen
      voelt zie zien ziet zit zitten`,
    adjectives: `
      dik fit fitter golvende lichamelijk lopend moe`,
    adverbs: `
      omver overeind`,
  },
  daily: {
    nouns: `
      koptelefoon concert
      klok ballonnen gras postpunt postbode eigenaar
      stamppot
      biryani popcorn sjaal kou
      tennisclub broodje club
      films aanpassing achterkant achternaam apparatuur balie beeld behoeften benadering beslissingen
      beurt bibliotheekpasje boek boeken bord broek broeken bronnen capuchon combinatie computer
      computers criticus dagboek deel digitalisering dingen doel doelen effect ervaringen extract
      foto foto's geboorteplaats gedeelte gevaar gevolg glas goud groei hindernissen hoogte horloge
      icoontje ideeën inhoud jas jassen kans kansen kapper kenmerk keuze kleding kleren kleur
      kleuren knop label laptop leven lijst machine manier materialen middel model mogelijkheid naam
      notitieboek nummertje onderdeel ondersteuning ontwikkeling oplossing oplossingen opties
      optreden overhemd overzicht pak pakken pakketje papier paraplu pasje pictogram pictogrammen
      plaatje plaatjes plan plannen poging principe printer probleem problemen proces programma punt
      punten radio risico's rol romans rugzak scanner schade scherm serie slag soort soorten spullen
      stof stoffen stuk stukje symbool systeem taak tas technologie tekort televisie tent testen tip
      trek type uitdaging uitslag uitvoering uniform verdeling verliesformulier verschil verschillen
      videoband vlam voorbeeld voornaam voorwerpen vorm vormen vuur waarde wensen winterjas zaal
      zalen zekerheid`,
    verbs: `
      afgeven wijzen nodigt rent
      knippen
      bak wast
      tennissen lachen aantrekt let scheidt scheid zag
      gooi knipt wandelt
      aanpakken aanpassen accepteren achterlaten afmaken bedenk bedenken begon bekeken bekijken
      belemmerd ben bent beoordeelt bepalen beperken bereiken beschadigd beschadigen beschermen
      beslissen besloten bestaat bevorderen bewaar bewaren bezoekt bied biedt binnenkrijgen blaft
      blijf blijft blijven bracht branden breng brengen brengt checken compenseren dacht dalen deed
      delen denk denken denkt dichtgaat doe doen doet doorgaat draag draagt draaien dragen ga gaan
      gaat geaccepteerd gebaseerd gebeurd gebeurde gebeuren gebeurt gebleven geboden gebracht
      gebruik gebruiken gebruikt gedaan gedacht geef geeft gegaan gegeven gehad gekeken gekomen
      gekregen gelegd gelukt gemaakt gemist genomen gepast geschat gestopt getrokken geven gevonden
      geweest geworden gezet gezocht ging gooien gooit groeien haal haalt had hadden halen hang heb
      hebben hebt heeft heet heette heten hoef hoefde hoeft hoeven identificeren inloggen invoeren
      inzien is kan kiest kiezen klaarstaat kleden klikken klopt kom komen komt kon kreeg kregen
      krijg krijgen krijgt kun kunnen kunt kwam kwamen kwijtgeraakt kwijtraken laat lag laten
      leefden leidde lenen lijkt lukt maak maakt maakte mag maken meegenomen meenemen meten missen
      mist mocht moest moesten moet moeten mogen nam neem neemt nemen omgezet ontstaat openen opent
      opgebouwd opgehaald opgemeten ophalen oplossen organiseert organiseren overgaat overzien pakt
      passen past plakken probeer probeert proberen regelen ruilen schommelt sluit sluiten start
      starten steken stijgen stimuleren stop stoppen stopzetten tekenen teruggestuurd terugkrijgt
      terugsturen tik tikken tonen trad uitvoeren vastmaken vaststellen veranderd veranderen
      verandert verbeteren verdeeld verdeelt vergeet vergelijken vergeten vergrijst verhogen
      verhoogd verlagen verliest verloren vermijden vernielen vernietigen veroorzaakt veroorzaken
      verplaatsen verschaffen verschijnen verstoppen vervangen verwacht verzamelen vind vinden vindt
      voeren vond voorkomt vul vullen vult waren was weet weten wijzigen wil wilde willen wilt
      wisselen word worden wordt zal zat zet zetten zijn zoek zoeken zoekt zullen`,
    adjectives: `
      warme
      leukst fijnst leuker dikke
      pittig handig
      saai sterk fijner aangepaste aanvullende aanwezig afhankelijk afwezig algemeen algemene apart aparte automatisch
      basis belangrijk belangrijke belangrijker belangrijkste bepaalde beschikbare best beter
      betrokken bewust bijtende bijzondere blauw blauwe bruin bruine chemisch dicht donker donkerder
      droog druk eigen erge eventuele extra fijne fout gebroken gebruikelijk gebruikte geel geheim
      geheime gele gelijk geschikt gesloten gevaarlijk gevaarlijke gevallen gewone gezamenlijk
      gezamenlijke goed goede grijs grijze groen groene grof groot grootste grote groter grotere
      harde harder hoge hoger hogere hoog hoogste horizontale huidige interessant jong juiste kapot
      kapotte klaar klein kleine kleiner kleinere kort korte korter kwijt laag lager lagere lang
      langdurige lange langer lastig leeg lege licht lichte lichter losse makkelijk makkelijke mis
      moeilijk moeilijke mogelijk mogelijke mooi mooie mooist mooiste nat nauwkeurig nieuw nieuwe
      nodig normaal normale ongevaarlijke online ontvlambaar open origineel oud oude particuliere
      persoonlijke praktische prima rode rond rood rustig rustige slecht slechte snel sneller snelst
      speciaal speciale standaard stil traag transparant typisch up-to-date vaste veelvoorkomende
      veilig veilige vergelijkbaar vergrijzende verkeerd verkeerde verschillend verschillende
      vloeibaar vol volle vreemd vrij willekeurige wit witte zacht zachter zichtbaar zilver zwaar
      zwaarder zware zwart zwarte`,
    adverbs: `
      gemiddeld hard rechtstreeks terecht`,
    other: `
      tv`,
  },
  history: {
    nouns: `
      musea rijksmuseum
      achterhuis afsluitdijk amerika armoede australië beelden beeldenstorm belgië bergen bevolking
      bevrijdingsdag bezetting bloemen boerderij bombardement bomen boom bos buitenland
      buitenlanders buurlanden christendom christenen compagnie concentratiekamp concentratiekampen
      culturen cultuur deltawerken denemarken dier dijk dijken doden dodenherdenking domtoren dorpen
      duinen duitsers duitsland eenden elfstedentocht engeland eu-landen europoort feestdag filosoof
      flevopolder frankrijk friesland gebied geloof geschiedenis god godsdienst graden
      groot-brittannië hemelvaart hemelvaartsdag hindoeïsme hittegolf hond honden hoofdstad huisdier
      ierland ijsland indië indonesië islam italië joden kanaal kasteel kat katten kerk kerstboom
      kerstmis kersttoespraak kerstvakantie koets kolonie koloniën koning koningin koningsdag
      koninkrijk kunstbeweging kunstwerken land landbouw landen landschap londen lucht marokko
      middeleeuwen milieu molens multiculturalisme naties nazi's nederland nederlanden nederlander
      nederlanders noord-holland noordzee oliebollen ontdekkingsreiziger onweer oorlog oostenrijk
      oprichting opstand oudejaarsdag overstroming overstromingen overtuiging paleis pasen piraat
      planten polder polders polen prinsjesdag protestant protestanten provincie randstad regen
      religie rivier rusland schaduw schilder schilderij schilderijen schrijver slavernij
      sneeuwstorm spanje storm strand struiken syrië temperatuur troonrede turkije vakantie veeteelt
      verbond vijver vlag volk volkslied vrede vulkanen waddenzee waterschap watersnoodramp
      wederopbouw weersverwachting wereld wereldoorlog wereldoorlogen wilhelmus wind woestijnen zee
      zeeheld zeeniveau zeevaarder zilvervloot zon zonlicht zuid-holland zuiderzee zwijger`,
    verbs: `
      bedekt belijden bevrijd emigreren gebombardeerd gegraven gelooft gestorven herdacht
      onderduiken opgericht regenen regent sneeuwt sneeuwen vernietigde veroverde vochten waait`,
    adjectives: `
      beroemde bewolkt christelijk dichtbevolkt duitse europees europese gouden hindoestaanse
      indiase internationaal katholieke koninklijk koud koude levensbeschouwelijke nationale
      neutraal oostindische oranje provinciale religieuze tachtigjarige verenigde vervuild warm
      waterbouwkundig zonnig`,
    other: `
      voc`,
  },
  small: {
    verbs: `
      werd werden zou`,
    adverbs: `
      af al alleen als anders bijna bijvoorbeeld daar daaraan daardoor daarom daaromheen daarover
      daarvoor dan deels direct dus echt echter eens eigenlijk en er eraan erachter erg ergens
      erover eruit ervan ervoor even gewoon graag heel helaas helemaal hier hieronder inderdaad
      juist liefst liever maar maximaal mee minimaal misschien natuurlijk nergens net niet nog of
      omdat ongeveer ook overal pas precies samen te terug terwijl toch toe trouwens vandaan vanzelf
      vast verder vlak vooral voordat waarbij waardoor waarin waarop waarschijnlijk want weer wel
      zeker zo zoals zowel`,
    pronouns: `
      allerlei alles ander andere andermans dat de der deze dezelfde die diegene dit een elk elkaar
      elke geen haar hele hem hen het hetzelfde hij hun iedere iedereen iemand iets ik je jezelf jij
      jijzelf jou jouw jullie me mezelf mij mijn niemand niets niks ons onze sommige u uw uzelf we
      wij ze zelf zich zichzelf zij zo'n`,
    prepositions: `
      aan achter bij binnen door in inclusief langs met na naar naast om onder ongeacht op over per
      rondom sinds tegemoet tegen ten tot tussen uit van vanuit vanwege volgens voor vóór zonder`,
    questions: `
      hoe hoelang hoeveel hoezo waar waarheen waarmee waarom waarover waarvoor wanneer wat welk
      welke wie`,
    numbers: `
      aantal acht achtenveertig achthonderd achttien alle allebei allemaal anderhalf beetje beide
      derde dertien dertig drie driehonderd drieënvijftig duizend eenentwintig eenenveertig eerste
      elf evenveel eén genoeg half halve helft honderd kwart maximale meer meerdere meest meeste
      minder minimumaantal minste minstens negen negenendertig negenennegentig negenentachtig
      negenenzestig negentien negentienzevenentachtig negentienzevenenzeventig negentig nul paar
      plus procent tachtig tien twaalf twee tweede tweehonderdvijftig twintig veel veertien veertig
      vele vier vierentachtig vierentwintig vierhonderd vijf vijfendertig vijfennegentig
      vijfentwintig vijfentwintigste vijfenveertig vijftien vijftig weinig zes zesennegentig zestien
      zestig zeven zevenentwintig zevenenzeventig zeventien zeventig zoveel één`,
    other: `
      a alsjeblieft alstublieft b bedankt bv dank doei gefeliciteerd goedemiddag goedemorgen
      goedenavond hallo hoi ja jawel k l m nee nou o oei oké opzichte pardon s sorry ste welkom`,
  },
}

export const WORD_CATEGORY: Record<string, WordCategory> = Object.fromEntries(
  Object.entries(WORDS).flatMap(([topic, byType]) =>
    Object.entries(byType).flatMap(([type, words]) =>
      words
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => [word, { topic: topic as TopicId, type: type as WordTypeId }]),
    ),
  ),
)
