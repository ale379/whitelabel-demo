import type { Brand } from '../brands/types.ts'
import { brandToConfig, parseBrand } from './validateBrand.ts'
import { parseLogoSvg } from './validateLogo.ts'
import { parseMenuFile } from '../menus/validate.ts'

const STORAGE_KEY = 'brand-studio:current-brand'

/** Reads the saved brand. Storage can be blocked or hold bad data, so every failure returns null. */
export function loadBrand(): Brand | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const stored: unknown = JSON.parse(raw)
    if (typeof stored !== 'object' || stored === null) return null
    const { config, menu, logoSvg } = stored as Record<string, unknown>

    const parsedConfig = parseBrand(config)
    const parsedMenu = parseMenuFile(menu)
    const parsedLogo = logoSvg === null ? null : parseLogoSvg(logoSvg)
    if (!parsedConfig.ok || !parsedMenu.ok || (parsedLogo && !parsedLogo.ok)) return null

    return {
      ...parsedConfig.brand,
      menu: parsedMenu.menu,
      logoSvg: parsedLogo?.ok ? parsedLogo.svg : null,
    }
  } catch {
    return null
  }
}

export function saveBrand(brand: Brand): void {
  try {
    const stored = { config: brandToConfig(brand), menu: brand.menu, logoSvg: brand.logoSvg }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored))
  } catch {
    // Storage is a convenience only; ignore quota and privacy-mode errors.
  }
}

export function clearSavedBrand(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore.
  }
}
