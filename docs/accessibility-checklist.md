# Manual accessibility checklist

Automated axe tests (`npm test`) cover markup problems. This list covers what they cannot:
keyboard use, focus, real contrast and screen-reader behaviour. Run it before a release or after a
UI change. Test at least two brands, one light (SolisBet) and one dark (NocturneBet).

## 1. Keyboard only (unplug the mouse, or just do not touch it)

- [ ] `Tab` reaches every control in a sensible order: header, menu, search, game rows, buttons, footer.
- [ ] `Shift+Tab` goes back in the same order. Nothing is skipped and nothing traps focus.
- [ ] The focus ring is always visible, on every brand and every background (header, cards, tiles).
- [ ] Buttons work with `Enter` and `Space`. Odds tiles toggle with `Space` or `Enter`.
- [ ] "Join now" opens the dialog and focus moves into it.
- [ ] Inside the dialog `Tab` stays in the dialog. `Esc` and "Cancel" close it, and focus returns to "Join now".
- [ ] Brand Studio: every colour picker, hex input, font select, radius field, variant choice and menu editor control can be reached and changed.
- [ ] Studio tabs and the All brands page: search, sort and "Open ... in Brand Studio" work from the keyboard.
- [ ] Export, Import and Reset buttons work from the keyboard.

## 2. Zoom and layout

- [ ] Browser zoom 200%: no content is cut off, no horizontal scrolling on the page itself.
- [ ] Zoom 400% (or a 320px wide window): content reflows into one column.
- [ ] Mobile (360px) preview: tiles and buttons are still readable and large enough to tap.
- [ ] Text-only enlargement (browser default font size set to Large): layout still holds.

## 3. Colour and contrast

- [ ] In Brand Studio every colour pair shows AA (4.5:1) or the warning is understood.
- [ ] Information is never shown by colour alone: odds up/down also have an arrow or text, selected tiles are not only a different colour.
- [ ] Focus ring contrast is at least 3:1 against its background.
- [ ] Windows "High contrast" or forced colours mode: text, buttons and the dialog are still visible.

## 4. Motion

- [ ] Turn on "reduce motion" in the operating system: the jackpot counter stands still, nothing else animates.
- [ ] Without it, nothing flashes more than three times per second.

## 5. Screen reader (NVDA on Windows, free; or Narrator)

- [ ] The page has a sensible heading order (`H` key): one main heading, then sections.
- [ ] Landmarks exist (header, navigation, main, footer) and are named where there are several.
- [ ] The logo is announced as an image with the brand name.
- [ ] Odds tiles are announced as toggle buttons with their state (pressed / not pressed), and a locked tile says "Locked".
- [ ] An odds change is announced ("Odds increased").
- [ ] The search field is announced with its label; "no games match" is announced when results are empty.
- [ ] The dialog is announced with its title ("Join SolisBet") and its fields have labels.
- [ ] Studio controls are announced with a name and a value (for example "Primary background, #...").

## 6. Record the result

- [ ] Note the date, browser, screen reader and brands tested, and any failure, in the pull request or an issue.
- [ ] Fix failures, then add an automated test where one is possible.
