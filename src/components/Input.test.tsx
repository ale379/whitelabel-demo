import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Input } from './Input.tsx'

describe('Input', () => {
  it('is labelled, so it can be found by its label', () => {
    render(<Input label="Email" />)
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
  })

  it('gives each field its own id', () => {
    render(
      <>
        <Input label="First" />
        <Input label="Second" />
      </>,
    )
    expect(screen.getByLabelText('First').id).not.toBe(screen.getByLabelText('Second').id)
  })

  it('passes native props through and accepts typing', async () => {
    render(<Input label="Search games" placeholder="Try wolf" type="search" />)
    const field = screen.getByLabelText('Search games')
    expect(field).toHaveAttribute('placeholder', 'Try wolf')
    expect(field).toHaveAttribute('type', 'search')
    await userEvent.type(field, 'wolf')
    expect(field).toHaveValue('wolf')
  })
})
