# Learning Notes

This file is for concepts worth revisiting as Atlas grows.

## Concepts Introduced Today

### Next.js

Next.js is the web framework. It provides routing, build tooling, server
rendering, and deployment conventions around React.

### App Router

The App Router uses files inside `src/app` to define routes. For example,
`src/app/page.tsx` renders the `/` page.

### React

React builds the user interface from components. A component is a function that
returns UI.

### TypeScript

TypeScript adds types to JavaScript. It helps catch mistakes earlier, especially
as data models become more important.

### Tailwind CSS

Tailwind styles elements with utility classes in the `className` attribute. This
keeps styling close to the component while still using a design system.

### shadcn/ui

shadcn/ui provides copyable UI components. The components live in your codebase,
which makes them easier to read, edit, and learn from.

### Lucide Icons

Lucide provides icon components for React. Icons are imported like normal
components and rendered in JSX.

## What To Learn Next

- How `layout.tsx` and `page.tsx` work together.
- How Tailwind utility classes affect spacing, color, and typography.
- How shadcn/ui components are structured.
- How TypeScript types can describe a future morning brief.

## Concepts Introduced By The Static Dashboard

### Data Model

The file `src/data/market-snapshot.ts` defines the shape of the sample market
data before the UI renders it. This is similar to deciding the columns of a
DataFrame before running analysis.

### Component Reuse

The file `src/components/market-section.tsx` renders any market section that
matches the expected data shape. The same component can display equities, rates,
FX, commodities, or volatility.

### Static Prototype

The first dashboard uses fake/sample values on purpose. This lets Atlas test
what the morning briefing should look like before connecting live market data.
