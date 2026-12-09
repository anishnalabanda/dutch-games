/**
 * Guess mode's memory on this device: whether it is on, and the ✓/✗ given to
 * each saved word. Both avoid the `nl.` prefix, so they are never synced; the
 * marks leave on sign out, like the rest of the local copy.
 */
export type Mark = 'right' | 'wrong'

const ON_KEY = '__saved_guess__'
const MARKS_KEY = '__saved_guess_marks__'

export function readGuessOn(): boolean {
  try {
    return localStorage.getItem(ON_KEY) === 'on'
  } catch {
    return false
  }
}

export function writeGuessOn(on: boolean): void {
  try {
    localStorage.setItem(ON_KEY, on ? 'on' : 'off')
  } catch {
    /* private mode: the switch just isn't remembered */
  }
}

export function readMarks(): Record<string, Mark> {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(MARKS_KEY) ?? '{}')
    if (!raw || typeof raw !== 'object') return {}
    return Object.fromEntries(
      Object.entries(raw).filter((e): e is [string, Mark] => e[1] === 'right' || e[1] === 'wrong'),
    )
  } catch {
    return {}
  }
}

export function writeMarks(marks: Record<string, Mark>): void {
  try {
    if (Object.keys(marks).length === 0) localStorage.removeItem(MARKS_KEY)
    else localStorage.setItem(MARKS_KEY, JSON.stringify(marks))
  } catch {
    /* private mode: the marks last for this visit only */
  }
}

export function clearMarks(): void {
  writeMarks({})
}
