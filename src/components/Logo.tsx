interface LogoProps {
  name: string
  /** Validated markup from the brand's logo.svg. Without it a generic mark is drawn. */
  svg: string | null
}

/**
 * The brand logo. A real logo is inlined as it was designed, with its own colours, and sized by
 * height in CSS. Without one, a simple mark follows the surrounding text colour.
 */
export function Logo({ name, svg }: LogoProps) {
  if (svg) {
    // Safe: the markup comes from the brand's own logo.svg and was checked by parseLogoSvg
    // (single <svg>, no scripts, no <style>, no external links) before it reached this component.
    return (
      <span
        className="wl-logo wl-logo--custom"
        role="img"
        aria-label={name}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    )
  }

  return (
    <span className="wl-logo">
      <svg className="wl-logo__mark" viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="14" fill="currentColor" opacity="0.25" />
        <path d="M8 21 16 8l8 13z" fill="currentColor" />
      </svg>
      <span className="wl-logo__name">{name}</span>
    </span>
  )
}
