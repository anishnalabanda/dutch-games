import { useEffect, useMemo, useState } from 'react'
import { useDrill, type Drill } from '../useDrill'

/**
 * Both Spreken games go through the exam one part at a time, in order: Video,
 * then one picture, two pictures, three pictures. A part opens once every part
 * before it is finished, and the game opens on the first part not finished.
 * The drill still saves mastery against every item; only the queue is one part.
 */
export interface Parts<T, S extends string> {
  drill: Drill<T>
  /** The part being practised; null until the save has loaded. */
  section: S | null
  choose: (section: S) => void
  sections: S[]
  finished: (section: S) => boolean
  open: (section: S) => boolean
  /** "3/33": mastered of the part's items. */
  count: (section: S) => string
  /** The part after the current one, if any. */
  next: S | undefined
}

export function useParts<T extends { id: string }, S extends string>(
  key: string,
  items: T[],
  sections: S[],
  sectionOf: (item: T) => S,
): Parts<T, S> {
  const [section, setSection] = useState<S | null>(null)
  const bySection = useMemo(() => {
    const map = new Map<S, T[]>(sections.map((s) => [s, []]))
    for (const item of items) map.get(sectionOf(item))?.push(item)
    return map
    // sectionOf is a plain accessor; items and sections are module constants.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, sections])
  const pool = useMemo(() => (section ? (bySection.get(section) ?? []) : []), [bySection, section])
  const drill = useDrill(key, items, pool)

  const mastered = new Set(drill.state.mastered)
  const partOf = (s: S) => bySection.get(s) ?? []
  const finished = (s: S) => partOf(s).every((item) => mastered.has(item.id))
  const open = (s: S) => sections.slice(0, sections.indexOf(s)).every(finished)
  const count = (s: S) => `${partOf(s).filter((item) => mastered.has(item.id)).length}/${partOf(s).length}`
  const firstOpen = sections.find((s) => !finished(s)) ?? sections[0]

  useEffect(() => {
    if (drill.loaded && section === null) setSection(firstOpen)
  }, [drill.loaded, section, firstOpen])

  return {
    drill,
    section,
    choose: setSection,
    sections,
    finished,
    open,
    count,
    next: section ? sections[sections.indexOf(section) + 1] : undefined,
  }
}
