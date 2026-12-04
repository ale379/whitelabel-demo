import { useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { downloadText } from '../utils/exportBrand.ts'
import type { MenuFile } from '../menus/types.ts'
import { parseMenuFile } from '../menus/validate.ts'
import type { EditTarget } from './useMenuManager.ts'

interface MenuExportPanelProps {
  target: EditTarget
  brandId: number
  menu: MenuFile
  validationError: string | null
  onImport: (menu: MenuFile) => void
  onReset: () => void
}

type Message = { kind: 'ok' | 'error'; text: string }

export function MenuExportPanel({
  target,
  brandId,
  menu,
  validationError,
  onImport,
  onReset,
}: MenuExportPanelProps) {
  const fileInput = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState<Message | null>(null)

  const fileName = target === 'shared' ? 'shared-menu.json' : `menu-${brandId}.json`
  const destination =
    target === 'shared' ? 'src/menus/shared.json' : `src/brands/${brandId}/menu.json`

  const exportJson = () => {
    if (validationError) {
      setMessage({ kind: 'error', text: `Fix this first: ${validationError}` })
      return
    }
    downloadText(fileName, `${JSON.stringify(menu, null, 2)}\n`, 'application/json')
    setMessage({ kind: 'ok', text: `Exported ${fileName}. Save it as ${destination}.` })
  }

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    try {
      const result = parseMenuFile(JSON.parse(await file.text()))
      if (result.ok) {
        onImport(result.menu)
        setMessage({ kind: 'ok', text: `Imported ${result.menu.items.length} items.` })
      } else {
        setMessage({ kind: 'error', text: result.error })
      }
    } catch {
      setMessage({ kind: 'error', text: 'That file is not valid JSON.' })
    }
  }

  const status = validationError
    ? { kind: 'error' as const, text: `Not saved yet: ${validationError}` }
    : (message ?? { kind: 'ok' as const, text: 'Changes are saved in this browser automatically.' })

  return (
    <div className="studio-export">
      <div className="studio-export__buttons">
        <button type="button" className="studio-button studio-button--primary" onClick={exportJson}>
          Export menu.json
        </button>
        <button type="button" className="studio-button" onClick={() => fileInput.current?.click()}>
          Import JSON
        </button>
        <button type="button" className="studio-button" onClick={onReset}>
          Reset to project file
        </button>
      </div>
      <input
        ref={fileInput}
        type="file"
        accept="application/json,.json"
        className="studio-hidden"
        tabIndex={-1}
        aria-label="Import a menu JSON file"
        onChange={handleFile}
      />
      <p
        className={`studio-message${status.kind === 'error' ? ' studio-message--error' : ''}`}
        role="status"
      >
        {status.text}
      </p>
    </div>
  )
}
