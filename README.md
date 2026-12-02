# whitelabel-demo

One React component library, any brand. This is a multi-brand theming demo: design tokens drive colours, fonts, corner radius and layout variants, and **Brand Studio** lets you build a brand live, check WCAG contrast and export it as JSON or CSS.

The demo brands, game names and artwork are all invented. There is no real betting logic, authentication or payments.

![Brand Studio with the SolisBet preset](docs/screenshots/studio-1-solisbet.png)

## Why this exists

White-label products ship the same frontend to many brands. Each brand needs its own colours, typography and shape, and sometimes a different header or footer layout, without forking the code. This project shows one way to do that:

- One set of components, no per-brand CSS.
- A brand is a folder of plain files (tokens, menu, logo), validated at startup.
- Tokens are CSS custom properties, so switching brand needs no rebuild and no re-render of the component tree.

## Features

- **Brand Studio**: ten colours in five pairs (page, surface, primary, secondary, accent), five self-hosted fonts, a border radius for buttons, cards, inputs and tiles, two header and two footer variants, and an editable main menu.
- **Brand library**: every folder in `src/brands/` named after a brand id is a brand and is found automatically. The **All brands** page lists them with a live mini preview, search by name or ID, and sorting. It stays usable with dozens of brands.
- **Three defaults**: Brand Studio offers only SolisBet (1, light, purple and orange, 32px corners), NocturneBet (2, dark navy, pink and white, 16px corners) and GreenBet (3, dark with a green accent, sharp corners) as quick starts. The rest, such as AmberBet (4, dark brown and gold, serif font, with a CSS override file), are one click away in the library.
- **Live preview**: a casino lobby with game rows, a search box, a jackpot banner and a join dialog. Switch between Mobile (360px), Tablet (768px) and Desktop widths.
- **Component style guide**: typography, colours, buttons, cards, odds tiles, inputs, badges, game tiles, jackpot banner and dialog, each in its states.
- **Contrast checker**: every colour pair shows its WCAG ratio (AA and AAA). Failing pairs warn but never block export.
- **Export and import**: `brand-<id>.json` and `menu-<id>.json` (both re-importable) and `brand-<id>.tokens.css`. Reset returns to the preset. Edits are saved in the browser.
- **No runtime font requests**: fonts come from `@fontsource` packages, not Google Fonts.

| 1 SolisBet | 2 NocturneBet |
| --- | --- |
| ![SolisBet](docs/screenshots/studio-1-solisbet.png) | ![NocturneBet](docs/screenshots/studio-2-nocturnebet.png) |

| 3 GreenBet | 4 AmberBet |
| --- | --- |
| ![GreenBet](docs/screenshots/studio-3-greenbet.png) | ![AmberBet](docs/screenshots/studio-4-amberbet.png) |

| All brands page | Component style guide |
| --- | --- |
| ![All brands](docs/screenshots/brands.png) | ![Components page](docs/screenshots/components.png) |

| Mobile preview |
| --- |
| ![Mobile preview](docs/screenshots/mobile.png) |

## Quick start

You need Node 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run build    # type-check and production build
npm run lint     # ESLint
npm run preview  # serve the production build
```

## How it works

A brand is a folder, `src/brands/<id>/`, with three files and one optional one:

| File | What it holds |
| --- | --- |
| `brand.json` | Design tokens and the header and footer variants (below) |
| `menu.json` | Main navigation: `{ "items": ["Home", "Casino", ...] }`, 1 to 8 items |
| `logo.svg` | The logo, with the designer's own colours |
| `overrides.css` | Optional CSS for what tokens cannot express (see below) |

The `id` in `brand.json` is a whole number, assigned in increasing order (1, 2, 3, ...):

```json
{
  "id": 3,
  "name": "GreenBet",
  "colors": {
    "background": "#06050a",
    "text": "#fcfdfc",
    "surface": "#14141a",
    "surfaceText": "#f7f7f7",
    "primaryBackground": "#14141a",
    "primaryText": "#ffffff",
    "secondaryBackground": "#14141a",
    "secondaryText": "#ffffff",
    "accentBackground": "#5fcd30",
    "accentText": "#0f2a1a"
  },
  "fontId": "barlow-condensed",
  "radius": { "button": 0, "card": 0, "input": 2, "tile": 0 },
  "headerVariant": "classic",
  "footerVariant": "minimal"
}
```

`brandToStyle()` turns it into CSS custom properties on one container, so the Studio panel keeps its own look while the preview is themed:

| Brand field | CSS variable |
| --- | --- |
| `colors.primaryBackground` | `--color-primary-background` |
| `colors.primaryText` | `--color-primary-text` |
| `fontId` | `--font-family` |
| `radius.button` | `--radius-button` |

Components only read these variables. They never contain a colour, font or radius of their own, apart from the decorative game art. Layout adapts with container queries, so the same page works in the 360px preview frame and in a real narrow browser.

Exported `tokens.css` looks like this:

```css
[data-brand='3'] {
  --color-background: #06050a;
  --color-primary-background: #14141a;
  --font-family: 'Barlow Condensed', system-ui, sans-serif;
  --radius-button: 0px;
  /* ... */
}
```

## Adding a brand

1. Copy the last folder in `src/brands/` and name it with the next number, for example `5`. In `brand.json` set `"id": 5` and change the name, colours, font, radius and variants. Edit `menu.json`, and replace `logo.svg` with the new logo. Or build the brand in Brand Studio, set the Brand ID, and press **Export brand** and **Export menu**. Save the files in the folder as `brand.json` and `menu.json`.
2. That is all. The folder is discovered automatically and appears on the **All brands** page. A missing file, an invalid file, a folder name that does not match the id, or an unsafe logo fails at startup with a readable message.
3. Only if the tokens cannot express a design detail, add `src/brands/5/overrides.css`. It is loaded automatically.

To change which three brands Brand Studio offers as defaults, edit `DEFAULT_BRAND_IDS` in `src/brands/presets.ts`.

### Logo

`logo.svg` is a normal designer export and keeps its own colours. Nothing is rewritten, so there is no rule about colour variables. The logo is inlined into the page, so it must be a single `<svg>` with a `viewBox`, sized in CSS by height. It cannot contain scripts, links to other files or a `<style>` block (class names would leak into other brands; export with inline attributes instead). Ids such as gradients are prefixed per brand automatically, so two logos never clash. Because the colours are fixed, a logo has to read on the brand's header and footer backgrounds. The demo logos use a small plate behind the wordmark for this.

Brand Studio does not edit the logo. Opening a brand loads its logo, and it stays with the brand you are editing.

### Override stylesheet

`src/brands/<id>/overrides.css` is loaded by `src/brands/overrides.ts`, which `src/main.tsx` imports last, after the tokens and the components, so anything in it wins. It is the escape hatch for the worst case, such as a gradient button or capital-letter navigation. Every rule is scoped with `[data-brand='<id>']`, so other brands are never affected. Brand 4 (AmberBet) shows the pattern. Overrides are not part of the exported brand, so Brand Studio does not export them.

## Project structure

```
src/
  library/      the All brands page (search, sort, mini previews)
  brands/       brand types, brand loader, font list and font imports
    <id>/       one folder per brand: brand.json, menu.json, logo.svg, optional overrides.css
    overrides.ts  loads every overrides.css, imported last in main.tsx
  components/   Button, Card, Input, OddsTile, GameTile, GameRow, GameArt,
                Header, Footer, Logo, JackpotBanner, JoinDialog, components.css
  data/         games.json (fictional games for the lobby)
  pages/        DemoPage (lobby) and StyleGuidePage (components)
  studio/       Brand Studio: controls, preview frame, export panel, state hook
  theme/        brand -> CSS variables
  tokens/       brand-independent tokens (spacing, type scale, shadow)
  utils/        contrast maths, brand validation, export, localStorage
```

## Design decisions

- **CSS variables over CSS-in-JS**: theme switches are a style change, with no runtime library and no re-render of the tree.
- **Five colour pairs, not single colours**: every background is paired with its text colour, so contrast is checked per pair and a component can never end up with text on the wrong background.
- **Validate on the way in**: imported JSON and localStorage data go through `parseBrand` and `parseMenu`, and logos through `parseLogoSvg`, which return a readable error instead of throwing.
- **Native elements first**: the join dialog uses `<dialog>`, and the odds tiles are real buttons with `aria-pressed`.
- **Generated game art**: covers are SVG drawn in code, so the repo needs no image licences.

## Accessibility

- Visible focus styles, keyboard-operable controls and labelled form fields.
- Odds changes are announced to screen readers, not shown by colour alone.
- Logos are inlined with a text alternative (`role="img"` and the brand name); the decorative inner SVG is ignored by screen readers.
- Contrast is checked per colour pair against WCAG AA (4.5:1) and AAA (7:1).
- The jackpot counter stands still when reduced motion is requested.

## Known limitations

- No automated tests yet.
- Studio edits the menu but not the logo, which is a file in the brand folder. Footer links are fixed.
- Game art is simple placeholder illustration.
- Brands cannot yet be loaded from a URL or file outside the Studio.

## Tech

React 19, TypeScript (strict), Vite, ESLint, `@fontsource` fonts. No UI framework.

## License

Add a `LICENSE` file (MIT is a good fit) and update this section.
