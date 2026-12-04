import { useMemo } from 'react'
import { resolveMenu } from './resolve.ts'
import type { ResolvedMenu } from './resolve.ts'
import { SHARED_MENU } from './shared.ts'
import { loadBrandMenuEdits, loadSharedMenuEdits } from './store.ts'
import type { MenuFile } from './types.ts'

/**
 * The menu a brand shows: its menu file plus the shared one, with any edits from the Menus tab.
 * Read once per brand, because the Menus tab and the preview pages are never open together.
 */
export function useResolvedMenu(brandId: number, brandMenu: MenuFile): ResolvedMenu {
  return useMemo(
    () =>
      resolveMenu(loadSharedMenuEdits() ?? SHARED_MENU, loadBrandMenuEdits(brandId) ?? brandMenu),
    [brandId, brandMenu],
  )
}
