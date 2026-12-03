import type { GroupView } from '~/lib/planogram'

export function getGroupView(
  views: Record<string, GroupView>,
  groupId: string,
): GroupView {
  return views[groupId] ?? 'faces'
}

export function isGroupCollapsed(
  collapsedGroups: Set<string>,
  groupId: string,
) {
  return collapsedGroups.has(groupId)
}

export function getGroupHighlightClass(manualCount: number) {
  return manualCount > 0
    ? 'outline-2 outline-dashed outline-(--group-accent) outline-offset-2'
    : ''
}
