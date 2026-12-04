import shared from './shared.json'
import { parseMenuFile } from './validate.ts'
import type { MenuFile } from './types.ts'

/**
 * The shared menu: items added to every brand, such as legal links or the logged-in reports pages.
 * A brand can hide or replace an item by its id. Invalid content stops the app at startup.
 */
function load(): MenuFile {
  const result = parseMenuFile(shared)
  if (!result.ok) throw new Error(`Invalid src/menus/shared.json: ${result.error}`)
  return result.menu
}

export const SHARED_MENU: MenuFile = load()
