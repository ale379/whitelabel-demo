import { useId, useState } from 'react'
import type { HeaderVariant } from '../brands/types.ts'
import { visibleEntries } from '../menus/resolve.ts'
import type { ResolvedMenu } from '../menus/resolve.ts'
import type { AuthState } from '../menus/types.ts'
import { Button } from './Button.tsx'
import { Logo } from './Logo.tsx'
import { MenuAnchor } from './MenuAnchor.tsx'

interface HeaderProps {
  brandName: string
  logoSvg: string | null
  variant: HeaderVariant
  menu: ResolvedMenu
  auth: AuthState
}

/**
 * Two layouts, same props:
 * - classic: logo left, navigation in one row, actions right (primary colours)
 * - compact: centred logo, navigation on a second row (surface colours)
 * Submenus open on hover or keyboard focus. Below ~720px of container width both layouts
 * collapse into a menu button, and submenus are listed under their parent.
 */
export function Header({ brandName, logoSvg, variant, menu, auth }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const entries = visibleEntries(menu, 'header', auth)
  const { title, showTitle } = menu.slots.header

  const nav = (
    <nav
      id={menuId}
      className={`wl-header__nav${open ? ' is-open' : ''}`}
      aria-label={title || 'Main navigation'}
    >
      {showTitle && title ? <span className="wl-header__title">{title}</span> : null}
      <ul>
        {entries.map(({ item, children }, index) => (
          <li key={item.id} className={children.length > 0 ? 'wl-header__has-sub' : undefined}>
            <MenuAnchor link={item} current={index === 0} />
            {children.length > 0 ? (
              <ul className="wl-header__sub" aria-label={`${item.label} submenu`}>
                {children.map((child) => (
                  <li key={child.id}>
                    <MenuAnchor link={child} />
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>
    </nav>
  )

  const menuButton = (
    <button
      type="button"
      className="wl-header__menu"
      aria-expanded={open}
      aria-controls={menuId}
      onClick={() => setOpen((value) => !value)}
    >
      {open ? 'Close' : 'Menu'}
    </button>
  )

  const actions =
    auth === 'loggedIn' ? (
      <div className="wl-header__actions">
        <Button variant="secondary" size="sm">
          My account
        </Button>
      </div>
    ) : (
      <div className="wl-header__actions">
        <Button variant="secondary" size="sm">
          Log in
        </Button>
        <Button variant={variant === 'classic' ? 'accent' : 'primary'} size="sm">
          Join
        </Button>
      </div>
    )

  if (variant === 'compact') {
    return (
      <header className="wl-header wl-header--compact">
        <div className="wl-header__top">
          {menuButton}
          <Logo name={brandName} svg={logoSvg} />
          {actions}
        </div>
        {nav}
      </header>
    )
  }

  return (
    <header className="wl-header wl-header--classic">
      <div className="wl-header__top">
        <Logo name={brandName} svg={logoSvg} />
        {nav}
        {actions}
        {menuButton}
      </div>
    </header>
  )
}
