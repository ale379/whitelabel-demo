import { describe, expect, it } from 'vitest'
import type { MenuItem, SubLink } from '../menus/types.ts'
import {
  makeItem,
  makeSubLink,
  moveChild,
  nextOrder,
  orderAfterMove,
  setPlacement,
  slugify,
  uniqueId,
} from './menuEdit.ts'

describe('slugify and uniqueId', () => {
  it('makes a valid id from a name', () => {
    expect(slugify('Live Casino!')).toBe('live-casino')
    expect(slugify('Ünï cödé')).toMatch(/^[a-z0-9-]*$/)
  })

  it('adds a number when the id is taken', () => {
    expect(uniqueId('promo', new Set())).toBe('promo')
    const next = uniqueId('promo', new Set(['promo']))
    expect(next).not.toBe('promo')
    expect(next.startsWith('promo')).toBe(true)
  })
})

describe('orderAfterMove', () => {
  const list = [
    { id: 'a', order: 10 },
    { id: 'b', order: 20 },
    { id: 'c', order: 30 },
  ]

  it('moves between the new neighbours without renumbering them', () => {
    expect(orderAfterMove(list, 'a', 1)).toBe(25)
    expect(orderAfterMove(list, 'c', -1)).toBe(15)
  })

  it('moves past the last item by a step', () => {
    expect(orderAfterMove(list, 'b', 1)).toBe(40)
    expect(orderAfterMove(list, 'b', -1)).toBe(0)
  })

  it('returns null at either end, or for an unknown id', () => {
    expect(orderAfterMove(list, 'a', -1)).toBeNull()
    expect(orderAfterMove(list, 'c', 1)).toBeNull()
    expect(orderAfterMove(list, 'zzz', 1)).toBeNull()
  })

  it('actually changes the position', () => {
    const order = orderAfterMove(list, 'a', 1)!
    const after = list
      .map((entry) => (entry.id === 'a' ? { ...entry, order } : entry))
      .sort((x, y) => x.order - y.order)
    expect(after.map((entry) => entry.id)).toEqual(['b', 'a', 'c'])
  })
})

describe('moveChild', () => {
  const children: SubLink[] = ['x', 'y', 'z'].map((id, index) => makeSubLink(id, (index + 1) * 10))

  it('swaps entries and renumbers 10, 20, 30', () => {
    const moved = moveChild(children, 'x', 1)
    expect(moved.map((child) => child.id)).toEqual(['y', 'x', 'z'])
    expect(moved.map((child) => child.order)).toEqual([10, 20, 30])
  })

  it('ignores moves past the ends', () => {
    expect(moveChild(children, 'x', -1).map((child) => child.id)).toEqual(['x', 'y', 'z'])
  })
})

describe('placements', () => {
  const base: MenuItem = makeItem('a', 'header', 10)

  it('adds, replaces and removes a placement for one slot', () => {
    const added = setPlacement(base, 'footer1', true, 5)
    expect(added.placements).toHaveLength(2)
    expect(
      setPlacement(added, 'footer1', true, 7).placements.find((p) => p.slot === 'footer1')?.order,
    ).toBe(7)
    expect(setPlacement(added, 'header', false, 0).placements.map((p) => p.slot)).toEqual([
      'footer1',
    ])
  })

  it('puts a new item after the last one in a slot', () => {
    expect(nextOrder([], 'header')).toBe(10)
    expect(nextOrder([base, makeItem('b', 'header', 40)], 'header')).toBe(50)
  })
})
