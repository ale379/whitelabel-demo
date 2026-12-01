/** A simple generic mark plus the brand name. The mark follows the surrounding text colour. */
export function Logo({ name }: { name: string }) {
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
