import type { Brand } from '../brands/types.ts'
import { brandToStyle } from '../theme/cssVars.ts'
import { Footer } from '../components/Footer.tsx'
import { Header } from '../components/Header.tsx'
import type { ResolvedMenu } from '../menus/resolve.ts'
import type { AuthState } from '../menus/types.ts'
import '../components/components.css'

interface MenuPreviewProps {
  brand: Brand
  menu: ResolvedMenu
  auth: AuthState
}

/** The brand's real Header and Footer around a short placeholder page. */
export function MenuPreview({ brand, menu, auth }: MenuPreviewProps) {
  return (
    <div className="wl-root" data-brand={brand.id} style={brandToStyle(brand)}>
      <Header
        brandName={brand.name}
        logoSvg={brand.logoSvg}
        variant={brand.headerVariant}
        menu={menu}
        auth={auth}
      />
      <main className="wl-demo">
        <section className="wl-promo" aria-labelledby="menu-preview-title">
          <span className="wl-badge">Preview</span>
          <h1 id="menu-preview-title">Menu preview</h1>
          <p>
            This is the real header and footer of {brand.name}. Hover or tab to a menu with a
            submenu to open it.
          </p>
        </section>
      </main>
      <Footer
        brandName={brand.name}
        logoSvg={brand.logoSvg}
        variant={brand.footerVariant}
        menu={menu}
        auth={auth}
      />
    </div>
  )
}
