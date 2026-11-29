import { cloneElement, useRef, useState } from 'react'
import type {
  FocusEvent,
  FormEvent,
  MouseEvent as ReactMouseEvent,
} from 'react'
import { CLOSE_ICON, RECENT_QUERIES_LABEL } from '~/components/SearchBar.config'
import {
  useSearchOverlay,
  useSearchShortcuts,
} from '~/components/SearchBar.hooks'
import { useMediaQuery } from '~/hooks/useMediaQuery'
import { MOBILE_SEARCH_MEDIA_QUERY } from '~/lib/search'
import type { SearchResult } from '~/lib/search'

type Props = {
  query: string
  onQueryChange: (query: string) => void
  results: SearchResult[]
  onDone: () => void
  onSelect: (result: SearchResult) => void
  onHoverChange: (result: SearchResult | null) => void
  onRecentHover: (query: string) => void
  onRecentSelect: (query: string) => void
  onSearchBlur: () => void
  recentQueries: string[]
  showResults: boolean
}

let SearchBar = (props: Props) => {
  const {
    query,
    onQueryChange,
    results,
    onDone,
    onSelect,
    onHoverChange,
    onRecentHover,
    onRecentSelect,
    onSearchBlur,
    recentQueries,
    showResults,
  } = props
  const isMobile = useMediaQuery(MOBILE_SEARCH_MEDIA_QUERY)
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const {
    closeSearch,
    expanded,
    handleDone,
    handleFocus,
    handleRecentSelect,
    handleSelect,
    viewport,
  } = useSearchOverlay({
    inputRef,
    isMobile,
    onClose: () => setFocused(false),
    onDone,
    onRecentSelect,
    onSearchBlur,
    onSelect,
  })

  const handleEscape = () => {
    onQueryChange('')
    setFocused(false)
    if (isMobile) closeSearch()
    else inputRef.current?.blur()
  }

  useSearchShortcuts(inputRef, onQueryChange, handleEscape, expanded)

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return
    setFocused(false)
    if (!isMobile) onSearchBlur()
  }

  const handleRootFocus = () => {
    setFocused(true)
    handleFocus()
  }

  const handleClear = (event: ReactMouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    onQueryChange('')
    if (isMobile) inputRef.current?.blur()
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    handleDone()
  }

  const showSearchResults = Boolean(query.trim()) && showResults
  const showRecentQueries = recentQueries.length > 0

  const form = (
    <form className="flex items-center gap-2" onSubmit={handleSubmit}>
      <div
        className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-[4px] bg-(--surface) px-2 hover:bg-(--control-hover) active:bg-(--control-hover) focus-within:shadow-[0_0_0_1px_rgba(56,189,248,0.25),0_0_8px_rgba(56,189,248,0.2)]"
        onClick={() => {
          setFocused(true)
          if (isMobile) inputRef.current?.focus()
        }}
      >
        <svg
          aria-hidden="true"
          className="size-4 shrink-0 text-(--muted-text)"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.6"
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
        <input
          aria-label="Поиск по планограммам"
          className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-(--empty-text) sm:text-sm"
          enterKeyHint="done"
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Название товара"
          ref={inputRef}
          value={query}
        />
        {isMobile && query ? (
          <button
            aria-label="Очистить поиск"
            className="flex h-full w-7 shrink-0 items-center justify-center rounded-[4px] bg-(--surface)/70 text-(--muted-text) hover:bg-(--control-hover) hover:text-(--app-text)"
            onClick={handleClear}
            onMouseDown={(event) => event.preventDefault()}
            type="button"
          >
            {cloneElement(CLOSE_ICON, { className: 'size-3.5' })}
          </button>
        ) : null}
      </div>
      {!isMobile && query ? (
        <button
          aria-label="Очистить поиск"
          className="flex size-10 shrink-0 items-center justify-center rounded-[4px] bg-(--surface) text-(--muted-text) hover:bg-(--control-hover)"
          onClick={() => onQueryChange('')}
          onMouseDown={(event) => event.preventDefault()}
          type="button"
        >
          {CLOSE_ICON}
        </button>
      ) : null}
      {isMobile && expanded ? (
        <button
          aria-label="Закрыть поиск"
          className="flex size-10 shrink-0 items-center justify-center rounded-[4px] bg-(--surface) text-(--muted-text) hover:bg-(--control-hover)"
          onClick={() => closeSearch()}
          onMouseDown={(event) => event.preventDefault()}
          type="button"
        >
          {CLOSE_ICON}
        </button>
      ) : null}
    </form>
  )

  const suggestions = (
    <>
      {showSearchResults ? (
        <>
          <p className="px-1 pb-1 text-(--muted-text)">
            Найдено: {results.length}
          </p>
          {results.length === 0 ? (
            <p className="px-1 py-2 text-(--empty-text)">Ничего не найдено</p>
          ) : (
            <ul className="max-h-none min-h-0 overflow-y-auto sm:max-h-60">
              {results.map((result) => (
                <li key={result.number}>
                  <button
                    className="flex w-full items-center gap-2 rounded-[4px] px-1 py-1.5 text-left hover:bg-(--control-hover)"
                    onClick={() => handleSelect(result)}
                    onFocus={() => onHoverChange(result)}
                    onMouseDown={(event) => event.preventDefault()}
                    onMouseEnter={() => onHoverChange(result)}
                    type="button"
                  >
                    <span className="shrink-0 font-semibold text-(--app-text)">
                      {result.number}
                    </span>
                    <span className="min-w-0 flex-1 truncate">
                      {result.name}
                    </span>
                    <span className="shrink-0 text-(--muted-text)">
                      {result.groupTitle}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : null}
      {showSearchResults && showRecentQueries ? (
        <div className="my-1 border-t border-(--border-subtle)" />
      ) : null}
      {showRecentQueries ? (
        <>
          <p className="px-1 pb-1 text-(--muted-text)">
            {RECENT_QUERIES_LABEL}
          </p>
          <ul className="max-h-none min-h-0 overflow-y-auto sm:max-h-60">
            {recentQueries.map((recentQuery) => (
              <li key={recentQuery}>
                <button
                  className="flex w-full items-center gap-2 rounded-[4px] px-1 py-1.5 text-left hover:bg-(--control-hover)"
                  onClick={() => handleRecentSelect(recentQuery)}
                  onFocus={() => onRecentHover(recentQuery)}
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseEnter={() => onRecentHover(recentQuery)}
                  type="button"
                >
                  <span className="min-w-0 flex-1 truncate">{recentQuery}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </>
  )

  if (isMobile && expanded) {
    return (
      <div
        className="fixed right-0 left-0 z-50 flex flex-col bg-(--app-bg) pb-[env(safe-area-inset-bottom)]"
        style={{
          height: viewport?.height ?? '100dvh',
          top: viewport?.offsetTop ?? 0,
        }}
      >
        <div
          className="shrink-0 border-b border-(--border-subtle) bg-(--app-bg) px-2 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2"
          onBlur={handleBlur}
          onFocus={handleRootFocus}
        >
          {form}
        </div>
        <div className="search-suggestions min-h-0 flex-1 overflow-y-auto p-2">
          {suggestions}
        </div>
      </div>
    )
  }

  return (
    <div
      className="relative w-full sm:max-w-xl"
      onBlur={handleBlur}
      onFocus={handleRootFocus}
    >
      {form}
      {focused && (showSearchResults || showRecentQueries) ? (
        <div className="search-suggestions absolute top-full right-0 left-0 z-40 mt-1 rounded-[2px] border border-(--border) p-1.5 text-xs shadow-lg">
          {suggestions}
        </div>
      ) : null}
    </div>
  )
}

export default SearchBar
