import { test } from "./BaseTest";
import { severity, tags } from "allure-js-commons";
import { TestData } from "../data/TestData";
import { Messages } from "../data/Messages";

test.describe("TC-06 | Both fields empty — error message is displayed", () => {

  test("Should show error when both fields are left empty", async ({ loginSteps }) => {
    await severity("normal");
    await tags("negative", "boundary");

    await test.step("Attempt to login with both fields empty", async () => {
      await loginSteps.login(TestData.INVALID.emptyBoth.username, TestData.INVALID.emptyBoth.password);
    });
    
    await test.step("Verify error message is visible", async () => {
      await loginSteps.verifyErrorMessageIsVisible(Messages.INVALID_USERNAME);
    });
  });
});

/*
 * TC-06 — Both fields empty
 * Clicks the login button without filling in any fields at all,
 * verifying the app blocks submission and shows an error.
 */