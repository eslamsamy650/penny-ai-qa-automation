# Authentication E2E Test Plan

**Project:** Penny AI QA technical assessment  
**Application under test:** [Automation Exercise](https://automationexercise.com)  
**Framework:** Playwright with JavaScript  
**Primary test IDs:** SU, LI, LO, AUTH, SE

## Purpose

Define the scope, environments, execution strategy, test data, and reporting approach for the authentication end-to-end suite. The detailed scenarios and links to their Playwright implementations are in [test-cases.md](test-cases.md).

## Scope

### In scope

- New account registration and registration lifecycle.
- Duplicate email, invalid email, and required-field validation.
- Successful and unsuccessful login, including browser validation and password masking.
- Logout and public-page access after logout.
- Session behavior after browser Back and refresh.
- Mobile-browser smoke coverage for selected journeys.

### Out of scope

- Email delivery, email verification, password recovery, and account deletion.
- API or backend security testing.
- Production customer accounts or destructive production tests.

## Test environments

The assessment currently targets one public application. `BASE_URL` can override the default `https://automationexercise.com` for local or CI runs. Separate QC, UAT, and production URLs are not configured because the application does not provide those environments in this project.

The dedicated login account's email, password, and expected username are supplied locally through `.env` or through GitHub Actions secrets. Credentials must not be committed.

## Browser and device coverage

| Project | Browser/device profile | Selected coverage |
| --- | --- | --- |
| `chromium` | Desktop Chrome | Full desktop suite |
| `firefox` | Desktop Firefox | Full desktop suite |
| `webkit` | Desktop Safari engine | Full desktop suite |
| `mobile-chrome` | Chromium with Pixel 7 emulation | Five tests tagged `@mobile` |

The mobile project emulates a mobile browser; it is not a physical Android device or a native mobile app.

## Execution strategy

| Trigger or command | Scope | Projects |
| --- | --- | --- |
| Pull request | `@smoke` | Desktop Chromium |
| Push to `main` or `master` | `@regression` | Chromium, Firefox, WebKit, one job at a time |
| GitHub Actions manual run: smoke | `@smoke` | Desktop Chromium |
| GitHub Actions manual run: critical | `@critical` | Desktop Chromium |
| GitHub Actions manual run: regression | `@regression` | Chromium, Firefox, WebKit |
| GitHub Actions manual run: mobile | `@mobile` | Mobile Chromium |
| GitHub Actions manual run: all | All configured tests | All projects |

The automatic nightly schedule is deferred. The public site has returned queue-full and HTTP 503 responses, and signup scenarios create persistent accounts.

CI uses one Playwright worker and zero retries to limit load and preserve the first failure signal. Browser matrix jobs run sequentially to avoid putting additional pressure on the public site. These settings do not prevent failures caused by the external site's availability.

## Entry and exit criteria

| Stage | Entry criteria | Exit criteria |
| --- | --- | --- |
| Smoke | Target site is reachable, required browser is installed, and shared account values are configured. | Each selected smoke scenario has a recorded result; failures are investigated and separated from environment blocks using available evidence. |
| Regression | Target site is reachable, required browser projects are installed, and shared account values are configured. | Each applicable regression scenario has a recorded result; failures and environment-blocked runs are documented. |

If the public site shows a queue-full page or returns an availability error, retain the report evidence and classify the run as blocked or inconclusive where supported by evidence. This does not turn the test into a pass.

## Latest full-suite execution

**Run date:** 2026-11-27  
**Command:** `npx.cmd playwright test` across all configured projects  
**Result:** 73 passed, 7 failed out of 80 tests. The JUnit report categorized these as 4 failures and 3 errors.

| Project | Result | Tests not passed |
| --- | --- | --- |
| Chromium | 24/25 passed | SU-12 — queue-full page appeared before signup fields loaded. |
| Firefox | 22/25 passed | SU-01 — queue-full page; SU-02 — Cloudflare HTTP 520 page; LO-05 — Home navigation timed out while waiting for page load. |
| WebKit | 23/25 passed | LO-01 — queue-full page; AUTH-01 — queue-full page during logout. |
| Mobile Chromium (Pixel 7 emulation) | 4/5 passed | SU-01 — queue-full page appeared before the authenticated Home assertion. |

The queue-full and Cloudflare responses prevented those tests from reaching or completing the behavior under test; they are environment-blocked observations, not evidence of browser incompatibility. Firefox LO-05 timed out during Home navigation while the page snapshot showed partial page content, so its cause remains inconclusive. No application defect is confirmed by this run. The revised SE-01 passed in Chromium, Firefox, WebKit, and mobile Chromium.

For this run, `TEST_USER_NAME` was supplied to the process as `test test 5665` because it was absent from the local `.env`. Add that variable to the local `.env` for future runs; the GitHub Actions workflow expects it as a repository secret. The Playwright browser binaries were installed in the project-local cache because this execution environment assigns a different temporary browser-cache path to each command.

## Test data

- Signup tests use generated unique email addresses and profile data from `utils/test-data.js`.
- Login, logout, and session tests use the dedicated account configured through `TEST_USER_EMAIL`, `TEST_USER_PASSWORD`, and `TEST_USER_NAME`.
- Registration tests can create persistent accounts on the public application; avoid unnecessary repeated full-suite runs.
- The shared account is not used for parallel session-mutating tests; Playwright is configured with one worker.

## Reports and failure evidence

The framework produces:

- Playwright HTML report.
- Allure report and raw Allure results.
- JUnit XML at `test-results/junit.xml`.
- Failure screenshots, videos, traces, and browser diagnostics when generated.

GitHub Actions uploads the reports and evidence as workflow artifacts. Generated reports are ignored by Git.

## Result interpretation and risks

The shared fixture adds a queue-full marker to failure diagnostics when the external queue page is visible. The runner can report a test as failed even when it did not reach the application behavior under test. A queue-full page, Cloudflare 520 response, or HTTP 503 is an environment blockage; it is not by itself proof of an application defect or browser incompatibility. Record such a result as blocked or inconclusive in execution notes and retain its report evidence. See [the latest full-suite execution](#latest-full-suite-execution) for the 2026-11-27 run results.

## Maintenance

- Keep test IDs stable and use the same IDs in test titles and [test-cases.md](test-cases.md).
- Update documented expected behavior when observed application behavior or requirements change.
- Mark unverified assumptions as assumptions; do not present them as confirmed behavior.
- Review the project filters and test tags whenever scenarios are added or moved between desktop and mobile coverage.
