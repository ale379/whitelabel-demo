import { MENU_MAX_ITEMS, MENU_MAX_LABEL } from '../brands/types.ts'

export type MenuResult = { ok: true; menu: string[] } | { ok: false; error: string }

/** Validates the content of a menu.json file: { "items": ["Home", "Casino", ...] }. */
export function parseMenu(input: unknown): MenuResult {
  const items =
    typeof input === 'object' && input !== null && 'items' in input ? input.items : undefined
  if (!Array.isArray(items)) return { ok: false, error: 'The menu needs an "items" list.' }
  if (items.length === 0 || items.length > MENU_MAX_ITEMS) {
    return { ok: false, error: `The menu needs 1 to ${MENU_MAX_ITEMS} items.` }
  }
  const menu: string[] = []
  for (const [index, item] of items.entries()) {
    const label = typeof item === 'string' ? item.trim() : ''
    if (label.length === 0 || label.length > MENU_MAX_LABEL) {
      return { ok: false, error: `Menu item ${index + 1} needs 1 to ${MENU_MAX_LABEL} characters.` }
    }
    menu.push(label)
  }
  return { ok: true, menu }
}
