import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  // Directory where test files live
  testDir: "./tests",

  // Run tests in parallel
  fullyParallel: true,

  // Fail the build on CI if test.only is accidentally left in
  forbidOnly: !!process.env.CI,

  // Retry failed tests once on CI
  retries: process.env.CI ? 1 : 1,

  // Number of workers (parallel threads)
  workers: process.env.CI ? 1 : 3,

  // Reporter configuration — Allure + built-in list reporter
  reporter: [
    ["list"],
    [
      "allure-playwright",
      {
        detail: false,
        outputFolder: "allure-results",
        suiteTitle: false,
      },
    ],
  ],

  // Global settings applied to every test
  use: {
    // Base URL so tests can use relative paths like page.goto('/')
    baseURL: "https://the-internet.herokuapp.com",

    // Capture screenshot on failure
    screenshot: "only-on-failure",

    // Record video on first retry
    video: "on-first-retry",

    // Attach trace on first retry (viewable in Playwright trace viewer)
    trace: "on-first-retry",

    // Viewport size
    viewport: { width: 1280, height: 720 },

    // Max time for each action (click, fill, etc.)
    actionTimeout: 20_000,

    // Max time to wait for navigation
    navigationTimeout: 30_000,
  },

  // Global test timeout
  timeout: 60_000,

  // Expect assertion timeout
  expect: {
    timeout: 10_000,
  },

  // Browser projects — we run on Chromium, Firefox, and WebKit
  projects: [
    {
      name: "chromium",
      use: { 
        ...devices["Desktop Chrome"],
        launchOptions: {
          args: [
            "--disable-save-password-bubble",
            "--disable-features=PasswordManagerOnboarding",
          ],
        },
      },
    },
    {
      name: "firefox",
      use: { 
        ...devices["Desktop Firefox"],
        launchOptions: {
          firefoxUserPrefs: {
            "signon.rememberSignons": false,
            "signon.autofillForms": false,
            "signon.generation.enabled": false,
            "signon.passwordEditCapture.enabled": false,
          },
        },
      },
    },
    {
      name: "webkit",
      use: { 
        ...devices["Desktop Safari"],
        launchOptions: {
          args: [
            "--disable-save-password-bubble",
          ],
        },
      },
    },
  ],

  // Output folder for test artifacts (screenshots, videos, traces)
  outputDir: "test-results",
});
