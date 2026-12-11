import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ALL_BRANDS } from './brands/presets.ts'
import { LibraryPage } from './library/LibraryPage.tsx'
import { resolveMenu } from './menus/resolve.ts'
import { SHARED_MENU } from './menus/shared.ts'
import { DemoPage } from './pages/DemoPage.tsx'
import { StyleGuidePage } from './pages/StyleGuidePage.tsx'
import { expectNoA11yViolations } from './test/axe.ts'

describe('accessibility (axe)', () => {
  for (const brand of ALL_BRANDS) {
    it(`${brand.name} lobby has no violations, logged out and logged in`, async () => {
      const menu = resolveMenu(SHARED_MENU, brand.menu)
      const { container, rerender } = render(
        <DemoPage brand={brand} menu={menu} auth="loggedOut" />,
      )
      await expectNoA11yViolations(container)
      rerender(<DemoPage brand={brand} menu={menu} auth="loggedIn" />)
      await expectNoA11yViolations(container)
    })
  }

  it('lobby with the join dialog open has no violations', async () => {
    const brand = ALL_BRANDS[0]
    const menu = resolveMenu(SHARED_MENU, brand.menu)
    const { container } = render(<DemoPage brand={brand} menu={menu} auth="loggedOut" />)
    await userEvent.click(screen.getByRole('button', { name: 'Join now' }))
    await expectNoA11yViolations(container)
  })

  it('component style guide has no violations', async () => {
    const { container } = render(<StyleGuidePage brand={ALL_BRANDS[0]} />)
    await expectNoA11yViolations(container)
  })

  it('brand library has no violations', async () => {
    const { container } = render(<LibraryPage onOpen={() => {}} />)
    await expectNoA11yViolations(container)
  })
})

describe('accessibility checker itself', () => {
  it('reports a button without a name and an unlabelled input', async () => {
    const { container } = render(
      <div>
        <button type="button" />
        <input />
      </div>,
    )
    await expect(expectNoA11yViolations(container)).rejects.toThrow(/button-name|label/)
  })
})
