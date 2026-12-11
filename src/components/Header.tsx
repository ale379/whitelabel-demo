import { useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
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
 * Log in and Join move into the open menu when it collapses. Submenus open on hover or keyboard focus. Below ~720px of container width both layouts
 * collapse into a menu button, and submenus are listed under their parent.
 */
export function Header({ brandName, logoSvg, variant, menu, auth }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const entries = visibleEntries(menu, 'header', auth)
  const { title, showTitle } = menu.slots.header

  const renderActions = (className: string) =>
    auth === 'loggedIn' ? (
      <div className={className}>
        <Button variant="secondary" size="sm">
          My account
        </Button>
      </div>
    ) : (
      <div className={className}>
        <Button variant="secondary" size="sm">
          Log in
        </Button>
        <Button variant={variant === 'classic' ? 'accent' : 'primary'} size="sm">
          Join
        </Button>
      </div>
    )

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
      {/* Same buttons as the top bar, shown only inside the collapsed menu on narrow widths. */}
      {renderActions('wl-header__nav-actions')}
    </nav>
  )

  function closeOnEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      buttonRef.current?.focus()
    }
  }

  const menuButton = (
    <button
      ref={buttonRef}
      type="button"
      className="wl-header__menu"
      aria-expanded={open}
      aria-controls={menuId}
      onClick={() => setOpen((value) => !value)}
    >
      {open ? 'Close' : 'Menu'}
    </button>
  )

  if (variant === 'compact') {
    return (
      <header className="wl-header wl-header--compact" onKeyDown={closeOnEscape}>
        <div className="wl-header__top">
          {menuButton}
          <Logo name={brandName} svg={logoSvg} />
          {renderActions('wl-header__actions')}
        </div>
        {nav}
      </header>
    )
  }

  return (
    <header className="wl-header wl-header--classic" onKeyDown={closeOnEscape}>
      <div className="wl-header__top">
        <Logo name={brandName} svg={logoSvg} />
        {/* The menu button comes before the links in the DOM so Tab goes from it into the menu. */}
        {menuButton}
        {nav}
        {renderActions('wl-header__actions')}
      </div>
    </header>
  )
}
