import { MENU_LIMITS, SLOT_IDS } from './types.ts'
import type {
  MenuFile,
  MenuImage,
  MenuItem,
  MenuLink,
  Placement,
  SlotConfig,
  SlotId,
  SubLink,
  Visibility,
} from './types.ts'

export type MenuResult = { ok: true; menu: MenuFile } | { ok: false; error: string }

type Fail = { error: string }
type Parsed<T> = { value: T } | Fail

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function failed<T>(result: Parsed<T>): result is Fail {
  return 'error' in result
}

const ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,39}$/

/** Page paths, anchors and https URLs only. This also rules out javascript: and data: links. */
export function isSafeTarget(value: string): boolean {
  if (value.length === 0 || value.length > MENU_LIMITS.href || /\s/.test(value)) return false
  return value.startsWith('/') || value.startsWith('#') || value.startsWith('https://')
}

/** Asset paths are a folder path under public/ or an https URL, never an anchor. */
export function isSafeAsset(value: string): boolean {
  return isSafeTarget(value) && !value.startsWith('#') && !value.startsWith('//')
}

function parseVisibility(input: unknown, where: string): Parsed<Visibility> {
  if (
    !isRecord(input) ||
    typeof input.loggedOut !== 'boolean' ||
    typeof input.loggedIn !== 'boolean'
  ) {
    return { error: `${where}: "visibility" needs loggedOut and loggedIn as true or false.` }
  }
  return { value: { loggedOut: input.loggedOut, loggedIn: input.loggedIn } }
}

function parseLink(input: unknown, where: string, allowBlankLink = false): Parsed<MenuLink> {
  if (!isRecord(input)) return { error: `${where} is not an object.` }

  if (typeof input.id !== 'string' || !ID_PATTERN.test(input.id)) {
    return { error: `${where}: "id" must be lower-case letters, digits and dashes.` }
  }
  const here = `${where} "${input.id}"`

  const label = typeof input.label === 'string' ? input.label.trim() : ''
  if (label.length === 0 || label.length > MENU_LIMITS.label) {
    return { error: `${here}: the name needs 1 to ${MENU_LIMITS.label} characters.` }
  }
  const href = typeof input.href === 'string' ? input.href.trim() : ''
  if (!(allowBlankLink && href === '') && !isSafeTarget(href)) {
    return { error: `${here}: the link must start with /, # or https:// and contain no spaces.` }
  }
  if (typeof input.newTab !== 'boolean' || typeof input.enabled !== 'boolean') {
    return { error: `${here}: "newTab" and "enabled" must be true or false.` }
  }
  const visibility = parseVisibility(input.visibility, here)
  if (failed(visibility)) return visibility

  let icon: string | null = null
  if (input.icon !== null && input.icon !== undefined) {
    if (typeof input.icon !== 'string' || !isSafeAsset(input.icon.trim())) {
      return { error: `${here}: the icon must be a path starting with / or an https:// URL.` }
    }
    icon = input.icon.trim()
  }

  let image: MenuImage | null = null
  if (input.image !== null && input.image !== undefined) {
    const raw = input.image
    const src = isRecord(raw) && typeof raw.src === 'string' ? raw.src.trim() : ''
    const alt = isRecord(raw) && typeof raw.alt === 'string' ? raw.alt.trim() : ''
    if (!isSafeAsset(src)) {
      return { error: `${here}: the image must be a path starting with / or an https:// URL.` }
    }
    if (alt.length === 0 || alt.length > MENU_LIMITS.alt) {
      return { error: `${here}: an image needs alt text of 1 to ${MENU_LIMITS.alt} characters.` }
    }
    image = { src, alt }
  }

  return {
    value: {
      id: input.id,
      label,
      href,
      newTab: input.newTab,
      enabled: input.enabled,
      visibility: visibility.value,
      icon,
      image,
    },
  }
}

function parseOrder(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) && Math.abs(value) <= 100000
    ? value
    : null
}

function parseChildren(input: unknown, where: string): Parsed<SubLink[]> {
  if (input === undefined) return { value: [] }
  if (!Array.isArray(input)) return { error: `${where}: "children" must be a list.` }
  if (input.length > MENU_LIMITS.children) {
    return { error: `${where}: a submenu holds at most ${MENU_LIMITS.children} entries.` }
  }
  const seen = new Set<string>()
  const children: SubLink[] = []
  for (const raw of input) {
    const link = parseLink(raw, `${where} submenu entry`)
    if (failed(link)) return link
    const order = isRecord(raw) ? parseOrder(raw.order) : null
    if (order === null)
      return { error: `${where} submenu "${link.value.id}": "order" must be a number.` }
    if (isRecord(raw) && 'children' in raw) {
      return { error: `${where} submenu "${link.value.id}": submenus go one level deep.` }
    }
    if (seen.has(link.value.id)) {
      return { error: `${where}: two submenu entries share the id "${link.value.id}".` }
    }
    seen.add(link.value.id)
    children.push({ ...link.value, order })
  }
  return { value: children }
}

function parsePlacements(input: unknown, where: string): Parsed<Placement[]> {
  if (!Array.isArray(input)) return { error: `${where}: "placements" must be a list.` }
  const slots = new Set<SlotId>()
  const placements: Placement[] = []
  for (const raw of input) {
    const slot = isRecord(raw) ? raw.slot : undefined
    if (typeof slot !== 'string' || !(SLOT_IDS as readonly string[]).includes(slot)) {
      return { error: `${where}: a placement slot must be one of ${SLOT_IDS.join(', ')}.` }
    }
    const order = isRecord(raw) ? parseOrder(raw.order) : null
    if (order === null) return { error: `${where}: a placement "order" must be a number.` }
    if (slots.has(slot as SlotId)) {
      return { error: `${where}: the slot "${slot}" is listed twice.` }
    }
    slots.add(slot as SlotId)
    placements.push({ slot: slot as SlotId, order })
  }
  return { value: placements }
}

function parseSlots(input: unknown): Parsed<MenuFile['slots']> {
  if (input === undefined) return { value: {} }
  if (!isRecord(input)) return { error: '"slots" must be an object.' }
  const slots: Partial<Record<SlotId, Partial<SlotConfig>>> = {}
  for (const [key, raw] of Object.entries(input)) {
    if (!(SLOT_IDS as readonly string[]).includes(key)) {
      return { error: `Unknown slot "${key}". Use ${SLOT_IDS.join(', ')}.` }
    }
    if (!isRecord(raw)) return { error: `Slot "${key}" must be an object.` }
    const config: Partial<SlotConfig> = {}
    if (raw.title !== undefined) {
      const title = typeof raw.title === 'string' ? raw.title.trim() : ''
      if (title.length === 0 || title.length > MENU_LIMITS.title) {
        return { error: `Slot "${key}": the title needs 1 to ${MENU_LIMITS.title} characters.` }
      }
      config.title = title
    }
    if (raw.showTitle !== undefined) {
      if (typeof raw.showTitle !== 'boolean') {
        return { error: `Slot "${key}": "showTitle" must be true or false.` }
      }
      config.showTitle = raw.showTitle
    }
    slots[key as SlotId] = config
  }
  return { value: slots }
}

/** Validates the content of a menu file (a brand's menu.json, or shared.json) or returns a readable error. */
export function parseMenuFile(input: unknown): MenuResult {
  if (!isRecord(input)) return { ok: false, error: 'The menu file is not an object.' }

  const slots = parseSlots(input.slots)
  if (failed(slots)) return { ok: false, error: slots.error }

  if (!Array.isArray(input.items)) return { ok: false, error: 'The menu needs an "items" list.' }
  if (input.items.length > MENU_LIMITS.items) {
    return { ok: false, error: `A menu file holds at most ${MENU_LIMITS.items} items.` }
  }

  const seen = new Set<string>()
  const items: MenuItem[] = []
  for (const raw of input.items) {
    const link = parseLink(raw, 'Item', true)
    if (failed(link)) return { ok: false, error: link.error }
    const where = `Item "${link.value.id}"`
    if (seen.has(link.value.id)) {
      return { ok: false, error: `${where}: two items share this id.` }
    }
    seen.add(link.value.id)
    const record = raw as Record<string, unknown>
    const placements = parsePlacements(record.placements, where)
    if (failed(placements)) return { ok: false, error: placements.error }
    const children = parseChildren(record.children, where)
    if (failed(children)) return { ok: false, error: children.error }
    if (link.value.href === '' && children.value.length === 0) {
      return {
        ok: false,
        error: `${where}: the link can only be blank when the item has a submenu.`,
      }
    }
    items.push({ ...link.value, placements: placements.value, children: children.value })
  }

  let hideShared: string[] = []
  if (input.hideShared !== undefined) {
    if (!Array.isArray(input.hideShared) || input.hideShared.some((id) => typeof id !== 'string')) {
      return { ok: false, error: '"hideShared" must be a list of item ids.' }
    }
    hideShared = [...new Set(input.hideShared as string[])]
  }

  return { ok: true, menu: { slots: slots.value, items, hideShared } }
}
