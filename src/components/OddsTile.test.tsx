import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { OddsTile } from './OddsTile.tsx'

describe('OddsTile', () => {
  it('shows the label and the odds', () => {
    render(<OddsTile label="Home" odds="2.10" />)
    const tile = screen.getByRole('button', { name: /Home/ })
    expect(tile).toHaveTextContent('2.10')
  })

  it('reports its selected state with aria-pressed', () => {
    const { rerender } = render(<OddsTile label="Home" odds="2.10" />)
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'false')
    rerender(<OddsTile label="Home" odds="2.10" selected />)
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true')
  })

  it('calls onToggle when pressed', async () => {
    const onToggle = vi.fn()
    render(<OddsTile label="Draw" odds="3.40" onToggle={onToggle} />)
    await userEvent.click(screen.getByRole('button'))
    expect(onToggle).toHaveBeenCalledTimes(1)
  })

  it('announces odds changes as text, not only as an arrow', () => {
    const { rerender } = render(<OddsTile label="Home" odds="1.85" change="up" />)
    expect(screen.getByText('Odds increased')).toBeInTheDocument()
    rerender(<OddsTile label="Home" odds="1.85" change="down" />)
    expect(screen.getByText('Odds decreased')).toBeInTheDocument()
  })

  it('is disabled when locked, and says so to screen readers', async () => {
    const onToggle = vi.fn()
    render(<OddsTile label="Away" odds="2.75" locked onToggle={onToggle} />)
    const tile = screen.getByRole('button')
    expect(tile).toBeDisabled()
    expect(tile).not.toHaveAttribute('aria-pressed')
    expect(screen.getByText('Locked')).toBeInTheDocument()
    expect(tile).not.toHaveTextContent('2.75')
    await userEvent.click(tile)
    expect(onToggle).not.toHaveBeenCalled()
  })
})
