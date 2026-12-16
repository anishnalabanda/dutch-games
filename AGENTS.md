# AGENTS.md: Dutch Inburgering A2 Games

Guidance for any AI agent (Claude Code) working in this repository.
Read this file fully before scaffolding or changing anything.

---

## 1. What this is

A web app of small **games** that help the owner pass the Dutch **DUO inburgering A2**
exams. Each game teaches or drills one thing. The app is hosted on **GitHub Pages**
(repo: `dutch-games`, public, live at `https://anishnalabanda.github.io/dutch-games/`).

The owner has cleared **Lezen (Reading) A2**: assume A2 reading comprehension as the
baseline. Learning happens through **playing games**, not reading lessons.

### Current exam status (keep updated as games are completed)
- Lezen: cleared (no games needed)
- Luisteren: in progress (baseline practice exam: 18/25; oefenexamen 2 on 14 October 2026:
  21/25; exam moved from 16 to 19 October 2026). 16 word games, one per theme
  (`src/games/luisteren/woorden/`, keys `nl.luisteren.woorden-<theme>`), each in three steps,
  each its own drill: **1. Words**, a word list with the meaning beneath and browser TTS, plus a
  hear-it-pick-the-meaning drill; **2. Sentences** (40 per theme, key `...-<theme>-zinnen`): hear
  one sentence, pick its meaning from three that differ only in the detail to catch; **3.
  Conversation** (20 per theme, key `...-<theme>-gesprek`): a man and a woman (one voice, two
  pitches), a Dutch exam-style question with three Dutch options that are all said in it. The
  content is in `woorden/zinnen/<theme>.ts`; the step tabs and answer chips are shared with Route
  volgen (`luisteren/Steps.tsx`, `luisteren/Choices.tsx`). The hub bar counts step 1 only. Every word on the
  oefenexamen 2 screens is in them, with prepositions, pronouns, verb forms and directions as
  themes of their own. Plus `nl.luisteren.route` (**Route volgen**, `src/games/luisteren/route/`),
  in three steps, each its own drill: **1. Words** (the 46 words the messages are built from, on
  the word games' list and drill, key `nl.luisteren.route-woorden`), **2. Sentences** (one line
  at a time: which way, or a parking pair; 52 items, key `nl.luisteren.route-zinnen`), **3. Whole
  message**: a TTS voicemail gives a route, then "Wat moet je doen bij ...?" per landmark and
  where to park, with the exam's traps built in (`niet X, maar Y`; the side a building is on vs
  the turn). It opens on the first step not done; the hub bar counts step 3 only.
  They are extra, not core: knowing words by ear is not being ready, so Luisteren has no
  core games yet and the DUO oefenexamens remain the real practice.
- Schrijven: in progress (all 16 games built, roadmap in section 13; done now means
  every item right first time, so older right-eventually saves no longer count)
- KNM: question source is the owner's *NT2 KNM 1000 vragen* book (8 themes, 1000
  questions). One core game per theme (`src/games/knm/`, keys `nl.knm.<theme>`), all on
  `KnmQuiz`: a question with lettered options, on `useDrill`. Each theme's questions are
  in `knm/data/<theme>.ts`, typed in from photos of the book and kept as printed; where
  the book's answer key is wrong, `answer` is corrected and `bookAnswer` plus an English
  `note` say so. Their words' glosses are in `knm/gloss/<theme>.ts`, read by
  `lookupWord` with the main glossary. A theme with no questions yet gets no card.
- Spreken: in progress, exam on **Friday 18 December 2026**. Two core games (section 14):
  `nl.spreken.patronen` (**Patronen nazeggen**) and `nl.spreken.examen` (**Examen oefenen**).
  The aim is to pass, not to ace: short, safe A2 answers that follow the golden rules.
- ONA: portfolio + interview, not a knowledge test (a task checklist, not games)

---

## 2. Learning model (the core concept)

- **One assignment = one game.** An exam is "ready" when all its games are done.
- The app shows a **progress counter per exam** ("X of Y games done") on the hub and
  on each exam's page.
- Games use **fresh, varied mechanics**: do NOT reproduce a generic tap-to-build /
  sort / plain multiple-choice feel across everything. Each game may have a new
  interaction, but all share one visual design system (see section 6).
- Grading/feedback follows **DUO criteria**: word order (finite verb in position 2,
  verb-to-end after `omdat`, inversion after a fronted time/place phrase), register
  (`u` vs `je`), spelling, and whether all required points are covered. Give the
  specific fix, never vague praise. Be honest about difficulty and readiness.

---

## 3. Tech stack (decided: do not substitute)

- **React + Vite + TypeScript**, built to static files. (GitHub Pages is static-only;
  no server runtime. Do NOT use Next.js SSR/API routes: they won't run here.)
- **Routing: `HashRouter`** (react-router-dom). Hash routes avoid 404s on deep links /
  refresh on GitHub Pages.
- **Styling: plain CSS with CSS custom properties (design tokens)** + small reusable
  components. Keep dependencies minimal; no heavy UI framework. No Tailwind unless later
  requested.
- **Cloud sync: Supabase** (`@supabase/supabase-js`), see section 5.
- **Optional AI feedback: the Anthropic SDK** (`@anthropic-ai/sdk`), called from the browser
  with the owner's own key (section 5) and loaded with a dynamic `import()` on first use, so
  it is a separate chunk nobody without a key downloads. All of it lives in `src/ai/`.
- Package manager: npm. Node: LTS, pinned in the Actions workflow.

### Vite config
- Set `base: '/dutch-games/'` in `vite.config.ts` (required for a GitHub project page).
- Build output: `dist/`.

---

## 4. Repository & deployment

- Source lives on `main`. The built site deploys to GitHub Pages **via GitHub Actions**
  (Pages "Build and deployment -> Source" must be set to **GitHub Actions**, not
  "Deploy from a branch"). Add `.github/workflows/deploy.yml` that installs deps, runs
  `vite build`, and deploys `dist/` using `actions/configure-pages`,
  `actions/upload-pages-artifact`, `actions/deploy-pages`.
- On every push to `main`, the site rebuilds and redeploys automatically.
- Claude Code MAY commit and push in this repo. (The owner also works with Claude in a
  chat Project that CANNOT push; there Claude hands over full files. This repo's agent
  commits directly.)
- Keep the app working offline once loaded, and mobile-friendly.

---

## 5. Data & persistence

Two layers behind ONE abstraction, so game code never touches storage details directly.

### Interface
```ts
interface ProgressStore {
  get(key: string): Promise<any | null>;
  set(key: string, value: any): Promise<void>;
  all(): Promise<Record<string, any>>;   // every nl.* key, for the hub counters
}
```

### Key convention
All progress keys are namespaced `nl.<exam>.<game>` (e.g. `nl.schrijven.zinnen`,
`nl.knm.overheid`). One value per game holds its state (done flag, best score, streak,
flagged items, etc.).

### Identity: an email address, not an account
Sign-in is required, and it is one field. The owner types an email address, the app
stores it, and that address is the key their rows are filed under. There is **no
password, no confirmation mail, and no Supabase Auth**: `src/auth/identity.ts` is the
whole of it, and it just reads and writes `__nl_email__` in localStorage. The address
is normalised to lowercase so one person is one row set however they type it.

This is a deliberate trade, made by the owner, of security for a one-field sign-in:
**anyone who knows an address can read or overwrite that address's progress**, because
the publishable key is public in a public repo and the policies have to let it through.
Never put anything sensitive in the `progress` table, and do not add a feature that
assumes the address has been verified, because it has not been.

The identity key deliberately avoids the `nl.` prefix. `LocalStore` treats every `nl.*`
key as progress, so an address stored under that prefix would be uploaded to the cloud
as if it were game state.

### Layer 1: local (always on)
`LocalStore` wraps `localStorage`: instant, offline, per-device. Wrap every access in
try/catch; degrade to in-memory if unavailable. It is the working copy for a signed-in
user, which is what keeps the app usable offline. `clear()` wipes every `nl.*` key and
is called on sign out, so the next address to use the browser cannot inherit the
previous one's progress, nor upload it as their own on the next merge.

### Layer 2: cloud (Supabase, cross-device sync)
- Free tier: Postgres + a client ("anon"/publishable) key that ships in the browser. Put
  the Supabase **URL** and **publishable key** in `src/config.ts`; they are not secrets.
  NEVER put the service-role key in the client.
- **Schema:** table `progress` with columns `email text`, `key text`, `value jsonb`,
  `updated_at timestamptz default now()`, primary key `(email, key)`. RLS is enabled,
  but the select/insert/update policies are `using (true)`: there is no verified
  identity to scope them to. Delete is deliberately not granted. The authoritative copy
  is `supabase/schema.sql`.
- **`SupabaseStore`** implements `ProgressStore` against that table for one address.
- **Sync strategy:** local is the working copy; cloud is the sync copy.
  - On sign-in: pull cloud rows, **merge** with local by `updated_at` (last-write-wins per
    key), write the merged result to both. Never silently wipe one side.
  - On each `set`: write local immediately (optimistic), then upsert to cloud; if offline,
    queue and flush on reconnect.
- Selecting the store lives in ONE provider/context (`StoreProvider`): an address plus
  cloud sync enabled gives the synced store, otherwise local only. Games are unaware
  which is active.

### No export / import
There was an export/import pair for moving a snapshot between devices by hand. It was
removed when sign-in became mandatory: typing the same address on the other device is
the transfer. Do not reintroduce it without being asked.


### Local development never writes to the database
`CLOUD_SYNC_ENABLED` in `src/config.ts` is false under `npm run dev`, so a dev
session uses `LocalStore` only: playing through a game locally never touches the
Supabase `progress` table. The `AuthBar` says "Lokaal, geen cloud-sync" so it is clear
nothing is syncing. Set `VITE_CLOUD_SYNC=on` in a local `.env` to test sync for real.
Production builds are unaffected.

### The Claude API key (optional, never synced)
The exam-task games can ask Claude for hints and a review (section 13). The owner pastes
their own Anthropic API key into the **Claude feedback** panel under those games;
`src/ai/key.ts` keeps it in `__claude_key__` in localStorage ("Remember on this device") or
sessionStorage. Like the email key it avoids the `nl.` prefix, so it is never uploaded to
the open `progress` table. Sign out removes it. The key is checked with a models lookup
before it is saved. There is deliberately **no proxy**: a server holding one key in front
of an unauthenticated app would let anyone spend it. Never put a key in `src/config.ts`,
in `.env`, or anywhere in the repo.

### Honest caveats to surface in-app where relevant
- The publishable key is safe to ship, but here it fronts an open table, because sign-in
  is an unverified email address. Say plainly that progress is not private.
- Supabase free projects pause after ~1 week of total inactivity; first request after a
  pause may be slow or need a dashboard restore. Fine for regular use.
- Cross-device sync means typing the same address on each device.

---

## 6. Design system (one house style, no drift)

All games look and feel like one suite. Centralize tokens and components; games compose
them, never re-style from scratch.

### Visual identity (existing house style: keep it)
- Dark "departure board" theme. Tokens (CSS variables):
  `--board:#101822; --panel:#18222f; --line:#243244; --amber:#ffc917; --paper:#f3f2ee;
   --ink:#0d1219; --muted:#8b98a8; --ok:#3ec98a; --alert:#e8523a; --verb:#5aa9ff;`
- Fonts: `Barlow Condensed` (uppercase headings/labels, numerals), `Inter` (UI/body),
  `Source Serif 4` (reading/lesson text on light "worksheet" surfaces).
- Amber is the single primary accent. Verbs are highlighted with an amber marker.
- Reading-heavy lesson screens use a warm cream "worksheet" card (`#f5f2ea`, dark text)
  for legibility, not the dark surface.

### Shared components to build
`Button`, `Card`, `ProgressBar`, `StreakBadge`/score display, `WordTile` (Dutch word with
per-word English gloss on hover/focus: section 7), `FeedbackBox` (correct/incorrect with
explanation), `Tag`/`Chip`, `Tooltip`, `ExamCard` (hub), a game `Shell` (header: title,
streak, correct count, progress bar), and an `AuthBar` / account menu (current address,
sync status, switch address).

---

## 7. Dutch display rule (strict)

- Show **clean Dutch first**, at full size.
- English meaning appears as a **per-word tooltip on hover/focus** (preferred), or a
  smaller line beneath: NEVER one translation mashed inline into the Dutch line, and
  never a parenthetical after every word crammed on one line.
- Tooltips must be keyboard-focusable (tap works on mobile).
- Verbs get the amber highlighter; other translatable words a subtle dotted underline to
  signal hoverability; pure punctuation is not interactive.

### How this is implemented
`src/games/glossary.ts` holds one Dutch → English entry per word (`verb: true` drives the
amber marker), and `<GlossedText text="..." />` tokenises any Dutch string and wraps known
words in `WordTile`, so a whole sentence or message gets per-word tooltips without a gloss
being written next to it. Use it for every Dutch sentence a game shows: **not** inside a
`<button>`, since the word tooltips are focusable themselves. A choice made of Dutch text
(a block, an option) is a `role="radio"` element with `tabIndex={0}` and Enter/Space
handling instead, so it can hold `GlossedText` (see Bericht bouwstenen). Words that are a
noun in one reading and a verb form in another (`werk`, `vraag`, `fiets`) are deliberately
not flagged as verbs. A game can wrap its screen in `<WordToolsContext.Provider value>`
(`src/components/wordTools.ts`) to give every tooltip two buttons: **＋** saves the word to
the saved-words sidebar, and **🔊** says it with browser TTS (`speakDutch` in
`luisteren/speech.ts`, the voice chosen in Luisteren). Their clicks are stopped there, so
using them inside an answer chip does not pick it. The KNM and Spreken games turn them on (the
owner's choice, December 2026); another game can by wrapping its screen the same way.
When a game adds new Dutch text, add its new words to the glossary;
`npm run check:content` lists the missing ones for the games it covers.

### Saved words (the sidebar)
A **Saved words** button in the corner of every page opens a drawer (`src/saved/`) listing
the words saved with ＋. Each word lands in a ready-made **topic** (Health, Housing, Rules and
law, Talking and language, Small words…) and, inside it, under its **word type** (Nouns, Verbs,
Adjectives…), never by the game it was saved from. The groups open closed and work as an accordion: opening one closes the other. Both come from `saved/wordCategories.ts`,
which lists every glossary word. `npm run check:content` fails when a glossary word has no line
there, or a `verb`-flagged word is not listed as a verb, so **a new glossary word needs a
topic and type too**. The
owner can make, rename and delete their own categories and move a word into one; deleting a
category sends its words back to their ready-made ones. A **search box** at the top filters the
drawer to one flat list: a word matches on its Dutch, its English meaning or the English of its
word parts (so `doctor` finds `huisarts`), case and accents ignored, whole-word and prefix
matches first; it clears when the drawer closes. Everything is one value under
`nl.saved.words`, which syncs like progress, belongs to no game and is not private.
**Guess mode** (a switch at the top of the drawer) blurs each English meaning until it is
tapped, then offers ✓/✗ to mark it, with a tally. The switch and the marks are kept on the
device (`saved/guessMarks.ts`, keys `__saved_guess__` and `__saved_guess_marks__`, no `nl.`
prefix, so they never sync): turning the mode off and on, or reloading, keeps every tick.
Only **Reset** or sign out clears them.
**Respelling**: under each saved word is the same rough English-style respelling as under the Spreken answers (`pronounce` in `spreken/pronounce.ts`), shown in guess mode too, as it does not give the meaning away. Words outside the Spreken answers have only been through the rules, never checked by eye; a wrong one is fixed in `OVERRIDES`.
**Word parts**: under a compound's meaning the drawer shows the words it is written with,
each over its own English (`kies + pijn`, *molar · pain*), hidden in guess mode until the
meaning is shown. They come from `saved/wordParts.ts`, written and checked by hand (an
automatic split gives `heb + ben` and the wrong sense of `kies`), so a new compound in the
glossary needs a line there to get its parts. `npm run check:content` checks that every
listed word is in a glossary and that its parts join back into it.

### Which language each string is in (strict)
The split is by role, not by screen:

- **Dutch**: everything the exam itself is made of. Sentences to build, words to type,
  options and chips, model answers, form fields and their values, the task brief, game
  titles. Run every Dutch sentence through `GlossedText`, including a Dutch task brief.
- **English**: everything the app says *about* that content. Feedback and rule
  explanations, hints, rule/tag labels, section labels, input placeholders, aria-labels,
  buttons, counters and the done screens.

The owner is learning from the explanations, so an explanation in Dutch has to be decoded
before it can teach anything: that is why `FeedbackBox` writes "Correct" / "Not quite" and
takes an English `message`. Never wrap an English string in `GlossedText`: it would gloss
words like *in*, *op* and *je* as Dutch.

---

## 8. Game architecture

- Each game is a self-contained module under `src/games/<exam>/<game>/`, exporting a React
  component plus metadata:
  ```ts
  interface GameMeta {
    id: string;            // matches nl.<exam>.<game>
    exam: 'luisteren'|'schrijven'|'knm'|'spreken';
    title: string;         // Dutch
    subtitle: string;      // short English: required, it is the game's hover gloss
    core: boolean;         // core vs optional (affects "ready" honesty)
    total: number;         // items the game's bar counts, from its own data module
  }
  ```
- A central **manifest** registers all games and drives the hub and per-exam counters. It
  imports each game's `data.ts` for `total`, so a card can never quote a number of items
  the game does not have.
- The game title in the `Shell` header stays Dutch and carries its English `subtitle` as a
  hover/focus tooltip, like a glossed word. `GamePage` publishes the manifest entry through
  `CurrentGameProvider` (`src/games/currentGame.tsx`) and `Shell` reads it, so a game never
  repeats its own metadata and `Shell` never imports the manifest (that would be a cycle).
- The per-exam page shows a bar per game: `countFinished` (`src/games/progress.ts`) counts
  `mastered` for drill games, and `finished` for the four Schrijven exam-task games
  (`useTasks`, the only games that are not drills: see below and section 13). A save with
  only `completedIds` predates `useDrill` (right *eventually*, not first time) and counts
  as zero. `isDone` checks the count against the game's current `total`, so adding items
  to a finished game reopens it. A new drill game needs no change there.
- **Hub = home route** (`/`): lists exams as cards, each showing its per-exam progress
  ("X of Y games done", core vs optional distinguished), linking into that exam's games.
- Every game reads/writes only its own `nl.<exam>.<game>` key via the store.
- **Use `useDrill(key, items)` (`src/games/useDrill.ts`) for any item-by-item game.** It owns
  the queue and the saved `DrillState`, so completion behaves the same everywhere:
  - the queue is **shuffled every run**, so the order is never memorised;
  - an item is **mastered only when answered correctly on the first attempt** of a
    presentation: miss it and it goes back into the queue (`REQUEUE_GAP` items later)
    to be asked again;
  - `done` means *every item mastered*, not *every item eventually answered right*;
  - the progress bar shows mastered / total, so the counter cannot overstate readiness.
  Games supply only the interaction and call `miss()`, `hit()` and `advance()`. Do NOT
  hand-roll a `completedIds` list in a new game: that was the old, weaker rule.
- **The one exception: the four exam-task games** (`src/games/schrijven/taken/useTasks.ts`).
  A whole e-mail or form is not a drill item, and the owner chose a completion rule for
  them: a task is `finished` once it is submitted with every point covered, however many
  hints it took. They have no wrong answers, only "not finished yet". Drafts are saved
  (debounced) so a half-written e-mail survives leaving the page, except in the form game,
  where the owner types personal details and nothing is kept.

---

## 9. Content rules

- **KNM**: questions come from the owner's book or official DUO practice: do NOT invent
  KNM facts and present them as exam-accurate. A small set of verified sample questions is
  acceptable only if clearly labelled as replaceable. Question data lives in an editable
  data file the owner pastes batches into.
- Do not reproduce copyrighted material wholesale; the owner supplies their own book's
  questions for personal use.
- **Luisteren**: browser TTS (`speechSynthesis`, Dutch voice) is acceptable for
  word/number/sentence drills, but note in-app that real audio (DUO oefenexamens,
  Jeugdjournaal) is still needed.
- **Spreken**: the browser cannot reliably grade pronunciation; build recognition/response
  drills and flag that real speaking practice with a person is still required.

---

## 10. Definition of done (per game)

Compiles and builds clean; `npm run check:content` passes (it validates the game data
against itself: answers present in their own option lists, weekdays matching their dates,
every decoy carrying an explanation, model answers surviving the app's own checker); persists via the store under the right key; **uses `useDrill`
so completion means mastery, not exposure** (section 8; the four exam-task games use
`useTasks` instead); matches the design system and the
Dutch display rule; keyboard- and mobile-usable; respects `prefers-reduced-motion`;
registered in the manifest so the hub counts it. Aim for **40+ items** per game, spread
evenly across the rules it teaches, a dozen items is memorised, not learned. Update
section 1 status when an exam's games change.

---

## 11. Do NOT

- Do not use Next.js server features, or any server/database needing a runtime on Pages.
- Do not use `window.storage` (a Claude-artifact-only API; absent on GitHub Pages). Use
  the `ProgressStore` abstraction.
- Do not put the Supabase **service-role** key in the client. Only the anon/publishable
  key, with RLS enabled.
- Do not invent KNM/society facts or Dutch exam answers.
- Do not fragment the visual style, one design system.
- Do not add heavy dependencies without reason.

---

## 12. Suggested build order

1. Scaffold Vite + React + TS, `base` path, HashRouter, design tokens + core components.
2. `ProgressStore` + `LocalStore`, Export/Import, provider/context. Hub with empty roster
   ("0 of 0" per exam). GitHub Actions Pages deploy. **Ship and confirm the live URL
   before building games.**
3. Add Supabase: config, `auth` module (method per owner), `SupabaseStore`, merge-sync,
   `AuthBar`. Confirm sign-in + cross-device sync with a throwaway progress value.
4. Build games one at a time, each registered in the manifest.

---

## 13. Schrijven: game roadmap

**Exam shape (verified against DUO, September 2026).** The A2 Schrijven exam is
**handwritten, with pen and paper**, the only A2 language exam that is not computer-based
(the B1/B2 writing exams are). It lasts **40 minutes** and contains **4 opdrachten**:
filling in a **formulier**, one or two **korte berichten**, and one or two longer open
writing tasks (a note, card, e-mail or brief that must cover given points).
Source: <https://www.inburgeren.nl/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp>

**What the three DUO oefenexamens actually set (checked October 2026).** Every one has the
same four task types, one each:
- a **formal e-mail** (u) to a docent or chef: 3 or 4 bullets, one of them "Bedenk zelf";
- an **informal message** (je) to a colleague or fellow student: an e-mail with bullets,
  or a *briefje* built from pictures instead of bullets;
- a **formulier**: personal details plus 2 to 4 open questions, often about photos;
- a **wijkkrant text** about yourself: "Schrijf minimaal drie zinnen op. Denk aan:" and
  three questions.

The greeting and the closing are printed on the page; the candidate writes the middle and
signs it. The printed greeting decides the register: meneer/mevrouw + surname means u, a
first name means je, even after "Beste". The brief says u to the candidate throughout, so
every bullet has to be turned into ik before it is written. There is no "finish the
sentence" part, which is why the old capstone's level 1 was dropped.

Because it is handwritten:
- **Spelling carries more weight** than in a typed exam: no spellcheck, no free
  backspacing. The spelling game is therefore built early, not fourth-from-last.
- **The exam-task games are typed practice, and say so.** Typing with hints is how the
  owner learns what each task needs; every done screen then suggests writing the same
  task once more on paper.
- Handwriting speed across 4 tasks in 40 minutes is itself worth rehearsing.

Scoring follows the criteria in section 2: all required points covered, word order,
register (`u` vs `je`), spelling, punctuation.

**Roadmap (16 games: 15 core, 1 optional).** The drills come first; the four exam-task
games, one per task type the exam sets, come last. The manifest order is what the app shows
and differs from these numbers. Every entry is one `nl.schrijven.*` key, registered in the
manifest when built.

1. `nl.schrijven.zinnen`: **Zinnen bouwen**, core, *built*
   - Drills: word order across five rules, persoonsvorm op plaats 2, inversie na een
     bepaling, werkwoord naar het eind na `omdat`, **modaal werkwoord + hele werkwoord
     aan het eind**, and **scheidbare werkwoorden die in de hoofdzin uit elkaar vallen**
     (`ik bel u morgen op`).
   - Mechanic: tap/drag word tiles onto a departure-board line.
   - 45 sentences, 9 per rule.
2. `nl.schrijven.werkwoorden`: **Werkwoorden nu**, core, *built*
   - Drills: present tense (`ik werk` / `jij werkt` / `hij werkt` / plural = infinitief),
     and the `-t` that disappears in `werk jij?`. Stem spelling (`maken` → `ik maak`).
   - Mechanic: a drum of candidate forms, stepped with ▲/▼ or the arrow keys and locked in.
   - A right answer opens the verb's whole present tense (`CONJUGATIONS` in its `data.ts`,
     the pronouns in `FORM_ROWS`), with the form this sentence needed marked, so one item
     teaches a paradigm and not a fact. `npm run check:content` holds the table and the
     items to each other.
   - 25 items.
3. `nl.schrijven.voltooid`: **Gisteren gedaan**, core, *built*
   - Drills: perfectum, `hebben` vs `zijn`, `ge-` + stam + `-d`/`-t` via 't kofschip,
     the frequent irregulars, **scheidbare deelwoorden waar `ge-` in het midden komt**
     (`opgebeld`, `meegenomen`), participle at the end of the sentence.
   - Mechanic: two-slot boarding pass, pick the hulpwerkwoord, then type the voltooid
     deelwoord. Also covers separable verbs (opbellen → opgebeld).
   - A reference card stays on screen: the recipe (`ge + stem + t/d`) and both decisions
     that fill it in, each written as the case on the left and what to do on the right
     (`ENDING_RULES` and `GE_RULES` in its `data.ts`). It replaced a single sentence that
     named the six letters without ever showing the decision.
   - **Give up** reveals the answer and counts the item as missed, so it comes round again.
   - 33 items.
4. `nl.schrijven.spelling`: **Spellingmachine**, core, *built*
   - Drills: open/closed syllables (`man`/`mannen`, `boom`/`bomen`), `-d`/`-t`/`-dt`
     (`hij wordt`, `jij vindt`), `ij`/`ei`, plural `-s`/`-en`.
   - Mechanic: a stretch slider that pulls a word singular → plural (or ik-vorm →
     infinitief); the owner types the result before the slider snaps.
   - Raised in priority: the exam is handwritten, so spelling is unassisted.
5. `nl.schrijven.formulieren`: **Formulier invullen**, core, *built*, exam-task game
   - Replaces the old `nl.schrijven.formulier` drill (a new key, so its old `mastered`
     save cannot count for the new game).
   - The exam's form: personal details (the owner's own or made up, checked for format
     only, never saved), sometimes a choice to tick, and 2 to 4 open questions answered in
     a whole sentence. Some forms take their content from pictures (emoji stand in for
     the exam's photos), and a question can need two things at once (`needs` groups:
     the laptop *and* the watch).
   - Field formats and samples in `formulieren/fields.ts`, checks in `formulieren/checks.ts`.
   - 22 forms, 54 open questions; 3 follow the oefenexamens.
6. `nl.schrijven.uofje`: **U of je**, core, *built*
   - Drills: register, `u/uw` vs `je/jij/jouw`, formal vs informal aanhef and afsluiting
     (`Geachte heer/mevrouw` … `Met vriendelijke groet` vs `Hoi` … `Groetjes`), staying
     consistent within one message.
   - Mechanic: inbox triage, sort messages by recipient (baas, buurvrouw, gemeente),
     then fix the pronouns and greeting that don't fit.
7. `nl.schrijven.bouwstenen`: **Bericht bouwstenen**, core, *built*
   - Drills: the standard phrases per situation, ziekmelden, een afspraak afzeggen of
     verzetten, bedanken, uitnodigen, een klacht: and the order aanhef → reden →
     verzoek → afsluiting.
   - Mechanic: assemble a message from labelled blocks, with wrong-register decoys mixed
     into the pile.
8. `nl.schrijven.voegwoorden`: **Verbindingswoorden**, core, *built*
   - Drills: `en`, `maar`, `want`, `dus`, `omdat`, `als`, `dat`, meaning *and* the word
     order each one forces (`want` keeps it, `omdat` sends the verb to the end).
   - Mechanic: splice two sentence strips with a connector; the strip visibly re-orders
     so the verb move is the feedback.
9. `nl.schrijven.woorden`: **Woordenschat per thema**, core, *built*
   - Drills: **productive** vocabulary (type the Dutch, don't just recognise it) for the
     themes DUO actually sets: werk, gezondheid/dokter, wonen/buren, school/kinderen,
     afspraken, winkelen.
   - Mechanic: a themed departure board where the English rolls in and the Dutch must be
     typed before the row flips.
   - Rationale: the rest of the roadmap is grammar. At A2 the more common failure is not
     having the words for the topic at all, and writing needs them productively.
10. `nl.schrijven.voorzetsels`: **Op maandag om negen uur**, core, *built*
    - Drills: prepositions of time and place, `op maandag`, `om 9.00 uur`, `in januari`,
      `naar de dokter`, `bij de gemeente`, `van … tot`: together with writing dates,
      times and numbers as a message needs them (`half drie`, `kwart over acht`, `3 maart`).
    - Mechanic: read a clock/calendar widget, then type the full Dutch phrase, preposition
      included.
    - Absorbs the former optional `datumtijd` game and is promoted to core: preposition
      choice is high-frequency and high-error in exactly the appointment and message tasks
      the exam sets.
11. `nl.schrijven.vragen`: **Vragen stellen**, core, *built*
    - Drills: `wie/wat/waar/wanneer/hoe/waarom/hoeveel`, and yes/no questions by inversion.
    - Mechanic: reverse quiz, the answer is given with one part underlined; build the
      question that fits it.
12. `nl.schrijven.nietgeen`: **Niet of geen**, core, *built*
    - Drills: `niet` vs `geen`, and *where* the negation goes in the sentence.
    - Mechanic: one chip, several highlighted gaps in a live sentence, drop it in the
      right slot.
13. `nl.schrijven.dehet`: **De of het**, optional, *built*
    - Drills: article choice and the adjective `-e` (`het grote huis` / `een groot huis`).
    - Mechanic: sort nouns into two lanes, then the adjective ending follows.
14. `nl.schrijven.wijkkrant`: **Wijkkrant**, core, *built*, exam-task game
    - A short text about yourself: three "Denk aan" questions, at least three sentences,
      written in the ik-form. 22 topics; 3 follow the oefenexamens.
15. `nl.schrijven.informeel`: **Informeel bericht**, core, *built*, exam-task game
    - An e-mail or a note to someone you say je to. Three of the 22 are picture notes
      (*Briefje voor een collega*), and *Boek lenen* keeps the "Beste + first name = je"
      trap. 3 follow the oefenexamens.
16. `nl.schrijven.formeel`: **Formele e-mail**, core, *built*, exam-task game
    - An e-mail to someone you say u to: a teacher, a manager, a landlord, a webshop.
      22 tasks; 3 follow the oefenexamens.

The former capstone, `nl.schrijven.examen` (**Schrijfopdracht**), was removed: its level 1
(finishing a bare sentence stem) matched nothing in the real exam, and the four exam-task
games cover its level 2 task by task.

### Things deliberately NOT separate games

- **Modale werkwoorden** and **scheidbare werkwoorden** were considered as standalone
  games. Their word order now lives in game 1 and their perfectum forms in game 3, which
  covers the gap without two more mechanics to design. Modal conjugation
  (`kan`/`kunt`/`kunnen`) sits in game 2.
- **Zinnen afmaken** was level 1 of the old capstone and was dropped with it: the exam has
  no such part.
- **Imperfectum** (`was`, `had`, `waren`, `hadden`) belongs as a second mode inside game 3,
  not as a fourteenth mechanic. A2 writing uses the perfectum for the past; only these
  few forms are genuinely unavoidable.

### The exam-task games (14 to 16, and 5)

They share one engine in `src/games/schrijven/taken/` (`TextTaskGame`, `checks.ts`,
`useTasks.ts`, `parts.tsx`); each game folder holds only its `data.ts` and a thin
component. The screen mirrors the exam page: the brief and its bullets, then the e-mail
window, note, newspaper box or form, with the greeting and closing already printed.

- **There are no wrong answers.** A task is either finished or not finished yet.
- **A template card** (`taken/templates.ts`) sits above the writing space: one fixed frame
  per task type, with gaps, to learn by heart and fit each task's bullets into. It is how
  people the owner knows who passed prepared, and it replaced a planned separate
  template game (the owner chose the card, October 2026).
- **Hint** works at any time: it reads the text so far and shows the most useful next
  step. Pressed again on the same problem it goes deeper: what is missing (English), then
  a Dutch sentence starter, then a whole Dutch example sentence.
- **The model answer is always on screen** (the owner's choice, November 2026): under the
  writing space in the text games, under each question in the form game, while writing
  and after.
- **Submit** finishes the task when nothing blocking is left; otherwise it lists what is
  still missing.
- **Try again** on the done screen blanks the writing space (in the form game only the open
  answers: the personal details and the ticked option stay) and keeps Claude's last review
  on screen, labelled as feedback on the last attempt, so the task can be rewritten with
  it in view. The task stays finished.
- **Blocking:** every point from the brief, the register the printed greeting demands,
  the minimum number of sentences, a capital and a full stop on every sentence, and the
  name under the closing. **Advice, never blocking:** inversion after a fronted time or
  place, the verb after `omdat` and after `want`, `-d`/`-dt`, a greeting or closing
  written a second time, a line copied from the instructions.
- **Honesty.** Without a key the checks are patterns, not understanding: a point is
  "found" when one of its typical words appears. Every point the checker cannot find gets
  an **I covered this** tick, so an answer in unexpected words is never blocked. The app
  says this under the buttons. Never report a text as good Dutch on the strength of these
  checks.
- **With a Claude key** (`src/ai/`, model `claude-sonnet-5-5`): Hint asks Claude for the
  one next step (same `Issue` shape, so the three-level ladder still applies; a repeat
  press on unchanged text reuses it), and Submit asks for a review, kept short on purpose
  (the owner found the longer one too much to take in): a verdict in one sentence and only
  the points still missing, then two parts. **1. Sentence formation**, per question (or per
  text): the answer to write, the owner's own text corrected, cut into numbered slots
  (`SentenceSlots`, the same frame as Zinnen bouwen's worked examples, at most three
  sentences) with one plain line each; the whole answer is printed too only when the slots
  do not spell it out. **2. Corrections**: each fix in one line (`FixDiff`: only the changed words, the wrong one struck
  and the right one after it) with one plain English
  line. A point Claude confirms counts as covered, like the tick; Claude's corrections
  never block, so the completion rule above is unchanged. Claude is told what the pattern
  checks found and may overrule them. Any failure (offline, bad key, refusal) falls back to
  the pattern hint with a one-line reason. The form game sends only the open answers and
  the ticked option, never the personal details.
- **Mistakes and the feedback page.** Every Submit records the mistakes of that attempt
  under the task in the game's own key (`mistakes` in `useTasks`; types and mapping in
  `taken/mistakes.ts`): with a key, Claude's corrections (each carries a hidden `type`) and
  the points it found missing; without one, the pattern checks. Only the latest attempt
  of a task counts, so redoing it without the slip drops it. The form game keeps the type
  only, never quotes, as its answers can be about health or home. **Get feedback** sits
  under the progress bar of each of the four games from 3 finished tasks, and on the
  Schrijven page; it opens `/schrijven/feedback` (`src/pages/WritingFeedback.tsx`): mistake
  types that came up in 2 or more finished tasks, ranked, each with a one-line rule
  (`MISTAKE_RULE`), its two shortest examples (never repeated under another type) and a link
  to the drill that trains it (`MISTAKE_GAME`), then with a key Claude's reading of them (`src/ai/coach.ts`): at most three
  habits, each with a plain rule and three sentences to rewrite. The coaching is saved under
  `nl.schrijven.feedback` and asked for again only when the finished tasks or their
  mistakes change. Tasks finished before this existed count as clean.
- **Exam content.** The oefenexamens say "Het examen is geheim" and are (c) Ministerie van
  SZW, and this repo is public, so the 3 tasks per game that follow them keep the
  situation and the bullets but are reworded, with other names; photos are emoji.
- `npm run check:content` holds every model answer and example to the app's own checker
  (no issue at all, advice included), checks that each point's example matches its own
  keywords, that weekdays agree with dates, that a form filled with the sample values
  passes, and that the checker still catches a set of deliberate slips.

### Counting

Schrijven is "ready" when the 15 core games are done. The one optional game sharpens
accuracy but nothing in the exam depends on it alone: keep that distinction visible in
the per-exam counter so "ready" stays honest. Note also that a drill counts as done only
when every item has been answered correctly *first time* (section 8), so the counter
reflects mastery rather than exposure; the four exam-task games count tasks finished.

---

## 14. Spreken: games

**Exam shape.** 16 questions in 4 parts, 4 per part: **1. Video**, a person asks about your own
life (2 or 3 short sentences); **2. Eén plaatje**, describe a scene or say what you would say or
do; **3. Twee plaatjes**, choose one and give a reason; **4. Drie plaatjes**, tell all three in
order as a short story.

**Golden rules** (`spreken/types.ts`, `GOLDEN_RULES`, shown folded under both games and sent to
Claude): answer in the first sentence; 2 or 3 short sentences, one idea each; start with Ik, Hij,
Ze or De man/vrouw; a reason with `want`, never `omdat`; after Eerst, Dan, Daarna, Tot slot or a
fronted time the verb comes before the subject; two pictures, say `Ik kies …`; three pictures,
all three in order. Content never goes beyond A2: `npm run check:content` rejects `omdat`, more
than 3 sentences, or a sentence over 14 words in either game's data.

**Learn, then test, on one question bank.** `spreken/questions.ts` holds every exam-style
question (324: 147 video, 86 one picture, 50 two pictures, 41 three pictures). 97 of the video ones have a second part, **Vertel ook …**, as nearly every exam question does (46 of 48 tasks in the three DUO oefenexamens ask for two things, per a published analysis); 25 of them open with a scene the speaker sets, each with its emoji
pictures and Dutch captions, an **answer structure** and a model answer. `spreken/structures.ts`
defines the structures. The video part has only **five**, each told apart by the question itself
(the owner's choice, December 2026: fourteen were too many to keep apart): `nu` (one question about
now), `verleden` (the past), `toekomst` (the future), `ookvraag` (a question with Vertel ook wat /
wanneer / waar / met wie / hoe) and `waarom` (waarom, or Vertel ook waarom). **Part 2 (one
picture)** has six, also told apart by the question (December 2026). Its questions follow the
practice sites' shape (inburgering.org, inburgeringprep.com, inburgeringscursus.nl; unofficial, as
DUO publishes only the interactive oefenexamens): a scene line (`Dit is Noor. Ze doet de was.`),
then what you see or what happens, then a **Vertel ook** part. Four describe the picture and share
their first two steps, `Ik zie …` then `Hij / Ze / De / Het / Er …`; the Vertel ook part picks the
third: `beschrijf` (Wat ziet u, Noem twee dingen: `Ik zie ook …`), `fotowaarom` (waarom, or how
someone feels: `…, want …`), `fotodaarna` (wat kan … doen, daarna: `Hij kan … / Ze kan … /
Daarna …`) and `fotoik` (about you: wat vindt u, hoe vaak, wanneer: `Ik … [Vertel ook]`). Two are
role play: `zeggen` (Wat zegt u, Wat vraagt u: Goedendag / Pardon / Sorry, `Ik …`, then a polite
`Kunt u …? / Mag ik …? / Hoeveel …?`) and `reageren` (Wat doet u: `Ik …`, `…, want …`,
`Daarna …`); only one practice site mentions these two, so they weigh less. **Part 3 (two
pictures)** is always a choice on every source read (the same sites; no compare-the-pictures task
found), so it has **one** pattern, `kiezen`, whatever the Vertel ook part asks (the owner's
choice, December 2026: two patterns in a part where the picture count already says "choose" only
added a decision): `Ik kies …`, then the reason `Dat is …, want …`, then the Vertel ook part (`Ik …
[Vertel ook]`), or, when that was waarom and is already answered, one more thing or `… is te …`
about the other picture. **Part 4 (three pictures)** has one pattern, `verhaal`: every practice site asks it the same way (a scene line, then `Vertel wat … doet. Vertel iets over alle plaatjes.`; inburgeringscursus.nl, inburgeringprep.com, inburgering.org) and answers it in the present tense with one sentence per picture, `Eerst …`, `Daarna …`, `Tot slot …` (`npm run check:content` holds every answer to that order). One site says the pictures can also be three things, not a story; no example of that was found, so it has no pattern. Noodzinnen has `nood`. Each has an English name, one tip, a `why` (why this kind of question gets this shape), and 2 or 3 steps, each an English role and a Dutch frame.

**Spotting the pattern** (`spreken/spot.ts`, the owner's request, December 2026: "I should recognise
instantly which pattern a question is"). Each part has a short list of yes/no `CHECKS`, asked in
order; the first yes is the pattern, so an overlap is settled by the order, never by judgement
(part 1: waarom, then Vertel ook, then the past, then later, else now; part 2: Wat zegt/vraagt u,
Wat doet u, Noem … dingen, waarom or zich voelt, kan doen or daarna, else about u; parts 3 and 4
have one pattern each). Each check carries the Dutch words to look for. `npm run check:content`
files every bank question through the checks and fails when one disagrees with its `structure`,
or a check is used by no question, so what the app says to look for is exactly how the bank is
filed. On screen: the giveaway words are underlined in the question (`SpottedQuestion`, Patronen
only, as Examen gives no help before the answer), the structure card says **Spot it** (the
words, and the checks ruled out before it) and **Why this shape**, and the patterns panel opens
with **Find the pattern**, the checks in order, each pointing to its pattern number.
Questions of the same kind share one, so the owner learns the shape of the answer, not one
answer. Each step also has a `short` form, and `StructureCard` (`spreken/parts.tsx`) shows these first
as one line, the whole answer's pattern (Start, Middle, End), then the numbered steps. Every
model answer has exactly one sentence per step, and each sentence **fits its step's `short` word for word** (`…` and `[…]` stand for any words, ` / ` separates alternatives; `npm run check:content` enforces it), so each step shows the sentence that fills it,
with its own ▶ to hear that sentence alone; a single word is heard from its tooltip's 🔊. Under every word of a model answer (the bank's and Claude's) is a rough English-style respelling (`SpokenText`; `spreken/pronounce.ts`: rules for regular spelling plus `OVERRIDES` for loan words and misses, with a folded key to read it). It is a reading aid, not phonetics; `npm run check:content` checks every answer word gets one, but a new word's respelling still needs a look by eye. Adding a question means
adding it to the bank: both games get it.

Shared code in `src/games/spreken/`: `types.ts` (the four question types, rules, the no-key
self-check list per type), `useRecognition.ts` (browser speech-to-text, nl-NL, interim results;
`SpeechRecognition` or `webkitSpeechRecognition`; Firefox has neither, so the mic is hidden and
the answer is typed), `parts.tsx` (`StructureCard`, `SpottedQuestion`, `Pictures`, `PartTabs`, `GoldenRules`, `MicButton`), `spot.ts`, `useParts.ts`.
Speech out is the Luisteren voice (`luisteren/speech.ts`, `VoiceSettings`), imported from
there, not moved.

1. `nl.spreken.patronen`: **Patronen nazeggen**, core, the learn step. Every bank question plus
   4 **Noodzinnen** (a question that is hard to answer, and a way out that still scores). Each
   shows the pictures, the question, then how to answer that kind of question with the example
   filled in step by step. Nothing plays on arrival or reload (the owner's choice, December 2026); play the
   whole answer slow or normal, the question, both, or one sentence, and **Pause / Resume /
   Stop** it (`spreken/usePlayer.ts`; `pauseDutch` and `resumeDutch` in `luisteren/speech.ts`,
   which also resumes a paused engine before anything new is said). **Hide the answer** on the card leaves only the pattern (Start, Middle, End), to say it from memory; the choice stays for the next questions, and the card also hides itself while the mic listens (its live "not heard" list too) and comes back when it stops. In **Drie plaatjes** the pictures have no captions (they were the answer's sentences) and every question opens with its answer closed, until **Show the answer** opens it; Examen shows those pictures without captions too. Say the whole answer out loud; the optional mic shows what it
   heard, words not in the answer marked and answer words not heard listed: a warning sign,
   never a grade. **Got it** the first time masters the question, whatever the mic heard (the
   owner's choice, December 2026: gating it on the mic was tried and dropped, as recognition
   misses words too often). **Again** records a miss and stays on the same question to say it
   again; the next Got it moves on and the question comes back later. **Skip** moves on with
   nothing recorded, and the question comes back at the end of the part. The header says which
   question of the part this is (mastered + 1 of the part's total). **Bookmark** (☆/★) marks any
   question; the bookmarks, in the order they were added, are saved under `nl.spreken.bookmarks`
   (not a game, no bar) and shown as a **★ Bookmarked** chip after the parts, to step through with
   Previous/Next whether mastered or not, without touching mastery. **Patterns for <part>**
   (`PatternSidebar` in `parts.tsx`) lists every answer structure the part uses, **numbered**, each
   with its steps on their own lines (Start, Middle, End), each followed by a few common words that
   fill it (`Step.words`, Dutch, comma-separated; `npm run check:content` requires them and checks
   they are glossed), and how many questions use it, the current question's highlighted and
   its number shown on the structure card ("Pattern 10"), so the owner learns to place a question
   by its number. From 1200px wide it is a 24rem panel pinned to the left edge, styled like the
   saved-words drawer, and `body.sp-side-open` pads the page so it never covers the game; below
   that it folds above the board.
   The parts come in exam order (Video, Eén plaatje, Twee plaatjes, Drie plaatjes, then
   Noodzinnen) with no mixed "all" mode: see **One part at a time** below.
2. `nl.spreken.examen`: **Examen oefenen**, core, the test step: the same bank, no help shown
   until the answer is in, in the exam's four parts, one at a time. The question is spoken (slow by default, a toggle for normal), then
   5 seconds to think, then an answer timer of 45 s (video, two, three) or 30 s (one picture):
   a guide that turns red and counts over time, never a cut-off. The mic starts with the answer
   timer; the transcript is editable before it is checked, because recognition makes mistakes.
   **With a Claude key**, `claudeSpeakingReview` (`src/ai/speaking.ts`, on `askJson`) gets the
   question, captions, the part's rules and its answer structure, and returns a verdict
   (`likely_pass`, `borderline`, `not_yet`), a short English summary, whether the question was
   answered, up to 4 corrections (`FixDiff`, each flagged **Possibly misheard** when it is
   likely the recogniser; missing punctuation and capitals are never marked) and a safe model
   answer; the structure card follows it. Only `likely_pass` on the first attempt masters a
   question. **Without a key** (or when Claude fails) the structure card with the stored model
   answer and the type's self-check list are shown and the owner marks it. A question not
   passed can be tried again in place, but only the first attempt counts. The `ClaudePanel`
   takes speaking-specific copy here.

**One part at a time** (the owner's choice, December 2026). Both games go through the exam
in order and never mix parts: `useParts` (`spreken/useParts.ts`) opens on the first part not
finished, and a part unlocks once every part before it has 50 questions done, or all of them
when it has fewer (`UNLOCK_AFTER`; the owner's choice, December 2026, so part 2 opens long
before all 147 video questions are done); `PartTabs`
(`spreken/parts.tsx`) shows them numbered, a locked one with a lock. Questions within a part
are still shuffled. The queue is one part, passed to `useDrill` as its optional `pool` (third
argument), so mastery is still saved against every item and nothing outside the part is lost.

Honest limits, said in both games: the browser cannot grade pronunciation, Claude reads only a
transcript, and the DUO oefenexamens Spreken and practice with a person are still needed.

