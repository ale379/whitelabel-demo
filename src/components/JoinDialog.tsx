import { useEffect, useRef } from 'react'
import { Button } from './Button.tsx'
import { Input } from './Input.tsx'

interface JoinDialogProps {
  open: boolean
  onClose: () => void
  brandName: string
}

/** Sign-up dialog built on the native <dialog> element: focus trap, Escape and backdrop come for free. */
export function JoinDialog({ open, onClose, brandName }: JoinDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="wl-dialog"
      aria-labelledby="join-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <form
        method="dialog"
        className="wl-dialog__body"
        onSubmit={(event) => {
          event.preventDefault()
          onClose()
        }}
      >
        <h2 id="join-title" className="wl-dialog__title">
          Join {brandName}
        </h2>
        <p>Demo form. Nothing is sent anywhere.</p>
        <Input label="Email" type="email" autoComplete="off" placeholder="you@example.com" />
        <Input label="Password" type="password" autoComplete="off" />
        <div className="wl-dialog__actions">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="accent" type="submit">
            Create account
          </Button>
        </div>
      </form>
    </dialog>
  )
}
