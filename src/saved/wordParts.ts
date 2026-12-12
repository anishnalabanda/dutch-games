/**
 * Compound words split into the words they are written with, for the saved-words
 * sidebar: `kiespijn` is `kies` + `pijn`, molar + pain, so the meaning can be
 * rebuilt from pieces already known.
 *
 * Hand-checked, not computed: an automatic split against the glossary finds
 * `heb` + `ben` in `hebben`, and glosses `kies` as "choose" where `kiespijn`
 * needs "molar". So every part is glossed in the sense it has in that word.
 * Prefixes and suffixes (`be-`, `ver-`, `ont-`, `-ing`, `-ster`) are never parts.
 * A linking `s` or `en` stays on the part before it (`levens`, `zieken`), so
 * the parts always join back into the word (a hyphen aside: `ov` + `chipkaart`):
 * `npm run check:content` checks that,
 * and that every word here is in a glossary.
 *
 * One word per line: `word: part = gloss + part = gloss`.
 */
const LINES = `
hoeveel: hoe = how + veel = much
hoelang: hoe = how + lang = long
altijd: al = all + tijd = time
hierbij: hier = here + bij = with
hieronder: hier = here + onder = under
hiernaast: hier = here + naast = next to
hiervandaan: hier = here + vandaan = from
waarvoor: waar = where + voor = for
waarmee: waar = where + mee = with
waarover: waar = where + over = about
waarheen: waar = where + heen = to
waardoor: waar = where + door = through
waarbij: waar = where + bij = at
daardoor: daar = there + door = through
daarvoor: daar = there + voor = for
daarover: daar = there + over = about
daaraan: daar = there + aan = to
zoveel: zo = so + veel = much
evenveel: even = equally + veel = much
dichtbij: dicht = close + bij = by
vlakbij: vlak = right + bij = by
rechtdoor: recht = straight + door = on, through
tegenover: tegen = against + over = across
onderweg: onder = under, along + weg = road
overdag: over = through + dag = day
tekort: te = too + kort = short
mezelf: me = me + zelf = self
jezelf: je = you + zelf = self
zichzelf: zich = oneself + zelf = self
jijzelf: jij = you + zelf = self
vanzelf: van = of + zelf = self
omhoog: om = round + hoog = high
omlaag: om = round + laag = low

overmorgen: over = after + morgen = tomorrow
vanavond: van = of + avond = evening
vanmiddag: van = of + middag = afternoon
vanmorgen: van = of + morgen = morning
vanochtend: van = of + ochtend = morning
vannacht: van = of + nacht = night
morgenochtend: morgen = tomorrow + ochtend = morning
morgenmiddag: morgen = tomorrow + middag = afternoon
morgenavond: morgen = tomorrow + avond = evening
maandagochtend: maandag = Monday + ochtend = morning
maandagavond: maandag = Monday + avond = evening
dinsdagochtend: dinsdag = Tuesday + ochtend = morning
dinsdagavond: dinsdag = Tuesday + avond = evening
woensdagmiddag: woensdag = Wednesday + middag = afternoon
woensdagavond: woensdag = Wednesday + avond = evening
vrijdagochtend: vrijdag = Friday + ochtend = morning
vrijdagmiddag: vrijdag = Friday + middag = afternoon
vrijdagavond: vrijdag = Friday + avond = evening
zaterdagochtend: zaterdag = Saturday + ochtend = morning
zaterdagmiddag: zaterdag = Saturday + middag = afternoon
zaterdagavond: zaterdag = Saturday + avond = evening
zondagochtend: zondag = Sunday + ochtend = morning
zondagavond: zondag = Sunday + avond = evening
vrijdag: vrij = free + dag = day
zondag: zon = sun + dag = day
werkdagen: werk = work + dagen = days
feestdag: feest = party + dag = day
verjaardag: verjaar = have a birthday + dag = day
verjaardagsfeest: verjaardags = birthday + feest = party
koningsdag: konings = king + dag = day
hemelvaartsdag: hemelvaarts = Ascension + dag = day
oudejaarsdag: oude = old + jaars = year + dag = day
bevrijdingsdag: bevrijdings = liberation + dag = day
koopzondag: koop = shopping + zondag = Sunday
koopavond: koop = shopping + avond = evening
goedemorgen: goede = good + morgen = morning
goedemiddag: goede = good + middag = afternoon
goedenavond: goeden = good + avond = evening
gisteravond: gister = yesterday + avond = evening
eergisteren: eer = before + gisteren = yesterday
werktijden: werk = work + tijden = times
lestijden: les = lesson + tijden = times
openingstijden: openings = opening + tijden = times
overuren: over = extra + uren = hours
spreekuur: spreek = speak + uur = hour

achttien: acht = eight + tien = ten
vijftien: vijf = five + tien = ten
zestien: zes = six + tien = ten
zeventien: zeven = seven + tien = ten
negentien: negen = nine + tien = ten
achthonderd: acht = eight + honderd = hundred
driehonderd: drie = three + honderd = hundred
vierhonderd: vier = four + honderd = hundred
tweehonderdvijftig: twee = two + honderd = hundred + vijftig = fifty
eenentwintig: een = one + en = and + twintig = twenty
vierentwintig: vier = four + en = and + twintig = twenty
vijfentwintig: vijf = five + en = and + twintig = twenty
zevenentwintig: zeven = seven + en = and + twintig = twenty
vijfendertig: vijf = five + en = and + dertig = thirty
negenendertig: negen = nine + en = and + dertig = thirty
eenenveertig: een = one + en = and + veertig = forty
vijfenveertig: vijf = five + en = and + veertig = forty
achtenveertig: acht = eight + en = and + veertig = forty
negenenzestig: negen = nine + en = and + zestig = sixty
zevenenzeventig: zeven = seven + en = and + zeventig = seventy
vierentachtig: vier = four + en = and + tachtig = eighty
negenentachtig: negen = nine + en = and + tachtig = eighty
vijfennegentig: vijf = five + en = and + negentig = ninety
zesennegentig: zes = six + en = and + negentig = ninety
negenennegentig: negen = nine + en = and + negentig = ninety
vijfentwintigste: vijfentwintig = twenty-five + ste = -th
anderhalf: ander = second + half = half

buurvrouw: buur = neighbour + vrouw = woman
buurman: buur = neighbour + man = man
buurjongen: buur = neighbour + jongen = boy
buurmeisje: buur = neighbour + meisje = girl
bovenburen: boven = upstairs + buren = neighbours
buurlanden: buur = neighbouring + landen = countries
voornaam: voor = front + naam = name
achternaam: achter = back + naam = name
bijnaam: bij = extra + naam = name
geboortedatum: geboorte = birth + datum = date
geboorteplaats: geboorte = birth + plaats = place
geboorteakte: geboorte = birth + akte = certificate
geboorteaangifte: geboorte = birth + aangifte = registration
woonplaats: woon = live + plaats = place
huisnummer: huis = house + nummer = number
telefoonnummer: telefoon = phone + nummer = number
rekeningnummer: rekening = account + nummer = number
bankrekeningnummer: bank = bank + rekeningnummer = account number
pasnummer: pas = card + nummer = number
alarmnummer: alarm = alarm + nummer = number
burgerservicenummer: burger = citizen + service = service + nummer = number
e-mailadres: e-mail = email + adres = address
persoonsgegevens: persoons = personal + gegevens = details
contactgegevens: contact = contact + gegevens = details
wachtwoord: wacht = guard + woord = word
handtekening: hand = hand + tekening = drawing
werkwoord: werk = work, action + woord = word
werkwoorden: werk = work, action + woorden = words
woordenboek: woorden = words + boek = book

huisarts: huis = home + arts = doctor
huisartsenpraktijk: huisartsen = GPs + praktijk = practice
huisartsenpost: huisartsen = GPs + post = post, station
dierenarts: dieren = animals + arts = doctor
kinderarts: kinder = children + arts = doctor
oogarts: oog = eye + arts = doctor
bedrijfsarts: bedrijfs = company + arts = doctor
tandartsbezoek: tandarts = dentist + bezoek = visit
tandartsenpraktijk: tandartsen = dentists + praktijk = practice
tandartsverzekering: tandarts = dentist + verzekering = insurance
tandartsbehandelingen: tandarts = dentist + behandelingen = treatments
tandpijn: tand = tooth + pijn = pain
kiespijn: kies = molar (back tooth) + pijn = pain
hoofdpijn: hoofd = head + pijn = pain
buikpijn: buik = stomach + pijn = pain
keelpijn: keel = throat + pijn = pain
pijnstiller: pijn = pain + stiller = soother
ziekenhuis: zieken = the sick + huis = house
verpleeghuis: verpleeg = nursing + huis = house
verzorgingshuis: verzorgings = care + huis = house
wachtkamer: wacht = wait + kamer = room
wachtruimte: wacht = wait + ruimte = space
bloeddruk: bloed = blood + druk = pressure
bloedonderzoek: bloed = blood + onderzoek = test
bloedtest: bloed = blood + test = test
laboratoriumonderzoek: laboratorium = laboratory + onderzoek = test
röntgenonderzoek: röntgen = X-ray + onderzoek = examination
griepprik: griep = flu + prik = jab
koortsprik: koorts = fever + prik = jab
wekenprik: weken = weeks + prik = jab
wekenecho: weken = weeks + echo = scan
verwijsbrief: verwijs = refer + brief = letter
doorverwijzing: door = on + verwijzing = referral
doorverwijzen: door = on + verwijzen = to refer
kraamzorg: kraam = childbirth + zorg = care
kraamhulp: kraam = childbirth + hulp = help
thuiszorg: thuis = at home + zorg = care
mantelzorg: mantel = cloak + zorg = care
mantelzorger: mantel = cloak + zorger = carer
jeugdzorg: jeugd = youth + zorg = care
gezondheidszorg: gezondheids = health + zorg = care
zorgverzekering: zorg = care + verzekering = insurance
zorgverzekeraar: zorg = care + verzekeraar = insurer
zorgkosten: zorg = care + kosten = costs
zorgtoeslag: zorg = care + toeslag = allowance
zorgstelsel: zorg = care + stelsel = system
ziektekosten: ziekte = illness + kosten = costs
ziekteverzuim: ziekte = illness + verzuim = absence
ziekteprotocol: ziekte = illness + protocol = procedure
ziekmelding: ziek = sick + melding = report
ziekmeldingsformulier: ziekmeldings = sick report + formulier = form
basisverzekering: basis = basic + verzekering = insurance
levensverwachting: levens = life + verwachting = expectation
bevallingsverlof: bevallings = birth + verlof = leave
zwangerschapsverlof: zwangerschaps = pregnancy + verlof = leave
zwangerschapskleding: zwangerschaps = pregnancy + kleding = clothes
zwangerschapsdiabetes: zwangerschaps = pregnancy + diabetes = diabetes
zwangerschapsvergiftiging: zwangerschaps = pregnancy + vergiftiging = poisoning
borstvoeding: borst = breast + voeding = feeding
keizersnede: keizer = emperor + snede = cut
hoestdrank: hoest = cough + drank = drink
oogziekten: oog = eye + ziekten = diseases
overgewicht: over = too much + gewicht = weight
gebitsproblemen: gebits = teeth + problemen = problems
gezondheidsproblemen: gezondheids = health + problemen = problems
leerproblemen: leer = learning + problemen = problems
gewrichtsklachten: gewrichts = joint + klachten = complaints
wijkverpleegkundige: wijk = district + verpleegkundige = nurse
patiëntenpas: patiënten = patients + pas = card
spoedhulp: spoed = urgent + hulp = help
groeiboekje: groei = growth + boekje = booklet
groeicurve: groei = growth + curve = curve
groeilijn: groei = growth + lijn = line
declaratieformulier: declaratie = claim + formulier = form
consultatiebureau: consultatie = consultation + bureau = office

huiswerk: huis = home + werk = work
huisbaas: huis = house + baas = boss
huurbaas: huur = rent + baas = boss
huurhuis: huur = rent + huis = house
huurwoning: huur = rent + woning = home
huurwoningen: huur = rent + woningen = homes
huurprijs: huur = rent + prijs = price
huurkosten: huur = rent + kosten = costs
huurcontract: huur = rent + contract = contract
huurtoeslag: huur = rent + toeslag = allowance
huisdier: huis = house + dier = animal
huisvuil: huis = house + vuil = waste
huishouden: huis = house + houden = keep
woonkamer: woon = living + kamer = room
badkamer: bad = bath + kamer = room
slaapkamer: slaap = sleep + kamer = room
slaapkamers: slaap = sleep + kamers = rooms
hotelkamer: hotel = hotel + kamer = room
familiekamer: familie = family + kamer = room
vergaderkamer: vergader = meeting + kamer = room
rookkamer: rook = smoking + kamer = room
paskamers: pas = try on + kamers = rooms
woonkosten: woon = housing + kosten = costs
woongroep: woon = living + groep = group
woningmarkt: woning = housing + markt = market
woningnood: woning = housing + nood = need
woningcorporatie: woning = housing + corporatie = corporation
woningbouwvereniging: woning = housing + bouw = building + vereniging = association
benedenwoning: beneden = downstairs + woning = home
tussenwoning: tussen = between + woning = home
eengezinswoning: een = one + gezins = family + woning = home
nieuwbouwhuis: nieuw = new + bouw = built + huis = house
rijtjeshuis: rijtjes = row + huis = house
buurthuis: buurt = neighbourhood + huis = house
buurtfeest: buurt = neighbourhood + feest = party
buurtactiviteiten: buurt = neighbourhood + activiteiten = activities
gemeentehuis: gemeente = municipality + huis = house
achterhuis: achter = back + huis = house
brievenbus: brieven = letters + bus = box
hoofdkraan: hoofd = main + kraan = tap
meterkast: meter = meter + kast = cupboard
meterstand: meter = meter + stand = reading
gasmeters: gas = gas + meters = meters
gasfornuis: gas = gas + fornuis = cooker
stopcontact: stop = plug + contact = contact
stroomstoring: stroom = power + storing = failure
storingsdienst: storings = fault + dienst = service
kortsluiting: kort = short + sluiting = circuit
warmtepomp: warmte = heat + pomp = pump
zonnepanelen: zonne = sun + panelen = panels
gootsteen: goot = gutter + steen = stone
afvalcontainer: afval = waste + container = bin
afvalkalender: afval = waste + kalender = calendar
tuinafval: tuin = garden + afval = waste
restafval: rest = rest + afval = waste
grofvuil: grof = bulky + vuil = waste
vuilniszak: vuilnis = rubbish + zak = bag
vuilniszakken: vuilnis = rubbish + zakken = bags
prullenbakken: prullen = rubbish + bakken = bins
energierekening: energie = energy + rekening = bill
energiekosten: energie = energy + kosten = costs
energiebedrijf: energie = energy + bedrijf = company
energiemaatschappij: energie = energy + maatschappij = company
energielabel: energie = energy + label = label
energiezuinig: energie = energy + zuinig = economical
energiezuinigheid: energie = energy + zuinigheid = economy
brandveiligheid: brand = fire + veiligheid = safety
brandverzekering: brand = fire + verzekering = insurance
brandweer: brand = fire + weer = defence
inboedelverzekering: inboedel = contents + verzekering = insurance
opstalverzekering: opstal = building + verzekering = insurance
geluidsoverlast: geluids = noise + overlast = nuisance
schoonmaak: schoon = clean + maak = make
schoonmaken: schoon = clean + maken = make
schoonmaakwerk: schoonmaak = cleaning + werk = work
schoonmaakmiddelen: schoonmaak = cleaning + middelen = products
koffiezetapparaat: koffie = coffee + zet = make + apparaat = machine
wasmachine: was = laundry + machine = machine
kinderwagen: kinder = child + wagen = carriage
opzegtermijn: opzeg = notice + termijn = period
servicekosten: service = service + kosten = costs
samenwonen: samen = together + wonen = live
inwonen: in = in + wonen = live
scheefwonen: scheef = crooked + wonen = living
daltarief: dal = off-peak + tarief = rate
piektarief: piek = peak + tarief = rate

bushalte: bus = bus + halte = stop
stoplicht: stop = stop + licht = light
stoplichten: stop = stop + lichten = lights
kruispunt: kruis = cross + punt = point
snelweg: snel = fast + weg = road
fietspaden: fiets = bike + paden = paths
parkeerplaats: parkeer = parking + plaats = place
parkeergarage: parkeer = parking + garage = garage
parkeerkaart: parkeer = parking + kaart = ticket
parkeervergunning: parkeer = parking + vergunning = permit
oversteekplaats: oversteek = crossing + plaats = place
verkeersbord: verkeers = traffic + bord = sign
tankstation: tank = fill up + station = station
vliegveld: vlieg = fly + veld = field
vliegtuig: vlieg = fly + tuig = craft
vrachtwagen: vracht = freight + wagen = vehicle
damesfiets: dames = ladies + fiets = bike
fietsdiefstal: fiets = bike + diefstal = theft
autorijden: auto = car + rijden = drive
rijbewijs: rij = drive + bewijs = proof
rijbewijzen: rij = drive + bewijzen = proofs
rijschool: rij = driving + school = school
rijexamen: rij = driving + examen = exam
autogordel: auto = car + gordel = belt
kaartautomaten: kaart = ticket + automaten = machines
geldautomaat: geld = money + automaat = machine
pinautomaat: pin = card payment + automaat = machine
ov-chipkaart: ov = public transport + chipkaart = chip card
weersverwachting: weers = weather + verwachting = expectation
dienstregeling: dienst = service + regeling = schedule
spoorwegen: spoor = rail + wegen = roads
waterweg: water = water + weg = way
waterwegen: water = water + wegen = ways

winkelketens: winkel = shop + ketens = chains
kledingwinkel: kleding = clothes + winkel = shop
webwinkel: web = web + winkel = shop
kringloopwinkel: kringloop = cycle + winkel = shop
supermarkt: super = super + markt = market
rommelmarkt: rommel = junk + markt = market
marktprijs: markt = market + prijs = price
klantenkaart: klanten = customers + kaart = card
klantenservice: klanten = customers + service = service
kortingskaart: kortings = discount + kaart = card
bankpas: bank = bank + pas = card
bankpasje: bank = bank + pasje = card
bibliotheekpas: bibliotheek = library + pas = card
bibliotheekpasje: bibliotheek = library + pasje = card
bibliotheekboek: bibliotheek = library + boek = book
identiteitskaart: identiteits = identity + kaart = card
identiteitsbewijs: identiteits = identity + bewijs = proof
legitimatiebewijs: legitimatie = identification + bewijs = proof
betalingsbewijs: betalings = payment + bewijs = proof
pasfoto: pas = passport + foto = photo
paspoortcontrole: paspoort = passport + controle = check
grenscontroles: grens = border + controles = checks
postkantoor: post = post + kantoor = office
postzegel: post = post + zegel = stamp
politiebureau: politie = police + bureau = station
politieagent: politie = police + agent = officer
uitzendbureau: uitzend = temp + bureau = agency
gastouderbureau: gastouder = childminder + bureau = agency
antidiscriminatiebureau: antidiscriminatie = anti-discrimination + bureau = office
sportcentrum: sport = sport + centrum = centre
sportschool: sport = sport + school = school
zwembad: zwem = swim + bad = bath
zwemles: zwem = swimming + les = lesson
zwemvereniging: zwem = swimming + vereniging = club
voetbal: voet = foot + bal = ball
winkelwagen: winkel = shop + wagen = cart
handdoek: hand = hand + doek = cloth
postpunt: post = post + punt = point
loopband: loop = walk + band = belt
tennisbaan: tennis = tennis + baan = court
tramhalte: tram = tram + halte = stop
zelfscan: zelf = self + scan = scan
zelfscannen: zelf = self + scannen = scan
postbode: post = post + bode = messenger
voetbalveld: voetbal = football + veld = field
maaltijd: maal = meal + tijd = time
keukentafel: keuken = kitchen + tafel = table
sportschoenen: sport = sport + schoenen = shoes
koptelefoon: kop = head + telefoon = phone
regenjas: regen = rain + jas = coat
doorwerken: door = through + werken = work
voetballen: voet = foot + ballen = play ball
voetbalvereniging: voetbal = football + vereniging = club
tennisvereniging: tennis = tennis + vereniging = club
personeelsvereniging: personeels = staff + vereniging = association
dierentuin: dieren = animals + tuin = garden
moestuin: moes = vegetables + tuin = garden
moestuinen: moes = vegetables + tuinen = gardens
schoolplein: school = school + plein = square
appeltaart: appel = apple + taart = pie
groentesoep: groente = vegetable + soep = soup
kookboeken: kook = cook + boeken = books
lievelingseten: lievelings = favourite + eten = food
lievelingsplek: lievelings = favourite + plek = place
lievelingsseizoen: lievelings = favourite + seizoen = season
spijkerbroek: spijker = nail, as in denim + broek = trousers
winterjas: winter = winter + jas = coat
werkkleding: werk = work + kleding = clothes
bedrijfskleding: bedrijfs = company + kleding = clothes
wijnflessen: wijn = wine + flessen = bottles
krentenbollen: krenten = currants + bollen = buns
kipfilets: kip = chicken + filets = fillets
popmuziek: pop = pop + muziek = music
muziekles: muziek = music + les = lesson
muziekschool: muziek = music + school = school
muziekfestivals: muziek = music + festivals = festivals
taalcafé: taal = language + café = café
taalcursus: taal = language + cursus = course
taalles: taal = language + les = lesson
taalklas: taal = language + klas = class
taaltoets: taal = language + toets = test
computercursus: computer = computer + cursus = course
computerklas: computer = computer + klas = class
fietscursus: fiets = cycling + cursus = course
inburgeringscursus: inburgerings = integration + cursus = course
sollicitatiecursus: sollicitatie = job application + cursus = course
sollicitatiegesprek: sollicitatie = job application + gesprek = conversation
sollicitatieformulier: sollicitatie = job application + formulier = form
sollicitatiebrieven: sollicitatie = job application + brieven = letters
functioneringsgesprek: functionerings = performance + gesprek = conversation
groepsles: groeps = group + les = lesson
gymles: gym = PE + les = lesson
gymdocent: gym = PE + docent = teacher
sportlessen: sport = sport + lessen = lessons
sportevenementen: sport = sport + evenementen = events
informatieavond: informatie = information + avond = evening
ouderavond: ouder = parent + avond = evening
rapportavond: rapport = report + avond = evening
avonddienst: avond = evening + dienst = shift
nachtdienst: nacht = night + dienst = shift
nachtshift: nacht = night + shift = shift
werkdienst: werk = work + dienst = shift
oefenexamen: oefen = practice + examen = exam
eindtoets: eind = final + toets = test
rekentoets: reken = maths + toets = test
cito-toets: cito = Cito + toets = test
basisschool: basis = basic + school = school
basisscholen: basis = basic + scholen = schools
basisonderwijs: basis = basic + onderwijs = education
vervolgonderwijs: vervolg = further + onderwijs = education
schooljaar: school = school + jaar = year
schooltas: school = school + tas = bag
schoolreis: school = school + reis = trip
schoolreisje: school = school + reisje = trip
schoolreisjes: school = school + reisjes = trips
schoolgids: school = school + gids = guide
schoolplanner: school = school + planner = planner
brugklas: brug = bridge + klas = class
lesgeld: les = lesson + geld = money
lesgeven: les = lesson + geven = give
leerplicht: leer = learning + plicht = duty
leerplichtig: leer = learning + plichtig = obliged
kinderopvang: kinder = children + opvang = care
kinderopvangtoeslag: kinderopvang = childcare + toeslag = allowance
kinderbijslag: kinder = children + bijslag = allowance
kinderdagverblijf: kinder = children + dag = day + verblijf = stay
peuterspeelzaal: peuter = toddler + speel = play + zaal = room
studiefinanciering: studie = study + financiering = funding
studieleningen: studie = study + leningen = loans
studieportaal: studie = study + portaal = portal
bacheloropleiding: bachelor = bachelor + opleiding = programme
masteropleiding: master = master + opleiding = programme
voltijdopleiding: voltijd = full-time + opleiding = course
knutselmiddag: knutsel = crafts + middag = afternoon
aardrijkskunde: aardrijks = earth + kunde = knowledge
verpleegkunde: verpleeg = nursing + kunde = knowledge
lactatiekundige: lactatie = lactation + kundige = expert
verpleegkundige: verpleeg = nursing + kundige = expert
verloskundige: verlos = deliver + kundige = expert
verpleegadres: verpleeg = nursing + adres = address

werkgever: werk = work + gever = giver
werkgevers: werk = work + gevers = givers
werknemer: werk = work + nemer = taker
werknemers: werk = work + nemers = takers
werkervaring: werk = work + ervaring = experience
werkoverleg: werk = work + overleg = meeting
werkvloer: werk = work + vloer = floor
werkbriefje: werk = work + briefje = slip
werkhervatting: werk = work + hervatting = resumption
werkloosheidsuitkering: werkloosheids = unemployment + uitkering = benefit
bijstandsuitkering: bijstands = welfare + uitkering = benefit
aow-uitkering: aow = state pension + uitkering = benefit
ww-uitkering: ww = unemployment + uitkering = benefit
vrijwilligerswerk: vrijwilligers = volunteers + werk = work
fabriekswerk: fabrieks = factory + werk = work
loondienst: loon = wage + dienst = service
loonstrookje: loon = wage + strookje = slip
salarisstrook: salaris = salary + strook = slip
loonheffing: loon = wage + heffing = levy
loonheffingskorting: loonheffings = payroll tax + korting = credit
minimumloon: minimum = minimum + loon = wage
brutosalaris: bruto = gross + salaris = salary
nettosalaris: netto = net + salaris = salary
brutolonen: bruto = gross + lonen = wages
vakantiedagen: vakantie = holiday + dagen = days
vakantiegeld: vakantie = holiday + geld = money
kerstvakantie: kerst = Christmas + vakantie = holiday
proeftijd: proef = trial + tijd = time
ondernemingsraad: ondernemings = company + raad = council
ondernemingsplan: ondernemings = company + plan = plan
arbeidsmarkt: arbeids = labour + markt = market
arbeidsovereenkomst: arbeids = labour + overeenkomst = agreement
arbeidsvoorwaarden: arbeids = labour + voorwaarden = conditions
arbeidsconflict: arbeids = labour + conflict = conflict
arbeidsongeschikt: arbeids = work + ongeschikt = unfit
bedrijfskosten: bedrijfs = business + kosten = costs
bedrijfsfeestjes: bedrijfs = company + feestjes = parties
pensioenleeftijd: pensioen = pension + leeftijd = age
pensioenfonds: pensioen = pension + fonds = fund
pensioenbetalingen: pensioen = pension + betalingen = payments
vakkenvuller: vakken = shelves + vuller = filler
onkostenvergoeding: onkosten = expenses + vergoeding = allowance
reiskosten: reis = travel + kosten = costs
reisverzekering: reis = travel + verzekering = insurance
notitieboek: notitie = note + boek = book
ploegendiensten: ploegen = teams + diensten = shifts
winstverwachting: winst = profit + verwachting = expectation

belastingdienst: belasting = tax + dienst = service
belastingaangifte: belasting = tax + aangifte = return
belastingformulier: belasting = tax + formulier = form
belastingbedrag: belasting = tax + bedrag = amount
belastingkorting: belasting = tax + korting = credit
belastingtarief: belasting = tax + tarief = rate
belastinginkomsten: belasting = tax + inkomsten = income
belastingontduiking: belasting = tax + ontduiking = evasion
inkomstenbelasting: inkomsten = income + belasting = tax
wegenbelasting: wegen = roads + belasting = tax
zaakbelasting: zaak = property + belasting = tax
betaalrekening: betaal = pay + rekening = account
jaarrekening: jaar = year + rekening = statement
jaaropgave: jaar = year + opgave = statement
geldbedrag: geld = money + bedrag = amount
totaalbedrag: totaal = total + bedrag = amount
einddatum: eind = end + datum = date
betalingsherinnering: betalings = payment + herinnering = reminder
internetabonnement: internet = internet + abonnement = subscription
internetbankieren: internet = internet + bankieren = banking
verblijfsvergunning: verblijfs = residence + vergunning = permit
verblijfsdocument: verblijfs = residence + document = document
vergunningaanvraag: vergunning = permit + aanvraag = application
naturalisatiedienst: naturalisatie = naturalisation + dienst = service
slachtofferhulp: slachtoffer = victim + hulp = help
volksverzekering: volks = national + verzekering = insurance
verzekeringsmaatschappij: verzekerings = insurance + maatschappij = company
aansprakelijkheidsverzekering: aansprakelijkheids = liability + verzekering = insurance
arbeidsongeschiktheidsverzekering: arbeidsongeschiktheids = disability + verzekering = insurance
meldingsformulier: meldings = report + formulier = form
aangifteformulier: aangifte = police report + formulier = form
klachtenformulier: klachten = complaints + formulier = form
reparatieformulier: reparatie = repair + formulier = form
reparatieverzoek: reparatie = repair + verzoek = request
verliesformulier: verlies = loss + formulier = form
aanmeldformulier: aanmeld = sign-up + formulier = form
inschrijfformulier: inschrijf = registration + formulier = form
instructiebrief: instructie = instruction + brief = letter
blaastest: blaas = blow + test = test

grondwet: grond = foundation + wet = law
wetboek: wet = law + boek = book
wetsvoorstellen: wets = law + voorstellen = proposals
strafrecht: straf = punishment + recht = law
kiesrecht: kies = vote + recht = right
stemrecht: stem = vote + recht = right
rechtbank: recht = justice + bank = bench
rechtbanken: recht = justice + banken = benches
rechtszaal: rechts = court + zaal = room
rechtszaak: rechts = court + zaak = case
rechtszaken: rechts = court + zaken = cases
rechtsstaat: rechts = law + staat = state
rechtsorgaan: rechts = legal + orgaan = body
staatshoofd: staats = state + hoofd = head
hoofdstad: hoofd = main + stad = city
hoofdstuk: hoofd = main + stuk = piece
hoofdverantwoordelijk: hoofd = chief + verantwoordelijk = responsible
gemeenteraad: gemeente = municipality + raad = council
ministerraad: minister = minister + raad = council
raadsleden: raads = council + leden = members
provinciebestuur: provincie = province + bestuur = government
overheidsuitgaven: overheids = government + uitgaven = spending
pensioenuitgaven: pensioen = pension + uitgaven = spending
persvrijheid: pers = press + vrijheid = freedom
volksstemming: volks = people + stemming = vote
volkslied: volks = national + lied = song
burgemeester: burge = citizen (burger) + meester = master
kiesdrempel: kies = election + drempel = threshold
kersttoespraak: kerst = Christmas + toespraak = speech
krantenartikelen: kranten = newspaper + artikelen = articles
wijkkrant: wijk = neighbourhood + krant = newspaper
bestemmingsplannen: bestemmings = land use + plannen = plans
rekenkamer: reken = count + kamer = chamber
wereldoorlog: wereld = world + oorlog = war
wereldoorlogen: wereld = world + oorlogen = wars
munteenheid: munt = coin + eenheid = unit
zeeniveau: zee = sea + niveau = level
zeevaarder: zee = sea + vaarder = sailor
landbouw: land = land + bouw = farming
hittegolf: hitte = heat + golf = wave
sneeuwstorm: sneeuw = snow + storm = storm
watersnoodramp: watersnood = flood + ramp = disaster
concentratiekamp: concentratie = concentration + kamp = camp
concentratiekampen: concentratie = concentration + kampen = camps
kunstwerken: kunst = art + werken = works
kunstbeweging: kunst = art + beweging = movement
dagboek: dag = day + boek = book
gastarbeiders: gast = guest + arbeiders = workers
ontdekkingsreiziger: ontdekkings = discovery + reiziger = traveller
kerstboom: kerst = Christmas + boom = tree
stroopwafel: stroop = syrup + wafel = waffle
oliebollen: olie = oil + bollen = balls
homohuwelijk: homo = gay + huwelijk = marriage
levensstijl: levens = life + stijl = style
levensstijlen: levens = life + stijlen = styles
milieubeleid: milieu = environment + beleid = policy
defensiebeleid: defensie = defence + beleid = policy
dodenherdenking: doden = the dead + herdenking = remembrance
geheimhouding: geheim = secret + houding = keeping
inzamelingsbakken: inzamelings = collection + bakken = bins
kledinginzamelingsactie: kleding = clothes + inzamelings = collection + actie = drive
fruitschillen: fruit = fruit + schillen = peels
gft-container: gft = green waste + container = bin
gft-afval: gft = vegetable, fruit, garden + afval = waste
wc-reiniger: wc = toilet + reiniger = cleaner
zelfredzaamheid: zelf = self + redzaamheid = coping
zelfreflectie: zelf = self + reflectie = reflection
pestkoppen: pest = bully + koppen = heads

langskomen: langs = by + komen = come
langskomt: langs = by + komt = comes
langsgaan: langs = by + gaan = go
meenemen: mee = along + nemen = take
meegenomen: mee = along + genomen = taken
meegaat: mee = along + gaat = goes
meedoen: mee = along + doen = do
meerijden: mee = along + rijden = ride
meepraten: mee = along + praten = talk
meeverzekerd: mee = along + verzekerd = insured
uitnodigen: uit = out + nodigen = invite
uitgaan: uit = out + gaan = go
uitgang: uit = out + gang = way
uitstappen: uit = out + stappen = step
uitzetten: uit = out, off + zetten = put
uitleg: uit = out + leg = lay
uitleggen: uit = out + leggen = lay
uitverkocht: uit = out + verkocht = sold
uitverkoop: uit = out + verkoop = sale
uitbetaald: uit = out + betaald = paid
uitgeeft: uit = out + geeft = gives
uitgevallen: uit = out + gevallen = fallen
ingang: in = in + gang = way
instappen: in = in + stappen = step
ingestapt: in = in + gestapt = stepped
invullen: in = in + vullen = fill
inschrijven: in = in + schrijven = write
ingeschreven: in = in + geschreven = written
inschrijft: in = in + schrijft = writes
inchecken: in = in + checken = check
ingecheckt: in = in + gecheckt = checked
inleveren: in = in + leveren = deliver
innemen: in = in + nemen = take
inneemt: in = in + neemt = takes
inspreken: in = in + spreken = speak
ingesproken: in = in + gesproken = spoken
ingebroken: in = in + gebroken = broken
inkomen: in = in + komen = come
inhoud: in = in + houd = hold
inschakelen: in = in + schakelen = switch
binnenkomen: binnen = inside + komen = come
binnenlaten: binnen = inside + laten = let
binnenkrijgen: binnen = inside + krijgen = get
binnenkort: binnen = within + kort = short
opbellen: op = up + bellen = call
opgebeld: op = up + gebeld = called
opstaan: op = up + staan = stand
opgestaan: op = up + gestaan = stood
opsta: op = up + sta = stand
ophalen: op = up + halen = fetch
opgehaald: op = up + gehaald = fetched
ophangen: op = up + hangen = hang
opschrijven: op = up, down + schrijven = write
opsturen: op = on + sturen = send
opgestuurd: op = on + gestuurd = sent
opzeggen: op = up + zeggen = say
opgeven: op = up + geven = give
oppassen: op = on + passen = watch
oppas: op = on + pas = watch
opnieuw: op = on + nieuw = new
opvolgen: op = up + volgen = follow
opstellen: op = up + stellen = set
afzeggen: af = off + zeggen = say
afgezegd: af = off + gezegd = said
afspreken: af = off + spreken = speak
afmaken: af = finished + maken = make
afslaan: af = off + slaan = turn
afhalen: af = off + halen = fetch
afrekenen: af = off + rekenen = count
afwachten: af = off + wachten = wait
afkeuren: af = off + keuren = judge
aankomen: aan = at + komen = come
aangekomen: aan = at + gekomen = come
aanmelden: aan = on + melden = report
aanmelding: aan = on + melding = report
aangemeld: aan = on + gemeld = reported
aanvragen: aan = on + vragen = ask
aanvraag: aan = on + vraag = request
aangevraagd: aan = on + gevraagd = asked
aangeven: aan = on + geven = give
aangegeven: aan = on + gegeven = given
aankoop: aan = on + koop = buy
aanpassen: aan = to + passen = fit
aanbieden: aan = to + bieden = offer
aanbiedt: aan = to + biedt = offers
aangeboden: aan = to + geboden = offered
aankijken: aan = at + kijken = look
doorgeven: door = on + geven = give
doorgegeven: door = on + gegeven = given
doorgaat: door = on + gaat = goes
doorlopen: door = on + lopen = walk
doornemen: door = through + nemen = take
doorverbinden: door = through + verbinden = connect
terugbellen: terug = back + bellen = call
terugbrengen: terug = back + brengen = bring
terugbrengt: terug = back + brengt = brings
teruggeven: terug = back + geven = give
teruggeeft: terug = back + geeft = gives
terugkrijgen: terug = back + krijgen = get
terugkrijgt: terug = back + krijgt = gets
terugsturen: terug = back + sturen = send
teruggestuurd: terug = back + gestuurd = sent
terugbetalen: terug = back + betalen = pay
terugbetaling: terug = back + betaling = payment
terugvragen: terug = back + vragen = ask
dichtdoen: dicht = shut + doen = do
dichtgaat: dicht = shut + gaat = goes
dichtdraaien: dicht = shut + draaien = turn
thuiswerken: thuis = at home + werken = work
thuisgebleven: thuis = at home + gebleven = stayed
schoongemaakt: schoon = clean + gemaakt = made
schoonmaakt: schoon = clean + maakt = makes
kennismaken: kennis = acquaintance + maken = make
vastmaken: vast = fixed + maken = make
deelnemen: deel = part + nemen = take
hardlopen: hard = fast + lopen = run
stopzetten: stop = stop + zetten = put
weggooien: weg = away + gooien = throw
weggaan: weg = away + gaan = go
overwerken: over = extra + werken = work
overwerkt: over = extra + werkt = works
overstappen: over = over + stappen = step
overnachten: over = over + nachten = nights
bijwerken: bij = up + werken = work
bijleren: bij = more + leren = learn
navragen: na = after + vragen = ask
verhuiswagen: verhuis = move house + wagen = van
fietsenmaker: fietsen = bicycles + maker = maker
tennisclub: tennis = tennis + club = club
rijksmuseum: rijks = national + museum = museum
vrijmarkt: vrij = free + markt = market
vuurwerk: vuur = fire + werk = work
werkdag: werk = work + dag = day
`

export type WordParts = readonly (readonly [nl: string, en: string])[]

function parse(text: string): Record<string, WordParts> {
  const out: Record<string, WordParts> = {}
  for (const line of text.split('\n')) {
    const at = line.indexOf(': ')
    if (at < 0) continue
    out[line.slice(0, at).trim()] = line
      .slice(at + 2)
      .split(' + ')
      .map((p) => {
        const [nl, en] = p.split(' = ')
        return [nl.trim(), (en ?? '').trim()] as const
      })
  }
  return out
}

export const WORD_PARTS: Record<string, WordParts> = parse(LINES)

/** The parts a saved word is written with, or null when it is not a compound listed here. */
export function wordParts(word: string): WordParts | null {
  return WORD_PARTS[word] ?? null
}
