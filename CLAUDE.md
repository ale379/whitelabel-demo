# CLAUDE.md

Context for Claude Code when working in this repo. Keep it short and true: update it when behaviour changes.

## What this is
A public portfolio repo (GitHub: https://github.com/ale379/whitelabel-demo, MIT licence) showing how one React component library serves many brands through design tokens. It targets iGaming-style UI (casino lobby, odds tiles) but uses only invented brands, games and mock data. Audience: recruiters and engineering managers who spend a few minutes here. It must be easy to run, easy to read and visibly well engineered.

Screens:
- **Brand Studio**: a theme editor. Pick or edit a brand, see it live in a lobby or a component style guide at 360, 768 or full width, check contrast, then export.
- **All brands**: a library page that lists every brand with a mini preview, search and sorting.
- **Menus**: the menu editor (see Menus below).
- **Brand site**: `/?brand=<id>` shows one brand's lobby on its own, without the tools (add `&user=in` for a logged-in visitor). The All brands page links to it.

## Hard rules
- No code, assets, naming, copy or data from any employer or past client.
- All brands are fictional. Do not use real operator names, logos or trademarks, and check that invented names do not match a real brand.
- Game covers are SVG drawn in code. Do not add real game artwork or images with unclear licences.
- No real odds, money flows, accounts or user data. Mock data lives in local JSON.
- No gambling promotion in the copy. The demo is about UI architecture.
- Ask before adding a dependency.

## Commands
```bash
npm install
npm run dev       # Vite dev server
npm run build     # tsc -b, then vite build
npm run lint      # ESLint
npm run format    # Prettier, write
npm run format:check  # Prettier, check only (CI runs this)
npm test           # Vitest (run once); npm run test:watch to watch
npm run preview   # serve the production build
```
Node 20.19+ or 22.12+. Tests are Vitest tests next to the code: `*.test.ts` for logic and `*.test.tsx` for components (React Testing Library and user-event on jsdom, `src/test/setup.ts` adds jest-dom matchers, cleanup and a small `<dialog>` shim because jsdom lacks `showModal`). `src/a11y.test.tsx` runs axe-core (`src/test/axe.ts`) on every brand's lobby (logged out and in), the open join dialog, the style guide and the library page. Colour contrast is not checked by axe there (jsdom has no layout); the app checks contrast per colour pair itself. CI is `.github/workflows/ci.yml`: lint, format check, test, build on push to main and on pull requests. `.github/workflows/pages.yml` deploys `dist/` to GitHub Pages on push to main (Pages source must be set to GitHub Actions in the repo settings). `vite.config.ts` takes `base` from `BASE_PATH` (the workflow sets `/whitelabel-demo/`). Menu asset paths must go through `assetUrl()`, and never hard-code a leading `/` for files in `public/`.

## Stack
Vite, React 19 with the React Compiler lint rules, TypeScript (strict, `erasableSyntaxOnly`, `verbatimModuleSyntax`), plain CSS with custom properties, `@fontsource` fonts (self-hosted, no Google Fonts requests), Vitest, ESLint 10 and Prettier (`.prettierrc.json`: no semicolons, single quotes, 100 columns). No UI framework and no CSS-in-JS.

Code conventions:
- Import with explicit file extensions (`./Button.tsx`, `../utils/contrast.ts`).
- Component files export components only. Put helpers and constants in separate `.ts` files (the react-refresh rule enforces this).
- Do not call `setState` synchronously inside an effect.
- Components are presentational. Data and brand values arrive through props or CSS variables.

## Brand model
A brand is a folder, `src/brands/<id>/`, with `brand.json` (tokens), `menu.json`, `logo.svg` and an optional `overrides.css`. `brand.json` looks like this:

```json
{
  "id": 3,
  "name": "GreenBet",
  "colors": { "background": "#06050a", "text": "#fcfdfc", "surface": "#14141a", "surfaceText": "#f7f7f7",
              "primaryBackground": "#14141a", "primaryText": "#ffffff",
              "secondaryBackground": "#14141a", "secondaryText": "#ffffff",
              "accentBackground": "#5fcd30", "accentText": "#0f2a1a" },
  "fontId": "barlow-condensed",
  "radius": { "button": 0, "card": 0, "input": 2, "tile": 0 },
  "headerVariant": "classic",
  "footerVariant": "minimal"
}
```

- **id**: a whole number in increasing order (1, 2, 3, ...). The folder name must match (`src/brands/3/`). 0 means not assigned, and old text ids import as 0.
- **menu.json**: the brand's own menu data (`MenuFile`), see Menus below, checked by `parseMenuFile` (`src/menus/validate.ts`).
- **logo.svg**: the designer's file with its own colours. It is loaded as text (`?raw`), checked by `parseLogoSvg` (`src/utils/validateLogo.ts`: one `<svg>` with a `viewBox`, no scripts, `<style>`, external links or embedded images) and rendered inline by `Logo` with `dangerouslySetInnerHTML`. Ids inside it are prefixed per brand. Do not require colour variables in logos. Demo logos sit on a small plate so they read on any header or footer colour.
- **Discovery**: `src/brands/presets.ts` loads every folder with `import.meta.glob`, validates the three files (`parseBrand` in `src/utils/validateBrand.ts`, `parseMenuFile`, `parseLogoSvg`) and fails at startup on a missing file, an invalid file or a folder name that does not match the id.
- **Types**: `BrandConfig` is the content of `brand.json`. `Brand` adds `menu` (a `MenuFile`) and `logoSvg`, and is what components and Studio use. `brandToConfig()` strips it back for export.
- **Defaults vs library**: Brand Studio offers three default brands (`DEFAULT_BRAND_IDS` in `presets.ts`, currently 1, 2, 3). The All brands page lists all of them.
- **Fonts**: `inter`, `nunito`, `merriweather`, `barlow-condensed`, `space-grotesk` (weights 400 and 700). Lists live in `src/brands/fonts.ts` and `fontsources.ts`.
- **Variants**: header `classic` or `compact`, footer `columns` or `minimal`. Both share props and tokens.

Current brands: 1 SolisBet (light, purple and orange, 32 px corners), 2 NocturneBet (dark navy, pink and white, 16 px), 3 GreenBet (dark with green accent, sharp corners), 4 AmberBet (dark brown and gold, serif, 8 px, uses an override file).

### Adding a brand
1. Copy the last folder in `src/brands/`, name it with the next number, and edit `brand.json`, `menu.json` and `logo.svg`. Or build the tokens in Brand Studio (Export brand) and the menu in the Menus tab (Export menu.json), and save them in that folder as `brand.json` and `menu.json`.
2. That is all. It appears on the All brands page automatically.
3. Only if tokens cannot express a detail, add `overrides.css` to the folder. It is loaded automatically.

## Menus
Code is in `src/menus/` (model) and `src/menu-manager/` (the Menus tab). Data: `src/brands/<id>/menu.json` per brand and `src/menus/shared.json` for items added to every brand.
- **Slots**: `header`, `footer1`, `footer2`, `footer3`. Each has `title` and `showTitle`. A hidden title stays as the accessible name (`wl-sr-only`). A brand's `slots` only hold what it overrides.
- **MenuFile**: `{ slots, items, hideShared }`. An item has `id`, `label`, `href`, `newTab`, `enabled`, `visibility { loggedOut, loggedIn }`, `icon` (path or null), `image { src, alt }` (alt required) or null, `placements [{ slot, order }]` and `children` (submenu entries with an `order`, one level only).
- **Order is per placement** and any finite number, so an item can sit between two others without renumbering.
- **Shared vs brand**: `resolveMenu(shared, brand)`. A brand item with the same id replaces a shared one, and `hideShared` removes them. `visibleEntries(menu, slot, auth)` returns what a logged out or logged in visitor sees.
- **Links and assets**: hrefs start with `/`, `#` or `https://`. An item (not a submenu entry) may have a blank href only if it has children; `MenuAnchor` then renders an anchor with `role="button"` and `tabIndex=0`, and `visibleEntries` hides it when no child is visible. Icon and image paths start with `/` (a file in `public/`, resolved by `assetUrl()` with `BASE_URL`) or `https://`. No upload in this demo.
- **Components**: `Header` and `Footer` take `menu` (a `ResolvedMenu`) and `auth` (`'loggedOut' | 'loggedIn'`) and render links with `MenuAnchor`. Header submenus use CSS (hover and `:focus-within`) and are listed under their parent in the collapsed mobile menu.
- **Menus tab**: `useMenuManager` holds the working copies. A change is saved to localStorage (`src/menus/store.ts`) once `parseMenuFile` accepts it, and Studio reads the edits through `useResolvedMenu`. Export gives `menu-<id>.json` or `shared-menu.json` to save into the project. The preview is the real Header and Footer at 360, 768 or full width, logged out or logged in.

## Brand sites
`src/site/`. `siteRequest.ts` (unit tested) has `siteRequestFromQuery` (reads `?brand=<id>` and `&user=in`, an invalid id becomes `null`) and `brandSiteUrl` (uses `import.meta.env.BASE_URL`, so it also works under `/whitelabel-demo/`). `SitePage.tsx` renders the same `DemoPage` the Studio previews, with `useResolvedMenu` (so Menus tab edits show in the same browser) and the brand name in `document.title`. `App.tsx` picks `SitePage` or the tools (`Workspace`) once at start. It is one `index.html` with a query string, so GitHub Pages needs no extra routing. Links to a brand site always come from `brandSiteUrl`.

## Tokens
`brandToStyle()` (`src/theme/cssVars.ts`) maps a brand to CSS variables on a `.wl-root` container that also carries `data-brand="<id>"`. The Studio panel sits outside it, so only the preview is themed.

| Background | Text | Used for |
| --- | --- | --- |
| `--color-background` | `--color-text` | Page and body text |
| `--color-surface` | `--color-surface-text` | Cards, odds tiles, jackpot strip, dialog |
| `--color-primary-background` | `--color-primary-text` | Main buttons, header |
| `--color-secondary-background` | `--color-secondary-text` | Secondary buttons, footer, highlights |
| `--color-accent-background` | `--color-accent-text` | Badges, promotions, the one action that matters |

Also `--font-family` and `--radius-button | card | input | tile`. Brand-independent tokens (spacing, type scale, shadow) are in `src/tokens/base.css`.

Rules:
- Components use only these variables for colour, font and radius. Never hard-code them (the decorative game art is the one exception).
- Layout adapts with container queries on `.wl-root`, so the 360 px preview frame behaves like a narrow screen.
- Surface should be visibly different from the page background.
- Contrast is checked per pair (WCAG AA 4.5:1, AAA 7:1). The Studio warns but never blocks export.

## Override stylesheet
`src/brands/<id>/overrides.css` is loaded by `src/brands/overrides.ts`, which `src/main.tsx` imports last, so it wins over tokens and components. It is the escape hatch for the worst case (a gradient button, capital-letter navigation).
- Scope every selector with `[data-brand='<id>']`.
- If a rule is really a colour, font or radius, put it in `brand.json` instead.
- Overrides are not exported by Brand Studio.

## Brand Studio
- State lives in `src/studio/useBrandStudio.ts`: one `Brand` object, saved to localStorage on every change (`src/utils/storage.ts`, wrapped in try/catch).
- Controls: preset picker (3 defaults and a link to the library), name, brand ID, colour pairs with contrast badges, font, radius (quick presets and four sliders), header and footer variants. Menus are edited in the Menus tab, not here.
- The logo is not editable. It travels with the brand in state and in localStorage, and is validated again when loaded.
- Export: `brand-<id>.json` (tokens only, the content of `brand.json`), and `brand-<id>.tokens.css` (`[data-brand='<id>'] { ... }`). Import accepts a brand file. Reset is in the same bar.
- Preview pages: Lobby (`src/pages/DemoPage.tsx`) and Components (`src/pages/StyleGuidePage.tsx`), both built from the same components.
- Opening a brand from the All brands page saves it to localStorage and switches to Studio, which loads the saved brand on mount. This replaces unexported edits, and the page says so.

## Structure
```
src/
  brands/       types, loader (presets.ts), fonts
    <id>/       one folder per brand: brand.json, menu.json, logo.svg, optional overrides.css
    overrides.ts  loads every overrides.css, imported last in main.tsx
  menus/        menu model: types, validate, resolve, store, shared.json
  menu-manager/ the Menus tab
  site/         a brand's own page (?brand=<id>)
  components/   Button, Card, Input, OddsTile, GameTile, GameRow, GameArt (+ artIds.ts),
                Header, Footer, Logo, JackpotBanner, JoinDialog, components.css
  data/         games.json (fictional games).
  library/      All brands page
  pages/        DemoPage (lobby), StyleGuidePage
  studio/       Brand Studio
  theme/        brand to CSS variables
  tokens/       brand-independent tokens
  utils/        contrast, validateBrand, validateLogo, exportBrand, storage
docs/screenshots/   images used by the README
```

## Accessibility
Visible focus styles, labelled fields, keyboard-operable controls, `aria-pressed` on odds tiles, odds changes announced as text, native `<dialog>` for the join form, and a jackpot counter that stops when reduced motion is requested.

## Working agreements
- Say what you are about to do, then do it. Keep replies short and plain.
- Verify before saying it is done: `npx tsc -b`, `npx eslint .`, `npm test`, `npm run build`, and look at the result in a browser.
- Update this file and the README when behaviour changes. Retake README screenshots (`docs/screenshots/`) when the look changes.
- Never commit secrets, `.env` files or `.claude/` (it is in `.gitignore`).

## Not done yet
- Translations and localisation are out of scope on purpose: all text is English.
- Browser tests (Playwright) and a manual keyboard and screen-reader pass of the Studio. Unit, component and axe tests exist.
- Logo is not editable in the app (it is a file). Menu icons and images are paths, not uploads. Submenus are one level deep, and submenu entries have no icon or image field in the editor.
