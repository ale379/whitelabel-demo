import { useState } from 'react'
import type { Brand } from './brands/types.ts'
import { LibraryPage } from './library/LibraryPage.tsx'
import { StudioPage } from './studio/StudioPage.tsx'
import { saveBrand } from './utils/storage.ts'
import './app.css'

type View = 'studio' | 'brands'

function App() {
  const [view, setView] = useState<View>('studio')

  // Brand Studio loads the saved brand when it mounts, so opening a brand is "save, then switch".
  const openInStudio = (brand: Brand) => {
    saveBrand(brand)
    setView('studio')
  }

  return (
    <>
      <nav className="app-nav" aria-label="Main">
        <span className="app-nav__title">Whitelabel demo</span>
        <button
          type="button"
          className="app-nav__tab"
          aria-current={view === 'studio' ? 'page' : undefined}
          onClick={() => setView('studio')}
        >
          Brand Studio
        </button>
        <button
          type="button"
          className="app-nav__tab"
          aria-current={view === 'brands' ? 'page' : undefined}
          onClick={() => setView('brands')}
        >
          All brands
        </button>
      </nav>
      {view === 'studio' ? (
        <StudioPage onBrowseBrands={() => setView('brands')} />
      ) : (
        <LibraryPage onOpen={openInStudio} />
      )}
    </>
  )
}

export default App
