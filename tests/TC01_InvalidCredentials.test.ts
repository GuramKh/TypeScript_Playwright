import { test } from "./BaseTest";
import { description, severity, tags } from "allure-js-commons";
import { TestData } from "../data/TestData";
import { Messages } from "../data/Messages";

test.describe("TC-01 | Invalid credentials — error message is displayed", () => {

  test("Should show error when both username and password are wrong", async ({ loginSteps }) => {
    await description("Enter incorrect username and password; verify the error flash message appears.");
    await severity("critical");
    await tags("negative", "authentication");

    await test.step("Enter invalid username", async () => {
      await loginSteps.enterUsername(TestData.INVALID.wrongBoth.username);
    });

    await test.step("Enter invalid password", async () => {
      await loginSteps.enterPassword(TestData.INVALID.wrongBoth.password);
    });

    await test.step("Click the Login button", async () => {
      await loginSteps.clickLoginButton();
    });
    
    await test.step("Verify error message is visible", async () => {
      await loginSteps.verifyErrorMessageIsVisible(Messages.INVALID_USERNAME);
    });
  });
});

/*
 * TC-01 — Invalid credentials
 * Enters a completely wrong username and password and verifies
 * that the red error flash message appears on screen.
 */