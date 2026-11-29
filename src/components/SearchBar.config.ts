import { createElement } from 'react'

export const RECENT_QUERIES_LABEL = 'Недавние запросы'

export const CLOSE_ICON = createElement(
  'svg',
  {
    'aria-hidden': true,
    className: 'size-4',
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round',
    strokeWidth: 1.6,
    viewBox: '0 0 24 24',
  },
  createElement('path', { d: 'M6 6l12 12M18 6 6 18' }),
)

export function isTypingTarget(target: EventTarget | null) {
  const element = target as HTMLElement | null
  return (
    element?.tagName === 'INPUT' ||
    element?.tagName === 'TEXTAREA' ||
    Boolean(element?.isContentEditable)
  )
}
