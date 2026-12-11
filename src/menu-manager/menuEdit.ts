import type { ResolvedItem } from '../menus/resolve.ts'
import type { MenuFile, MenuItem, Placement, SlotId, SubLink } from '../menus/types.ts'

/** Pure helpers for editing menu data. The editor state itself lives in useMenuManager. */

export function slugify(text: string): string {
  const slug = text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
  return slug || 'item'
}

export function uniqueId(base: string, taken: ReadonlySet<string>): string {
  let id = base
  let count = 2
  while (taken.has(id)) {
    const suffix = `-${count}`
    id = `${base.slice(0, 40 - suffix.length)}${suffix}`
    count += 1
  }
  return id
}

export function orderIn(
  item: { placements: readonly Placement[] },
  slot: SlotId,
): number | undefined {
  return item.placements.find((placement) => placement.slot === slot)?.order
}

/** A position after the last item already in the slot, with room to slide items in between. */
export function nextOrder(
  items: readonly { placements: readonly Placement[] }[],
  slot: SlotId,
): number {
  const orders = items.flatMap((item) => orderIn(item, slot) ?? [])
  return orders.length === 0 ? 10 : Math.max(...orders) + 10
}

export function makeItem(id: string, slot: SlotId, order: number): MenuItem {
  return {
    id,
    label: 'New item',
    href: '/new-item',
    newTab: false,
    enabled: true,
    visibility: { loggedOut: true, loggedIn: true },
    icon: null,
    image: null,
    placements: [{ slot, order }],
    children: [],
  }
}

export function makeSubLink(id: string, order: number): SubLink {
  return {
    id,
    label: 'New entry',
    href: '/new-entry',
    newTab: false,
    enabled: true,
    visibility: { loggedOut: true, loggedIn: true },
    icon: null,
    image: null,
    order,
  }
}

/**
 * The new order for an item moved one place up or down in a slot. It lands between its new
 * neighbours, so shared items that the brand cannot renumber keep their own numbers.
 * Returns null when the item is already at that end.
 */
export function orderAfterMove(
  sorted: readonly { id: string; order: number }[],
  id: string,
  direction: -1 | 1,
): number | null {
  const index = sorted.findIndex((entry) => entry.id === id)
  const neighbour = sorted[index + direction]
  if (index < 0 || !neighbour) return null
  const beyond = sorted[index + direction * 2]
  const far = beyond ? beyond.order : neighbour.order + direction * 20
  const middle = (neighbour.order + far) / 2
  const result = middle === neighbour.order ? neighbour.order + direction * 0.001 : middle
  return Math.round(result * 10000) / 10000
}

export function setPlacement(item: MenuItem, slot: SlotId, on: boolean, order: number): MenuItem {
  const others = item.placements.filter((placement) => placement.slot !== slot)
  return { ...item, placements: on ? [...others, { slot, order }] : others }
}

export function withItem(
  file: MenuFile,
  id: string,
  change: (item: MenuItem) => MenuItem,
): MenuFile {
  return { ...file, items: file.items.map((item) => (item.id === id ? change(item) : item)) }
}

export function withoutItem(file: MenuFile, id: string): MenuFile {
  return { ...file, items: file.items.filter((item) => item.id !== id) }
}

/** Moves a submenu entry one place. Submenu orders are renumbered 10, 20, 30, ... */
export function moveChild(children: readonly SubLink[], id: string, direction: -1 | 1): SubLink[] {
  const sorted = children.toSorted((a, b) => a.order - b.order)
  const index = sorted.findIndex((child) => child.id === id)
  const target = index + direction
  if (index < 0 || target < 0 || target >= sorted.length) return sorted
  const next = [...sorted]
  ;[next[index], next[target]] = [next[target], next[index]]
  return next.map((child, position) => ({ ...child, order: (position + 1) * 10 }))
}

/** A copy of a resolved item as plain menu data, for example to replace a shared item in a brand. */
export function toMenuItem(item: ResolvedItem): MenuItem {
  return {
    id: item.id,
    label: item.label,
    href: item.href,
    newTab: item.newTab,
    enabled: item.enabled,
    visibility: { ...item.visibility },
    icon: item.icon,
    image: item.image ? { ...item.image } : null,
    placements: item.placements.map((placement) => ({ ...placement })),
    children: item.children.map((child) => ({ ...child, visibility: { ...child.visibility } })),
  }
}
