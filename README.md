# whitelabel-demo

One React component library, any brand. This is a multi-brand theming demo: design tokens drive colours, fonts, corner radius and layout variants, and **Brand Studio** lets you build a brand live, check WCAG contrast and export it as JSON or CSS.

The demo brands, game names and artwork are all invented. There is no real betting logic, authentication or payments.

![Brand Studio with the SolisBet preset](docs/screenshots/studio-solisbet.png)

## Why this exists

White-label products ship the same frontend to many brands. Each brand needs its own colours, typography and shape, and sometimes a different header or footer layout, without forking the code. This project shows one way to do that:

- One set of components, no per-brand CSS.
- A brand is a small JSON file, validated on import.
- Tokens are CSS custom properties, so switching brand needs no rebuild and no re-render of the component tree.

## Features

- **Brand Studio**: ten colours in five pairs (page, surface, primary, secondary, accent), five self-hosted fonts, a border radius for buttons, cards, inputs and tiles, two header and two footer variants.
- **Presets**: SolisBet (light, purple and orange, 32px corners), NocturneBet (dark navy, pink and white, 16px corners) and GreenBet (dark with a green accent, sharp corners).
- **Live preview**: a casino lobby with game rows, a search box, a jackpot banner and a join dialog. Switch between Mobile (360px), Tablet (768px) and Desktop widths.
- **Component style guide**: typography, colours, buttons, cards, odds tiles, inputs, badges, game tiles, jackpot banner and dialog, each in its states.
- **Contrast checker**: every colour pair shows its WCAG ratio (AA and AAA). Failing pairs warn but never block export.
- **Export and import**: `brand.json` (re-importable) and `tokens.css`. Reset returns to the preset. Edits are saved in the browser.
- **No runtime font requests**: fonts come from `@fontsource` packages, not Google Fonts.

| SolisBet | NocturneBet | GreenBet |
| --- | --- | --- |
| ![SolisBet](docs/screenshots/studio-solisbet.png) | ![NocturneBet](docs/screenshots/studio-nocturnebet.png) | ![GreenBet](docs/screenshots/studio-greenbet.png) |

| Component style guide | Mobile preview |
| --- | --- |
| ![Components page](docs/screenshots/components.png) | ![Mobile preview](docs/screenshots/mobile.png) |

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

A brand is a plain object:

```json
{
  "id": "greenbet",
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
[data-brand='greenbet'] {
  --color-background: #06050a;
  --color-primary-background: #14141a;
  --font-family: 'Barlow Condensed', system-ui, sans-serif;
  --radius-button: 0px;
  /* ... */
}
```

## Project structure

```
src/
  brands/       brand types, presets, font list and font imports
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
- **Validate on the way in**: imported JSON and localStorage data go through `parseBrand`, which returns a readable error instead of throwing.
- **Native elements first**: the join dialog uses `<dialog>`, and the odds tiles are real buttons with `aria-pressed`.
- **Generated game art**: covers are SVG drawn in code, so the repo needs no image licences.

## Accessibility

- Visible focus styles, keyboard-operable controls and labelled form fields.
- Odds changes are announced to screen readers, not shown by colour alone.
- Contrast is checked per colour pair against WCAG AA (4.5:1) and AAA (7:1).
- The jackpot counter stands still when reduced motion is requested.

## Known limitations

- No automated tests yet.
- Logo and menu items are fixed. Studio changes the look and layout variants, not the content.
- Game art is simple placeholder illustration.
- Brands cannot yet be loaded from a URL or file outside the Studio.

## Tech

React 19, TypeScript (strict), Vite, ESLint, `@fontsource` fonts. No UI framework.

## License

Add a `LICENSE` file (MIT is a good fit) and update this section.
