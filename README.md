# Help Center Playwright Automation

This project iss a BDD test automation framework for the Help Center application,
built with Cucumber, Playwright, TypeScript, and the Page Object Model.

It provides:

- Playwright for browser automation
- Cucumber for BDD
- TypeScript
- Page Object Model organized by application area
- English and Spanish feature coverage
- Environment configuration through `src/config/uat1.json`
- Cucumber HTML/JSON reporting
- Timestamped HTML dashboard reports (`cucumber-playwright-report-${localTimeStamp}.html`)
- Screenshot attachment on failure
- Multi-page and multi-agent test support through the custom Cucumber World
- ESLint code quality checks (`console.log` is allowed)
- GitHub Actions CI/CD pipeline with 3 sequential browser jobs

## Folder structure

```text
help-center-playwright-automation/
├── cucumber.js
├── package.json
├── tsconfig.json
├── README.md
├── reports/
│   └── dashboard/
└── src/
  ├── config/
  │   └── uat1.json
  ├── features/
  │   ├── English/
  │   ├── Spanish/
  │   └── build-test.feature
  ├── pages/
  │   ├── avengers-hub/
  │   ├── swift-payments/
  │   └── base-page.ts
  ├── step-definitions/
  │   ├── avengers-hub/
  │   └── swift-payments/
  └── support/
    ├── generate-report-latest.ts
    ├── hooks.ts
    └── world.ts
```

## Install

```bash
npm ci
npx playwright install
```

## Run tests

```bash
npm test
```

The test command runs `src/support/generate-report-latest.ts`, which starts
Cucumber and forwards additional command-line options. Filter by tags or run
scenarios in parallel when needed:

```bash
npm run test -- --tags "@currentDatePolicy"
npm run test -- --tags "@smoke" --parallel 3
npm run test -- --tags "@build"
npm run test -- --tags "@Regression"
```

The default environment is `uat1`, and the supported browser values are
`chromium`, `firefox`, and `webkit`:

```bash
cross-env ENV=uat1 BROWSER=firefox HEADLESS=true npm test
```

Run headed or debug tests:

```bash
npm run test:headed
npm run test:debug
```

Set `LEAVE_BROWSER_OPEN=true` when browser inspection is required after a run.

## Reporting

Every run generates a timestamped HTML dashboard under `reports/dashboard/`
named `cucumber-playwright-report-${localTimeStamp}.html` (e.g.
`cucumber-playwright-report-2026-08-29-15-30-45.html`, using your local time),
plus a stable `cucumber-playwright-report-latest.html` copy. To regenerate the
dashboard from the last run without re-running tests:

```bash
npm run report:latest
```

## Linting

ESLint (flat config, `eslint.config.mjs`) with TypeScript support:

```bash
npm run lint       # check for issues
npm run lint:fix   # auto-fix where possible
```

`console.log` is allowed (`no-console` is disabled) since step definitions and
reporting rely on console output.

## CI/CD (GitHub Actions)

`.github/workflows/automation.yml` runs on a daily schedule at 6:00 PM Central
Time and can also be started manually with GitHub Actions workflow dispatch.
The regression suite runs in three independent jobs, in this order:

1. **Chromium** — `HEADLESS=true`
2. **Firefox** — `HEADLESS=true`, `BROWSER=firefox`
3. **MS Edge job** — `HEADLESS=true`, `BROWSER=edge`

Each browser job waits for the previous job to finish, but the next job still
runs when the previous job fails. The workflow is reported as failed if any
browser job fails. Each job runs `npm run test -- --tags "@Regression"`.
The hook currently supports only `chromium`, `firefox`, and `webkit`; because
the MS Edge job sets `BROWSER=edge`, it currently falls back to Chromium.
Each job uploads its dashboard report as a separate artifact: `test-report`,
`test-report-firefox`, or `test-report-msedge`.

## Add a new feature

Add the feature under the appropriate language folder and keep its step
definitions in the matching application-area directory. For example:

```text
src/features/English/new-flow.feature
src/step-definitions/swift-payments/new-flow.steps.ts
```

Keep page objects under `src/pages/avengers-hub/` or
`src/pages/swift-payments/`, depending on the feature area.

## Notes

Update the URLs and test users in `src/config/uat1.json` when changing the test
environment. The current configuration contains the Swift Payments and
Avengers Hub application areas.
