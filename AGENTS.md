# Portfolio

Personal site presenting Lucas Santos as an iOS developer: about, projects, experience, skills, contact.
Served by Cloudflare Pages from `main` at https://lucassantos.pages.dev. The old address,
https://lucasalves08.github.io, only forwards to it.

## Commands

- No build, no dependencies, no test suite. The files in the repository are what Cloudflare Pages serves.
- Preview: open `index.html` in a browser (or the built-in browser pane). Check at 375 px and at desktop width,
  in Portuguese and in English (the EN/PT button).

## Language and style

- Code, commits and PRs in English. Site text in Brazilian Portuguese, with an English version.
- Portuguese text lives in `index.html`; English text lives only in `i18n.js`, keyed by `data-i18n`.
  **Every visible text needs a `data-i18n` key and its English entry in `i18n.js`**, or the English page shows Portuguese.
- Plain HTML, CSS and JavaScript. No framework, no bundler, no npm.

## Workflow (agent-skills)

- Specs in `spec/` (`spec/SPEC.md`, `spec/SPEC-NNN-<slug>.md`), tasks in `tasks/`. Never in the repository root.
- `/build`: there is no test runner here — verification is the browser check above, described in the task.
- Push only when the maintainer asks (pushing `main` publishes the site).

## Principles

### I. Nothing to build

- The site MUST keep working by opening `index.html`: no build step, no package manager, no framework.

Rationale: one page, served as is by Cloudflare Pages; a build would add work without adding value.

### II. Published changes must reach the visitor

- When `style.css` changes, bump the version in `index.html` (`style.css?v=N` → `N+1`).

Rationale: browsers and GitHub Pages cache the CSS; without the new version, visitors keep the old layout (2026-12-01).

## Boundaries

- **Always:** keep PT and EN in sync; keep the page usable at 375 px.
- **Ask first:** new sections, new external scripts or fonts, replacing the résumé PDF.
- **Never:** add analytics or trackers; commit personal data beyond what is already public on the site.
