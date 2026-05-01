import { test } from "./BaseTest";
import { severity, tags } from "allure-js-commons";
import { TestData } from "../data/TestData";
import { Messages } from "../data/Messages";

test.describe("TC-03 | Wrong password only — error message is displayed", () => {

  test("Should show error when only the password is wrong", async ({ loginSteps }) => {
    await severity("normal");
    await tags("negative");

    await test.step("Login with wrong password", async () => {
      await loginSteps.login(TestData.INVALID.wrongPassword.username, TestData.INVALID.wrongPassword.password);
    });
    
    await test.step("Verify error message", async () => {
      await loginSteps.verifyErrorMessageIsVisible(Messages.INVALID_PASSWORD);
    });
  });
});

/*
 * TC-03 — Wrong password only
 * Uses the correct username but a wrong password and checks
 * that the password-specific error message is shown.
 */