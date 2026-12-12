/**
 * A rough English-style respelling of a Dutch word, shown under the model
 * answers in the Spreken games so the owner can read how a word sounds
 * (`graag` → `khraakh`). It is a reading aid, not phonetics: the voice (▶ or
 * the word's 🔊) is the real model. Rules cover regular Dutch spelling (open
 * and closed syllables, the weak e, final -en, devoicing, the throaty g); loan
 * words and the rules' misses are in OVERRIDES, checked by hand against every
 * word in the answers.
 */

/** How to read the respelling: shown once above the answers. */
export const PRONUNCIATION_KEY: { sound: string; says: string }[] = [
  { sound: 'kh', says: 'throaty, like clearing your throat (g, ch)' },
  { sound: 'ai', says: 'between "ay" and "eye" (ij, ei)' },
  { sound: 'ow', says: 'like "how", lips rounder for ui' },
  { sound: 'eu', says: '"uh" with rounded lips (eu)' },
  { sound: 'uh', says: 'a short, weak e' },
  { sound: 'ew', says: '"ee" with rounded lips (u, uu)' },
]

/** Words the rules get wrong: loan words, names, schwa the rules cannot see. */
const OVERRIDES: Record<string, string> = {
  een: 'un',
  het: 'ut',
  de: 'duh',
  te: 'tuh',
  je: 'yuh',
  me: 'muh',
  we: 'wuh',
  ze: 'zuh',
  en: 'en',
  'e-mail': 'ee-mayl',
  software: 'soft-wair',
  mba: 'em-bee-ay',
  management: 'men-edj-ment',
  engineer: 'en-dji-neer',
  developer: 'dee-ve-lo-pur',
  websites: 'web-saits',
  website: 'web-sait',
  apps: 'eps',
  app: 'ep',
  pasta: 'pas-taa',
  tennis: 'ten-nis',
  computer: 'kom-pyoo-tur',
  laptop: 'lep-top',
  weekend: 'wee-kent',
  sorry: 'so-ree',
  oké: 'oh-kay',
  tv: 'tay-vay',
  india: 'in-dee-yaa',
  anish: 'a-neesh',
  spanje: 'span-yuh',
  amsterdam: 'am-stur-dam',
  nederland: 'nay-dur-lant',
  nederlands: 'nay-dur-lants',
  station: 'staa-shon',
  bioscoop: 'bee-yos-kohp',
  medicijnen: 'may-dee-sai-nuh',
  politie: 'poh-leet-see',
  familie: 'faa-mee-lee',
  cadeau: 'kaa-doh',
  cadeaus: 'kaa-dohs',
  café: 'kaa-fay',
  museum: 'mew-zay-yum',
  restaurant: 'res-toh-rant',
  koffie: 'kof-fee',
  thee: 'tay',
  chef: 'shef',
  meisje: 'mai-shuh',
  hallo: 'haa-loh',
  dokter: 'dok-tur',
  supermarkt: 'sew-pur-markt',
  film: 'film',
  films: 'films',
  appartement: 'ap-par-tuh-ment',
  geven: 'khay-vuh',
  bergen: 'ber-khuh',
  verhuiswagen: 'vur-hows-waa-khuh',
  gisteren: 'khis-tuh-ruh',
  luisteren: 'low-stuh-ruh',
  wandelen: 'wan-duh-luh',
  regenen: 'ray-khuh-nuh',
  regent: 'ray-khunt',
  goedemiddag: 'khoo-duh-mid-dakh',
  goedemorgen: 'khoo-duh-mor-khuh',
  goedenavond: 'khoo-duh-naa-vont',
  vanavond: 'van-aa-vont',
  paraplu: 'paa-raa-plew',
  fietsenmaker: 'feet-suh-maa-kur',
  kapot: 'ka-pot',
  afspraak: 'af-spraak',
  bibliotheek: 'bee-blee-yoh-tayk',
  broodje: 'broh-chuh',
  container: 'kon-tay-nur',
  gisteravond: 'khis-tur-aa-vont',
  huisarts: 'hows-arts',
  indiaas: 'in-dee-yaas',
  indiase: 'in-dee-yaa-suh',
  manager: 'men-uh-djur',
  nederlandse: 'nay-dur-lant-suh',
  online: 'on-lain',
  spijkerbroek: 'spai-kur-brook',
  team: 'teem',
  telefoon: 'tay-luh-fohn',
  tennisclub: 'ten-nis-klup',
  wasmachine: 'was-maa-shee-nuh',
  alles: 'al-lus',
  adres: 'aa-dres',
  afzeggen: 'af-zekh-uh',
  andere: 'an-duh-ruh',
  apart: 'a-part',
  biryani: 'bir-yaa-nee',
  eerste: 'ayr-stuh',
  energie: 'ay-ner-zhee',
  gestuurd: 'khuh-stewrt',
  iedereen: 'ee-duh-rayn',
  informatie: 'in-for-maa-tsee',
  internet: 'in-tur-net',
  lievelingseten: 'lee-vuh-lings-ay-tuh',
  milieu: 'mil-yeu',
  musea: 'mew-zay-yaa',
  overal: 'oh-vur-al',
  rekeningen: 'ray-kuh-ning-uh',
  rijbewijs: 'rai-buh-wais',
  rijksmuseum: 'raiks-mew-zay-yum',
  schilderijen: 'skhil-duh-rai-uh',
  sinterklaas: 'sin-tur-klaas',
  tennissen: 'ten-nis-suh',
  vrijwilligerswerk: 'vrai-wil-luh-khurs-werk',
  ziekenhuis: 'zee-kuh-hows',
  vooral: 'vohr-al',
  goedendag: 'khoo-duh-dakh',
  beter: 'bay-tur',
  geleden: 'khuh-lay-duh',
  begrijp: 'buh-khraip',
  herhalen: 'her-haa-luh',
  boodschappen: 'boht-skhap-puh',
  ontbijt: 'ont-bait',
  ontbijten: 'ont-bai-tuh',
  vakantie: 'vaa-kan-see',
  precies: 'pruh-sees',
  medicijn: 'may-dee-sain',
  fiets: 'feets',
  buurvrouw: 'bewr-vrow',
  buurman: 'bewr-man',
  buren: 'bew-ruh',
  vrouw: 'vrow',
  mijn: 'main',
  uw: 'ew',
  zijn: 'zain',
  // Spreken part 2: one picture
  bellen: 'bel-luh',
  tennisbaan: 'ten-nis-baan',
  keukentafel: 'keu-kuh-taa-ful',
  binnenkomen: 'bin-nuh-koh-muh',
  geldautomaat: 'khelt-ow-toh-maat',
  volwassenen: 'vol-was-suh-nuh',
  lekkere: 'lek-kuh-ruh',
  rekening: 'ray-kuh-ning',
  mailen: 'may-luh',
  zelfscan: 'zelf-sken',
  zelfscannen: 'zelf-sken-nuh',
  scant: 'skent',
  winkelwagen: 'win-kul-waa-khuh',
  thuiswerken: 'tows-wer-kuh',
  huiswerk: 'hows-werk',
  volgende: 'vol-khun-duh',
  portemonnee: 'por-tuh-mo-nay',
  plafond: 'plaa-fon',
  recept: 'ruh-sept',
  pizza: 'peet-saa',
  gesprek: 'khuh-sprek',
  rijdt: 'rait',
  eigenaar: 'ai-khuh-naar',
  tramhalte: 'trem-hal-tuh',
  ophalen: 'op-haa-luh',
  // Spreken part 3: two pictures
  anderen: 'an-duh-ruh',
  chocolade: 'shoh-koh-laa-duh',
  hardlopen: 'hart-loh-puh',
  hotel: 'hoh-tel',
  interessant: 'in-tuh-res-sant',
  koptelefoon: 'kop-tay-luh-fohn',
  meteen: 'muh-tayn',
  wandeling: 'wan-duh-ling',
  winterjas: 'win-tur-yas',
  dinsdagavond: 'dins-dakh-aa-vont',
  tegen: 'tay-khuh',
  zeggen: 'zekh-uh',
  // Spreken part 4
  bestelt: 'buh-stelt',
  douche: 'doosh',
  yasmina: 'yas-mee-naa',
  eieren: 'ai-uh-ruh',
}

const VOWELS = ['eeuw', 'ieuw', 'aai', 'ooi', 'oei', 'aa', 'ee', 'oo', 'uu', 'ie', 'oe', 'eu', 'ui', 'ij', 'ei', 'ou', 'au', 'a', 'e', 'i', 'o', 'u', 'y', 'é', 'è', 'ë', 'ï']
const CONSONANTS = ['sch', 'ch', 'ng', 'ph', 'th', 'qu', 'tj', 'sj']
const LONG: Record<string, string> = {
  eeuw: 'ayw', ieuw: 'eew', aai: 'aay', ooi: 'ohy', oei: 'ooy', aa: 'aa', ee: 'ay', oo: 'oh', uu: 'ew',
  ie: 'ee', oe: 'oo', eu: 'eu', ui: 'ow', ij: 'ai', ei: 'ai', ou: 'ow', au: 'ow', y: 'ee', é: 'ay', è: 'e', ë: 'uh', ï: 'ee',
}
const OPEN: Record<string, string> = { a: 'aa', e: 'ay', i: 'ee', o: 'oh', u: 'ew' }
const CLOSED: Record<string, string> = { a: 'a', e: 'e', i: 'i', o: 'o', u: 'u' }
const CONS: Record<string, string> = {
  sch: 'skh', ch: 'kh', g: 'kh', ng: 'ng', ph: 'f', th: 't', qu: 'kw', tj: 'ch', sj: 'sh', j: 'y', x: 'ks', c: 'k',
}
/** Consonant pairs that can start a syllable, so `ont-bijt` splits but `be-trein` keeps `tr`. */
const ONSETS = new Set(['bl', 'br', 'dr', 'fl', 'fr', 'gl', 'gr', 'kl', 'kn', 'kr', 'pl', 'pr', 'sl', 'sm', 'sn', 'tr', 'vl', 'vr', 'zw', 'sw', 'tw', 'kw', 'schr'])
/** Graphemes after which a vowel is short even with only one of them. */
const HEAVY = new Set(['sch', 'ch', 'ng', 'x'])
/** Said voiceless at the end of a word or before a voiceless consonant. */
const VOICED_FINAL: Record<string, string> = { d: 't', b: 'p' }

interface Token {
  kind: 'v' | 'c'
  g: string
}

function tokenize(word: string): Token[] {
  const out: Token[] = []
  let i = 0
  while (i < word.length) {
    const v = VOWELS.find((x) => word.startsWith(x, i))
    if (v) {
      out.push({ kind: 'v', g: v })
      i += v.length
      // uw, ouw, auw: the w only rounds the vowel off
      if ((v === 'u' || v === 'ou' || v === 'au') && word[i] === 'w' && !VOWELS.some((x) => word.startsWith(x, i + 1))) {
        if (v === 'u') out[out.length - 1] = { kind: 'v', g: 'uu' }
        i += 1
      }
      continue
    }
    const c = CONSONANTS.find((x) => word.startsWith(x, i)) ?? word[i]
    out.push({ kind: 'c', g: c })
    i += c.length
  }
  return out
}

function respell(word: string): string {
  const tokens = tokenize(word)
  const vowelAt = tokens.flatMap((t, i) => (t.kind === 'v' ? [i] : []))
  if (vowelAt.length === 0) return word

  // Where each syllable starts: before the onset of every vowel but the first.
  const starts = new Set<number>([0])
  for (let n = 1; n < vowelAt.length; n++) {
    const from = vowelAt[n - 1] + 1
    const to = vowelAt[n]
    const k = to - from
    if (k === 1 && HEAVY.has(tokens[from].g)) starts.add(to)
    else if (k <= 1) starts.add(from)
    else {
      const last2 = tokens[to - 2].g + tokens[to - 1].g
      starts.add(ONSETS.has(last2) ? to - 2 : to - 1)
    }
  }

  const weakPrefix = /^(be|ge|ver|te)[^aeiouy]/.test(word) && vowelAt.length > 1
  const lastV = vowelAt[vowelAt.length - 1]
  const tail = tokens.slice(lastV + 1).map((t) => t.g).join('')

  const syllables: string[] = []
  let cur = ''
  tokens.forEach((t, i) => {
    if (i > 0 && starts.has(i)) {
      syllables.push(cur)
      cur = ''
    }
    if (t.kind === 'v') {
      const after = tokens.slice(i + 1)
      const nextV = after.findIndex((x) => x.kind === 'v')
      const cons = nextV === -1 ? after : after.slice(0, nextV)
      const isFirst = i === vowelAt[0]
      const isLast = i === lastV
      const weak =
        t.g === 'e' &&
        ((isLast && vowelAt.length > 1 && /^(|n|ns|r|rs|l|ls|m|nd|nde)$/.test(tail)) ||
          (isFirst && weakPrefix) ||
          (word.endsWith('lijk') && tokens[i + 1]?.g === 'l' && tokens[i + 2]?.g === 'ij' && i + 2 === lastV))
      if (weak) cur += isLast && /^[rlm]$/.test(tokens[i + 1]?.g ?? '') ? 'u' : 'uh'
      else if (t.g === 'ij' && isLast && vowelAt.length > 1 && word.endsWith('lijk')) cur += 'u'
      else if (t.g === 'i' && isLast && vowelAt.length > 1 && tail === 'g') cur += 'u'
      else if (LONG[t.g]) cur += LONG[t.g]
      else {
        const open = nextV === -1 ? cons.length === 0 : cons.length <= 1 && !cons.some((x) => HEAVY.has(x.g))
        cur += open ? OPEN[t.g] : CLOSED[t.g]
      }
      return
    }
    // a consonant
    if (isFinalEn(tokens, i, lastV, tail, vowelAt.length)) return
    const next = tokens[i + 1]
    let g = t.g
    if (VOICED_FINAL[g] && (!next || (next.kind === 'c' && /^(s|t|k|p|f|ch|sch)$/.test(next.g)))) g = VOICED_FINAL[g]
    if (g === 'c') g = next && /^[eiy]/.test(next.g) ? 's' : 'k'
    if (g === 't' && next?.g === 'd' && !tokens[i + 2]) return
    cur += CONS[g] ?? g
  })
  syllables.push(cur)
  return syllables.join('-')
}

/** The n of a final weak -en is not said: `maken` is `maa-kuh`. */
function isFinalEn(tokens: Token[], i: number, lastV: number, tail: string, vowels: number): boolean {
  return vowels > 1 && tail === 'n' && i === tokens.length - 1 && tokens[lastV].g === 'e'
}

/** One Dutch word (any case, punctuation stripped) as an English-style respelling. */
export function pronounce(word: string): string {
  const w = word.toLowerCase().replace(/[’]/g, "'")
  if (OVERRIDES[w]) return OVERRIDES[w]
  if (w.endsWith("'s")) return pronounce(w.slice(0, -2)) + 's'
  if (w.includes('-')) return w.split('-').map(pronounce).join('-')
  return respell(w)
}
