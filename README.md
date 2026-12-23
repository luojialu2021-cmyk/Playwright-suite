# Data-driven Playwright tests

UI tests for a demo project board, written in TypeScript. All scenarios live in
`data/test-cases.json`; a single test body runs once per entry.

## Run

```bash
npm install
npx playwright install chromium
npm test
```

| Command | Purpose |
| --- | --- |
| `npm run test:headed` | Run with a visible browser |
| `npm run report` | Open the last HTML report |
| `npm run typecheck` | Type-check the project |

## Structure

- `data/test-cases.json`: test scenarios
- `pages/login-page.ts`: login
- `pages/board-page.ts`: project navigation and column, card and tag locators
- `tests/board.spec.ts`: the data-driven test

## Add a test case

Append an entry to `data/test-cases.json`; no code changes are needed. List tags in
the order they appear on the card.

```json
{
  "id": "TC7",
  "project": "Web Application",
  "task": "API integration",
  "column": "Review",
  "tags": ["Feature", "High Priority"]
}
```

`BASE_URL`, `DEMO_USERNAME` and `DEMO_PASSWORD` environment variables override the defaults.
