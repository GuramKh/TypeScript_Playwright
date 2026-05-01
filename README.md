# Playwright Login Tests

Automated login page tests built with Playwright, TypeScript, and Allure reporting.
Follows a strict 4-layer POM architecture — locators, actions, fixtures, and test cases are all separated.

---

## What is being tested

The login page at [the-internet.herokuapp.com/login](https://the-internet.herokuapp.com/login) is tested across 11 test cases:

| Test case | Description | Type |
|---|---|---|
| TC-01 | Wrong username and password | Negative |
| TC-02 | Wrong username only | Negative |
| TC-03 | Wrong password only | Negative |
| TC-04 | Empty username field | Negative |
| TC-05 | Empty password field | Negative |
| TC-06 | Both fields empty | Negative |
| TC-07 | SQL injection attempt | Security |
| TC-08 | XSS attempt in username | Security |
| TC-09 | Valid login — redirect to secure area | Positive |
| TC-10 | Valid login then logout | Positive |
| TC-11 | No error message on clean page load | Positive |

Each test runs across **Chromium, Firefox, and WebKit** — 33 total runs.

---

## Project structure

```
playwright-login-tests/
├── data/
│   ├── TestData.ts              # All test credentials
│   └── Messages.ts             # All expected message strings
├── pages/
│   └── LoginPage.ts            # Locators only
├── steps/
│   └── LoginSteps.ts           # Actions and assertions only
├── tests/
│   ├── BaseTest.ts             # Playwright fixture (wires steps into tests)
│   ├── TC01_InvalidCredentials.test.ts
│   ├── TC02_WrongUsername.test.ts
│   ├── TC03_WrongPassword.test.ts
│   ├── TC04_EmptyUsername.test.ts
│   ├── TC05_EmptyPassword.test.ts
│   ├── TC06_BothFieldsEmpty.test.ts
│   ├── TC07_SqlInjection.test.ts
│   ├── TC08_XssAttempt.test.ts
│   ├── TC09_ValidLogin.test.ts
│   ├── TC10_Logout.test.ts
│   └── TC11_CleanPageLoad.test.ts
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

---

## Requirements

Before running the tests on a freshly cloned machine, you need to install:

### 1. Node.js
Download and install the **LTS version** from [nodejs.org](https://nodejs.org).

Verify the installation:
```bash
node -v
npm -v
```
Both commands should print a version number.

### 2. Allure CLI (for viewing reports)
```bash
npm install -g allure-commandline
```

That's it. Everything else is handled automatically by the commands below.

---

## Setup after cloning

```bash
# 1. Install project dependencies (Playwright, TypeScript, Allure)
npm install

# 2. Install browser binaries (Chromium, Firefox, WebKit)
npx playwright install
```

---

## Running the tests

### Run all tests
```bash
npx playwright test
```

### Run a single test file
```bash
npx playwright test tests/TC01_InvalidCredentials.test.ts
```

### Run all tests in a real browser window
```bash
npx playwright test --headed
```

### Run on a specific browser only
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run a single file on a single browser
```bash
npx playwright test tests/TC01_InvalidCredentials.test.ts --project=chromium --headed
```

---

## Viewing the Allure report

```bash
# Step 1 — Run the tests first to generate results
npx playwright test

# Step 2 — Generate the HTML report
npx allure generate allure-results --clean -o allure-report

# Step 3 — Open the report in the browser
npx allure open allure-report
```
