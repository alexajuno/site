---
paths:
  - "src/**/*.astro"
  - "src/styles/**"
---

# Three layers: tokens, then icons and components, then pages

- `src/styles/tokens.css` holds every colour, type size, weight, corner, space and time, under the names desk gives them in its `apps/web/src/ui/tokens.stylex.ts` ([github.com/alexajuno/desk](https://github.com/alexajuno/desk)), with desk's Linear palette in light and dark. A new value goes here first, under the name desk would give it. Components and pages write no colour or size of their own.
- `src/components/Icon.astro` holds the icons, desk's glyphs drawn in `currentColor`. `src/components/` holds the parts, plain Astro, each styled in its own scoped `<style>` reading the tokens as `var(--text-1)`. Reuse `EntryList`, `Timeline`, `PageHeader` and `ProjectCard` before making a new part.
- `src/pages/` only fetches content and puts components together inside `src/layouts/Layout.astro`.
