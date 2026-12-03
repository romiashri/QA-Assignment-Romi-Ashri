# SauceDemo QA Automation

This project contains 30 end-to-end tests for [SauceDemo](https://www.saucedemo.com/), a demo storefront for practicing web testing. The suite runs in Chromium and covers five areas.

| Area | Coverage |
| --- | --- |
| Login | Standard and delayed sign-in, locked account, invalid password, and required fields |
| Products | Catalog display, name and price sorting, and product details |
| Cart | Adding and removing products, cart counts, and keeping items when continuing to shop |
| Checkout | Order completion, order totals, required customer information, and cancellation |
| Logout & Navigation | Logout, signed-out access to protected pages, browser Back after logout, and return to Products |

See [TEST_PLAN.md](TEST_PLAN.md) for individual cases, steps, expected results, and priorities.

## Prerequisites

- Git
- Node.js 22.12 or later and npm 10 or later. The project was tested with Node.js 22.12.0 and npm 10.9.0.
- Internet access to install the npm dependencies and Playwright's Chromium browser and to run the tests against SauceDemo.

## Setup and first run

1. Clone the repository and enter the project folder.

   ```sh
   git clone https://github.com/romiashri/QA-Assignment-Romi-Ashri.git
   cd QA-Assignment-Romi-Ashri
   ```

2. Install the locked dependencies, install Chromium, and create your local environment file.

   **macOS or Linux**

   ```sh
   npm ci
   npx playwright install chromium
   cp .env.example .env
   ```

   **Windows PowerShell**

   ```powershell
   npm ci
   npx playwright install chromium
   Copy-Item .env.example .env
   ```

   The example contains the SauceDemo URL and public demo credentials. Keep your local `.env` out of Git.

3. Run the full suite.

   ```sh
   npm test
   ```

## Environment variables

The values in [`.env.example`](.env.example) are ready to use with SauceDemo.

| Variable | Used for |
| --- | --- |
| `BASE_URL` | Base URL for SauceDemo |
| `STANDARD_USERNAME` | Standard demo account used by most tests |
| `LOCKED_OUT_USERNAME` | Demo account used to check the locked-account error |
| `PERFORMANCE_GLITCH_USERNAME` | Demo account used to verify that sign-in succeeds after a delayed response |
| `SAUCE_PASSWORD` | Shared password for the demo accounts |

## Run tests

Run these commands from the project folder.

| Command | Purpose |
| --- | --- |
| `npm test` | Run the full suite in headless Chromium, the default mode |
| `npm test -- --headed` | Run the full suite with Chromium visible |
| `npm test -- tests/checkout.spec.ts` | Run one spec, in this example Checkout |
| `npm test -- tests/login.spec.ts --grep "login with standard user"` | Run a single test by file and title |
| `npm test -- tests/login.spec.ts --grep "login with standard user" --headed` | Watch that single test in Chromium |
| `npm test -- --workers=4` | Run the suite with four parallel workers |
| `npm run test:smoke` | Run five `@smoke` cases, one from each required area |
| `npm run test:regression` | Run the 30 `@regression` cases, including the smoke cases |
| `npm run typecheck` | Run the strict TypeScript check |

Each test uses a fresh browser context. Playwright can run the cases in parallel and retries a failed test once.

## View the HTML report

Run `npm run report` after a test run, then open the URL printed in the terminal. Keep the terminal command running while you view the report. Select a test to see its steps, duration, and any attachments.

Playwright writes the report to `playwright-report/index.html`. It captures a screenshot and retains a video for failed attempts. The raw test artifacts are stored under `test-results/`.

## Bonus features

### GitHub Actions

The [workflow](.github/workflows/playwright.yml) runs TypeScript checks and the 30 browser tests on pull requests, pushes to `main` or `master`, and manual runs. Open the workflow run in GitHub Actions to download its `playwright-report` artifact.

### Allure reporting

1. Complete [Setup and first run](#setup-and-first-run). The `npm ci` step installs the `allure-playwright` reporter, which writes raw results to `allure-results/`.
2. Download and verify the optional Allure 3 CLI from the project folder. On first use, `npx` downloads the pinned CLI into the npm cache. [Allure setup guide](https://allurereport.org/docs/playwright/)

   ```sh
   npx --yes --package=allure@3.22.1 -- allure --version
   ```

3. Run the suite and generate the HTML dashboard in `allure-report/`.

   ```sh
   npx --yes --package=allure@3.22.1 -- allure run -- npm test
   ```

4. Open the dashboard in your browser.

   ```sh
   npx --yes --package=allure@3.22.1 -- allure open --host 127.0.0.1 ./allure-report
   ```

### Visual regression

`npm run test:visual` compares the login page with the committed Chromium baseline from macOS. On Windows, run `npm test` for the 30 functional cases. The optional visual comparison requires a separate Windows baseline, so use the [Playwright report](#view-the-html-report) to review the functional run and `npm run report:visual` to view a generated visual report.

To capture an initial baseline for another operating system or refresh a baseline after an intentional UI change, run `npm run test:visual -- --update-snapshots=all` in that environment. Review the PNG and rerun `npm run test:visual` to verify the comparison. [Playwright visual comparisons](https://playwright.dev/docs/test-snapshots)

### Custom matcher

`toHaveCartBadgeCount(2)` checks that the cart badge displays `2`. A count of zero checks that the badge is hidden. Cart and Checkout use this matcher for their badge assertions.

## Project structure

| Path | Contents |
| --- | --- |
| [`tests/`](tests/) | Five spec files with the scenarios and assertions |
| [`pages/`](pages/) | Page Object Model classes with page-specific locators and actions |
| [`fixtures/`](fixtures/) | Typed Playwright fixtures that inject page objects and a helper that reads environment variables |
| [`visual/`](visual/) | Optional login screenshot test and its macOS Chromium baseline |
| [`.github/workflows/`](.github/workflows/) | GitHub Actions workflow for the required suite |
| `playwright-report/` | Generated HTML report |
| `test-results/` | Generated run artifacts, including screenshots and retained videos from failures |
| [`playwright.config.ts`](playwright.config.ts) | Chromium, environment loading, parallel execution, retries, reporting, and failure artifacts |
| [`tsconfig.json`](tsconfig.json) | Strict TypeScript configuration |
| [`.env.example`](.env.example) | Required environment variables and public SauceDemo defaults |
| [`package.json`](package.json) and [`package-lock.json`](package-lock.json) | Project commands, development dependencies, and locked dependency versions |

## Technologies

Playwright Test runs the browser tests and provides custom fixtures, built-in assertions, and HTML reporting. TypeScript supplies type checking. Node.js and npm run project scripts and manage dependencies.
