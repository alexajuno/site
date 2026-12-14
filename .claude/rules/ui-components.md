---
paths:
  - "src/**/*.astro"
  - "src/styles/**"
---

# Three layers: tokens, then assets and components, then pages

- `src/styles/tokens.css` holds every colour, type size, weight and width, taken from linear.app. A new value goes here first. Components and pages write no colour or font size of their own.
- `src/assets/` holds icons and `src/components/` holds the parts, all plain Astro. Reuse `EntryList` and `PageHeader` before making a new part.
- `src/pages/` only fetches content and puts components together inside `src/layouts/Layout.astro`.
