import { test } from "./BaseTest";
import { severity, tags } from "allure-js-commons";
import { TestData } from "../data/TestData";
import { Messages } from "../data/Messages";

test.describe("TC-05 | Empty password — error message is displayed", () => {
  test("Should show error when password field is left empty", async ({ loginSteps }) => {
    await severity("normal");
    await tags("negative", "boundary");

    await test.step("Attempt to login with valid username and empty password", async () => {
      await loginSteps.login(TestData.INVALID.emptyPassword.username, TestData.INVALID.emptyPassword.password);
    });

    await test.step("Verify error message is visible", async () => {
      await loginSteps.verifyErrorMessageIsVisible(Messages.INVALID_PASSWORD);
    });
  });
});

/*
 * TC-05 — Empty password
 * Submits the form with a valid username but the password field blank,
 * verifying the app does not allow login without a password.
 */