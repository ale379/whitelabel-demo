import { describe, expect, it } from 'vitest'
import { ALL_BRANDS } from '../brands/presets.ts'
import { brandToConfig, parseBrand } from './validateBrand.ts'

const valid = brandToConfig(ALL_BRANDS[0])

describe('parseBrand', () => {
  it('accepts a real brand and normalises colours', () => {
    const result = parseBrand({ ...valid, colors: { ...valid.colors, text: '#FFF' } })
    expect(result.ok).toBe(true)
    if (result.ok) expect(result.brand.colors.text).toBe('#ffffff')
  })

  it('round-trips through brandToConfig', () => {
    const result = parseBrand(JSON.parse(JSON.stringify(valid)))
    expect(result).toEqual({ ok: true, brand: valid })
  })

  it.each([
    ['not an object', 'text'],
    ['an empty name', { ...valid, name: '  ' }],
    ['a missing colour', { ...valid, colors: { ...valid.colors, text: undefined } }],
    ['a bad colour', { ...valid, colors: { ...valid.colors, text: 'blue' } }],
    ['an unknown font', { ...valid, fontId: 'comic-sans' }],
    ['a negative radius', { ...valid, radius: { ...valid.radius, button: -1 } }],
    ['an unknown header variant', { ...valid, headerVariant: 'huge' }],
    ['an unknown footer variant', { ...valid, footerVariant: 'huge' }],
  ])('rejects %s with a readable error', (_label, input) => {
    const result = parseBrand(input)
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.error.length).toBeGreaterThan(5)
  })
})
