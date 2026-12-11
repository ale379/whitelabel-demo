import { describe, expect, it } from 'vitest'
import { itemsInSlot, resolveMenu, visibleEntries } from './resolve.ts'
import type { MenuFile, MenuItem, SubLink } from './types.ts'

const both = { loggedOut: true, loggedIn: true }
const item = (id: string, over: Partial<MenuItem> = {}): MenuItem => ({
  id,
  label: id,
  href: `/${id}`,
  newTab: false,
  enabled: true,
  visibility: both,
  icon: null,
  image: null,
  placements: [{ slot: 'header', order: 10 }],
  children: [],
  ...over,
})
const sub = (id: string, over: Partial<SubLink> = {}): SubLink => ({
  id,
  label: id,
  href: `/${id}`,
  newTab: false,
  enabled: true,
  visibility: both,
  icon: null,
  image: null,
  order: 10,
  ...over,
})
const file = (items: MenuItem[], extra: Partial<MenuFile> = {}): MenuFile => ({
  slots: {},
  items,
  hideShared: [],
  ...extra,
})

describe('resolveMenu', () => {
  const shared = file(
    [item('terms', { placements: [{ slot: 'footer3', order: 10 }] }), item('help')],
    {
      slots: { footer3: { title: 'Legal', showTitle: true } },
    },
  )

  it('adds shared items to every brand and marks their source', () => {
    const menu = resolveMenu(shared, file([item('home')]))
    expect(menu.items.map((entry) => [entry.id, entry.source])).toEqual([
      ['home', 'brand'],
      ['terms', 'shared'],
      ['help', 'shared'],
    ])
  })

  it('lets a brand item with the same id replace the shared one', () => {
    const menu = resolveMenu(shared, file([item('terms', { label: 'Our terms' })]))
    const terms = menu.items.filter((entry) => entry.id === 'terms')
    expect(terms).toHaveLength(1)
    expect(terms[0]).toMatchObject({ label: 'Our terms', source: 'brand' })
  })

  it('lets a brand hide shared items by id', () => {
    const menu = resolveMenu(shared, file([], { hideShared: ['help'] }))
    expect(menu.items.map((entry) => entry.id)).toEqual(['terms'])
  })

  it('takes slot settings from the brand first, then the shared file', () => {
    const menu = resolveMenu(shared, file([], { slots: { footer3: { title: 'Rules' } } }))
    expect(menu.slots.footer3).toEqual({ title: 'Rules', showTitle: true })
    expect(resolveMenu(shared, null).slots.footer3.title).toBe('Legal')
  })
})

describe('itemsInSlot', () => {
  it('sorts by the order in that slot, brand items first on a tie', () => {
    const shared = file([item('s', { placements: [{ slot: 'header', order: 20 }] })])
    const brand = file([
      item('b2', { placements: [{ slot: 'header', order: 20 }] }),
      item('b1', {
        placements: [
          { slot: 'header', order: 5 },
          { slot: 'footer1', order: 99 },
        ],
      }),
    ])
    const menu = resolveMenu(shared, brand)
    expect(itemsInSlot(menu, 'header').map((entry) => entry.id)).toEqual(['b1', 'b2', 's'])
    expect(itemsInSlot(menu, 'footer1').map((entry) => entry.id)).toEqual(['b1'])
    expect(itemsInSlot(menu, 'footer2')).toEqual([])
  })

  it('accepts fractional orders so an item can sit between two others', () => {
    const menu = resolveMenu(
      file([]),
      file([
        item('a', { placements: [{ slot: 'header', order: 10 }] }),
        item('b', { placements: [{ slot: 'header', order: 20 }] }),
        item('mid', { placements: [{ slot: 'header', order: 15.5 }] }),
      ]),
    )
    expect(itemsInSlot(menu, 'header').map((entry) => entry.id)).toEqual(['a', 'mid', 'b'])
  })
})

describe('visibleEntries', () => {
  it('filters by login state and drops disabled or unnamed entries', () => {
    const menu = resolveMenu(
      file([]),
      file([
        item('public'),
        item('members', {
          visibility: { loggedOut: false, loggedIn: true },
          placements: [{ slot: 'header', order: 20 }],
        }),
        item('off', { enabled: false, placements: [{ slot: 'header', order: 30 }] }),
        item('blank', { label: '  ', placements: [{ slot: 'header', order: 40 }] }),
      ]),
    )
    expect(visibleEntries(menu, 'header', 'loggedOut').map((entry) => entry.item.id)).toEqual([
      'public',
    ])
    expect(visibleEntries(menu, 'header', 'loggedIn').map((entry) => entry.item.id)).toEqual([
      'public',
      'members',
    ])
  })

  it('filters and sorts submenu entries', () => {
    const menu = resolveMenu(
      file([]),
      file([
        item('casino', {
          children: [
            sub('live', { order: 20 }),
            sub('slots', { order: 10 }),
            sub('vip', { order: 5, visibility: { loggedOut: false, loggedIn: true } }),
          ],
        }),
      ]),
    )
    const out = visibleEntries(menu, 'header', 'loggedOut')[0].children.map((child) => child.id)
    expect(out).toEqual(['slots', 'live'])
  })

  it('hides a blank-link item when none of its submenu entries is visible', () => {
    const menu = resolveMenu(
      file([]),
      file([
        item('reports', {
          href: '',
          children: [sub('a', { visibility: { loggedOut: false, loggedIn: true } })],
        }),
      ]),
    )
    expect(visibleEntries(menu, 'header', 'loggedOut')).toEqual([])
    expect(visibleEntries(menu, 'header', 'loggedIn')).toHaveLength(1)
  })
})
