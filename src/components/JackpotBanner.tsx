import { useEffect, useState } from 'react'

interface JackpotBannerProps {
  label: string
  /** Starting amount in euros. The demo counter then ticks up. */
  start: number
}

const format = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

/** Surface-coloured strip with a ticking jackpot counter. The counter stands still for reduced-motion users. */
export function JackpotBanner({ label, start }: JackpotBannerProps) {
  const [amount, setAmount] = useState(start)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setAmount((current) => current + 7 + Math.floor(Math.random() * 20))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="wl-jackpot" aria-label={label}>
      <span className="wl-jackpot__label">{label}</span>
      <span className="wl-jackpot__amount">{format.format(amount)}</span>
    </section>
  )
}
