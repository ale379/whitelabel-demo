import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ALL_BRANDS } from '../brands/presets.ts'
import { resolveMenu } from '../menus/resolve.ts'
import { SHARED_MENU } from '../menus/shared.ts'
import { DemoPage } from './DemoPage.tsx'

function renderLobby(brandIndex = 0) {
  const brand = ALL_BRANDS[brandIndex]
  const menu = resolveMenu(SHARED_MENU, brand.menu)
  const view = render(<DemoPage brand={brand} menu={menu} auth="loggedOut" />)
  return { brand, ...view }
}

describe('DemoPage', () => {
  it('applies the brand as data attribute and CSS variables on its root only', () => {
    const { brand, container } = renderLobby()
    const root = container.querySelector('.wl-root') as HTMLElement
    expect(root).toHaveAttribute('data-brand', String(brand.id))
    expect(root.style.getPropertyValue('--color-primary-background')).toBe(
      brand.colors.primaryBackground,
    )
    expect(root.style.getPropertyValue('--radius-button')).toBe(`${brand.radius.button}px`)
    expect(document.documentElement.style.getPropertyValue('--color-primary-background')).toBe('')
  })

  it('themes a different brand with its own values', () => {
    const { brand, container } = renderLobby(1)
    const root = container.querySelector('.wl-root') as HTMLElement
    expect(root.style.getPropertyValue('--color-accent-background')).toBe(
      brand.colors.accentBackground,
    )
  })

  it('shows the lobby game rows', () => {
    renderLobby()
    expect(screen.getByRole('heading', { name: 'Featured games' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /See all/ }).length).toBeGreaterThan(1)
  })

  it('filters games as you type, and says when nothing matches', async () => {
    renderLobby()
    const search = screen.getByLabelText('Search games')
    await userEvent.type(search, 'roulette')
    expect(screen.getByText('European Roulette')).toBeInTheDocument()
    expect(screen.queryByText('Moon Wolves')).not.toBeInTheDocument()
    await userEvent.clear(search)
    await userEvent.type(search, 'zzzz')
    expect(screen.getByRole('status')).toHaveTextContent('No games match')
  })

  it('opens the join dialog from the promo button', async () => {
    renderLobby()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Join now' }))
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByRole('heading')).toHaveTextContent(/^Join /)
  })
})
