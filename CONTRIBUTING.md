# Contributing

## Development principles

- Keep all existing API shapes and behavior stable (`doGet`, `doPost`, and `action` routing).
- Avoid changes that add additional Spreadsheet calls or loops (performance sensitive).
- Prefer small, reviewable PRs with a clear description and test plan.

## Local checks (optional)

If you use Node tooling:

```bash
npm install
npm run lint
```

