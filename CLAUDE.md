# Project context: multi-brand theming demo

## What this is
A small public portfolio repo that shows how one component library can serve several brands through design tokens and brand configuration. It is a frontend-engineering demo for iGaming-style products (sportsbook and casino UI), built entirely with invented brands and mock data.

It includes **Brand Studio**, a small theme editor where you build a brand live: colours, font, border radius, and the header and footer variant.

Audience: recruiters and engineering managers who open the repo for a few minutes. It must be easy to run, easy to read and visibly well engineered.

## Hard rules
- No code, assets, naming, copy or data from any employer or past client (BetStudios, WA Technology, NIU, E-play24, etc.).
- All brands are fictional. Do not use real operator names, logos or trademarks. Check that invented names do not match a real brand.
- No real odds feeds, no real money flows, no real user data. Mock data lives in local JSON.
- No gambling promotion in the copy. The demo is about UI architecture.
- Ask before adding a new dependency.

## Stack
- Vite, React, TypeScript (strict mode)
- Styling: plain CSS with CSS custom properties (design tokens). No CSS-in-JS.
- Fonts: self-hosted (for example `@fontsource` packages), with no runtime requests to Google Fonts. Ask before adding the packages.
- Tests: Vitest and Testing Library
- Quality: ESLint, Prettier, `tsc --noEmit`
- CI: GitHub Actions (lint, type-check, test on every push)
- Deploy: GitHub Pages, Vercel or Netlify (live demo link in the README). On GitHub Pages set `base` in the Vite config.
- Node 22+

## Architecture decisions
1. **Tokens first.** Every colour, font, spacing step and radius comes from a CSS variable. Components never hard-code visual values.
2. **One theme attribute.** The active brand is set with `data-brand="<id>"` on the root element. Each preset brand is one token file that overrides the base tokens.
3. **Brand config for non-visual differences.** Content and structure (menu items, footer links, logo, header variant, footer variant) come from a typed `BrandConfig` object, not from `if (brand === ...)` inside components.
4. **Variants, not forks.** Header and Footer each have two variants (see below), chosen through `BrandConfig`. They share the same props and the same tokens.
5. **Radius per component group.** Use separate tokens for the main components (`--radius-button`, `--radius-card`, `--radius-input`, `--radius-tile`), so a brand can mix sharp and rounded elements.
6. **Studio edits a brand object.** Brand Studio edits one `CustomBrand` object (tokens plus config). The theme provider applies it to the root element as inline CSS variables and config. The same object can be exported and imported as JSON.
7. **Adding a preset brand takes three steps:** add a token file, add a config entry, register the brand id. Document this in the README.
8. **Components stay presentational.** Data comes in through props. The mock data layer is separate.

## Colour token model
Colours are organised as background and text pairs. Every background token has a matching text token, so contrast can be checked per pair.

| Background token | Text token | Used for |
| --- | --- | --- |
| `--color-background` | `--color-text` | The page and normal body text |
| `--color-surface` | `--color-surface-text` | Raised elements on top of the page: cards, odds tiles, menus, dropdowns, panels |
| `--color-primary-background` | `--color-primary-text` | Main buttons, active states, main header |
| `--color-secondary-background` | `--color-secondary-text` | Secondary buttons, footer, highlights |
| `--color-accent-background` | `--color-accent-text` | Badges, promotions, elements that need attention |

Rules:
- Components use only these tokens for colour. Never put a colour value in a component.
- Surface must be visibly different from the page background (a little lighter or darker) so raised elements read as layers.
- The contrast checker tests every pair (background and text) and warns below WCAG AA (4.5:1 for normal text).
- Optional later extra: semantic state colours for odds up, odds down and errors. Not part of the first version.

## Preset brands (three fictional examples, rename freely)
| Id | Mood | Notes |
| --- | --- | --- |
| `solisbet` | Light theme: purple and orange, very rounded corners (32 px radius) | Default brand and base tokens |
| `nocturnebet` | Dark theme: dark navy blue, hot pink and white, rounded corners (16 px radius) | Tests dark surfaces and contrast. Check AA for pink on navy and for white text on pink |
| `greenbet` | Dark page with a bright green accent, sharp corners (0–2 px radius) | Tests an angular look with a dark theme and one strong accent colour |

The look of each preset is described by its mood only. Do not copy any real operator's palette, logo, typography or layout.

Each preset has its own palette, font, radius scale, header and footer variant, and a simple SVG logo.

## Components in scope
- `Button` (variants, sizes, disabled and loading states)
- `Card`
- `OddsTile` (selected, locked and changed-odds states)
- `Header` with two variants and a responsive mobile menu
  - Variant A: classic, logo on the left and navigation in a single row
  - Variant B: compact, logo centred or stacked with navigation on a second row (or a menu-first layout on mobile)
- `Footer` with two variants, both driven by `BrandConfig`
  - Variant A: multi-column link groups with a legal strip
  - Variant B: minimal, one row of links, logo and legal text
- Preset brand switcher
- **Brand Studio** (theme editor, see below)
- A demo page that shows all components with the active brand

## Brand Studio (theme editor)
A panel next to the live preview. No login, no server and no database. In the README call it "Brand Studio" or "theme editor", not a backoffice.

**Controls**
- **Colours:** 10 pickers (5 colour pairs), one per token in the colour token model (page background and text, surface and surface text, primary, secondary and accent pairs). Show the contrast result next to each pair.
- **Font:** a choice of 3–5 fonts, for example one neutral sans, one rounded, one serif, one condensed and one monospace. All self-hosted. Heading and body can use the same font in the first version.
- **Border radius:** a control for each main component group (button, card, input, odds tile), for example a slider or 4–5 presets from sharp to pill.
- **Layout:** a choice between the two header variants and the two footer variants.
- **Presets:** start from `solisbet`, `nocturnebet` or `greenbet`, then adjust.

**Behaviour**
- Live preview: every change updates the demo page immediately.
- Contrast checker: show WCAG AA pass or fail for text on background and for button text on primary. Warn, but never block.
- Persistence: save the current brand in localStorage, with a reset button.
- Export and import: download the brand as `brand.json`, and as a ready-to-paste CSS token file. Import validates the JSON.

**Out of scope for the Studio:** custom font upload, logo upload, menu or content editing, auto-generated palettes (a possible later extra), multiple users, any backend.

## Out of scope for the whole project
Real betting logic, authentication, payments, and routing beyond one page.

## Suggested structure
```
src/
  tokens/          base.css and one file per preset brand
  brands/          BrandConfig and CustomBrand types, preset configs
  components/      one folder per component (tsx, css, test), header and footer with variants
  studio/          Brand Studio panel, controls, contrast checker, import/export
  data/            mock JSON
  theme/           ThemeProvider and useBrand hook
  pages/           demo page
docs/              screenshots
```

## Definition of done
- All components work with all three presets and with custom brands, at mobile (360 px), tablet and desktop widths.
- Both header variants and both footer variants work at every width.
- Keyboard navigation works for the menu, the preset switcher and all Studio controls. Focus is visible. Contrast meets WCAG AA in every preset.
- Tests cover the theme provider, at least three components, the contrast checker and the JSON import validation.
- `npm run lint`, `npm run typecheck` and `npm test` pass locally and in CI.
- Live demo is deployed and linked in the README.
- README includes: screenshot or GIF (ideally the Studio in action), demo link, why it was built, how to run it, how to add a preset brand in three steps, what Brand Studio can and cannot change, and a short "design decisions" section.

## Working agreements for Claude
- Work in small steps and keep commits focused, with clear messages.
- Explain structural decisions briefly before large changes.
- Prefer simple, readable code over clever abstractions.
- Write tests together with the component they cover.
- Do not touch files outside this repo.
- When unsure about scope, ask rather than expanding the project.

## Plan
**Day 1: setup and tokens.** Repo, strict TypeScript, ESLint and Prettier, base tokens (including per-component radius tokens), three preset token files, ThemeProvider and preset switcher.
**Day 2: components.** Button, Card, OddsTile, both Header variants with mobile menu, both Footer variants, mock data, responsive checks.
**Day 3: Brand Studio.** Colour, font, radius and layout controls, live preview, contrast checker, localStorage, JSON and CSS export and import.
**Day 4: quality and publishing.** Tests, accessibility pass, CI workflow, deployment, README with screenshots or a GIF.


## Brand ids and overrides (added later)

- **Brand id:** a whole number in increasing order (1 solisbet, 2 nocturnebet, 3 greenbet, 4 amberbet). The id is also the `data-brand` value and names the exported files (`brand-<id>.json`). 0 means not assigned.
- **Brand files:** presets are JSON files in `src/brands/data/<id>.json`, validated with `parseBrand` in `presets.ts`.
- **Override stylesheet:** `src/brands/overrides/index.css` is imported last in `src/main.tsx`. One file per brand (`<id>.css`), every selector scoped with `[data-brand='<id>']`. Use it only for what tokens cannot express. Do not move colours, fonts or radius there.
- **Preview pages:** Brand Studio shows a Lobby page and a Components (style guide) page that use the same components.
- **Defaults vs library:** Brand Studio offers only three default brands (`DEFAULT_BRAND_IDS` in `src/brands/presets.ts`, currently 1, 2 and 3). All brands live in `src/brands/data/<id>.json`, are discovered with `import.meta.glob`, and are listed on the All brands page (`src/library/`). A new brand needs only a new JSON file named after its id.
- **Opening a brand:** the library saves it to localStorage, then switches to Studio, which loads the saved brand on mount. This replaces unexported edits, and the page says so.
