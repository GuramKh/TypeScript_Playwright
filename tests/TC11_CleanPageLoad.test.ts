import { test } from "./BaseTest";
import { severity, tags } from "allure-js-commons";

test.describe("TC-11 | No error message on fresh page load", () => {

  test("Should not show any error message when the page first loads", async ({ loginSteps }) => {
    await severity("minor");
    await tags("positive", "ui");

    await test.step("Verify no error message is visible on initial page load", async () => {
    await loginSteps.verifyErrorMessageIsNotVisible();
    });
  });
});

/*
 * TC-11 — Clean page load
 * Opens the login page fresh and verifies no error message is shown,
 * ruling out stale flash messages carried over from a previous session.
 */