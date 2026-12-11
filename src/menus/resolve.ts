import { SLOT_IDS } from './types.ts'
import type {
  AuthState,
  MenuFile,
  MenuItem,
  SlotConfig,
  SlotId,
  SlotSettings,
  SubLink,
} from './types.ts'

export interface ResolvedItem extends MenuItem {
  source: 'brand' | 'shared'
}

export interface ResolvedMenu {
  slots: SlotSettings
  items: ResolvedItem[]
}

/** What a brand shows in one place: top-level entries with their submenu entries, in order. */
export interface VisibleEntry {
  item: ResolvedItem
  children: SubLink[]
}

/**
 * Combines the shared menu with one brand's menu. Shared items are added to every brand.
 * A brand item with the id of a shared item replaces it, and hideShared removes shared items.
 * Slot titles come from the brand where it sets them, otherwise from the shared file.
 */
export function resolveMenu(shared: MenuFile, brand: MenuFile | null): ResolvedMenu {
  const own = brand?.items ?? []
  const replaced = new Set([...own.map((item) => item.id), ...(brand?.hideShared ?? [])])

  const slots = {} as SlotSettings
  for (const slot of SLOT_IDS) {
    const base: SlotConfig = { title: '', showTitle: true, ...shared.slots[slot] }
    slots[slot] = { ...base, ...brand?.slots[slot] }
  }

  return {
    slots,
    items: [
      ...own.map((item): ResolvedItem => ({ ...item, source: 'brand' })),
      ...shared.items
        .filter((item) => !replaced.has(item.id))
        .map((item): ResolvedItem => ({ ...item, source: 'shared' })),
    ],
  }
}

export function seesLink(
  link: { enabled: boolean; label: string; visibility: { loggedOut: boolean; loggedIn: boolean } },
  auth: AuthState,
): boolean {
  return link.enabled && link.label.trim() !== '' && link.visibility[auth]
}

/** Items placed in a slot, sorted by that slot's order (brand items first on a tie), unfiltered. */
export function itemsInSlot(menu: ResolvedMenu, slot: SlotId): ResolvedItem[] {
  const orderIn = (item: ResolvedItem) => item.placements.find((p) => p.slot === slot)?.order
  return menu.items
    .filter((item) => orderIn(item) !== undefined)
    .sort((a, b) => {
      const byOrder = (orderIn(a) ?? 0) - (orderIn(b) ?? 0)
      if (byOrder !== 0) return byOrder
      if (a.source !== b.source) return a.source === 'brand' ? -1 : 1
      return a.id.localeCompare(b.id)
    })
}

/** What a visitor sees in one slot: disabled entries and entries hidden for them are left out. */
export function visibleEntries(menu: ResolvedMenu, slot: SlotId, auth: AuthState): VisibleEntry[] {
  return (
    itemsInSlot(menu, slot)
      .filter((item) => seesLink(item, auth))
      .map((item) => ({
        item,
        children: item.children
          .filter((child) => seesLink(child, auth))
          .toSorted((a, b) => a.order - b.order),
      }))
      // An item without a link only opens its submenu, so it is useless once that is empty.
      .filter(({ item, children }) => item.href !== '' || children.length > 0)
  )
}
