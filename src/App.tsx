import { useState } from 'react'
import {
  addRecentQuery,
  CLEAR_STORAGE_ICON,
  COLLAPSE_ALL_ICON,
  MODE_ICONS,
} from '~/App.config'
import {
  useCellReveal,
  useCellSizeState,
  useCollapsedGroupsState,
  useGroupViewsState,
  useManualSelection,
  useRecentQueriesState,
  useSearchPreview,
  useSearchState,
  useSearchSubmission,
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
  MOBILE_SEARCH_MEDIA_QUERY,
  searchProducts,
} from '~/lib/search'
import { useTheme } from '~/theme'

let App = () => {
  const { theme, setTheme } = useTheme()
  const [cellSize, setCellSize] = useCellSizeState()
  const [search, setSearch] = useSearchState()
  const isMobileSearch = useMediaQuery(MOBILE_SEARCH_MEDIA_QUERY)
  const {
    reset: resetSubmission,
    set: setSubmission,
    submitted,
  } = useSearchSubmission()
  const [resultsVisible, setResultsVisible] = useState(false)
  const [collapsedGroups, setCollapsedGroups] = useCollapsedGroupsState()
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

  const {
    clearPreview,
    commitPreview,
    handleHoverChange,
    handleQueryPreview,
    hoveredNumber,
    restorePreview,
  } = useSearchPreview({
    collapsedGroups,
    revealCell,
    setCollapsedGroups,
  })

  const previewEnabled = !isMobileSearch || submitted
  const activeNumber = previewEnabled ? (hoveredNumber ?? selectedNumber) : null
  const searchMatchedNumbers =
    activeNumber === null
      ? previewEnabled
        ? new Set(results.map((result) => result.number))
        : new Set<number>()
      : new Set([activeNumber])
  const matchedNumbers = new Set([
    ...searchMatchedNumbers,
    ...manualSelectedNumbers,
  ])
  const products = groups.flatMap((group) =>
    group.shelves.flatMap((shelf) => shelf.products),
  )
  const totalFaces = products.reduce((sum, product) => sum + product.faces, 0)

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

    const topResult = searchProducts(groups, next)[0] ?? null
    setSearch({ query: next, selectedNumber: null })
    setResultsVisible(true)
    if (!isMobileSearch) handleQueryPreview(topResult)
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

  const selectResult = (result: SearchResult, value = result.name) => {
    setSubmission(true)
    commitPreview(result)
    setSearch({ query: value, selectedNumber: result.number })
    setResultsVisible(false)
    setRecentQueries((current) => addRecentQuery(current, value))
    revealCell(result, true)
  }

  const handleSelect = (result: SearchResult) => selectResult(result)

  const handleDone = () => {
    setSubmission(true)
    setResultsVisible(false)
    const result = findResultByName(groups, query)
    if (result) {
      selectResult(result, query)
      return
    }

    clearPreview()
    const firstResult = results[0]
    if (firstResult) revealCell(firstResult)
  }

  const handleResultHover = (result: SearchResult | null) => {
    if (!previewEnabled) return
    handleHoverChange(result)
  }

  const handleRecentHover = (query: string) => {
    if (!previewEnabled) return
    const result = findResultByName(groups, query)
    if (result) handleHoverChange(result)
  }

  const handleRecentSelect = (query: string) => {
    const result = findResultByName(groups, query)
    if (result) handleSelect(result)
  }

  const allCollapsed = groups.every((group) => collapsedGroups.has(group.id))
  const allFaces = groups.every((group) => views[group.id] === 'faces')
  const nextView: GroupView = allFaces ? 'cards' : 'faces'

  const handleToggleAllViews = () => {
    const nextViews: Record<string, GroupView> = {}
    if (nextView === 'faces') {
      for (const group of groups) nextViews[group.id] = 'faces'
    }
    setViews(nextViews)
  }

  const handleToggleAllGroups = () => {
    clearPreview()
    setCollapsedGroups(
      allCollapsed ? new Set() : new Set(groups.map((group) => group.id)),
    )
  }

  const handleClearStorage = () => {
    resetSubmission()
    restorePreview()
    clearManualSelection()
    setCellSize(DEFAULT_CELL_SIZE)
    setSearch({ query: '', selectedNumber: null })
    setResultsVisible(false)
    setCollapsedGroups(new Set())
    setViews({})
    setRecentQueries([])
  }

  return (
    <main className="min-h-screen bg-(--app-bg) px-2 pb-2 font-sans text-(--app-text) antialiased md:px-3 md:pb-4">
      <div className="mx-auto">
        <div className="sticky top-0 z-30 bg-(--app-bg) pt-2 pb-2 md:pt-4">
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
              className="inline-flex items-center gap-1.5 rounded-xs bg-(--surface) px-3 py-2 text-xs text-(--control-text) transition-colors hover:bg-(--control-hover)"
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

        <div className="mt-3.5 mb-5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] text-(--muted-text)">
            Позиций: {products.length} · Фейсов: {totalFaces}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              className="inline-flex items-center gap-1.5 rounded-xs bg-(--surface) px-3 py-1.5 text-xs text-(--control-text) transition-colors hover:bg-(--control-hover)"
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
            <button
              className="inline-flex items-center gap-1.5 rounded-xs bg-(--surface) px-3 py-1.5 text-xs text-(--control-text) transition-colors hover:bg-(--control-hover)"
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
