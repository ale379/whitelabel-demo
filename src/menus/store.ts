import { parseMenuFile } from './validate.ts'
import type { MenuFile } from './types.ts'

/**
 * Edits made in the Menus tab are kept in this browser, per brand and for the shared menu.
 * Exporting is how they reach the project files. Storage can be blocked or hold bad data, so
 * every failure reads as "no edits".
 */
const PREFIX = 'menu-manager:'
const SHARED_KEY = `${PREFIX}shared`
const brandKey = (id: number) => `${PREFIX}brand:${id}`

function read(key: string): MenuFile | null {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return null
    const result = parseMenuFile(JSON.parse(raw))
    return result.ok ? result.menu : null
  } catch {
    return null
  }
}

function write(key: string, menu: MenuFile): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(menu))
  } catch {
    // Storage is a convenience only; ignore quota and privacy-mode errors.
  }
}

function remove(key: string): void {
  try {
    window.localStorage.removeItem(key)
  } catch {
    // Ignore.
  }
}

export const loadBrandMenuEdits = (id: number) => read(brandKey(id))
export const saveBrandMenuEdits = (id: number, menu: MenuFile) => write(brandKey(id), menu)
export const clearBrandMenuEdits = (id: number) => remove(brandKey(id))
export const loadSharedMenuEdits = () => read(SHARED_KEY)
export const saveSharedMenuEdits = (menu: MenuFile) => write(SHARED_KEY, menu)
export const clearSharedMenuEdits = () => remove(SHARED_KEY)
