# KPI Workshop App

A lightweight, collaborative workshop application that helps Product Managers define meaningful, outcome-oriented Key Performance Indicators (KPIs).

The app guides small teams from understanding a product and its customers through defining measurable KPIs, challenging their choices, and presenting their work to the wider group.

## Workshop objective

**KPI Workshop: Measuring What Matters** helps participants distinguish:

- Outcome metrics from output and activity metrics
- Customer value from vanity metrics
- Leading indicators from lagging indicators
- Useful optimization from harmful, unbalanced optimization

The goal is to facilitate learning and discussion—not simply collect numbers.

## Included workspaces

The application contains three predefined team workspaces:

| Product | Team | Focus |
| --- | --- | --- |
| Smart Home Thermostat | Team North | Comfort, energy savings, and automation |
| Food Delivery App | Team East | Reliable delivery, marketplace value, and customer satisfaction |
| Robot Vacuum Cleaner | Team West | Cleaning effectiveness, reliability, and time saved |

Each product includes its own product description, business context, target customers, problems, outcomes, and example discovery prompts.

## Participant workflow

Each workspace has four steps.

1. **Understand the product** — Review the product context, customers, problems, and intended outcomes.
2. **Explore the problem** — Record the questions the team wants to answer. Example prompts are provided as gray placeholder text.
3. **Define KPIs** — Create and maintain 3–5 KPIs. Every KPI supports:
   - KPI name
   - Objective
   - Definition
   - Calculation
   - Unit
   - Baseline
   - Target
   - Measurement frequency
   - Rationale
4. **Challenge your KPIs** — Reflect on possible vanity metrics, unintended behavior, trade-offs, and the most important KPI.

## Facilitator features

The facilitator dashboard provides a view across all teams. Facilitators can:

- Open any team workspace
- See the number of discovery answers and KPIs recorded
- Mark a team as ready to present
- Record discussion notes, including strongest KPIs, improvement opportunities, potential vanity metrics, and missing measurements
- Open each team’s presentation view

## Presentation and export

Each workspace has a presentation mode designed for sharing on a large screen. It summarizes the product, target customer, main problem, definition of success, KPIs, calculations, baselines, targets, and recorded risks.

Use **Print / Save PDF** in presentation mode to export a team’s work as a printable document or PDF.

## Data persistence

Workshop data is stored in the browser with `localStorage`. Discovery answers, KPIs, reflections, team readiness, and facilitator feedback persist when the page is refreshed.

No authentication, backend, or real-time collaboration service is required for this version. Data is intentionally structured by product workspace so a persistent backend can be added later.

> Note: Local browser data is specific to the browser and device being used. It is not shared automatically with other devices or users.

## Tech stack

- React
- Vite
- Browser `localStorage`
- CSS using a Salesforce Help-inspired visual language

## Getting started

### Prerequisites

- Node.js 18 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Open the local URL displayed by Vite, typically `http://localhost:5173`.

### Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  data.js       Product definitions, discovery prompts, KPI defaults
  main.jsx      React views and workshop interactions
  style.css     Responsive application styling
```

## Initial-version scope

This project intentionally does not include user authentication, role-based permissions, real-time multi-user editing, AI KPI recommendations, external integrations, or advanced analytics. It focuses on an excellent facilitated workshop experience.
