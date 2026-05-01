import { test } from "./BaseTest";
import { severity, tags } from "allure-js-commons";
import { TestData } from "../data/TestData";
import { Messages } from "../data/Messages";

test.describe("TC-07 | SQL injection attempt — error message is displayed", () => {

  test("Should show error and not break when SQL injection is entered", async ({ loginSteps }) => {
    await severity("critical");
    await tags("security", "negative");

    await test.step("Attempt to login with SQL injection strings", async () => {
      await loginSteps.login(TestData.INVALID.sqlInjection.username, TestData.INVALID.sqlInjection.password);
    });
    
    await test.step("Verify error message is visible and no crash occurs", async () => {
      await loginSteps.verifyErrorMessageIsVisible(Messages.INVALID_USERNAME);
    });
  });
});

/*
 * TC-07 — SQL injection
 * Enters a classic SQL injection string in both fields and verifies
 * the app rejects it safely without crashing or granting access.
 */