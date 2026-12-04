import type { CSSProperties } from 'react'
import type { FooterVariant } from '../brands/types.ts'
import { FOOTER_SLOTS } from '../menus/types.ts'
import type { AuthState } from '../menus/types.ts'
import { visibleEntries } from '../menus/resolve.ts'
import type { ResolvedMenu } from '../menus/resolve.ts'
import { Logo } from './Logo.tsx'
import { MenuAnchor } from './MenuAnchor.tsx'

interface FooterProps {
  brandName: string
  logoSvg: string | null
  variant: FooterVariant
  menu: ResolvedMenu
  auth: AuthState
}

const LEGAL = 'Demo project with a fictional brand. No real betting or payments.'

/**
 * Two layouts, same props:
 * - columns: brand blurb plus up to three menu columns, with a legal strip
 * - minimal: one row with logo and all footer links, with a legal strip
 * A column title can be hidden. It then stays as the accessible name of the column.
 */
export function Footer({ brandName, logoSvg, variant, menu, auth }: FooterProps) {
  const columns = FOOTER_SLOTS.map((slot) => ({
    slot,
    ...menu.slots[slot],
    entries: visibleEntries(menu, slot, auth),
  })).filter((column) => column.entries.length > 0)

  if (variant === 'minimal') {
    const links = columns.flatMap((column) =>
      column.entries.flatMap(({ item, children }) => [item, ...children]),
    )
    return (
      <footer className="wl-footer wl-footer--minimal">
        <div className="wl-footer__row">
          <Logo name={brandName} svg={logoSvg} />
          <nav aria-label="Footer">
            <ul className="wl-footer__inline-links">
              {links.map((link) => (
                <li key={link.id}>
                  <MenuAnchor link={link} />
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="wl-footer__legal">{LEGAL}</p>
      </footer>
    )
  }

  return (
    <footer className="wl-footer wl-footer--columns">
      <div
        className="wl-footer__grid"
        style={{ '--wl-footer-columns': Math.max(columns.length, 1) } as CSSProperties}
      >
        <div className="wl-footer__about">
          <Logo name={brandName} svg={logoSvg} />
          <p>One component library, many brands.</p>
        </div>
        {columns.map((column) => (
          <nav key={column.slot} aria-label={column.title}>
            <h3 className={column.showTitle ? 'wl-footer__title' : 'wl-sr-only'}>
              {column.title}
            </h3>
            <ul>
              {column.entries.map(({ item, children }) => (
                <li key={item.id}>
                  <MenuAnchor link={item} />
                  {children.length > 0 ? (
                    <ul className="wl-footer__sub">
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
        ))}
      </div>
      <p className="wl-footer__legal">{LEGAL}</p>
    </footer>
  )
}
