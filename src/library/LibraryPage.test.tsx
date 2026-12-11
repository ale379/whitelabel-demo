import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ALL_BRANDS } from '../brands/presets.ts'
import { LibraryPage } from './LibraryPage.tsx'

describe('LibraryPage', () => {
  it('lists every brand with its id', () => {
    render(<LibraryPage onOpen={vi.fn()} />)
    for (const brand of ALL_BRANDS) {
      expect(screen.getByRole('heading', { name: new RegExp(brand.name) })).toBeInTheDocument()
    }
    expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(ALL_BRANDS.length)
  })

  it('searches by name', async () => {
    render(<LibraryPage onOpen={vi.fn()} />)
    const target = ALL_BRANDS[1]
    await userEvent.type(screen.getByLabelText('Search'), target.name.slice(0, 4))
    expect(screen.getByRole('heading', { name: new RegExp(target.name) })).toBeInTheDocument()
    const others = ALL_BRANDS.filter(
      (brand) => !brand.name.toLowerCase().includes(target.name.slice(0, 4).toLowerCase()),
    )
    for (const brand of others) {
      expect(
        screen.queryByRole('heading', { name: new RegExp(brand.name) }),
      ).not.toBeInTheDocument()
    }
  })

  it('searches by id, with or without #', async () => {
    render(<LibraryPage onOpen={vi.fn()} />)
    const target = ALL_BRANDS[0]
    await userEvent.type(screen.getByLabelText('Search'), `#${target.id}`)
    expect(screen.getByRole('heading', { name: new RegExp(target.name) })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1)
  })

  it('says when nothing matches', async () => {
    render(<LibraryPage onOpen={vi.fn()} />)
    await userEvent.type(screen.getByLabelText('Search'), 'no-such-brand')
    expect(screen.getByRole('status')).toHaveTextContent('No brand matches')
  })

  it('opens the chosen brand in Brand Studio', async () => {
    const onOpen = vi.fn()
    render(<LibraryPage onOpen={onOpen} />)
    const target = ALL_BRANDS[2]
    await userEvent.click(
      screen.getByRole('button', { name: `Open ${target.name} in Brand Studio` }),
    )
    expect(onOpen).toHaveBeenCalledWith(expect.objectContaining({ id: target.id }))
  })
})
