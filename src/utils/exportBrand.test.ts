import { describe, expect, it } from 'vitest'
import { ALL_BRANDS } from '../brands/presets.ts'
import { brandToCss, brandToJson, exportFileName } from './exportBrand.ts'
import { parseBrand } from './validateBrand.ts'

const brand = ALL_BRANDS[0]

describe('export', () => {
  it('exports JSON that the importer accepts again, without menu or logo', () => {
    const json = brandToJson(brand)
    const parsed = parseBrand(JSON.parse(json))
    expect(parsed.ok).toBe(true)
    expect(json).not.toContain('logoSvg')
    expect(json).not.toContain('"menu"')
  })

  it('exports a CSS block scoped by data-brand with every token', () => {
    const css = brandToCss(brand)
    expect(css).toContain(`[data-brand='${brand.id}'] {`)
    expect(css).toContain('--color-primary-background:')
    expect(css).toContain('--font-family:')
    expect(css).toContain('--radius-button:')
  })

  it('names files after the brand id', () => {
    expect(exportFileName(brand, 'json')).toBe(`brand-${brand.id}.json`)
    expect(exportFileName(brand, 'css')).toBe(`brand-${brand.id}.tokens.css`)
  })
})
