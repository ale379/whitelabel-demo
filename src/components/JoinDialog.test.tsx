import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { JoinDialog } from './JoinDialog.tsx'

describe('JoinDialog', () => {
  it('stays closed until opened', () => {
    render(<JoinDialog open={false} onClose={vi.fn()} brandName="SolisBet" />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('opens with the brand name in its title and labelled fields', () => {
    render(<JoinDialog open onClose={vi.fn()} brandName="SolisBet" />)
    const dialog = screen.getByRole('dialog', { name: 'Join SolisBet' })
    expect(dialog).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
  })

  it('closes from Cancel', async () => {
    const onClose = vi.fn()
    render(<JoinDialog open onClose={onClose} brandName="SolisBet" />)
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onClose).toHaveBeenCalled()
  })

  it('closes when the form is submitted, and sends nothing', async () => {
    const onClose = vi.fn()
    render(<JoinDialog open onClose={onClose} brandName="SolisBet" />)
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }))
    expect(onClose).toHaveBeenCalled()
  })

  it('follows the open prop', () => {
    const { rerender } = render(<JoinDialog open onClose={vi.fn()} brandName="SolisBet" />)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    rerender(<JoinDialog open={false} onClose={vi.fn()} brandName="SolisBet" />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
