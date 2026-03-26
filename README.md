# SDET Assessment — Playwright JavaScript Suite

Prereqs

- Node 16+ (or compatible)
- npm

Install

```bash
npm install
npx playwright install
```

Run

Run all tests:

```bash
npm test
```

Run UI tests only:

```bash
npm run test:ui
```

Run API tests only:

```bash
npm run test:api
```

Artifacts

- `artifacts/` contains screenshots, HTML dumps, and Playwright traces on failures.

Project structure

- `tests/api` — API tests using Playwright `request`
- `tests/ui` — UI tests with Page Objects
- `schemas` — JSON schemas for contract validation
- `test-data` — parameterized test data

Decision Log: `DecisionLog.md`
