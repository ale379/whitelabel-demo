import type { MouseEvent } from 'react'
import type { FooterVariant } from '../brands/types.ts'
import { Logo } from './Logo.tsx'

export interface FooterGroup {
  title: string
  links: readonly string[]
}

interface FooterProps {
  brandName: string
  logoSvg: string | null
  variant: FooterVariant
  groups: readonly FooterGroup[]
}

function preventJump(event: MouseEvent) {
  event.preventDefault()
}

const LEGAL = 'Demo project with a fictional brand. No real betting or payments.'

/**
 * Two layouts, same props:
 * - columns: brand blurb plus link groups, with a legal strip
 * - minimal: one row with logo, links and legal text
 */
export function Footer({ brandName, logoSvg, variant, groups }: FooterProps) {
  if (variant === 'minimal') {
    const allLinks = groups.flatMap((group) => group.links)
    return (
      <footer className="wl-footer wl-footer--minimal">
        <div className="wl-footer__row">
          <Logo name={brandName} svg={logoSvg} />
          <ul className="wl-footer__inline-links">
            {allLinks.map((link) => (
              <li key={link}>
                <a href="#" onClick={preventJump}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="wl-footer__legal">{LEGAL}</p>
      </footer>
    )
  }

  return (
    <footer className="wl-footer wl-footer--columns">
      <div className="wl-footer__grid">
        <div className="wl-footer__about">
          <Logo name={brandName} svg={logoSvg} />
          <p>One component library, many brands.</p>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="wl-footer__title">{group.title}</h3>
            <ul>
              {group.links.map((link) => (
                <li key={link}>
                  <a href="#" onClick={preventJump}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="wl-footer__legal">{LEGAL}</p>
    </footer>
  )
}
