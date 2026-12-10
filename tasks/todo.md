# Tasks: Portfolio Redesign

Plan: [plan.md](plan.md) · Nothing is pushed to `main` without the maintainer asking.

- [x] **Task 1: Black and white app** (`home-sdui-ios`, branch `feat/home-colors`)
  - Acceptance: named Mosaico, orange only in details; the content fills the screen; text passes AA.
  - Verify: all 23 tests pass in CI, and the CI screenshot is reviewed. (FR-011)
  - Depends on: none

- [x] **Task 2: Dark look and 3D iPhone**
  - Acceptance: page in dark and one accent color; 3D iPhone in the projects, with performance measured.
  - Verify: browser at 1440×900 and 375 px. (FR-001, FR-002, FR-004, FR-005, FR-013 to FR-015)
  - Depends on: task 1

- [x] **Task 3: Projects**
  - Acceptance: Mosaico and the dashboard with equal headings and parts; carousel with three screens; TibiaNerd in
    one line.
  - Verify: read the images and the page looking for real data. (FR-003, FR-006)
  - Depends on: task 2

- [x] **Task 4: About, experience and contact**
  - Acceptance: rows instead of cards, in the new colors; About ready for a photo, with no gap without it.
  - Verify: browser at 1440 and 375 px. (FR-009, FR-012)
  - Depends on: task 2

- [x] **Task 5: Flat hero, logo and language**
  - Acceptance: terracotta hero with the switch, terminal logo, language chosen on the first visit.
  - Verify: click and drag the switch; open the page with other languages and time zones. (FR-016, FR-017)
  - Depends on: task 2

- [x] **Task 6: Final check**
  - Acceptance: the criteria checked one by one; new file versions.
  - Verify: 375, 768 and 1440 px, in Portuguese and English; contrast measured. (FR-007 to FR-010)
  - Depends on: tasks 3, 4 and 5

## Checkpoint: the maintainer reviewed the whole page and asked to publish it (2026-12-09)
