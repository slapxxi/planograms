import type { CSSProperties } from 'react'
import {
  resetSelectionIcon,
  selectionIcon,
  views,
} from '~/components/GroupHeading.config'
import type { Group } from '~/data/planograms'
import { groupStyle } from '~/data/planograms'
import type { GroupView } from '~/lib/planogram'

type Props = {
  group: Group
  view: GroupView
  onViewChange: (view: GroupView) => void
  onToggle: () => void
  collapsed: boolean
  className?: string
  onResetSelection: () => void
  selectionCount: number
  style?: CSSProperties
}

let GroupHeading = (props: Props) => {
  const {
    group,
    view,
    onViewChange,
    onToggle,
    collapsed,
    className = '',
    onResetSelection,
    selectionCount,
    style,
  } = props
  return (
    <div
      className={`flex items-center gap-2.5 rounded-[2px] border-l-[6px] border-[color:var(--group-accent)] bg-(--group-surface)/90 px-4 py-3 md:backdrop-blur-sm ${className}`}
      style={{ ...groupStyle(group), ...style }}
    >
      <span
        className="size-2.5 shrink-0 rounded-full bg-(--group-accent)"
        aria-hidden="true"
      />
      <h2 className="text-[18px] font-medium leading-tight text-(--group-accent)">
        {group.title}
      </h2>
      <button
        aria-expanded={!collapsed}
        aria-label={`${collapsed ? 'Развернуть' : 'Свернуть'} таблицу: ${group.title}`}
        className={`flex size-10 items-center justify-center rounded-[4px] transition-colors ${
          collapsed
            ? 'bg-(--control-active-bg) text-(--control-active-text) hover:bg-(--control-hover)'
            : 'text-(--control-text) hover:bg-(--control-hover)'
        }`}
        onClick={onToggle}
        title={`${collapsed ? 'Развернуть' : 'Свернуть'} таблицу: ${group.title}`}
        type="button"
      >
        <svg
          aria-hidden="true"
          className={`size-4 transition-transform ${collapsed ? '-rotate-90' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.6"
          viewBox="0 0 24 24"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div
        aria-label={`Вид таблицы: ${group.title}`}
        className="flex gap-1 pl-1"
        role="group"
      >
        {views.map((item) => (
          <button
            aria-label={item.label}
            aria-pressed={view === item.id}
            className={`flex size-10 items-center justify-center rounded-[4px] transition-colors ${
              view === item.id
                ? 'bg-(--control-active-bg) text-(--control-active-text) hover:bg-(--control-hover)'
                : 'text-(--control-text) hover:bg-(--control-hover)'
            }`}
            key={item.id}
            onClick={() => onViewChange(item.id)}
            title={item.label}
            type="button"
          >
            {item.icon}
          </button>
        ))}
      </div>
      {selectionCount > 0 ? (
        <>
          <span
            aria-label={`Выделено вручную: ${selectionCount}`}
            className="ml-auto flex items-center gap-1 text-[13px] text-(--muted-text)"
            title={`Выделено вручную: ${selectionCount}`}
          >
            {selectionIcon}
            <span>{selectionCount}</span>
          </span>
          <button
            aria-label={`Сбросить выделение: ${group.title}`}
            className="flex size-10 items-center justify-center rounded-[4px] text-(--control-text) transition-colors hover:bg-(--control-hover)"
            onClick={onResetSelection}
            title={`Сбросить выделение (${selectionCount})`}
            type="button"
          >
            {resetSelectionIcon}
          </button>
        </>
      ) : null}
    </div>
  )
}

export default GroupHeading
