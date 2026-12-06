import { useState } from 'react'
import {
  addRecentQuery,
  CLEAR_STORAGE_ICON,
  COLLAPSE_ALL_ICON,
  COLLAPSE_NO_MATCH_ICON,
  EXPAND_MATCH_ICON,
  MODE_ICONS,
} from '~/App.config'
import {
  useCellReveal,
  useCellSizeState,
  useCollapsedGroupsState,
  useGroupViewsState,
  useInitialCellReveal,
  useManualSelection,
  useRecentQueriesState,
  useSearchPreview,
  useSearchState,
  useSearchSubmission,
  useStickySurface,
  useUrlStateSync,
} from '~/App.hooks'
import CellSizeSwitcher from '~/components/CellSizeSwitcher'
import CopyNotification from '~/components/CopyNotification'
import HorizontalPlanogram from '~/components/HorizontalPlanogram'
import SearchBar from '~/components/SearchBar'
import ThemeSwitcher from '~/components/ThemeSwitcher'
import { groups } from '~/data/planograms'
import { useMediaQuery } from '~/hooks/useMediaQuery'
import { DEFAULT_CELL_SIZE } from '~/lib/constants'
import type { GroupView } from '~/lib/planogram'
import type { SearchResult } from '~/lib/search'
import {
  findResultByName,
  findResultByNumber,
  MOBILE_SEARCH_MEDIA_QUERY,
  searchProducts,
} from '~/lib/search'
import { useTheme } from '~/theme'

let App = () => {
  const { theme, setTheme } = useTheme()
  const {
    controlsRef,
    height: stickySurfaceHeight,
    searchRef,
  } = useStickySurface()
  const [cellSize, setCellSize] = useCellSizeState()
  const [search, setSearch] = useSearchState()
  const isMobileSearch = useMediaQuery(MOBILE_SEARCH_MEDIA_QUERY)
  const {
    reset: resetSubmission,
    set: setSubmission,
    submitted,
  } = useSearchSubmission(Boolean(search.query.trim()))
  const [resultsVisible, setResultsVisible] = useState(false)
  const [collapsedGroups, setCollapsedGroups, setCollapsePreview] =
    useCollapsedGroupsState()
  const [views, setViews] = useGroupViewsState()
  const [recentQueries, setRecentQueries] = useRecentQueriesState()
  const {
    clear: clearManualSelection,
    numbers: manualSelectedNumbers,
    resetGroup: resetManualGroup,
    setNumbers: setManualSelection,
    toggle: toggleManualSelection,
  } = useManualSelection()

  const { query, selectedNumber } = search
  const results = searchProducts(groups, query)

  const expandGroup = (id: string) => {
    setCollapsedGroups((current) => {
      if (!current.has(id)) return current
      const next = new Set(current)
      next.delete(id)
      return next
    })
  }

  const revealCell = useCellReveal({ collapsedGroups, expandGroup })

  const initialRevealTarget =
    (selectedNumber !== null
      ? findResultByNumber(groups, selectedNumber)
      : undefined) ??
    results[0] ??
    (manualSelectedNumbers.size > 0
      ? findResultByNumber(groups, Math.min(...manualSelectedNumbers))
      : undefined)

  useInitialCellReveal({
    revealCell,
    target: initialRevealTarget,
  })

  const {
    clearPreview,
    commitPreview,
    handleHoverChange,
    handleQueryPreview,
    hoveredNumber,
    hoveredNumbers,
    restorePreview,
  } = useSearchPreview({
    collapsedGroups,
    revealCell,
    setCollapsePreview,
    setCollapsedGroups,
  })

  const previewEnabled = !isMobileSearch || submitted
  const activeNumber = previewEnabled ? (hoveredNumber ?? selectedNumber) : null
  const searchMatchedNumbers = previewEnabled
    ? new Set([
        ...results.map((result) => result.number),
        ...hoveredNumbers,
        ...(selectedNumber === null ? [] : [selectedNumber]),
      ])
    : new Set<number>()
  const matchedNumbers = new Set([
    ...searchMatchedNumbers,
    ...manualSelectedNumbers,
  ])
  const products = groups.flatMap((group) =>
    group.shelves.flatMap((shelf) => shelf.products),
  )
  const totalFaces = products.reduce((sum, product) => sum + product.faces, 0)
  const searchActive = previewEnabled && Boolean(query.trim())
  const matchedGroupIds = new Set(results.map((result) => result.groupId))
  const groupsWithMatches = groups.filter((group) =>
    matchedGroupIds.has(group.id),
  )
  const groupsWithoutMatches = groups.filter(
    (group) => !matchedGroupIds.has(group.id),
  )
  const matchesExpanded = groupsWithMatches.every(
    (group) => !collapsedGroups.has(group.id),
  )
  const nonMatchesCollapsed = groupsWithoutMatches.every((group) =>
    collapsedGroups.has(group.id),
  )

  const toggleGroup = (id: string) => {
    setCollapsedGroups((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleQueryChange = (next: string) => {
    resetSubmission()
    if (!next.trim()) {
      restorePreview()
      setSearch({ query: next, selectedNumber: null })
      setResultsVisible(false)
      return
    }

    const nextResults = searchProducts(groups, next)
    setSearch({ query: next, selectedNumber: null })
    setResultsVisible(true)
    if (!isMobileSearch) handleQueryPreview(nextResults[0] ?? null, nextResults)
  }

  const handleUrlQueryChange = (next: string) => {
    clearPreview()
    setSubmission(Boolean(next.trim()))
    setResultsVisible(Boolean(next.trim()))
  }

  useUrlStateSync({
    onCollapsedGroups: setCollapsedGroups,
    onManualSelection: setManualSelection,
    onQueryChange: handleUrlQueryChange,
    onSearch: setSearch,
    onViews: setViews,
  })

  const rememberQuery = (value: string) => {
    const trimmed = value.trim()
    if (!trimmed) return
    setRecentQueries((current) => addRecentQuery(current, trimmed))
  }

  const selectResult = (result: SearchResult, value = result.name) => {
    setSubmission(true)
    commitPreview(searchProducts(groups, value))
    setSearch({ query: value, selectedNumber: result.number })
    setResultsVisible(false)
    revealCell(result, true)
  }

  const handleSelect = (result: SearchResult) => {
    rememberQuery(result.name)
    selectResult(result)
  }

  const submitQuery = (value: string) => {
    rememberQuery(value)
    setSubmission(true)
    setResultsVisible(false)
    const result = findResultByName(groups, value)
    if (result) {
      selectResult(result, value)
      return
    }

    const valueResults = searchProducts(groups, value)
    commitPreview(valueResults)
    setSearch({ query: value, selectedNumber: null })
    const firstResult = valueResults[0]
    if (firstResult) revealCell(firstResult)
  }

  const handleDone = () => submitQuery(query)

  const handleResultHover = (result: SearchResult | null) => {
    if (!previewEnabled) return
    handleHoverChange(result, results)
  }

  const handleRecentHover = (query: string) => {
    if (!previewEnabled) return
    const recentResults = searchProducts(groups, query)
    handleHoverChange(recentResults[0] ?? null, recentResults)
  }

  const handleRecentSelect = (query: string) => submitQuery(query)

  const allCollapsed = groups.every((group) => collapsedGroups.has(group.id))
  const allFaces = groups.every((group) => views[group.id] === 'faces')
  const nextView: GroupView = allFaces ? 'cards' : 'faces'

  const handleToggleAllViews = () => {
    const nextViews: Record<string, GroupView> = {}
    for (const group of groups) nextViews[group.id] = nextView
    setViews(nextViews)
  }

  const handleToggleAllGroups = () => {
    clearPreview()
    setCollapsedGroups(
      allCollapsed ? new Set() : new Set(groups.map((group) => group.id)),
    )
  }

  const handleCollapseWithoutMatches = () => {
    clearPreview()
    setCollapsedGroups((current) => {
      const next = new Set(current)
      for (const group of groupsWithoutMatches) next.add(group.id)
      return next
    })
  }

  const handleExpandWithMatches = () => {
    clearPreview()
    setCollapsedGroups((current) => {
      const next = new Set(current)
      for (const group of groupsWithMatches) next.delete(group.id)
      return next
    })
  }

  const handleClearStorage = () => {
    resetSubmission()
    restorePreview()
    clearManualSelection()
    setCellSize(DEFAULT_CELL_SIZE)
    setSearch({ query: '', selectedNumber: null })
    setResultsVisible(false)
    setCollapsedGroups(new Set(groups.map((group) => group.id)))
    setViews(
      Object.fromEntries(
        groups.map((group) => [group.id, 'faces' as const]),
      ) as Record<string, GroupView>,
    )
    setRecentQueries([])
  }

  return (
    <main className="min-h-screen bg-(--app-bg) px-2 pb-2 font-sans text-(--app-text) antialiased md:px-3 md:pb-4">
      {stickySurfaceHeight > 0 ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-24 bg-(--app-bg)/90 md:backdrop-blur-md"
          style={{ height: stickySurfaceHeight }}
        />
      ) : null}
      <div className="mx-auto">
        <div
          className="sticky top-0 z-60 -mx-2 px-2 pt-2 pb-2 md:-mx-3 md:px-3 md:pt-4"
          ref={searchRef}
        >
          <SearchBar
            onDone={handleDone}
            onHoverChange={handleResultHover}
            onQueryChange={handleQueryChange}
            onRecentHover={handleRecentHover}
            onRecentSelect={handleRecentSelect}
            onSearchBlur={restorePreview}
            onSelect={handleSelect}
            query={query}
            recentQueries={recentQueries}
            results={results}
            showResults={resultsVisible}
          />
        </div>

        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-[24px] leading-tight font-semibold sm:text-[28px]">
              Планограммы
            </h1>
            <p className="mt-1 text-sm text-(--muted-text)">
              Товары слева направо, полки сверху вниз
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <CellSizeSwitcher onChange={setCellSize} size={cellSize} />
            <button
              className="inline-flex h-10 items-center gap-1.5 rounded-sm bg-(--surface) px-3 text-xs text-(--control-text) transition-colors hover:bg-(--control-hover)"
              onClick={handleClearStorage}
              title="Удалить сохранённые настройки интерфейса"
              type="button"
            >
              {CLEAR_STORAGE_ICON}
              Очистить хранилище
            </button>
            <ThemeSwitcher onChange={setTheme} theme={theme} />
          </div>
        </header>

        <div
          className="mt-3.5 mb-5 flex flex-wrap items-center justify-between gap-2 md:sticky md:top-16 md:z-25 md:-mx-3 md:px-3 md:py-1.5"
          ref={controlsRef}
        >
          <p className="text-[13px] text-(--muted-text)">
            Позиций: {products.length} · Фейсов: {totalFaces}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              className="inline-flex h-10 items-center gap-1.5 rounded-sm bg-(--surface) px-3 text-xs text-(--control-text) transition-colors hover:bg-(--control-hover)"
              onClick={handleToggleAllViews}
              title={
                allFaces
                  ? 'Показать названия во всех таблицах'
                  : 'Показать фейсы во всех таблицах'
              }
              type="button"
            >
              {MODE_ICONS[nextView]}
              {nextView === 'faces' ? 'Фейсы' : 'Названия'}
            </button>
            {searchActive ? (
              <>
                <button
                  className="inline-flex h-10 items-center gap-1.5 rounded-[4px] bg-(--surface) px-3 text-xs text-(--control-text) transition-colors hover:bg-(--control-hover) disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={
                    groupsWithoutMatches.length === 0 || nonMatchesCollapsed
                  }
                  onClick={handleCollapseWithoutMatches}
                  title="Свернуть таблицы без совпадений"
                  type="button"
                >
                  {COLLAPSE_NO_MATCH_ICON}
                  Свернуть без совпадений
                </button>
                <button
                  className="inline-flex h-10 items-center gap-1.5 rounded-[4px] bg-(--surface) px-3 text-xs text-(--control-text) transition-colors hover:bg-(--control-hover) disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={groupsWithMatches.length === 0 || matchesExpanded}
                  onClick={handleExpandWithMatches}
                  title="Развернуть таблицы с совпадениями"
                  type="button"
                >
                  {EXPAND_MATCH_ICON}
                  Развернуть с совпадениями
                </button>
              </>
            ) : null}
            <button
              className="inline-flex h-10 items-center gap-1.5 rounded-sm bg-(--surface) px-3 text-xs text-(--control-text) transition-colors hover:bg-(--control-hover)"
              onClick={handleToggleAllGroups}
              title={
                allCollapsed ? 'Развернуть все таблицы' : 'Свернуть все таблицы'
              }
              type="button"
            >
              <span className={allCollapsed ? 'rotate-180' : ''}>
                {COLLAPSE_ALL_ICON}
              </span>
              {allCollapsed ? 'Развернуть все' : 'Свернуть все'}
            </button>
          </div>
        </div>

        <HorizontalPlanogram
          cellSize={cellSize}
          collapsedGroups={collapsedGroups}
          groups={groups}
          matchedNumbers={matchedNumbers}
          manualSelectedNumbers={manualSelectedNumbers}
          onResetManualSelection={resetManualGroup}
          onToggleManualSelection={toggleManualSelection}
          onToggleGroup={toggleGroup}
          onViewChange={(id, view) =>
            setViews((current) => ({ ...current, [id]: view }))
          }
          searching={previewEnabled && query.trim().length > 0}
          selectedNumber={activeNumber}
          views={views}
        />
      </div>

      <CopyNotification />
    </main>
  )
}

export default App
