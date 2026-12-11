import { describe, expect, it } from 'vitest'
import { contrastRatio } from '../utils/contrast.ts'
import { ALL_BRANDS, DEFAULT_BRANDS, DEFAULT_BRAND_IDS, findBrand } from './presets.ts'
import { SHARED_MENU } from '../menus/shared.ts'
import { resolveMenu, visibleEntries } from '../menus/resolve.ts'

describe('brand folders', () => {
  it('loads every folder, sorted by a unique whole-number id', () => {
    expect(ALL_BRANDS.length).toBeGreaterThanOrEqual(4)
    const ids = ALL_BRANDS.map((brand) => brand.id)
    expect(ids).toEqual([...ids].sort((a, b) => a - b))
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids.every((id) => Number.isInteger(id) && id > 0)).toBe(true)
  })

  it('gives every brand a prefixed, inlined logo', () => {
    for (const brand of ALL_BRANDS) {
      expect(brand.logoSvg).toContain('<svg')
      expect(brand.logoSvg).not.toMatch(/<style/i)
    }
  })

  it('offers three defaults that exist', () => {
    expect(DEFAULT_BRAND_IDS).toHaveLength(3)
    expect(DEFAULT_BRANDS.map((brand) => brand.id)).toEqual([...DEFAULT_BRAND_IDS])
    expect(findBrand(999)).toBeUndefined()
  })

  it('has a readable main text colour on the page background in every brand', () => {
    for (const brand of ALL_BRANDS) {
      expect(contrastRatio(brand.colors.text, brand.colors.background)).toBeGreaterThanOrEqual(4.5)
    }
  })

  it('gives every brand a header menu, and the shared footer links, to a visitor', () => {
    for (const brand of ALL_BRANDS) {
      const menu = resolveMenu(SHARED_MENU, brand.menu)
      expect(visibleEntries(menu, 'header', 'loggedOut').length).toBeGreaterThan(0)
      expect(visibleEntries(menu, 'footer3', 'loggedOut').length).toBeGreaterThan(0)
    }
  })

  it('shows the shared reports menu only to logged-in visitors', () => {
    const menu = resolveMenu(SHARED_MENU, ALL_BRANDS[0].menu)
    const ids = (auth: 'loggedOut' | 'loggedIn') =>
      visibleEntries(menu, 'header', auth).map((entry) => entry.item.id)
    expect(ids('loggedOut')).not.toContain('reports')
    expect(ids('loggedIn')).toContain('reports')
  })
})
