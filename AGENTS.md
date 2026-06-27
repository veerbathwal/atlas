# AGENTS.md

Guidance for future AI-assisted work on Atlas.

## Project Goal

Atlas is a lightweight morning briefing application for global macro markets.
It should answer one question: "What happened overnight in global macro
markets?"

## Coding Style

- Prefer readable code over clever code.
- Keep architecture simple.
- Keep files small.
- Add comments only when they clarify a non-obvious decision.
- Avoid building features before the product need is clear.
- Explain important decisions for a beginner programmer.

## Technical Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide icons

## Next.js Version Note

This project uses a current Next.js version. Before making framework-specific
changes, check the local docs in `node_modules/next/dist/docs/` when behavior is
unclear.
