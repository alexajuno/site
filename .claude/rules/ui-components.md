---
paths:
  - "src/**/*.astro"
  - "src/styles/**"
---

# Three layers: tokens, then icons and components, then pages

- `src/styles/tokens.css` holds every colour, type size, weight, corner, space and time, under the names luic gives them in its `src/tokens.stylex.ts` ([github.com/alexajuno/luic](https://github.com/alexajuno/luic)), with luic's Linear palette in light and dark. A new value goes here first, under the name luic would give it. Components and pages write no colour or size of their own.
- `src/components/Icon.astro` holds the icons, rein's glyphs drawn in `currentColor`. `src/components/` holds the parts, plain Astro, each styled in its own scoped `<style>` reading the tokens as `var(--text-1)`. Reuse `EntryList`, `Timeline`, `PageHeader` and `ProjectCard` before making a new part.
- `src/pages/` only fetches content and puts components together inside `src/layouts/Layout.astro`.
