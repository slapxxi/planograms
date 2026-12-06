import { useId, useRef, useState } from 'react'
import type {
  CSSProperties,
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import {
  copyProductName,
  isDragScrollActive,
  TOOLTIP_FIT_LEVELS,
  tooltipImages,
} from '~/components/ProductTooltip.config'
import type { TooltipPosition } from '~/components/ProductTooltip.config'
import {
  useLongPress,
  useTooltipDismiss,
  useTooltipFit,
  useTooltipPosition,
} from '~/components/ProductTooltip.hooks'
import type { Product } from '~/data/planograms'
import { faceSpanToCm, formatCm } from '~/data/planograms'

type Props = {
  product: Product
  children: ReactNode
  number?: number
  className?: string
  style?: CSSProperties
  hideBackground?: boolean
  onManualToggle?: () => void
}

let ProductTooltip = (props: Props) => {
  const {
    product,
    children,
    number,
    className = '',
    style,
    hideBackground = false,
    onManualToggle,
  } = props
  const [opened, setOpened] = useState(false)
  const open = opened
  const [position, setPosition] = useState<TooltipPosition | null>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const pointerType = useRef('')
  const tooltipId = useId()

  const images = tooltipImages(product)
  const fitLevel = useTooltipFit({
    maxHeight: position?.maxHeight,
    open,
    tooltipRef,
  })
  const fit = TOOLTIP_FIT_LEVELS[fitLevel] ?? TOOLTIP_FIT_LEVELS[0]

  useTooltipPosition({
    imageCount: images.length,
    maxHeight: position?.maxHeight,
    open,
    setPosition,
    tooltipRef,
    triggerRef,
    width: position?.width,
  })
  useTooltipDismiss({
    close: () => setOpened(false),
    open,
    tooltipRef,
    triggerRef,
  })
  const longPress = useLongPress({
    enabled: Boolean(onManualToggle),
    onLongPress: () => onManualToggle?.(),
  })

  const handleContextMenu = (event: ReactMouseEvent<HTMLButtonElement>) => {
    if (longPress.wasLongPress()) {
      event.preventDefault()
      return
    }
    if (!onManualToggle) return
    event.preventDefault()
    onManualToggle()
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    pointerType.current = event.pointerType
    longPress.onPointerDown(event)
  }

  const handlePointerEnter = (event: ReactPointerEvent<HTMLButtonElement>) => {
    pointerType.current = event.pointerType
    if (event.pointerType === 'mouse' && !isDragScrollActive()) setOpened(true)
  }

  const handlePointerLeave = (event: ReactPointerEvent<HTMLButtonElement>) => {
    longPress.onPointerLeave()
    if (event.pointerType === 'mouse') setOpened(false)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    longPress.onPointerMove(event)
  }

  const handlePointerCancel = () => {
    longPress.onPointerCancel()
  }

  const handlePointerUp = () => {
    longPress.onPointerUp()
  }

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    longPress.reset()
    if (event.key === 'Enter' || event.key === ' ') {
      pointerType.current = 'keyboard'
    }
  }

  const hasImages = images.length > 0
  const hasTooltip = hasImages || number !== undefined
  const backgroundSrc = images[0]?.src
  const span = product.faceSpan ?? product.faces
  if (!hasTooltip) return <>{children}</>

  const numberLabel = number === undefined ? '' : `${number}. `

  const handleClick = () => {
    if (longPress.wasLongPress()) return
    copyProductName(product)
    if (hasTooltip && pointerType.current !== 'mouse') {
      setOpened((value) => !value)
    }
  }

  return (
    <>
      <button
        aria-describedby={hasTooltip && open ? tooltipId : undefined}
        aria-expanded={hasTooltip ? open : undefined}
        aria-label={`${numberLabel}${hasImages ? 'Показать фото' : 'Показать информацию'}: ${product.name}`}
        className={`relative isolate scroll-mt-16 touch-manipulation overflow-hidden text-left select-none [-webkit-touch-callout:none] ${hasTooltip ? 'cursor-help' : ''} ${className}`}
        data-cell-number={number}
        onClick={handleClick}
        onContextMenu={handleContextMenu}
        onKeyDown={handleKeyDown}
        onPointerCancel={handlePointerCancel}
        onPointerDown={handlePointerDown}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        ref={triggerRef}
        style={style}
        title={
          onManualToggle
            ? `${product.name} · правый клик или долгое нажатие — выделить`
            : product.name
        }
        type="button"
      >
        {backgroundSrc && !hideBackground ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-1 -z-10 m-auto size-16 bg-contain bg-no-repeat bg-right opacity-20"
            style={{ backgroundImage: `url("${backgroundSrc}")` }}
          />
        ) : null}
        {number === undefined ? null : (
          <span className="pointer-events-none absolute left-1 top-0.5 z-10 select-none text-[10px] font-semibold leading-none text-(--number-text)">
            {number}
            <span className="opacity-70">
              /{span} · {formatCm(faceSpanToCm(span))}см
            </span>
          </span>
        )}
        {children}
      </button>

      {hasTooltip &&
        open &&
        createPortal(
          <div
            className="pointer-events-none fixed z-50 w-[min(320px,calc(100vw-16px))] overflow-y-auto rounded-[2px] border border-[color:var(--border)] bg-(--surface) p-3 shadow-lg"
            id={tooltipId}
            ref={tooltipRef}
            role="tooltip"
            style={{
              top: position?.top ?? 0,
              left: position?.left ?? 0,
              width: position?.width,
              maxHeight: position?.maxHeight,
              visibility: position ? 'visible' : 'hidden',
            }}
          >
            <p
              className={`mb-2 text-xs font-medium leading-snug wrap-break-word text-(--app-text) ${fit.nameClass}`}
              title={product.name}
            >
              {product.name}
            </p>
            <p
              className={`text-[11px] leading-none text-(--muted-text) ${hasImages ? 'mb-2' : ''}`}
            >
              Фейсы: {product.faces} · {formatCm(faceSpanToCm(span))} см
            </p>
            {hasImages ? (
              <div className="flex flex-wrap gap-3">
                {images.map((image) => (
                  <figure
                    className="m-0 flex min-w-0 flex-1 basis-32 flex-col items-center gap-2"
                    key={image.src}
                  >
                    <img
                      alt={image.name}
                      className={`${fit.imageClass} w-full rounded-[2px] border border-[color:var(--border-subtle)] object-contain`}
                      draggable={false}
                      src={image.src}
                    />
                    <figcaption
                      className={`text-center text-xs leading-snug wrap-break-word text-(--muted-text) ${fit.captionClass}`}
                      title={image.name}
                    >
                      {image.name}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : null}
          </div>,
          document.body,
        )}
    </>
  )
}

export default ProductTooltip
