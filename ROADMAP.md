# Atlas

> Personal Macro Intelligence Platform

---

# Vision

Atlas is a personal macro intelligence platform that evolves alongside my development as:

1. A macro trader
2. A software engineer

The goal is **not** to build a Bloomberg clone.

The goal is to build a system that helps answer:

1. What happened overnight?
2. Why did it happen?
3. What is unusual today?
4. What should I pay attention to?

Over time, Atlas should become a software representation of everything I learn throughout my career in macro investing.

---

# Guiding Principles

## Information > Prediction

Atlas should focus on organizing, contextualizing, and explaining markets rather than trying to predict returns.

## Simplicity > Complexity

Every feature should remain understandable and genuinely useful.

Avoid building things just because they sound sophisticated.

## Build What Traders Actually Need

Every feature should solve a real problem.

If a PM would not realistically use it, question whether it should exist.

## The Homepage Is Sacred

The homepage should answer:

> "If I only have 30 seconds before morning meeting, what do I need to know?"

---

# Long-Term Roadmap

---

# Phase 0 — Foundation ✅

## Objectives

- Learn React, Next.js, and TypeScript
- Build good engineering habits
- Establish project architecture
- Setup Git workflow
- Learn how modern web applications are structured

## Deliverables

- [x] Project initialization
- [x] Documentation setup
- [x] Git repository
- [x] Tailwind
- [x] shadcn/ui
- [x] Local development environment

---

# Phase 1 — Morning Dashboard (v1)

## Core Question

> What happened overnight?

## Features

### Global Equities

- S&P Futures
- Nasdaq Futures
- Euro Stoxx
- Nikkei
- Hang Seng

### Rates

- US 2Y
- US 10Y
- US 30Y
- Germany 10Y
- UK 10Y

### FX

- DXY
- EURUSD
- USDJPY
- GBPUSD

### Commodities

- Gold
- Silver
- WTI
- Brent
- Copper

### Volatility

- VIX
- MOVE

### Other

- Economic calendar
- Central bank events
- Overnight headlines

---

# Phase 2 — Context Layer (v2)

## Core Question

> Is today's move important?

### Features

- Historical charts
- Percentile moves
- Largest moves in recent history
- Rolling volatility
- Asset detail pages

Examples:

- "Gold move is in the 95th percentile."
- "10Y yield move is largest in 63 sessions."

---

# Phase 3 — Market Relationships (v3)

## Core Question

> Are relationships behaving normally?

### Features

- Rolling correlations
- Cross-asset relationships
- Relationship breakdown detection

Examples:

- Stocks up while yields rise sharply
- Gold and USD both higher
- Oil falling while energy equities rally

---

# Phase 4 — Macro Regime Engine (v4)

## Core Question

> What environment are we in?

### Possible Regimes

- Risk-On
- Risk-Off
- Inflation
- Disinflation
- Growth
- Recession
- Liquidity Stress

Potential output:

```text
Current Regime:

Inflationary Risk-On

Confidence: 71%
```

---

# Phase 5 — What's Weird Today? (v5)

## Core Question

> What deserves my attention?

Examples:

- Nasdaq +1.5% despite yields +12bp
- Gold and USD both rallying
- VIX flat while MOVE explodes
- CAD not reacting to large oil move

This should eventually become one of Atlas's signature features.

---

# Phase 6 — Historical Event Library (v6)

## Core Question

> How have markets reacted historically?

### Events

- FOMC
- CPI
- Payrolls
- ECB
- BOJ

Store:

- Expectations
- Actual outcomes
- Market reactions
- Historical distributions

Goal:

> "How much does a 0.2 CPI surprise usually move rates?"

---

# Phase 7 — Personal Terminal (v7)

Atlas becomes personalized.

### Features

- Watchlists
- Saved assets
- Custom dashboards
- Alerts
- Notes
- Trade journal
- PM-specific pages

---

# Phase 8 — Intelligence Layer (Long-Term)

## Narrative Detection

Examples:

- Inflation scare
- AI optimism
- China weakness
- Growth concerns

## Central Bank Analysis

- Fed speeches
- ECB speeches
- Language change tracking

## Explainability Engine

Automatically answer:

> Why did markets move today?

---

# Current Sprint

## Goal

Build Dashboard v1 using mock data.

### Current Tasks

- [ ] Understand existing codebase
- [ ] Learn React components
- [ ] Understand App Router
- [ ] Design homepage layout
- [ ] Build reusable MarketCard component
- [ ] Create mock market data
- [ ] Build dashboard sections
- [ ] Add economic calendar
- [ ] Add headline section

---

# Future Ideas

- Yield curve monitor
- Cross-market positioning tracker
- Correlation heatmaps
- Options/implied volatility tools
- AI-generated morning briefing
- Macro note generation
- Portfolio simulator integration
- Trade idea notebook

---

# Personal Learning Log

As my macro knowledge improves, Atlas should evolve alongside it.

Examples:

2026:
- Learn rates
- Build yield curve module

2027:
- Learn FX
- Build carry dashboard

2028:
- Learn positioning analysis
- Build positioning monitor

The goal is not to "finish" Atlas.

The goal is for Atlas to continuously grow alongside my career.