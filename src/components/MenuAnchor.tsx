import type { MouseEvent } from 'react'
import { assetUrl } from '../menus/assetUrl.ts'
import type { MenuLink } from '../menus/types.ts'

interface MenuAnchorProps {
  link: Pick<MenuLink, 'label' | 'href' | 'newTab' | 'icon' | 'image'>
  current?: boolean
}

/** The demo has no pages, so a click never navigates. The href and target stay real. A blank link only labels a submenu. */
function preventJump(event: MouseEvent) {
  event.preventDefault()
}

/**
 * One menu link: an image instead of the text (its alt text names the link), or the text with an
 * optional small icon in front of it. Icons are decorative.
 */
export function MenuAnchor({ link, current }: MenuAnchorProps) {
  const blank = link.href === ''
  return (
    <a
      href={blank ? undefined : link.href}
      role={blank ? 'button' : undefined}
      tabIndex={blank ? 0 : undefined}
      aria-haspopup={blank ? 'true' : undefined}
      target={link.newTab ? '_blank' : undefined}
      rel={link.newTab ? 'noopener noreferrer' : undefined}
      aria-current={current ? 'page' : undefined}
      onClick={preventJump}
    >
      {link.image ? (
        <img className="wl-menu__image" src={assetUrl(link.image.src)} alt={link.image.alt} />
      ) : (
        <>
          {link.icon ? <img className="wl-menu__icon" src={assetUrl(link.icon)} alt="" /> : null}
          {link.label}
        </>
      )}
    </a>
  )
}
