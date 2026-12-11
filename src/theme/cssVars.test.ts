import { describe, expect, it } from 'vitest'
import { ALL_BRANDS } from '../brands/presets.ts'
import { brandToVariables } from './cssVars.ts'

describe('brandToVariables', () => {
  const brand = ALL_BRANDS[0]

  it('maps every colour token to a kebab-case custom property', () => {
    const variables = brandToVariables(brand)
    expect(variables['--color-background']).toBe(brand.colors.background)
    expect(variables['--color-primary-background']).toBe(brand.colors.primaryBackground)
    expect(variables['--color-accent-text']).toBe(brand.colors.accentText)
  })

  it('sets the font family and one radius per component group', () => {
    const variables = brandToVariables(brand)
    expect(variables['--font-family']).toBeTruthy()
    expect(variables['--radius-button']).toBe(`${brand.radius.button}px`)
    expect(variables['--radius-card']).toBe(`${brand.radius.card}px`)
    expect(variables['--radius-input']).toBe(`${brand.radius.input}px`)
    expect(variables['--radius-tile']).toBe(`${brand.radius.tile}px`)
  })

  it('gives different brands different variables', () => {
    const first = brandToVariables(ALL_BRANDS[0])
    const second = brandToVariables(ALL_BRANDS[1])
    expect(first['--color-primary-background']).not.toBe(second['--color-primary-background'])
  })
})
