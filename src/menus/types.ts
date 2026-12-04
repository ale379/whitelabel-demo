/** Where a menu can appear. The footer has up to three columns, each its own menu. */
export const SLOT_IDS = ['header', 'footer1', 'footer2', 'footer3'] as const
export type SlotId = (typeof SLOT_IDS)[number]

export const SLOT_LABELS: Record<SlotId, string> = {
  header: 'Header',
  footer1: 'Footer column 1',
  footer2: 'Footer column 2',
  footer3: 'Footer column 3',
}

export const FOOTER_SLOTS: readonly SlotId[] = ['footer1', 'footer2', 'footer3']

/** The title of a menu and whether it is shown. A hidden title stays as the accessible name. */
export interface SlotConfig {
  title: string
  showTitle: boolean
}

export type SlotSettings = Record<SlotId, SlotConfig>

/** An image shown instead of the text. The alt text is required: it is the link's accessible name. */
export interface MenuImage {
  /** A path under public/ (starting with /) or an https URL. */
  src: string
  alt: string
}

/** Which visitors see the entry. Neither checked means hidden for everyone. */
export interface Visibility {
  loggedOut: boolean
  loggedIn: boolean
}

export type AuthState = 'loggedOut' | 'loggedIn'

export interface MenuLink {
  /** Lower-case id, unique in its file. A brand item with the id of a shared item replaces it. */
  id: string
  label: string
  /** A page path (/casino), an anchor (#top) or an https URL. */
  href: string
  newTab: boolean
  enabled: boolean
  visibility: Visibility
  /** Small icon next to the text, a path as for images. Decorative, so no alt text. */
  icon: string | null
  /** Replaces the text when set. */
  image: MenuImage | null
}

/** An entry in a submenu. Submenus go one level deep. */
export interface SubLink extends MenuLink {
  order: number
}

export interface Placement {
  slot: SlotId
  /** Position in that slot, ascending. Any number, so an item can slide between two others. */
  order: number
}

/** A top-level entry. One entry can appear in several places, each with its own order. */
export interface MenuItem extends MenuLink {
  placements: Placement[]
  children: SubLink[]
}

/**
 * The content of a menu file. For src/menus/shared.json every slot is set. For a brand's
 * menu.json the slots only hold the fields that differ from the shared ones.
 */
export interface MenuFile {
  slots: Partial<Record<SlotId, Partial<SlotConfig>>>
  items: MenuItem[]
  /** Ids of shared items this brand does not show. */
  hideShared: string[]
}

export const EMPTY_MENU: MenuFile = { slots: {}, items: [], hideShared: [] }

export const MENU_LIMITS = {
  items: 40,
  children: 12,
  label: 30,
  title: 30,
  href: 200,
  alt: 100,
  /** The editor warns above this many entries in one place. */
  perSlotAdvice: 8,
} as const
