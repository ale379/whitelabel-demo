import { describe, expect, it } from 'vitest'
import { parseLogoSvg } from './validateLogo.ts'

const good =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect id="a" fill="#f00" width="10" height="10"/></svg>'

describe('parseLogoSvg', () => {
  it('accepts a plain designer svg and keeps its colours', () => {
    const result = parseLogoSvg(good)
    expect(result.ok).toBe(true)
    if (result.ok) expect(result.svg).toContain('fill="#f00"')
  })

  it('strips the xml header, doctype, comments and a BOM', () => {
    const result = parseLogoSvg(`\uFEFF<?xml version="1.0"?>\n<!-- made in a tool -->\n${good}`)
    expect(result.ok).toBe(true)
    if (result.ok) expect(result.svg.startsWith('<svg')).toBe(true)
  })

  it('prefixes ids and their references so two logos never clash', () => {
    const svg =
      '<svg viewBox="0 0 10 10"><defs><linearGradient id="g"/></defs><rect fill="url(#g)"/><use href="#g"/></svg>'
    const result = parseLogoSvg(svg, 'logo7-')
    expect(result.ok).toBe(true)
    if (result.ok) {
      expect(result.svg).toContain('id="logo7-g"')
      expect(result.svg).toContain('url(#logo7-g)')
      expect(result.svg).not.toContain('id="g"')
    }
  })

  it('accepts a nested <svg> inside the root', () => {
    expect(
      parseLogoSvg('<svg viewBox="0 0 9 9"><svg viewBox="0 0 1 1"><rect/></svg></svg>').ok,
    ).toBe(true)
  })

  it.each([
    ['not a string', 42],
    ['no viewBox', '<svg><rect/></svg>'],
    ['a style block', '<svg viewBox="0 0 1 1"><style>.a{fill:red}</style></svg>'],
    ['a script', '<svg viewBox="0 0 1 1"><script>alert(1)</script></svg>'],
    ['an event handler', '<svg viewBox="0 0 1 1"><rect onclick="x()"/></svg>'],
    ['an embedded image', '<svg viewBox="0 0 1 1"><image href="a.png"/></svg>'],
    ['an external link', '<svg viewBox="0 0 1 1"><use href="https://x.test/a.svg#b"/></svg>'],
    ['two roots', `${good}${good}`.replace('</svg><svg', '</svg> <p/> <svg')],
    ['html', '<div>hi</div>'],
  ])('rejects %s', (_label, input) => {
    expect(parseLogoSvg(input).ok).toBe(false)
  })
})
