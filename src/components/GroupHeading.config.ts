import { createElement } from 'react'
import type { ReactNode } from 'react'
import type { GroupView } from '~/lib/planogram'

export type GroupViewOption = {
  id: GroupView
  label: string
  icon: ReactNode
}

export const selectionIcon = createElement(
  'svg',
  {
    'aria-hidden': true,
    className: 'size-4',
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    strokeWidth: '1.6',
    viewBox: '0 0 24 24',
  },
  createElement('rect', {
    height: '17',
    rx: '2',
    strokeDasharray: '3 2',
    width: '17',
    x: '3.5',
    y: '3.5',
  }),
  createElement('path', { d: 'm8 12 2.5 2.5L16 8.5' }),
)

export const resetSelectionIcon = createElement(
  'svg',
  {
    'aria-hidden': true,
    className: 'size-4',
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round',
    strokeWidth: '1.6',
    viewBox: '0 0 24 24',
  },
  createElement('path', { d: 'M6 6l12 12M18 6 6 18' }),
)

export const views: GroupViewOption[] = [
  {
    id: 'cards',
    label: 'Названия',
    icon: createElement(
      'svg',
      {
        'aria-hidden': true,
        className: 'size-4',
        fill: 'none',
        stroke: 'currentColor',
        strokeLinecap: 'round',
        strokeWidth: '1.6',
        viewBox: '0 0 24 24',
      },
      createElement('path', { d: 'M4 6h16M4 12h10M4 18h16' }),
    ),
  },
  {
    id: 'faces',
    label: 'Фейсы',
    icon: createElement(
      'svg',
      {
        'aria-hidden': true,
        className: 'size-4',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: '1.6',
        viewBox: '0 0 24 24',
      },
      createElement('rect', {
        height: '14',
        rx: '1',
        width: '5',
        x: '3',
        y: '5',
      }),
      createElement('rect', {
        height: '14',
        rx: '1',
        width: '5',
        x: '9.5',
        y: '5',
      }),
      createElement('rect', {
        height: '14',
        rx: '1',
        width: '5',
        x: '16',
        y: '5',
      }),
    ),
  },
]
