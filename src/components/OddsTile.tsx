export type OddsChange = 'up' | 'down'

interface OddsTileProps {
  label: string
  odds: string
  selected?: boolean
  locked?: boolean
  change?: OddsChange
  onToggle?: () => void
}

export function OddsTile({
  label,
  odds,
  selected = false,
  locked = false,
  change,
  onToggle,
}: OddsTileProps) {
  const changeText = change === 'up' ? 'Odds increased' : change === 'down' ? 'Odds decreased' : ''
  return (
    <button
      type="button"
      className={`wl-tile${selected ? ' wl-tile--selected' : ''}${locked ? ' wl-tile--locked' : ''}`}
      aria-pressed={locked ? undefined : selected}
      disabled={locked}
      onClick={onToggle}
    >
      <span className="wl-tile__label">{label}</span>
      <span className="wl-tile__odds">
        {locked ? (
          <>
            <span aria-hidden="true">&#128274;</span>
            <span className="wl-sr-only">Locked</span>
          </>
        ) : (
          <>
            {odds}
            {change && (
              <span className="wl-tile__change" aria-hidden="true">
                {change === 'up' ? '▲' : '▼'}
              </span>
            )}
            {changeText && <span className="wl-sr-only">{changeText}</span>}
          </>
        )}
      </span>
    </button>
  )
}
