import { test } from "./BaseTest";
import { severity, tags } from "allure-js-commons";
import { TestData } from "../data/TestData";
import { Messages } from "../data/Messages";

test.describe("TC-04 | Empty username — error message is displayed", () => {

  test("Should show error when username field is left empty", async ({ loginSteps }) => {
    await severity("normal");
    await tags("negative", "boundary");

    await test.step("Attempt to login with empty username and valid password", async () => {
      await loginSteps.login(TestData.INVALID.emptyUsername.username, TestData.INVALID.emptyUsername.password);
    });

    await test.step("Verify error message is visible", async () => {
      await loginSteps.verifyErrorMessageIsVisible(Messages.INVALID_USERNAME);
    });
  });
});

/*
 * TC-04 — Empty username
 * Submits the form with the username field blank and a valid password,
 * verifying the app does not allow login without a username.
 */