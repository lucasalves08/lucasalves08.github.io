# Spec: Portfolio Redesign — V1

Status: implemented (2026-12-09) · Created: 2026-12-09 · Page: `/`

## Objective

A visitor should understand in a few seconds that Lucas is an iOS developer who also builds for the web, and the page
should not look like a template.

## Previous Behavior

- Dark blue-and-purple page, with every box at the same weight.
- Hero with a tilted phone, two floating cards and a four-line introduction.
- The iOS project took a full section, the web projects sat below it as extras, and the app screenshot appeared twice.

## New Behavior

1. **Look.** Dark page, large type, few boxes, and flat blocks of one accent color, terracotta `#d16541`. Titles in
   Archivo, texts in Inter.
2. **Hero.** A flat block of the accent color: the name in very large type, the role, one sentence, links and two
   buttons. A switch beside the name says he is open to new opportunities. Turning it off makes the hero dark for two
   seconds, with a different joke each time, and then it lights up again.
3. **Top bar.** The logo is a terminal. The bar takes the color of the hero while the hero is on screen, and its name
   only shows up when the big one leaves, like the Large Title on iOS.
4. **Language.** The first visit opens in Portuguese for people in Brazil, found by time zone, or with Portuguese among
   the languages of the browser. Everyone else sees English. A choice made with the button is saved and always wins.
5. **What I do.** Three columns: iOS, Web and Android, each with its technologies. No separate skills section.
6. **Projects.** Mosaico, with a 3D iPhone that turns with the mouse, built with Three.js, and the quality dashboard,
   with three screens in a carousel. TibiaNerd becomes one line at the end.
7. **About, experience and contact.** Text and rows separated by lines, instead of cards.
8. **App** (repository `home-sdui-ios`, branch `feat/home-colors`). Named Mosaico, black and white, filling the screen.
   The site uses the screenshot taken by CI.

## Success Criteria

- **FR-001**: At 1440×900, the name, the role, the sentence and both buttons are visible without scrolling.
- **FR-002**: The introduction in the hero is one sentence, and it mentions iOS and web.
- **FR-003**: The two main projects have the same heading size. TibiaNerd has no image.
- **FR-004**: The whole phone is visible, never cropped, and no element covers its screen.
- **FR-005**: The app screenshot is the one from CI, not a drawing.
- **FR-006**: The dashboard shows only fictional data, in the images and in the text.
- **FR-007**: No horizontal scrolling at 375, 768 and 1440 px, in Portuguese and in English.
- **FR-008**: Every visible text has its English entry. Switching languages leaves no Portuguese on the page.
- **FR-009**: Text meets WCAG AA contrast, and animations respect reduced motion.
- **FR-010**: `style.css` and `i18n.js` get a new version number.
- **FR-011**: All 23 app tests pass in CI.
- **FR-012**: The page has no skill percentages.
- **FR-013**: The 3D code downloads only when the phone is about to appear, stays out of the first load, and stops
  drawing when nothing moves.
- **FR-014**: On a phone, the Lighthouse performance score is 90 or more, with LCP up to 2.5 s and CLS under 0.1.
- **FR-015**: Without 3D support, or under about 30 frames per second, the page shows the app image with a slight CSS
  tilt. If FR-014 fails because of the 3D, the CSS tilt replaces it for everyone.
- **FR-016**: The switch works with a click, a drag and the keyboard, and its texts fit at 360 px in both languages.
- **FR-017**: With no saved choice, Portuguese opens for `pt-BR`, for `pt-PT` and for any language in a Brazilian time
  zone; English opens for `en-US` in New York and for `es-AR` in Buenos Aires.

## References

| Site | What we take | What we leave |
| --- | --- | --- |
| [Tamal Sen](https://tamalsen.dev) | Dark page, giant name, app and web on one site | Geometric scene, `//` menu, cursor ball |
| [Brittany Chiang](https://brittanychiang.com) | Role and one sentence, rows instead of cards | Small project images, blue |
| [Ram Maheshwari](https://www.rammaheshwari.com) | Availability line, large type, generous spacing | Follower counts |
| [Robb Owen](https://robbowen.digital) | One memorable visual in the hero | Illustrated portrait |

## Commands, Style, Testing

See [AGENTS.md](../AGENTS.md). There is no test runner: each criterion is checked in the browser, at the widths in
FR-007 and in both languages. The app is checked by CI.

## Boundaries

- **Always:** show the result to the maintainer before publishing.
- **Ask first:** new texts about his experience; any color outside the chosen accent.
- **Never:** publish the redesign in parts; push `main` of either repository without being asked.

## Out of Scope (Deferred)

- Photo in About: waits for the file.
- Résumé in English: a separate change.
- Second iOS app: a separate project.

## Open Questions

None.
