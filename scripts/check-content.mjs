/**
 * Checks the games' Dutch content for self-consistency: answers that are not
 * among their own options, dates whose weekday is wrong, decoys without an
 * explanation, model answers that fail the app's own checker. Run with
 * `npm run check:content`. It reads the TypeScript sources directly.
 */
import { register } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

register('./content-hooks.mjs', import.meta.url)

const base = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'games')
const problems = []
const ok = (cond, msg) => { if (!cond) problems.push(msg) }

const w = await import(`${base}/schrijven/werkwoorden/data.ts`)
for (const it of w.items) {
  ok(it.options.includes(it.answer), `werkwoorden ${it.id}: answer "${it.answer}" not among options`)
  ok(it.sentence.includes('___'), `werkwoorden ${it.id}: no gap`)
  for (const a of it.accept ?? []) ok(it.options.includes(a), `werkwoorden ${it.id}: accept "${a}" not an option`)
  // The table shown after a right answer has to agree with the item itself.
  const conj = w.CONJUGATIONS[it.infinitive]
  ok(conj !== undefined, `werkwoorden ${it.id}: no conjugation table for "${it.infinitive}"`)
  if (conj === undefined) continue
  const forms = w.FORM_ROWS.map(row => conj[row.key].toLowerCase())
  for (const given of [it.answer, ...(it.accept ?? [])]) {
    ok(forms.includes(given.toLowerCase()), `werkwoorden ${it.id}: "${given}" is not a form in the ${it.infinitive} table`)
  }
}
for (const [inf, conj] of Object.entries(w.CONJUGATIONS)) {
  for (const row of w.FORM_ROWS) ok(conj[row.key]?.length > 0, `werkwoorden: ${inf} has no ${row.key} form`)
  ok(conj.vraag.endsWith('jij?'), `werkwoorden: ${inf} question form "${conj.vraag}" should end in "jij?"`)
  ok(conj.note.length > 10, `werkwoorden: ${inf} has no note`)
  ok(w.items.some(it => it.infinitive === inf), `werkwoorden: ${inf} has a table but no item`)
}
console.log(`werkwoorden: ${w.items.length} items, ${Object.keys(w.CONJUGATIONS).length} conjugation tables`)

const v = await import(`${base}/schrijven/voltooid/data.ts`)
for (const it of v.items) {
  ok(it.auxOptions.includes(it.aux), `voltooid ${it.id}: aux "${it.aux}" not among options`)
  ok(it.auxOptions.length === 2, `voltooid ${it.id}: expected 2 aux options`)
  ok(/^[a-zäëïöü]/.test(it.participle), `voltooid ${it.id}: participle looks odd`)
}
console.log(`voltooid: ${v.items.length} items`)

const s = await import(`${base}/schrijven/spelling/data.ts`)
for (const it of s.items) ok(it.from !== it.to, `spelling ${it.id}: from equals to`)
console.log(`spelling: ${s.items.length} items`)

const n = await import(`${base}/schrijven/nietgeen/data.ts`)
for (const it of n.items) {
  ok(it.position >= 0 && it.position <= it.tokens.length, `nietgeen ${it.id}: position out of range`)
  ok(!it.tokens.some(t => t === 'niet' || t === 'geen' || t === 'een'), `nietgeen ${it.id}: tokens still contain a negation or "een"`)
}
console.log(`nietgeen: ${n.items.length} items`)

const vw = await import(`${base}/schrijven/voegwoorden/data.ts`)
for (const it of vw.items) {
  ok(it.options.includes(it.connector), `voegwoorden ${it.id}: connector not among options`)
  ok(it.verbIndex >= 0 && it.verbIndex < it.clause2.length, `voegwoorden ${it.id}: verbIndex out of range`)
  const subs = it.options.filter(o => vw.SUBORDINATING.includes(o))
  const mains = it.options.filter(o => !vw.SUBORDINATING.includes(o))
  ok(subs.length > 0 && mains.length > 0, `voegwoorden ${it.id}: options don't mix both orders (too easy)`)
  if (it.connector === 'want' || it.connector === 'omdat') {
    const twin = it.connector === 'want' ? 'omdat' : 'want'
    ok(!it.options.includes(twin), `voegwoorden ${it.id}: "${twin}" offered alongside the correct "${it.connector}" — both would be right`)
  }
}
console.log(`voegwoorden: ${vw.items.length} items`)

const q = await import(`${base}/schrijven/vragen/data.ts`)
for (const it of q.items) {
  ok(it.question.endsWith('?'), `vragen ${it.id}: model question has no question mark`)
  ok(!it.accept.includes(it.question), `vragen ${it.id}: accept duplicates the model answer`)
}
console.log(`vragen: ${q.items.length} items`)

const r = await import(`${base}/schrijven/uofje/data.ts`)
for (const m of r.messages) {
  const toggles = m.parts.filter(r.isToggle)
  ok(toggles.length >= 3, `uofje ${m.id}: fewer than 3 toggles`)
  for (const t of toggles) ok(t.formeel !== t.informeel, `uofje ${m.id}: toggle "${t.label}" has identical variants`)
}
console.log(`uofje: ${r.messages.length} messages`)

const b = await import(`${base}/schrijven/bouwstenen/data.ts`)
for (const sit of b.situations) {
  ok(sit.slots.length === 4, `bouwstenen ${sit.id}: expected 4 slots`)
  for (const slot of sit.slots) {
    const good = slot.options.filter(o => o.ok)
    ok(good.length === 1, `bouwstenen ${sit.id}/${slot.label}: ${good.length} correct options (want exactly 1)`)
    for (const o of slot.options) ok(o.ok ? o.why === '' : o.why.length > 10, `bouwstenen ${sit.id}/${slot.label}: missing explanation for a decoy`)
  }
}
console.log(`bouwstenen: ${b.situations.length} situations`)

// --- The four exam-task games ------------------------------------------------
const tc = await import(`${base}/schrijven/taken/checks.ts`)
const textGames = [
  ['formeel', (await import(`${base}/schrijven/formeel/data.ts`)).tasks],
  ['informeel', (await import(`${base}/schrijven/informeel/data.ts`)).tasks],
  ['wijkkrant', (await import(`${base}/schrijven/wijkkrant/data.ts`)).tasks],
]
const fo = await import(`${base}/schrijven/formulieren/data.ts`)
const fc = await import(`${base}/schrijven/formulieren/checks.ts`)
const ff = await import(`${base}/schrijven/formulieren/fields.ts`)

// A weekday next to a date has to be that date's weekday (in 2026).
const WEEKDAY_NAMES = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag']
const MONTH_NAMES = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december']
function datesAgree(where, text) {
  for (const m of text.matchAll(/\b(maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag) (\d{1,2}) (januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)\b/g)) {
    const real = WEEKDAY_NAMES[new Date(Date.UTC(2026, MONTH_NAMES.indexOf(m[3]), Number(m[2]))).getUTCDay()]
    ok(real === m[1], `${where}: "${m[0]}" is a ${real} in 2026`)
  }
}

for (const [game, tasks] of textGames) {
  const ids = new Set()
  for (const t of tasks) {
    ok(!ids.has(t.id), `${game}: duplicate id ${t.id}`)
    ids.add(t.id)
    ok(t.points.length >= 3, `${game} ${t.id}: fewer than 3 points`)
    // The model is what the owner copies the habits of: no issue at all, advice included.
    for (const issue of tc.textIssues({ task: t, body: t.model, name: 'Anish', covered: new Set() })) {
      ok(false, `${game} ${t.id}: model answer gets "${issue.title}": ${issue.explain}`)
    }
    for (const p of t.points) {
      ok(tc.hasKeyword(p.example, p.keywords), `${game} ${t.id}/${p.id}: the example doesn't match its own point`)
      for (const issue of tc.grammarAdvice(p.example)) ok(false, `${game} ${t.id}/${p.id}: example gets "${issue.title}"`)
      datesAgree(`${game} ${t.id}/${p.id}`, p.example)
    }
    datesAgree(`${game} ${t.id}`, t.model)
  }
  console.log(`${game}: ${tasks.length} tasks, ${tasks.filter(t => t.exam).length} from the practice exams, model answers pass`)
}

// The text checker must catch the classic slips.
const formal = textGames[0][1][0]
const informal = textGames[1][1][0]
const flaggedText = (task, body, name = 'Anish') =>
  tc.textIssues({ task, body, name, covered: new Set() }).map(i => i.id)
ok(flaggedText(formal, '').includes('leeg'), 'taken: empty text should give "leeg"')
ok(flaggedText(formal, 'Ik ben ziek.').some(id => id.startsWith('punt-')), 'taken: a one-line text should miss points')
ok(flaggedText(formal, 'Kun jij mij helpen?').includes('register'), 'taken: je in a formal e-mail should fail register')
ok(flaggedText(informal, 'Kunt u mij helpen?').includes('register'), 'taken: u in an informal e-mail should fail register')
ok(flaggedText(formal, 'ik ben ziek.').includes('hoofdletter'), 'taken: a small letter should fail "hoofdletter"')
ok(flaggedText(formal, 'Ik ben ziek').includes('punt'), 'taken: no full stop should fail "punt"')
ok(flaggedText(formal, formal.model, '').includes('naam'), 'taken: a missing name should fail "naam"')
ok(flaggedText(formal, 'Morgen ik kom niet.').includes('inversie'), 'taken: "Morgen ik kom" should warn on inversion')
ok(flaggedText(formal, 'Op maandag ik kan niet.').includes('inversie'), 'taken: "Op maandag ik kan" should warn on inversion')
ok(flaggedText(formal, 'Ik kom niet, omdat ik ben ziek.').includes('omdat'), 'taken: "omdat ik ben ziek" should warn')
ok(!flaggedText(formal, 'Ik kom niet, omdat ik ziek ben.').includes('omdat'), 'taken: "omdat ik ziek ben" is right')
ok(!flaggedText(formal, 'Ik kom niet, omdat ik moet werken.').includes('omdat'), 'taken: "omdat ik moet werken" is right')
ok(flaggedText(formal, 'Ik kom niet, want ik ziek ben.').includes('want'), 'taken: "want ik ziek ben" should warn')
ok(!flaggedText(formal, 'Ik kom niet, want mijn zus gaat trouwen.').includes('want'), 'taken: "want mijn zus gaat trouwen" is right')
ok(flaggedText(formal, 'Hij word morgen beter.').includes('dt'), 'taken: "hij word" should warn on -dt')
ok(flaggedText(formal, 'Beste meneer, ik ben ziek.').includes('aanhef'), 'taken: a repeated greeting should be pointed out')
ok(flaggedText(formal, 'Schrijf dat u de afspraak wilt verzetten.').includes('opdracht'), 'taken: a copied instruction should be pointed out')

// Forms: every example answer passes; the field formats hold.
const today = new Date(2026, 9, 4)
let questionCount = 0
for (const form of fo.forms) {
  for (const section of form.sections) {
    if (section.kind === 'choice') ok(section.choice.options.length >= 2, `formulieren ${form.id}: a choice with one option`)
    if (section.kind !== 'question') continue
    const q = section.question
    questionCount += 1
    for (const issue of fc.answerIssues(q, q.example, false)) ok(false, `formulieren ${form.id}/${q.id}: example gets "${issue.title}": ${issue.explain}`)
    datesAgree(`formulieren ${form.id}/${q.id}`, q.example)
  }
  // A form filled in with the sample values and the examples has nothing left to fix.
  const values = {}
  for (const section of form.sections) {
    if (section.kind === 'fields') for (const field of section.fields) values[field.id] = ff.sampleValue(field.kind, today)
    else if (section.kind === 'choice') values[section.choice.id] = section.choice.options[0]
    else values[section.question.id] = section.question.example
  }
  for (const issue of fc.formIssues({ form, values, covered: new Set(), today })) ok(false, `formulieren ${form.id}: a filled-in form still gets "${issue.title}"`)
}
const someQ = fo.forms[0].sections.find(s => s.kind === 'question').question
const flaggedAnswer = (text) => fc.answerIssues(someQ, text, false).map(i => i.id.replace(`${someQ.id}-`, ''))
ok(flaggedAnswer('Soep.').includes('lengte'), 'formulieren: a one-word answer should fail "lengte"')
ok(flaggedAnswer('ik wil soep leren koken').includes('hoofdletter'), 'formulieren: no capital should fail')
ok(flaggedAnswer('Ik wil graag iets nieuws doen.').includes('antwoord'), 'formulieren: an answer without a dish should fail "antwoord"')
ok(flaggedAnswer('Ik wil soep koken, als je wilt.').includes('register'), 'formulieren: je on a form should fail register')
const fieldCases = [
  ['birthdate', '03-03-1990', true], ['birthdate', '3-3-1990', true], ['birthdate', '1990-03-03', false],
  ['birthdate', '31-02-1990', false], ['birthdate', '03-03-2030', false],
  ['today', '04-10-2026', true], ['today', '05-10-2026', false],
  ['postcode', '3512 AB', true], ['postcode', '3512 ab', false], ['postcode', '0512 AB', false],
  ['bsn', '123456782', true], ['bsn', '12345678', false],
  ['tel', '06-12345678', true], ['tel', '0612345678', true], ['tel', '612345678', false],
  ['email', 'sara.haddad@mail.nl', true], ['email', 'sara.haddad@mail', false],
  ['fullname', 'Sara Haddad', true], ['fullname', 'Sara', false], ['fullname', 'Sara van der Berg', true],
  ['street', 'Kerkstraat 12', true], ['street', 'Molenweg 5b', true], ['street', 'kerkstraat 12', false], ['street', 'Kerkstraat', false],
  ['place', 'Utrecht', true], ['place', "'s-Hertogenbosch", true], ['place', 'utrecht', false],
]
for (const [kind, value, expected] of fieldCases) {
  ok(ff.fieldValid(kind, value, today) === expected, `formulieren: ${kind} "${value}" should be ${expected ? 'accepted' : 'rejected'}`)
}
console.log(`formulieren: ${fo.forms.length} forms, ${questionCount} open questions, examples pass, filled-in forms pass`)

// Every Dutch word these games show must have a gloss, or it renders without a
// tooltip (AGENTS.md section 7). Names and places are not glossed.
const glossary = await import(`${base}/glossary.ts`)
const NOT_GLOSSED = new Set([
  'anish', 'nalabanda', 'anna', 'sam', 'jan', 'vries', 'linde', 'brug', 'oost', 'vers', 'wetering',
  'noord', 'utrecht', 'kerkstraat', 'yoga', 'a',
  'visser', 'boer', 'sanne', 'smit', 'bakker', 'jansen', 'noor', 'peters', 'koster', 'dekker', 'hendriks',
  'mulder', 'yasmina', 'lotte', 'fatma', 'daan', 'mark', 'sara', 'tim', 'lisa', 'emma', 'ilse', 'ruben',
  'rotterdam', 'amsterdam', 'molenstraat', 'b', 'x', 'india',
  'pieter', 'fatima', 'joris', 'ahmed', 'eva', 'spanje',
  // Names, towns and countries in the Luisteren sentences and conversations
  'amersfoort', 'breda', 'delft', 'den', 'dorpsstraat', 'duitsland', 'groningen', 'haag', 'haarlem', 'italië', 'kees', 'leiden', 'lina', 'lindestraat', 'marokko', 'milan', 'parijs', 'peter', 'regenboog', 'sandra', 'schoolstraat', 'sem', 'stationsstraat', 'tom', 'toms', 'turkije', 'zwolle',
])
const unglossed = new Map()
function needsGloss(where, text) {
  for (const word of text.match(/[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*/g) ?? []) {
    if (NOT_GLOSSED.has(word.toLowerCase()) || glossary.lookupWord(word)) continue
    if (!unglossed.has(word.toLowerCase())) unglossed.set(word.toLowerCase(), where)
  }
}
for (const sit of b.situations) {
  for (const point of sit.brief) needsGloss(`bouwstenen ${sit.id}`, point)
  for (const slot of sit.slots) for (const o of slot.options) needsGloss(`bouwstenen ${sit.id}`, o.text)
}
for (const [game, tasks] of textGames) {
  for (const t of tasks) {
    const frame = t.frame.kind === 'mail' ? [t.frame.subject, t.frame.greeting, t.frame.closing]
      : t.frame.kind === 'note' ? [t.frame.greeting, ...t.frame.closing] : [t.frame.lead]
    const texts = [t.title, t.situation, t.intro ?? '', ...t.bullets, ...t.instructions, ...frame, t.model,
      ...t.points.flatMap(p => [p.starter, p.example])]
    for (const text of texts) needsGloss(`${game} ${t.id}`, text)
  }
}
for (const form of fo.forms) {
  const texts = [form.title, form.situation, form.formTitle, ...form.instructions]
  for (const section of form.sections) {
    if (section.kind === 'fields') texts.push(section.heading, ...section.fields.map(f => f.label))
    else if (section.kind === 'choice') texts.push(section.choice.heading, ...section.choice.options)
    else texts.push(section.question.question, section.question.starter, section.question.example)
  }
  for (const text of texts) needsGloss(`formulieren ${form.id}`, text)
}
needsGloss('frame', 'Van Aan Onderwerp')
const tpl = await import(`${base}/schrijven/taken/templates.ts`)
for (const [name, template] of Object.entries(tpl)) for (const line of template.lines) needsGloss(`template ${name}`, line.nl)
// Route volgen: the voicemail has to say what the questions ask, and the traps
// have to be there: both turns in a `niet` line, the opposite side in a `side` line.
const rv = await import(`${base}/luisteren/route/data.ts`)
ok(rv.routes.length >= 40, `route: only ${rv.routes.length} routes (aim for 40+)`)
const routeIds = new Set()
for (const r of rv.routes) {
  ok(!routeIds.has(r.id), `route ${r.id}: id appears twice`)
  routeIds.add(r.id)
  ok(new Set(r.stops.map(s => s.landmark)).size === r.stops.length, `route ${r.id}: a landmark appears twice`)
  ok(r.park !== r.decoy, `route ${r.id}: the parking answer is also the ruled-out place`)
  // Under 15 seconds of speech: a computer voice reads about 2.5 words a second.
  const words = r.sentences.join(' ').split(/\s+/).length
  ok(words <= 32, `route ${r.id}: ${words} words, longer than about 13 seconds`)
  for (const s of r.stops) {
    const right = rv.TURN_WORD[s.turn]
    ok(s.sentence.toLowerCase().includes(s.landmark) && s.sentence.includes(right), `route ${r.id}: "${s.sentence}" does not name ${s.landmark} and ${right}`)
    const others = rv.TURNS.filter(t => t !== s.turn).map(t => rv.TURN_WORD[t])
    if (s.style === 'niet') {
      ok(s.sentence.includes(`niet ${rv.TURN_WORD[rv.NOT_TURN[s.turn]]}, maar ${right}`), `route ${r.id}: "${s.sentence}" is not a niet-maar trap`)
    } else {
      ok(others.every(w => !s.sentence.includes(w)), `route ${r.id}: "${s.sentence}" names a second turn`)
    }
    if (s.style === 'side') ok(s.turn === 'S' || !rv.SIDE_WORD[s.turn].startsWith(s.turn === 'L' ? 'links' : 'rechts'), `route ${r.id}: side word matches the turn`)
    needsGloss(`route ${r.id}`, s.sentence)
    needsGloss(`route ${r.id}`, s.question)
  }
  ok(r.parkSentences.some(t => t.includes(rv.PARK_PLACE[r.park])), `route ${r.id}: parking answer not said`)
  ok(r.parkSentences.includes(rv.PARK_REASON[r.decoy]), `route ${r.id}: ruled-out place not said`)
  for (const t of r.sentences) needsGloss(`route ${r.id}`, t)
}
for (const t of rv.TURNS) needsGloss('route options', `Je moet ${rv.TURN_WORD[t]}.`)
for (const p of rv.PARK_PLACES) needsGloss('route options', rv.PARK_PLACE[p])
needsGloss('route options', rv.PARK_QUESTION)
console.log(`route: ${rv.routes.length} routes, ${rv.routes.reduce((n, r) => n + r.stops.length, 0)} landmarks`)
// Step 2: single lines. Each must be a line the messages really say, the traps
// as well represented as the plain lines, and a parking pair must name both places.
ok(rv.sentences.length >= 40, `route sentences: only ${rv.sentences.length} (aim for 40+)`)
ok(new Set(rv.sentences.map(s => s.id)).size === rv.sentences.length, 'route sentences: an id appears twice')
const routeLines = new Set(rv.routes.flatMap(r => r.sentences))
const perStyle = {}
for (const s of rv.sentences) {
  if (s.kind === 'turn') {
    ok(routeLines.has(s.stop.sentence), `route sentence "${s.stop.sentence}" is not in any message`)
    perStyle[s.stop.style] = (perStyle[s.stop.style] ?? 0) + 1
  } else {
    ok(s.park !== s.decoy, `route sentence ${s.id}: the answer is also the ruled-out place`)
    ok(s.lines.some(t => t.includes(rv.PARK_PLACE[s.park])) && s.lines.includes(rv.PARK_REASON[s.decoy]), `route sentence ${s.id}: does not say both places`)
    for (const t of s.lines) needsGloss(`route sentence ${s.id}`, t)
  }
}
const styleCounts = Object.values(perStyle)
ok(styleCounts.length === 5 && Math.min(...styleCounts) === Math.max(...styleCounts), `route sentences: uneven across styles ${JSON.stringify(perStyle)}`)
console.log(`route: ${rv.routeWords.length} words, ${rv.sentences.length} sentences`)
// Luisteren word games, steps 2 and 3: sentences with two near-miss meanings,
// and exam-shaped conversations whose three options are all said in them.
const lz = await import(`${base}/luisteren/woorden/zinnen/index.ts`)
let lzSentences = 0
let lzConversations = 0
for (const [theme, list] of Object.entries(lz.sentencesByTheme)) {
  ok(list.length >= 40, `luisteren zinnen ${theme}: only ${list.length} sentences (aim for 40+)`)
  ok(new Set(list.map(x => x.id)).size === list.length, `luisteren zinnen ${theme}: a sentence appears twice`)
  for (const x of list) {
    const meanings = [x.en, ...x.wrong]
    ok(meanings.every(m => m.trim().length > 0) && new Set(meanings).size === 3, `luisteren zinnen ${x.id}: meanings not three distinct strings`)
    ok(![x.nl, ...meanings].some(t => /[—–]/.test(t)), `luisteren zinnen ${x.id}: a dash`)
    ok(x.nl.split(/\s+/).length <= 16, `luisteren zinnen ${x.id}: longer than 16 words`)
    needsGloss(`luisteren zinnen ${theme}`, x.nl)
  }
  lzSentences += list.length
}
for (const [theme, list] of Object.entries(lz.conversationsByTheme)) {
  ok(list.length >= 20, `luisteren gesprek ${theme}: only ${list.length} conversations (aim for 20+)`)
  ok(new Set(list.map(c => c.id)).size === list.length, `luisteren gesprek ${theme}: an id appears twice`)
  const answers = [0, 0, 0]
  for (const c of list) {
    ok(c.lines.length >= 2 && c.lines.length <= 4, `luisteren gesprek ${c.id}: ${c.lines.length} lines (2 to 4)`)
    ok(new Set(c.lines.map(l => l[0])).size === 2, `luisteren gesprek ${c.id}: not both a man and a woman`)
    const words = c.lines.map(l => l[1]).join(' ').split(/\s+/).length
    ok(words <= 60, `luisteren gesprek ${c.id}: ${words} words, too long`)
    ok(c.question.trim().endsWith('?'), `luisteren gesprek ${c.id}: the question has no question mark`)
    ok(c.options.length === 3 && new Set(c.options).size === 3, `luisteren gesprek ${c.id}: options not three distinct`)
    ok([0, 1, 2].includes(c.answer), `luisteren gesprek ${c.id}: answer out of range`)
    ok(c.why.length > 20, `luisteren gesprek ${c.id}: no explanation`)
    ok(![c.question, c.why, ...c.options, ...c.lines.map(l => l[1])].some(t => /[—–]/.test(t)), `luisteren gesprek ${c.id}: a dash`)
    answers[c.answer]++
    for (const t of [c.question, ...c.options, ...c.lines.map(l => l[1])]) needsGloss(`luisteren gesprek ${theme}`, t)
  }
  ok(Math.min(...answers) >= Math.floor(list.length / 5), `luisteren gesprek ${theme}: the right answer is too often in one place ${JSON.stringify(answers)}`)
  lzConversations += list.length
}
console.log(`luisteren word games: ${lzSentences} sentences, ${lzConversations} conversations`)
// KNM: the owner's book, one theme per game. Text as printed; an answer that
// differs from the book's key must say so, and say why.
const kd = await import(`${base}/knm/data.ts`)
const kg = await import(`${base}/knm/glossary.ts`)
let knmTotal = 0
for (const theme of kd.KNM_THEMES) {
  const list = theme.questions
  list.forEach((q, i) => {
    const where = `knm ${q.id}`
    ok(q.id === `${theme.id}-${q.n}`, `${where}: id does not match theme and number`)
    ok(q.n === i + 1, `${where}: expected question ${i + 1} here (numbers must run in order, none skipped)`)
    ok(q.options.length >= 2 && q.options.length <= 4, `${where}: ${q.options.length} options`)
    ok(new Set(q.options).size === q.options.length, `${where}: duplicate options`)
    ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${where}: answer out of range`)
    if (q.bookAnswer !== undefined) {
      ok(q.bookAnswer >= 0 && q.bookAnswer < q.options.length && q.bookAnswer !== q.answer, `${where}: bookAnswer out of range or equal to answer`)
      ok((q.note ?? '').length > 20, `${where}: corrected against the book with no note saying why`)
    }
    ok(![q.question, ...q.options, q.note ?? ''].some(t => /[—–]/.test(t)), `${where}: a dash`)
    ok([q.question, ...q.options].every(t => t.trim() === t && !/  /.test(t)), `${where}: stray space`)
    for (const t of [q.question, ...q.options]) {
      for (const word of t.match(/[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*/g) ?? []) {
        if (kg.knmNames.has(word.toLowerCase()) || glossary.lookupWord(word)) continue
        if (!unglossed.has(word.toLowerCase())) unglossed.set(word.toLowerCase(), where)
      }
    }
  })
  ok(list.length === 0 || list.length >= 40, `knm ${theme.id}: only ${list.length} questions`)
  knmTotal += list.length
}
console.log(`knm: ${knmTotal} questions in ${kd.KNM_THEMES.filter(t => t.questions.length > 0).length} of ${kd.KNM_THEMES.length} themes`)
// Spreken: one question bank for both games. Unique ids, the right number of
// pictures per part, at least 6 per part, and a model answer that is safe A2
// (no omdat, no long sentences) with exactly one sentence per step of its
// answer structure, so the steps and the example line up on screen.
const sst = await import(`${base}/spreken/structures.ts`)
const sq = await import(`${base}/spreken/questions.ts`)
const sp = await import(`${base}/spreken/patronen/data.ts`)
for (const [id, st] of Object.entries(sst.STRUCTURES)) {
  ok(st.steps.length >= 2 && st.steps.length <= 3, `spreken structure ${id}: ${st.steps.length} steps, aim for 2 or 3`)
  ok(st.kind && st.tip, `spreken structure ${id}: no kind or tip`)
  for (const step of st.steps) {
    ok(step.short && step.short.length <= 40, `spreken structure ${id}: step "${step.role}" needs a short pattern chunk (40 characters at most)`)
    needsGloss(`spreken structure ${id}`, step.frame)
    needsGloss(`spreken structure ${id}`, step.short ?? '')
    ok(step.words, `spreken structure ${id}: step "${step.role}" needs its common words`)
    needsGloss(`spreken structure ${id}`, step.words ?? '')
  }
}
/** Does a sentence fit a short pattern? "…" and "[…]" stand for any words; " / " separates alternatives. */
function fitsShort(sentence, short) {
  const bare = (t) => t.trim().replace(/[.?!]+$/, '')
  return short.split(' / ').some((alt) => {
    const source = bare(alt)
      .split(/(…|\[[^\]]*\])/)
      .map((part, i) => (i % 2 === 1 ? '.+' : part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
      .join('')
      .replace(/ \.\+$/, '(?: .+)?')
    return new RegExp(`^${source}$`, 'i').test(bare(sentence))
  })
}
function checkAnswer(where, it, kind) {
  ok(it.question.trim().length > 0, `${where}: no question`)
  ok(typeof it.model === 'string' && it.model.trim().length > 0, `${where}: no model answer`)
  const st = sst.STRUCTURES[it.structure]
  ok(st, `${where}: unknown structure "${it.structure}"`)
  const sentences = it.model.trim().split(/(?<=[.?!])\s+/)
  if (st) ok(sentences.length === st.steps.length, `${where}: model has ${sentences.length} sentences, its structure "${it.structure}" has ${st.steps.length} steps`)
  for (const sentence of sentences) ok(sentence.split(/\s+/).length <= 14, `${where}: "${sentence}" is too long for a safe A2 answer`)
  // Each sentence fits its step's short pattern word for word, so the
  // pattern on screen is exactly the shape of the answer under it.
  if (st && sentences.length === st.steps.length) {
    sentences.forEach((sentence, i) => {
      const short = st.steps[i].short
      ok(fitsShort(sentence, short), `${where}: sentence ${i + 1} "${sentence}" does not fit its pattern "${short}"`)
    })
  }
  ok(!/\bomdat\b/i.test(it.model), `${where}: model uses omdat; the golden rule is want`)
  if (kind === 'twee') ok(it.model.startsWith('Ik kies'), `${where}: a two-picture answer must start with "Ik kies"`)
  if (kind === 'drie') ok(/^Eerst .*\bDaarna .*\bTot slot /.test(it.model), `${where}: a three-picture answer must go Eerst, Daarna, Tot slot`)
  for (const pic of it.pictures) ok(pic.emoji && pic.caption, `${where}: a picture without emoji or caption`)
  needsGloss(where, it.question)
  needsGloss(where, it.model)
  for (const pic of it.pictures) needsGloss(where, pic.caption)
}
// Every question takes the pattern the spotting checks give it: what the app
// tells the owner to look for is exactly how the bank is filed.
const ss = await import(`${base}/spreken/spot.ts`)
const usedChecks = new Set()
for (const [type, checks] of Object.entries(ss.CHECKS)) {
  checks.forEach((check, i) => {
    ok(sst.STRUCTURES[check.structure], `spreken spot ${type}: unknown structure "${check.structure}"`)
    ok(check.test || i === checks.length - 1, `spreken spot ${type}: only the last check may have no test`)
    ok(check.ask && check.look && (check.no || i === checks.length - 1), `spreken spot ${type} ${check.structure}: needs ask, look and no`)
    needsGloss(`spreken spot ${type}`, check.look)
  })
}
const sqIds = new Set()
for (const it of sq.questions) {
  const where = `spreken ${it.id}`
  const spotted = ss.spot(it.type, it.question)
  ok(spotted?.check.structure === it.structure, `${where}: filed as "${it.structure}", but the spotting checks give "${spotted?.check.structure}"`)
  if (spotted) usedChecks.add(`${it.type} ${spotted.check.structure}`)
  ok(!sqIds.has(it.id), `${where}: id appears twice`)
  sqIds.add(it.id)
  ok(it.pictures.length === sq.PICTURE_COUNT[it.type], `${where}: ${it.pictures.length} pictures, a ${it.type} question needs exactly ${sq.PICTURE_COUNT[it.type]}`)
  checkAnswer(where, it, it.type)
}
for (const [type, checks] of Object.entries(ss.CHECKS)) {
  for (const check of checks) ok(usedChecks.has(`${type} ${check.structure}`), `spreken spot ${type}: no question takes "${check.structure}"`)
}
for (const type of Object.keys(sq.PICTURE_COUNT)) {
  const n = sq.questions.filter(it => it.type === type).length
  ok(n >= 6, `spreken: only ${n} ${type} questions (need 6+)`)
}
const spIds = new Set()
for (const it of sp.patterns) {
  ok(!spIds.has(it.id), `spreken patronen ${it.id}: id appears twice`)
  spIds.add(it.id)
  ok(sp.SECTIONS.includes(it.section), `spreken patronen ${it.id}: unknown section "${it.section}"`)
  if (it.section === 'nood') checkAnswer(`spreken patronen ${it.id}`, it, 'nood')
}
for (const section of sp.SECTIONS) ok(sp.patterns.some(it => it.section === section), `spreken patronen: no items in ${section}`)
const perType = Object.keys(sq.PICTURE_COUNT).map(t => `${sq.questions.filter(it => it.type === t).length} ${t}`).join(', ')
const spPron = await import(`${base}/spreken/pronounce.ts`)
for (const it of sp.patterns) {
  for (const word of it.model.match(/[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*/g) ?? []) {
    const said = spPron.pronounce(word)
    ok(said && /^[a-z' -]+$/.test(said), `spreken ${it.id}: no respelling for "${word}" (got "${said}")`)
  }
}
console.log(`spreken: ${sq.questions.length} questions (${perType}) in both games, ${sp.patterns.length - sq.questions.length} emergency answers in Patronen nazeggen`)

for (const [word, where] of unglossed) ok(false, `${where}: "${word}" has no glossary entry`)
console.log(`glossary: bouwstenen, the four exam-task games, Luisteren, KNM and Spreken checked for missing words`)

const d = await import(`${base}/schrijven/voorzetsels/data.ts`)
const names = ['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag']
for (const it of d.items) {
  if (it.kind === 'klok') {
    ok(it.hour >= 1 && it.hour <= 12, `voorzetsels ${it.id}: hour out of range`)
    ok(it.minute >= 0 && it.minute < 60, `voorzetsels ${it.id}: minute out of range`)
    ok(it.answer.startsWith('om '), `voorzetsels ${it.id}: a clock time should take "om"`)
  } else if (it.kind === 'kalender') {
    ok(it.month >= 1 && it.month <= 12, `voorzetsels ${it.id}: month out of range`)
    ok(it.answer.includes(d.MONTHS[it.month - 1]), `voorzetsels ${it.id}: answer doesn't name the month`)
    ok(it.answer.startsWith('op '), `voorzetsels ${it.id}: a date should take "op"`)
    const real = new Date(Date.UTC(it.year, it.month - 1, it.day))
    ok(names[real.getUTCDay()] === it.weekday, `voorzetsels ${it.id}: ${it.day}-${it.month}-${it.year} is a ${names[real.getUTCDay()]}, not ${it.weekday}`)
  } else {
    ok(it.options.includes(it.answer), `voorzetsels ${it.id}: answer not among options`)
    ok(new Set(it.options).size === it.options.length, `voorzetsels ${it.id}: duplicate options`)
  }
}
console.log(`voorzetsels: ${d.items.length} items`)

const wd = await import(`${base}/schrijven/woorden/data.ts`)
const seen = new Set()
for (const it of wd.items) {
  ok(!seen.has(it.id), `woorden: duplicate id ${it.id}`)
  seen.add(it.id)
  if (it.article) {
    ok(it.nl === `${it.article} ${it.bare}`, `woorden ${it.id}: "${it.nl}" doesn't match article + bare form`)
  } else {
    ok(!it.bare, `woorden ${it.id}: bare form without an article`)
  }
}
console.log(`woorden: ${wd.items.length} items`)

const dh = await import(`${base}/schrijven/dehet/data.ts`)
for (const it of dh.items) {
  if (!it.follow) continue
  ok(it.follow.options.includes(it.follow.answer), `dehet ${it.id}: follow-up answer not among options`)
  const expectE = it.article === 'de' || ['het','dit','dat','mijn','deze'].includes(it.follow.before)
  ok(expectE === it.follow.answer.endsWith('e'), `dehet ${it.id}: adjective ending contradicts the rule`)
}
console.log(`dehet: ${dh.items.length} items`)

// Luisteren word games: one per theme. The drill offers four meanings from the
// same theme, so meanings must be distinct within it, and a declared pair must
// exist there (it is always offered as the wrong option).
const lw = await import(`${base}/luisteren/woorden/data.ts`)
const lwNl = new Set()
for (const w of lw.words) {
  ok(!lwNl.has(w.nl), `luisteren woorden: "${w.nl}" appears twice`)
  lwNl.add(w.nl)
  ok(w.nl.trim() === w.nl && w.en.trim() === w.en && w.en.length > 0, `luisteren woorden ${w.id}: stray space or empty meaning`)
  ok(!/[—–]/.test(w.en), `luisteren woorden ${w.id}: dash in the meaning`)
}
function checkWordList(name, list) {
  ok(list.length >= 40, `luisteren woorden ${name}: only ${list.length} words (aim for 40+)`)
  ok(new Set(list.map(w => w.nl)).size === list.length, `luisteren woorden ${name}: a word appears twice`)
  const meanings = new Set()
  for (const w of list) {
    ok(w.nl.trim() === w.nl && w.en.trim() === w.en && w.en.length > 0, `luisteren woorden ${w.id}: stray space or empty meaning`)
    ok(!/[—–]/.test(w.en), `luisteren woorden ${w.id}: dash in the meaning`)
    ok(!meanings.has(w.en), `luisteren woorden ${name}: two words mean "${w.en}"`)
    meanings.add(w.en)
    if (w.pair) {
      const pair = list.find(o => o.nl === w.pair)
      ok(pair !== undefined, `luisteren woorden ${w.id}: pair "${w.pair}" is not in the theme`)
      ok(pair === undefined || pair.pair === undefined || pair.pair === w.nl, `luisteren woorden ${w.id}: pair "${w.pair}" points elsewhere`)
    }
    const options = lw.optionsFor(w, list)
    ok(options.length === 4 && new Set(options).size === 4 && options.includes(w.en), `luisteren woorden ${w.id}: options are not four distinct meanings with the answer`)
    if (w.pair) ok(options.includes(list.find(o => o.nl === w.pair)?.en), `luisteren woorden ${w.id}: pair not offered`)
  }
}
// Route volgen's first step is a word list on the same screens.
checkWordList('route volgen', rv.routeWords)
for (const theme of lw.THEMES) {
  checkWordList(theme.id, lw.wordsByTheme[theme.id])
  ok(lw.themeFromKey(`${lw.STORE_PREFIX}${theme.id}`) === theme.id, `luisteren woorden ${theme.id}: key does not map back`)
}
console.log(`luisteren woorden: ${lw.words.length} words in ${lw.THEMES.length} themes`)

// Saved words: every glossary word lands in a ready-made topic and word type
// when saved, so every word needs a line in wordCategories.ts, and a verb
// (by its glossary flag) must be listed as one.
const wc = await import(`${base}/../saved/wordCategories.ts`)
const allGloss = { ...kg.knmGlossary, ...glossary.glossary }
for (const [word, entry] of Object.entries(allGloss)) {
  const listed = wc.WORD_CATEGORY[word]
  ok(listed, `saved words: "${word}" has no category in src/saved/wordCategories.ts`)
  if (listed && entry.verb) ok(listed.type === 'verbs', `saved words: "${word}" is a verb but listed under ${listed.type}`)
}
for (const word of Object.keys(wc.WORD_CATEGORY)) {
  ok(word in allGloss, `saved words: "${word}" in wordCategories.ts is not in any glossary`)
}
console.log(`saved words: ${Object.keys(wc.WORD_CATEGORY).length} words categorised`)

// Word parts: each listed compound is a glossary word, has two or more parts,
// every part glossed, and the parts join back into the word (hyphens aside).
const wp = await import(`${base}/../saved/wordParts.ts`)
for (const [word, parts] of Object.entries(wp.WORD_PARTS)) {
  ok(word in allGloss, `word parts: "${word}" is not in any glossary`)
  ok(parts.length >= 2, `word parts: "${word}" has fewer than two parts`)
  for (const [nl, en] of parts) ok(nl && en, `word parts: "${word}" has a part without Dutch or English`)
  const joined = parts.map(([nl]) => nl).join('').replaceAll('-', '')
  ok(joined === word.replaceAll('-', ''), `word parts: "${word}" parts join to "${joined}"`)
}
console.log(`word parts: ${Object.keys(wp.WORD_PARTS).length} compounds split`)

if (problems.length) {
  console.log(`\n${problems.length} PROBLEM(S):`)
  for (const p of problems) console.log(' -', p)
  process.exit(1)
}
console.log('\nAll content checks passed.')
