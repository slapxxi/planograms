import {
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import type { RefObject } from 'react'
import { isTypingTarget } from '~/components/SearchBar.config'
import type { SearchResult } from '~/lib/search'

type ViewportSize = {
  height: number
  offsetTop: number
}

type SearchOverlayOptions = {
  inputRef: RefObject<HTMLInputElement | null>
  isMobile: boolean
  onClose: () => void
  onDone: () => void
  onRecentSelect: (query: string) => void
  onSearchBlur: () => void
  onSelect: (result: SearchResult) => void
}

export function useSearchShortcuts(
  inputRef: RefObject<HTMLInputElement | null>,
  onQueryChange: (query: string) => void,
  onEscape: () => void,
  escapeWhenOpen = false,
) {
  const clearQuery = useEffectEvent(() => onQueryChange(''))
  const escape = useEffectEvent(() => onEscape())

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === '/' && !isTypingTarget(event.target)) {
        event.preventDefault()
        inputRef.current?.focus()
      }

      if (
        event.key === 'Escape' &&
        (document.activeElement === inputRef.current || escapeWhenOpen)
      ) {
        clearQuery()
        escape()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [escapeWhenOpen, inputRef])
}

export function useSearchOverlay(options: SearchOverlayOptions) {
  const {
    inputRef,
    isMobile,
    onClose,
    onDone,
    onRecentSelect,
    onSearchBlur,
    onSelect,
  } = options
  const [expanded, setExpanded] = useState(false)
  const [viewport, setViewport] = useState<ViewportSize | null>(() => {
    const visualViewport = window.visualViewport
    return visualViewport
      ? { height: visualViewport.height, offsetTop: visualViewport.offsetTop }
      : null
  })
  const pendingActionRef = useRef<(() => void) | null>(null)
  const overlayExpanded = isMobile && expanded

  useEffect(() => {
    const visualViewport = window.visualViewport
    if (!visualViewport) return

    const update = () =>
      setViewport({
        height: visualViewport.height,
        offsetTop: visualViewport.offsetTop,
      })

    visualViewport.addEventListener('resize', update)
    visualViewport.addEventListener('scroll', update)
    return () => {
      visualViewport.removeEventListener('resize', update)
      visualViewport.removeEventListener('scroll', update)
    }
  }, [])

  useLayoutEffect(() => {
    if (!overlayExpanded) return
    const body = document.body
    const overflow = body.style.overflow
    const overscrollBehavior = body.style.overscrollBehavior

    body.style.overflow = 'hidden'
    body.style.overscrollBehavior = 'contain'
    return () => {
      body.style.overflow = overflow
      body.style.overscrollBehavior = overscrollBehavior
    }
  }, [overlayExpanded])

  useLayoutEffect(() => {
    if (overlayExpanded) {
      inputRef.current?.focus({ preventScroll: true })
    }
  }, [overlayExpanded, inputRef])

  useLayoutEffect(() => {
    if (!isMobile || overlayExpanded) return
    const action = pendingActionRef.current
    if (!action) return

    pendingActionRef.current = null
    const frame = requestAnimationFrame(action)
    return () => cancelAnimationFrame(frame)
  }, [overlayExpanded, isMobile])

  const closeSearch = (afterClose?: () => void) => {
    inputRef.current?.blur()
    onClose()
    onSearchBlur()
    if (!overlayExpanded) {
      if (afterClose) requestAnimationFrame(afterClose)
      return
    }

    pendingActionRef.current = afterClose ?? null
    setExpanded(false)
  }

  const handleDone = () => {
    if (!isMobile) {
      onClose()
      onDone()
      if (document.activeElement === inputRef.current) inputRef.current?.blur()
      return
    }

    closeSearch(onDone)
  }

  const handleFocus = () => {
    if (isMobile) setExpanded(true)
  }

  const handleRecentSelect = (query: string) => {
    if (!isMobile) {
      onClose()
      onRecentSelect(query)
      return
    }

    closeSearch(() => onRecentSelect(query))
  }

  const handleSelect = (result: SearchResult) => {
    if (!isMobile) {
      onClose()
      onSelect(result)
      return
    }

    closeSearch(() => onSelect(result))
  }

  return {
    closeSearch,
    expanded: overlayExpanded,
    handleDone,
    handleFocus,
    handleRecentSelect,
    handleSelect,
    viewport,
  }
}
