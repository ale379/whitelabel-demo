import { useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import type { Brand, BrandConfig } from '../brands/types.ts'
import {
  brandToCss,
  brandToJson,
  downloadText,
  exportFileName,
  menuToJson,
} from '../utils/exportBrand.ts'
import { parseBrand } from '../utils/validateBrand.ts'
import { parseMenu } from '../utils/validateMenu.ts'

interface ExportPanelProps {
  brand: Brand
  onImportBrand: (config: BrandConfig) => void
  onImportMenu: (menu: readonly string[]) => void
  onReset: () => void
}

type Message = { kind: 'ok' | 'error'; text: string }

export function ExportPanel({ brand, onImportBrand, onImportMenu, onReset }: ExportPanelProps) {
  const fileInput = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState<Message | null>(null)

  const exportJson = () => {
    const fileName = exportFileName(brand, 'json')
    downloadText(fileName, brandToJson(brand), 'application/json')
    setMessage({ kind: 'ok', text: `Exported ${fileName}` })
  }

  const exportMenu = () => {
    const result = parseMenu({ items: brand.menu })
    if (!result.ok) {
      setMessage({ kind: 'error', text: result.error })
      return
    }
    const fileName = exportFileName(brand, 'menu')
    downloadText(fileName, menuToJson(result.menu), 'application/json')
    setMessage({ kind: 'ok', text: `Exported ${fileName}` })
  }

  const exportCss = () => {
    const fileName = exportFileName(brand, 'css')
    downloadText(fileName, brandToCss(brand), 'text/css')
    setMessage({ kind: 'ok', text: `Exported ${fileName}` })
  }

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    try {
      const data: unknown = JSON.parse(await file.text())
      // A menu.json has an "items" list, a brand.json does not.
      if (typeof data === 'object' && data !== null && 'items' in data) {
        const menu = parseMenu(data)
        if (menu.ok) {
          onImportMenu(menu.menu)
          setMessage({ kind: 'ok', text: `Imported a menu with ${menu.menu.length} items` })
        } else {
          setMessage({ kind: 'error', text: menu.error })
        }
        return
      }
      const result = parseBrand(data)
      if (result.ok) {
        onImportBrand(result.brand)
        setMessage({ kind: 'ok', text: `Imported "${result.brand.name}"` })
      } else {
        setMessage({ kind: 'error', text: result.error })
      }
    } catch {
      setMessage({ kind: 'error', text: 'That file is not valid JSON.' })
    }
  }

  return (
    <div className="studio-export">
      <div className="studio-export__buttons">
        <button type="button" className="studio-button studio-button--primary" onClick={exportJson}>
          Export brand
        </button>
        <button type="button" className="studio-button studio-button--primary" onClick={exportMenu}>
          Export menu
        </button>
        <button type="button" className="studio-button studio-button--primary" onClick={exportCss}>
          Export CSS
        </button>
        <button type="button" className="studio-button" onClick={() => fileInput.current?.click()}>
          Import JSON
        </button>
        <button type="button" className="studio-button" onClick={onReset}>
          Reset
        </button>
      </div>
      <input
        ref={fileInput}
        type="file"
        accept="application/json,.json"
        className="studio-hidden"
        tabIndex={-1}
        aria-label="Import a brand or menu JSON file"
        onChange={handleFile}
      />
      <p
        className={`studio-message${message?.kind === 'error' ? ' studio-message--error' : ''}`}
        role="status"
      >
        {message?.text ?? 'Your changes are saved in this browser automatically.'}
      </p>
    </div>
  )
}
