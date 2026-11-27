# Playwright Authentication E2E Framework

JavaScript end-to-end tests for the authentication journeys on [Automation Exercise](https://automationexercise.com), built for the Penny AI QA assessment. The suite covers account registration, login, logout, session behavior, and negative validation scenarios through real browser interactions.

## What’s included

- Page Object Model for authentication, signup, account-created, and home pages.
- Positive and negative signup and login coverage, logout, registration lifecycle, and session checks.
- Generated signup data and environment-based credentials for the shared login account.
- Desktop Chromium, Firefox, and WebKit projects, plus selected Pixel 7 mobile-browser emulation tests.
- Test tags for priority, test type, and target platform.
- Playwright HTML, Allure, and JUnit reports; failure screenshots, videos, traces, and browser diagnostics.
- GitHub Actions workflows for pull-request smoke runs, main-branch regression, and manual test scopes.

## Quick start

Requirements: Node.js and npm. From the project root:

```powershell
npm ci
npx.cmd playwright install chromium firefox webkit
```

Copy `.env.example` to `.env` and set `TEST_USER_EMAIL`, `TEST_USER_PASSWORD`, and `TEST_USER_NAME` for a dedicated account on the test site. `BASE_URL` defaults to `https://automationexercise.com` and can be overridden in `.env` or the CI environment. Keep `.env` out of version control.

## Run tests

```powershell
# All configured projects: desktop Chromium, Firefox, WebKit, and mobile Chromium
npm.cmd test

# One desktop browser
npm.cmd run test:chromium
npm.cmd run test:firefox
npm.cmd run test:webkit

# Selected mobile journeys on Pixel 7 emulation
npm.cmd run test:mobile
npm.cmd run test:mobile:headed

# Filter by test tag
npm.cmd run test:smoke
npm.cmd run test:critical
npm.cmd run test:regression
```

Tests that register users create persistent accounts on the public site. The mobile project runs only the five selected `@mobile` journeys; mobile coverage uses browser emulation on the desktop host, not a physical phone or native app. The public site may return queue-full or 503 responses, which can prevent a test from reaching its scenario.

## Reports and failure evidence

The standard run writes the Playwright HTML report to `playwright-report/` and test artifacts, including JUnit XML, to `test-results/`. Open the HTML report with:

```powershell
npm.cmd run test:report
```

Allure raw results are written to `allure-results/`. Generate and open an Allure report after a run:

```powershell
npm.cmd run allure:generate
npm.cmd run allure:open
```

On failure, Playwright retains screenshots, video, and trace; the shared fixture attaches browser console and page errors, failed requests, HTTP error responses, final URL, and test status. GitHub Actions uploads reports and evidence as downloadable workflow artifacts.

An intentional failure-evidence demonstration is kept outside the regular test suite. Run it separately with `npm.cmd run test:demo`; the expected outcome is a failed demo test with diagnostic evidence. View its report with `npm.cmd run test:demo:report`.

## GitHub Actions and configuration

GitHub Actions is the only CI provider configured. Set repository secrets `TEST_USER_EMAIL`, `TEST_USER_PASSWORD`, and `TEST_USER_NAME` for CI. Pull requests run smoke tests on desktop Chromium; pushes to `main` or `master` run desktop regression on Chromium, Firefox, and WebKit; manual workflow runs offer smoke, critical, regression, mobile, or all-project scopes. The workflow uses zero retries and runs browser regression jobs sequentially to preserve the first failure signal and limit load on the public site. Jenkins and Azure pipelines are not configured.

Only the public Automation Exercise target is configured by default. `BASE_URL` allows a different HTTP(S) target when one is supplied; this project does not define separate QC, UAT, or production environments.

## Project layout

```mermaid
flowchart LR
  Spec[Playwright specs] --> Fixture[Shared fixture and diagnostics]
  Spec --> Pages[Page objects]
  Spec --> Data[Test data utilities]
  Pages --> App[Automation Exercise]
  Config[Playwright and environment config] --> Spec
```

```text
config/                 Environment configuration
docs/                   Test plan and scenario catalog
pages/                  Page Object Model classes
tests/auth/             Signup, login, logout, and lifecycle scenarios
tests/session/          Session behavior scenarios
tests/fixtures/         Shared Playwright fixture and diagnostics
utils/                  Test data generation
.github/workflows/      GitHub Actions workflow
playwright.config.js    Browser projects, reporters, and run settings
```

## Further documentation

- [Test plan](docs/test-plan.md) — scope, browser matrix, execution strategy, data, reporting, and risks.
- [Test cases](docs/test-cases.md) — scenario IDs, priorities, expected results, tags, and automation references.
- [GitHub Actions workflow](.github/workflows/playwright.yml) — CI triggers, browser jobs, manual scopes, and artifact upload.
