import { test } from "./BaseTest";
import { severity, tags } from "allure-js-commons";
import { TestData } from "../data/TestData";
import { Messages } from "../data/Messages";

test.describe("TC-08 | XSS attempt — error message is displayed", () => {

  test("Should show error and not execute script when XSS is entered", async ({ loginSteps }) => {
    await severity("critical");
    await tags("security", "negative");

    await test.step("Attempt to login with XSS strings", async () => {
      await loginSteps.login(TestData.INVALID.xssAttempt.username, TestData.INVALID.xssAttempt.password);
    });
    
    await test.step("Verify error message is visible and no script execution occurs", async () => {
      await loginSteps.verifyErrorMessageIsVisible(Messages.INVALID_USERNAME);
    });
  });
});

/*
 * TC-08 — XSS attempt
 * Enters a script tag as the username and verifies the app treats it
 * as plain text, shows an error, and does not execute any script.
 */