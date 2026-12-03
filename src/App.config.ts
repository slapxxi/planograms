import { createElement } from 'react'
import type { ReactNode } from 'react'
import { groups, numberProducts } from '~/data/planograms'
import type { CellSize } from '~/lib/constants'
import { CELL_SIZES, DEFAULT_CELL_SIZE, STORAGE_KEYS } from '~/lib/constants'
import type { GroupView } from '~/lib/planogram'
import { readStorage, removeStorage, writeStorage } from '~/lib/storage'

export type SearchState = {
  query: string
  selectedNumber: number | null
}

const SEARCH_QUERY_PARAM = 'q'
const SEARCH_CELL_PARAM = 'c'
const VIEW_PARAM = 'v'
const COLLAPSED_PARAM = 'e'
const MANUAL_SELECTION_PARAM = 'm'
const STATE_SEPARATOR = '.'
const STATE_RADIX = 36
const STATE_TOKEN_PATTERN = /^[0-9a-z]+$/i
const RECENT_QUERY_LIMIT = 5
const FOCUS_VIEWPORT_RATIO = 0.42

const iconProps = {
  'aria-hidden': true,
  className: 'size-4 shrink-0',
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  strokeWidth: 1.6,
  viewBox: '0 0 24 24',
} as const

export const CLEAR_STORAGE_ICON = createElement(
  'svg',
  iconProps,
  createElement('path', { d: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13' }),
  createElement('path', { d: 'M10 11v6M14 11v6' }),
)

export const COLLAPSE_ALL_ICON = createElement(
  'svg',
  iconProps,
  createElement('path', { d: 'm6 9 6 6 6-6' }),
)

export const COLLAPSE_NO_MATCH_ICON = createElement(
  'svg',
  iconProps,
  createElement('path', { d: 'M4 6h16M4 12h10M4 18h16' }),
  createElement('path', { d: 'm15 16 3 3 3-3' }),
)

export const EXPAND_MATCH_ICON = createElement(
  'svg',
  iconProps,
  createElement('path', { d: 'M4 6h16M4 12h10M4 18h16' }),
  createElement('path', { d: 'm15 10 3-3 3 3' }),
)

export const MODE_ICONS: Record<GroupView, ReactNode> = {
  cards: createElement(
    'svg',
    iconProps,
    createElement('path', { d: 'M4 6h16M4 12h10M4 18h16' }),
  ),
  faces: createElement(
    'svg',
    iconProps,
    createElement('rect', { height: 14, rx: 1, width: 5, x: 3, y: 5 }),
    createElement('rect', { height: 14, rx: 1, width: 5, x: 9.5, y: 5 }),
    createElement('rect', { height: 14, rx: 1, width: 5, x: 16, y: 5 }),
  ),
}

export function updateUrlParams(update: (params: URLSearchParams) => void) {
  const params = new URLSearchParams(window.location.search)
  update(params)

  const queryString = params.toString()
  const nextUrl =
    window.location.pathname +
    (queryString ? `?${queryString}` : '') +
    window.location.hash
  window.history.replaceState(window.history.state, '', nextUrl)
}

function encodeStateList(values: Iterable<number>) {
  return Array.from(new Set(values))
    .sort((a, b) => a - b)
    .map((value) => value.toString(STATE_RADIX))
    .join(STATE_SEPARATOR)
}

function decodeStateList(raw: string | null) {
  if (!raw) return []
  return raw
    .split(STATE_SEPARATOR)
    .filter((token) => STATE_TOKEN_PATTERN.test(token))
    .map((token) => Number.parseInt(token, STATE_RADIX))
    .filter((value) => Number.isSafeInteger(value))
}

function encodeGroupIds(ids: Iterable<string>) {
  return encodeStateList(
    Array.from(ids).map((id) => groups.findIndex((group) => group.id === id)),
  )
}

function decodeGroupIds(raw: string | null) {
  return decodeStateList(raw)
    .filter((index) => index >= 0 && index < groups.length)
    .map((index) => groups[index].id)
}

function knownProductNumbers() {
  return new Set(
    numberProducts(groups).flatMap(({ shelves }) =>
      shelves.flatMap((shelf) => shelf.products.map(({ number }) => number)),
    ),
  )
}

export function readSearchState(): SearchState {
  const params = new URLSearchParams(window.location.search)
  const rawNumber = params.get(SEARCH_CELL_PARAM)
  const parsedNumber =
    rawNumber && STATE_TOKEN_PATTERN.test(rawNumber)
      ? Number.parseInt(rawNumber, STATE_RADIX)
      : null
  const numbers = knownProductNumbers()

  return {
    query: params.get(SEARCH_QUERY_PARAM) ?? '',
    selectedNumber:
      parsedNumber !== null &&
      Number.isSafeInteger(parsedNumber) &&
      numbers.has(parsedNumber)
        ? parsedNumber
        : null,
  }
}

export function writeSearchState(search: SearchState) {
  updateUrlParams((params) => {
    if (search.query) params.set(SEARCH_QUERY_PARAM, search.query)
    else params.delete(SEARCH_QUERY_PARAM)
    if (search.selectedNumber !== null)
      params.set(SEARCH_CELL_PARAM, search.selectedNumber.toString(STATE_RADIX))
    else params.delete(SEARCH_CELL_PARAM)
  })
}

export function readManualSelection() {
  const raw = new URLSearchParams(window.location.search).get(
    MANUAL_SELECTION_PARAM,
  )
  const knownNumbers = knownProductNumbers()

  return new Set(
    decodeStateList(raw).filter((number) => knownNumbers.has(number)),
  )
}

export function writeManualSelection(numbers: Set<number>) {
  updateUrlParams((params) => {
    const encoded = encodeStateList(numbers)
    if (encoded) params.set(MANUAL_SELECTION_PARAM, encoded)
    else params.delete(MANUAL_SELECTION_PARAM)
  })
}

export function readCellSize(): CellSize {
  const saved = readStorage<string>(STORAGE_KEYS.cellSize, DEFAULT_CELL_SIZE)
  return CELL_SIZES.find((size) => size === saved) ?? DEFAULT_CELL_SIZE
}

export function writeCellSize(cellSize: CellSize) {
  if (cellSize === DEFAULT_CELL_SIZE) removeStorage(STORAGE_KEYS.cellSize)
  else writeStorage(STORAGE_KEYS.cellSize, cellSize)
}

function cleanRecentQueries(queries: string[]) {
  const seen = new Set<string>()
  return queries
    .map((query) => query.trim())
    .filter((query) => {
      if (!query || seen.has(query)) return false
      seen.add(query)
      return true
    })
    .slice(0, RECENT_QUERY_LIMIT)
}

export function readRecentQueries() {
  const saved = readStorage<unknown>(STORAGE_KEYS.recentQueries, [])
  return Array.isArray(saved)
    ? cleanRecentQueries(saved.filter((query) => typeof query === 'string'))
    : []
}

export function writeRecentQueries(queries: string[]) {
  writeStorage(STORAGE_KEYS.recentQueries, queries)
}

export function addRecentQuery(queries: string[], value: string) {
  return cleanRecentQueries([value, ...queries])
}

export function readCollapsedGroups() {
  const params = new URLSearchParams(window.location.search)
  if (!params.has(COLLAPSED_PARAM)) {
    return new Set(groups.map((group) => group.id))
  }
  return new Set(decodeGroupIds(params.get(COLLAPSED_PARAM)))
}

export function writeCollapsedGroups(collapsedGroups: Set<string>) {
  updateUrlParams((params) => {
    if (groups.every((group) => collapsedGroups.has(group.id))) {
      params.delete(COLLAPSED_PARAM)
      return
    }
    const encoded = encodeGroupIds(collapsedGroups)
    if (encoded) params.set(COLLAPSED_PARAM, encoded)
    else params.set(COLLAPSED_PARAM, '')
  })
}

export function readViews() {
  const params = new URLSearchParams(window.location.search)
  if (!params.has(VIEW_PARAM)) {
    return Object.fromEntries(
      groups.map((group) => [group.id, 'faces' as const]),
    ) as Record<string, GroupView>
  }
  const faceIds = new Set(decodeGroupIds(params.get(VIEW_PARAM)))
  return Object.fromEntries(
    groups.map((group) => [
      group.id,
      faceIds.has(group.id) ? ('faces' as const) : ('cards' as const),
    ]),
  ) as Record<string, GroupView>
}

export function writeViews(views: Record<string, GroupView>) {
  updateUrlParams((params) => {
    const faceIds = groups
      .filter((group) => (views[group.id] ?? 'faces') === 'faces')
      .map((group) => group.id)
    if (faceIds.length === groups.length) {
      params.delete(VIEW_PARAM)
      return
    }
    const encoded = encodeGroupIds(faceIds)
    if (encoded) params.set(VIEW_PARAM, encoded)
    else params.set(VIEW_PARAM, '')
  })
}

export function scrollToCell(number: number, focusElement = false) {
  const cell = document.querySelector<HTMLElement>(
    `[data-cell-number="${number}"]`,
  )
  if (!cell) return
  if (focusElement) cell.focus({ preventScroll: true })

  const viewport = window.visualViewport
  const visibleTop = viewport?.offsetTop ?? 0
  const visibleHeight = viewport?.height ?? window.innerHeight
  const targetTop = visibleTop + visibleHeight * FOCUS_VIEWPORT_RATIO
  window.scrollTo({
    top: window.scrollY + cell.getBoundingClientRect().top - targetTop,
    behavior: 'smooth',
  })

  const scroller = cell.closest<HTMLElement>('.drag-scroll')
  if (!scroller) return
  const cellRect = cell.getBoundingClientRect()
  const scrollerRect = scroller.getBoundingClientRect()
  scroller.scrollTo({
    left:
      scroller.scrollLeft +
      cellRect.left -
      scrollerRect.left -
      (scroller.clientWidth - cellRect.width) / 2,
    behavior: 'smooth',
  })
}
