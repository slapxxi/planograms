import {
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import type { PointerEvent as ReactPointerEvent, RefObject } from 'react'
import {
  createTooltipPositionUpdater,
  LONG_PRESS_MS,
  LONG_PRESS_MOVE_TOLERANCE,
  TOOLTIP_FIT_LEVELS,
} from '~/components/ProductTooltip.config'
import type { TooltipPosition } from '~/components/ProductTooltip.config'
import { DRAG_SCROLL_START } from '~/lib/constants'

type PositionOptions = {
  imageCount: number
  maxHeight?: number
  open: boolean
  setPosition: (position: TooltipPosition) => void
  tooltipRef: RefObject<HTMLDivElement | null>
  triggerRef: RefObject<HTMLButtonElement | null>
  width?: number
}

export function useTooltipPosition(options: PositionOptions) {
  const {
    imageCount,
    maxHeight,
    open,
    setPosition,
    tooltipRef,
    triggerRef,
    width,
  } = options

  useLayoutEffect(() => {
    if (!open) return

    const updatePosition = createTooltipPositionUpdater(
      () => triggerRef.current,
      () => tooltipRef.current,
      setPosition,
    )

    const resizeObserver = new ResizeObserver(updatePosition)
    if (triggerRef.current) resizeObserver.observe(triggerRef.current)
    if (tooltipRef.current) resizeObserver.observe(tooltipRef.current)

    updatePosition()
    window.addEventListener('resize', updatePosition)
    window.visualViewport?.addEventListener('resize', updatePosition)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', updatePosition)
      window.visualViewport?.removeEventListener('resize', updatePosition)
    }
  }, [open, imageCount, width, maxHeight, setPosition, tooltipRef, triggerRef])
}

type FitOptions = {
  maxHeight?: number
  open: boolean
  tooltipRef: RefObject<HTMLDivElement | null>
}

export function useTooltipFit(options: FitOptions) {
  const { maxHeight, open, tooltipRef } = options
  const [level, setLevel] = useState(0)

  useLayoutEffect(() => {
    if (!open) {
      setLevel(0)
      return
    }
    const tooltip = tooltipRef.current
    if (!tooltip || !maxHeight) return
    if (level >= TOOLTIP_FIT_LEVELS.length - 1) return
    if (tooltip.scrollHeight <= maxHeight) return
    setLevel(level + 1)
  }, [level, maxHeight, open, tooltipRef])

  return level
}

type DismissOptions = {
  close: () => void
  open: boolean
  tooltipRef: RefObject<HTMLDivElement | null>
  triggerRef: RefObject<HTMLButtonElement | null>
}

export function useTooltipDismiss(options: DismissOptions) {
  const { close, open, tooltipRef, triggerRef } = options
  const closeOnDrag = useEffectEvent(() => close())
  const closeOnOutsidePointerDown = useEffectEvent((event: PointerEvent) => {
    const target = event.target as Node
    if (
      triggerRef.current?.contains(target) ||
      tooltipRef.current?.contains(target)
    ) {
      return
    }
    close()
  })
  const closeOnEscape = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === 'Escape') close()
  })
  const closeOnScroll = useEffectEvent(() => close())

  useEffect(() => {
    window.addEventListener(DRAG_SCROLL_START, closeOnDrag)
    return () => window.removeEventListener(DRAG_SCROLL_START, closeOnDrag)
  }, [])

  useEffect(() => {
    if (!open) return

    document.addEventListener('pointerdown', closeOnOutsidePointerDown)
    document.addEventListener('keydown', closeOnEscape)
    window.addEventListener('scroll', closeOnScroll, true)
    window.visualViewport?.addEventListener('scroll', closeOnScroll)

    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointerDown)
      document.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('scroll', closeOnScroll, true)
      window.visualViewport?.removeEventListener('scroll', closeOnScroll)
    }
  }, [open])
}

type LongPressOptions = {
  enabled: boolean
  onLongPress: () => void
}

export function useLongPress(options: LongPressOptions) {
  const { enabled, onLongPress } = options
  const timerRef = useRef<number | null>(null)
  const startRef = useRef<{ x: number; y: number } | null>(null)
  const firedRef = useRef(false)
  const onLongPressRef = useRef(onLongPress)

  useEffect(() => {
    onLongPressRef.current = onLongPress
  }, [onLongPress])

  const clear = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
    startRef.current = null
  }

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  return {
    reset() {
      firedRef.current = false
      clear()
    },
    onPointerDown(event: ReactPointerEvent<HTMLElement>) {
      firedRef.current = false
      if (!enabled || event.pointerType === 'mouse' || event.button !== 0) {
        return
      }

      startRef.current = { x: event.clientX, y: event.clientY }
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null
        startRef.current = null
        firedRef.current = true
        onLongPressRef.current()
      }, LONG_PRESS_MS)
    },
    onPointerMove(event: ReactPointerEvent<HTMLElement>) {
      if (timerRef.current === null || !startRef.current) return

      const dx = event.clientX - startRef.current.x
      const dy = event.clientY - startRef.current.y
      if (Math.hypot(dx, dy) > LONG_PRESS_MOVE_TOLERANCE) {
        clear()
      }
    },
    onPointerUp() {
      clear()
    },
    onPointerCancel() {
      clear()
    },
    onPointerLeave() {
      clear()
    },
    wasLongPress() {
      return firedRef.current
    },
  }
}
