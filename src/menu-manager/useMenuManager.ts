import { useState } from 'react'
import { ALL_BRANDS, findBrand } from '../brands/presets.ts'
import type { Brand } from '../brands/types.ts'
import { resolveMenu } from '../menus/resolve.ts'
import type { ResolvedMenu } from '../menus/resolve.ts'
import { SHARED_MENU } from '../menus/shared.ts'
import {
  clearBrandMenuEdits,
  clearSharedMenuEdits,
  loadBrandMenuEdits,
  loadSharedMenuEdits,
  saveBrandMenuEdits,
  saveSharedMenuEdits,
} from '../menus/store.ts'
import type { MenuFile } from '../menus/types.ts'
import { parseMenuFile } from '../menus/validate.ts'

export type EditTarget = 'brand' | 'shared'

function startingMenu(brand: Brand): MenuFile {
  return loadBrandMenuEdits(brand.id) ?? brand.menu
}

/**
 * State of the Menus tab: which brand is previewed, whether the brand's own menu or the shared
 * menu is being edited, and the working copy of each. A change is saved in this browser as soon
 * as the data is valid. Export is how it reaches the project files.
 */
export function useMenuManager() {
  const first = ALL_BRANDS[0]
  const [brandId, setBrandId] = useState(first.id)
  const [target, setTarget] = useState<EditTarget>('brand')
  const [shared, setShared] = useState<MenuFile>(() => loadSharedMenuEdits() ?? SHARED_MENU)
  const [drafts, setDrafts] = useState<Record<number, MenuFile>>(() => ({
    [first.id]: startingMenu(first),
  }))

  const brand = findBrand(brandId) ?? first
  const brandMenu = drafts[brand.id] ?? startingMenu(brand)
  const current = target === 'shared' ? shared : brandMenu

  const resolved: ResolvedMenu = resolveMenu(shared, brandMenu)
  /** What the list shows: only the shared items when editing the shared menu. */
  const listed: ResolvedMenu = target === 'shared' ? resolveMenu(shared, null) : resolved
  const validity = parseMenuFile(current)

  const selectBrand = (id: number) => {
    const next = findBrand(id)
    if (!next) return
    setBrandId(id)
    setDrafts((existing) => (id in existing ? existing : { ...existing, [id]: startingMenu(next) }))
  }

  /** Applies a change to the menu being edited and saves it when it is valid. */
  const edit = (change: (menu: MenuFile) => MenuFile) => {
    const next = change(current)
    const valid = parseMenuFile(next).ok
    if (target === 'shared') {
      setShared({ ...next, hideShared: [] })
      if (valid) saveSharedMenuEdits({ ...next, hideShared: [] })
    } else {
      setDrafts((existing) => ({ ...existing, [brand.id]: next }))
      if (valid) saveBrandMenuEdits(brand.id, next)
    }
  }

  /** Replaces the menu being edited, for example with an imported file. */
  const replace = (menu: MenuFile) => edit(() => menu)

  /** Throws away the saved edits of the menu being edited and returns to the project file. */
  const reset = () => {
    if (target === 'shared') {
      clearSharedMenuEdits()
      setShared(SHARED_MENU)
    } else {
      clearBrandMenuEdits(brand.id)
      setDrafts((existing) => ({ ...existing, [brand.id]: brand.menu }))
    }
  }

  return {
    brand,
    brandId,
    target,
    setTarget,
    selectBrand,
    shared,
    current,
    resolved,
    listed,
    validity,
    edit,
    replace,
    reset,
    allIds: new Set([...shared.items, ...brandMenu.items].map((item) => item.id)),
  }
}
