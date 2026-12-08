import { useEffect } from 'react'
import { findBrand } from '../brands/presets.ts'
import { useResolvedMenu } from '../menus/useResolvedMenu.ts'
import { DemoPage } from '../pages/DemoPage.tsx'
import { brandToStyle } from '../theme/cssVars.ts'
import type { Brand } from '../brands/types.ts'
import type { SiteRequest } from './siteRequest.ts'
import './site.css'

/**
 * A brand's site on its own page, with no app chrome around it: opened by ?brand=<id>.
 * It is the same lobby the Studio previews, so what you see is what a visitor would get.
 */
export function SitePage({ request }: { request: SiteRequest }) {
  const brand = request.brandId === null ? undefined : findBrand(request.brandId)
  if (!brand) return <NotFound />
  return <BrandSite brand={brand} auth={request.auth} />
}

function BrandSite({ brand, auth }: { brand: Brand; auth: SiteRequest['auth'] }) {
  const menu = useResolvedMenu(brand.id, brand.menu)

  useEffect(() => {
    const previous = document.title
    document.title = `${brand.name} | Casino`
    return () => {
      document.title = previous
    }
  }, [brand.name])

  return (
    <div className="site-page" style={brandToStyle(brand)}>
      <DemoPage brand={brand} menu={menu} auth={auth} />
    </div>
  )
}

function NotFound() {
  return (
    <main className="site-missing">
      <h1>Brand not found</h1>
      <p>There is no brand with that ID in this project.</p>
      <p>
        <a href={import.meta.env.BASE_URL}>Back to the demo</a>
      </p>
    </main>
  )
}
