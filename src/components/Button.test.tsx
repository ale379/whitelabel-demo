import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button.tsx'

describe('Button', () => {
  it('is a primary, medium, non-submitting button by default', () => {
    render(<Button>Play</Button>)
    const button = screen.getByRole('button', { name: 'Play' })
    expect(button).toHaveClass('wl-button--primary', 'wl-button--md')
    expect(button).toHaveAttribute('type', 'button')
  })

  it('applies the variant and size classes', () => {
    render(
      <Button variant="accent" size="sm">
        Join
      </Button>,
    )
    expect(screen.getByRole('button', { name: 'Join' })).toHaveClass(
      'wl-button--accent',
      'wl-button--sm',
    )
  })

  it('calls onClick when pressed', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Play</Button>)
    await userEvent.click(screen.getByRole('button', { name: 'Play' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('does not call onClick when disabled', async () => {
    const onClick = vi.fn()
    render(
      <Button disabled onClick={onClick}>
        Play
      </Button>,
    )
    await userEvent.click(screen.getByRole('button', { name: 'Play' }))
    expect(onClick).not.toHaveBeenCalled()
  })

  it('is disabled and marked busy while loading', async () => {
    const onClick = vi.fn()
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Save' })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    await userEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })
})
