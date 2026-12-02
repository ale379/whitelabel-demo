import { useId, useState } from 'react'
import type { MouseEvent } from 'react'
import type { HeaderVariant } from '../brands/types.ts'
import { Button } from './Button.tsx'
import { Logo } from './Logo.tsx'

interface HeaderProps {
  brandName: string
  logoSvg: string | null
  variant: HeaderVariant
  navItems: readonly string[]
}

function preventJump(event: MouseEvent) {
  event.preventDefault()
}

/**
 * Two layouts, same props:
 * - classic: logo left, navigation in one row, actions right (primary colours)
 * - compact: centred logo, navigation on a second row (surface colours)
 * Below ~720px of container width both collapse into a menu button.
 */
export function Header({ brandName, logoSvg, variant, navItems }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  const nav = (
    <nav
      id={menuId}
      className={`wl-header__nav${open ? ' is-open' : ''}`}
      aria-label="Main navigation"
    >
      <ul>
        {navItems.map((item, index) => (
          <li key={`${index}-${item}`}>
            <a href="#" onClick={preventJump} aria-current={index === 0 ? 'page' : undefined}>
              {item}
            </a>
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

  const actions = (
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
