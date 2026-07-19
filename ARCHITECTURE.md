# Architecture

Atlas starts as a standard Next.js App Router project.

## Current Folder Structure

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    market-section.tsx
    ui/
      button.tsx
  data/
    market-snapshot.ts
  lib/
    utils.ts
```

## Important Files

- `src/app/layout.tsx` is the root layout. It defines global metadata, fonts,
  and the shared HTML shell.
- `src/app/page.tsx` is the home page at `/`.
- `src/app/globals.css` contains Tailwind CSS and shadcn/ui theme tokens.
- `src/components/market-section.tsx` renders one market section from typed
  market data.
- `src/components/ui/button.tsx` is the first shadcn/ui component.
- `src/data/market-snapshot.ts` contains static sample data for the Phase 1
  morning dashboard.
- `src/lib/utils.ts` contains the `cn` helper used to combine Tailwind classes.
- `components.json` tells shadcn/ui where to place generated components.

## Principles

- Prefer simple React components over early abstractions.
- Keep files small enough to read in one sitting.
- Start with static data before adding APIs. This makes the product shape clear
  before adding vendor or database complexity.
- Put shared UI in `src/components`.
- Put seed/sample datasets in `src/data`.
- Put reusable non-UI helpers in `src/lib`.
- Add new folders only when the code needs them.

## Future Shape

When features begin, a likely structure is:

```text
src/
  app/
  components/
  features/
    morning-brief/
  lib/
  data/
```

This is only a direction, not a rule. The architecture should follow the actual
product as it grows.
