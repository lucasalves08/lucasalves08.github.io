# Implementation Plan: Portfolio Redesign

Source spec: [spec/SPEC-001-redesign.md](../spec/SPEC-001-redesign.md)

## Overview

Rebuild the page as a dark layout with one accent color and a 3D iPhone (Three.js), and recolor the Mosaico app so its
real screenshot fits. Tasks are in [todo.md](todo.md).

## Decisions

- **Flat color in the hero.** The first dark version had a sunset light behind a centered name, and it looked too much
  like other sites. The hero became a flat block of color with a heavy, wide title font.
- **Terracotta.** The first accent, `#f05138`, is the orange of the Swift logo. In large areas it looked like a light
  turned on, so the accent became `#d16541`, with about a quarter less saturation.
- **Dark text on the accent.** White on terracotta has 3.7:1 contrast, below the 4.5:1 that AA asks for normal text.
  Dark text has 5.2:1.
- **Our own terminal logo.** Apple does not allow its icons on other sites, so the logo is drawn in SVG.
- **Time zone instead of IP.** GitHub Pages only serves files, so reading the IP would need an outside service, and
  [Google advises against it](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites).
- **Three.js, kept in `vendor/`.** It loads only when the phone is about to appear (FR-013 to FR-015).
- **Carousel with fictional data.** The dashboard screenshots come from a local copy filled with made-up data.

## Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| The result disappoints again | High | The maintainer reviews a draft before it reaches the site |
| The 3D phone makes the page slow | Medium | It loads late, and a CSS tilt replaces it on slow devices |
| Visitors keep the old CSS | Medium | New version number in every file that changed |
