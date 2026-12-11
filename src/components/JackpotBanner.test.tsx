import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { JackpotBanner } from './JackpotBanner.tsx'

function mockReducedMotion(reduce: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation((query: string) => ({
      matches: reduce && query.includes('prefers-reduced-motion'),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  )
}

describe('JackpotBanner', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('shows the label and the starting amount as euros', () => {
    mockReducedMotion(true)
    render(<JackpotBanner label="Mega Jackpot" start={1284650} />)
    expect(screen.getByRole('region', { name: 'Mega Jackpot' })).toBeInTheDocument()
    expect(screen.getByText('€1,284,650')).toBeInTheDocument()
  })

  it('counts up over time', () => {
    mockReducedMotion(false)
    render(<JackpotBanner label="Mega Jackpot" start={1000} />)
    expect(screen.getByText('€1,000')).toBeInTheDocument()
    act(() => {
      vi.advanceTimersByTime(3000)
    })
    expect(screen.queryByText('€1,000')).not.toBeInTheDocument()
  })

  it('stands still when reduced motion is requested', () => {
    mockReducedMotion(true)
    render(<JackpotBanner label="Mega Jackpot" start={1000} />)
    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(screen.getByText('€1,000')).toBeInTheDocument()
  })
})
