import type { Brand } from '../brands/types.ts'
import { parseBrand } from './validateBrand.ts'

const STORAGE_KEY = 'brand-studio:current-brand'

/** Reads the saved brand. Storage can be blocked or hold bad data, so every failure returns null. */
export function loadBrand(): Brand | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const result = parseBrand(JSON.parse(raw))
    return result.ok ? result.brand : null
  } catch {
    return null
  }
}

export function saveBrand(brand: Brand): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(brand))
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
