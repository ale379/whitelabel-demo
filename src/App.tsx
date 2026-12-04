import { useState } from 'react'
import type { Brand } from './brands/types.ts'
import { LibraryPage } from './library/LibraryPage.tsx'
import { MenuManagerPage } from './menu-manager/MenuManagerPage.tsx'
import { StudioPage } from './studio/StudioPage.tsx'
import { saveBrand } from './utils/storage.ts'
import './app.css'

type View = 'studio' | 'brands' | 'menus'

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
        <button
          type="button"
          className="app-nav__tab"
          aria-current={view === 'menus' ? 'page' : undefined}
          onClick={() => setView('menus')}
        >
          Menus
        </button>
      </nav>
      {view === 'studio' ? (
        <StudioPage onBrowseBrands={() => setView('brands')} onOpenMenus={() => setView('menus')} />
      ) : view === 'brands' ? (
        <LibraryPage onOpen={openInStudio} />
      ) : (
        <MenuManagerPage />
      )}
    </>
  )
}

export default App
