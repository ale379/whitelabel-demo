import { describe, expect, it } from 'vitest'
import { contrastLevel, contrastRatio, hexToRgb, normalizeHex } from './contrast.ts'

describe('normalizeHex', () => {
  it('expands short hex and lower-cases', () => {
    expect(normalizeHex('#ABC')).toBe('#aabbcc')
    expect(normalizeHex(' 12ab34 ')).toBe('#12ab34')
  })

  it('rejects invalid values', () => {
    expect(normalizeHex('#12')).toBeNull()
    expect(normalizeHex('red')).toBeNull()
    expect(normalizeHex('#12345g')).toBeNull()
  })
})

describe('hexToRgb', () => {
  it('converts to channels', () => {
    expect(hexToRgb('#ff8000')).toEqual([255, 128, 0])
  })
})

describe('contrastRatio', () => {
  it('is 21 for black on white and 1 for identical colours', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5)
    expect(contrastRatio('#336699', '#336699')).toBeCloseTo(1, 5)
  })

  it('does not depend on the order of the colours', () => {
    expect(contrastRatio('#123456', '#fedcba')).toBeCloseTo(
      contrastRatio('#fedcba', '#123456')!,
      10,
    )
  })

  it('matches a known WCAG value (#767676 on white is about 4.54)', () => {
    expect(contrastRatio('#767676', '#ffffff')).toBeCloseTo(4.54, 2)
  })

  it('returns null for invalid colours', () => {
    expect(contrastRatio('nope', '#ffffff')).toBeNull()
  })
})

describe('contrastLevel', () => {
  it('uses the AA and AAA thresholds', () => {
    expect(contrastLevel(7)).toBe('AAA')
    expect(contrastLevel(6.99)).toBe('AA')
    expect(contrastLevel(4.5)).toBe('AA')
    expect(contrastLevel(4.49)).toBe('fail')
  })
})
