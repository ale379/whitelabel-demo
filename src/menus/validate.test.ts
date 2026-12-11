import { describe, expect, it } from 'vitest'
import { isSafeAsset, isSafeTarget, parseMenuFile } from './validate.ts'

const link = (over: Record<string, unknown> = {}) => ({
  id: 'home',
  label: 'Home',
  href: '/',
  newTab: false,
  enabled: true,
  visibility: { loggedOut: true, loggedIn: true },
  icon: null,
  image: null,
  placements: [{ slot: 'header', order: 10 }],
  children: [],
  ...over,
})
const child = (over: Record<string, unknown> = {}) => ({
  id: 'slots',
  label: 'Slots',
  href: '/slots',
  newTab: false,
  enabled: true,
  visibility: { loggedOut: true, loggedIn: true },
  icon: null,
  image: null,
  order: 10,
  ...over,
})
const file = (...items: unknown[]) => ({ items })

describe('isSafeTarget / isSafeAsset', () => {
  it('allows paths, anchors and https links', () => {
    expect(isSafeTarget('/casino')).toBe(true)
    expect(isSafeTarget('#top')).toBe(true)
    expect(isSafeTarget('https://example.com/a')).toBe(true)
  })

  it('rejects script and data links, http, spaces and blanks', () => {
    for (const bad of [
      'javascript:alert(1)',
      'data:text/html,x',
      'http://x.test',
      '/a b',
      '',
      'casino',
    ]) {
      expect(isSafeTarget(bad)).toBe(false)
    }
  })

  it('does not accept anchors or protocol-relative urls as assets', () => {
    expect(isSafeAsset('/menu-assets/a.svg')).toBe(true)
    expect(isSafeAsset('#a')).toBe(false)
    expect(isSafeAsset('//evil.test/a.svg')).toBe(false)
  })
})

describe('parseMenuFile', () => {
  it('accepts a minimal file and fills defaults', () => {
    const result = parseMenuFile(file(link()))
    expect(result.ok).toBe(true)
    if (result.ok) {
      expect(result.menu.hideShared).toEqual([])
      expect(result.menu.slots).toEqual({})
    }
  })

  it('accepts submenus and a blank link only on an item with a submenu', () => {
    expect(parseMenuFile(file(link({ href: '', children: [child()] }))).ok).toBe(true)
    const blank = parseMenuFile(file(link({ href: '' })))
    expect(blank.ok).toBe(false)
    if (!blank.ok) expect(blank.error).toMatch(/blank/)
  })

  it('does not allow a blank link in a submenu entry, or a second level', () => {
    expect(parseMenuFile(file(link({ children: [child({ href: '' })] }))).ok).toBe(false)
    expect(parseMenuFile(file(link({ children: [child({ children: [] })] }))).ok).toBe(false)
  })

  it('requires alt text with an image', () => {
    const image = { src: '/menu-assets/a.svg', alt: '' }
    expect(parseMenuFile(file(link({ image }))).ok).toBe(false)
    expect(parseMenuFile(file(link({ image: { ...image, alt: 'Jackpots' } }))).ok).toBe(true)
  })

  it('rejects unsafe links and assets', () => {
    expect(parseMenuFile(file(link({ href: 'javascript:alert(1)' }))).ok).toBe(false)
    expect(parseMenuFile(file(link({ icon: 'data:image/svg+xml,x' }))).ok).toBe(false)
  })

  it('rejects duplicate ids, bad ids, unknown slots and duplicate placements', () => {
    expect(parseMenuFile(file(link(), link())).ok).toBe(false)
    expect(parseMenuFile(file(link({ id: 'Bad Id' }))).ok).toBe(false)
    expect(parseMenuFile(file(link({ placements: [{ slot: 'sidebar', order: 1 }] }))).ok).toBe(
      false,
    )
    expect(
      parseMenuFile(
        file(
          link({
            placements: [
              { slot: 'header', order: 1 },
              { slot: 'header', order: 2 },
            ],
          }),
        ),
      ).ok,
    ).toBe(false)
  })

  it('checks slot overrides and hideShared', () => {
    expect(parseMenuFile({ ...file(), slots: { footer1: { title: 'About us' } } }).ok).toBe(true)
    expect(parseMenuFile({ ...file(), slots: { footer9: { title: 'x' } } }).ok).toBe(false)
    expect(parseMenuFile({ ...file(), slots: { footer1: { title: '' } } }).ok).toBe(false)
    expect(parseMenuFile({ ...file(), hideShared: [1] }).ok).toBe(false)
  })

  it('enforces the item limit and non-objects', () => {
    const many = Array.from({ length: 41 }, (_, index) => link({ id: `item-${index}` }))
    expect(parseMenuFile(file(...many)).ok).toBe(false)
    expect(parseMenuFile(null).ok).toBe(false)
    expect(parseMenuFile({}).ok).toBe(false)
  })
})
