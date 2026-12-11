import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ALL_BRANDS } from '../brands/presets.ts'
import { resolveMenu } from '../menus/resolve.ts'
import { SHARED_MENU } from '../menus/shared.ts'
import { Header } from './Header.tsx'

function renderHeader(variant: 'classic' | 'compact') {
  const brand = ALL_BRANDS[0]
  const menu = resolveMenu(SHARED_MENU, brand.menu)
  render(
    <Header
      brandName={brand.name}
      logoSvg={brand.logoSvg}
      variant={variant}
      menu={menu}
      auth="loggedOut"
    />,
  )
}

describe.each(['classic', 'compact'] as const)('Header (%s) menu button', (variant) => {
  it('toggles aria-expanded', async () => {
    renderHeader(variant)
    const button = screen.getByRole('button', { name: 'Menu' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(button)
    expect(screen.getByRole('button', { name: 'Close' })).toHaveAttribute('aria-expanded', 'true')
  })

  it('closes with Escape and puts focus back on the button', async () => {
    renderHeader(variant)
    await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
    await userEvent.tab()
    await userEvent.keyboard('{Escape}')
    const button = screen.getByRole('button', { name: 'Menu' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(button).toHaveFocus()
  })
})

// Classic only: jsdom does not apply the CSS that hides the top-bar buttons in the compact layout,
// so Tab would stop there. The compact order was checked in a real browser.
describe('Header keyboard order', () => {
  it('moves focus into the menu links with Tab', async () => {
    renderHeader('classic')
    const button = screen.getByRole('button', { name: 'Menu' })
    button.focus()
    await userEvent.keyboard('{Enter}')
    await userEvent.tab()
    const firstLink = within(screen.getByRole('navigation')).getAllByRole('link')[0]
    expect(firstLink).toHaveFocus()
  })
})
