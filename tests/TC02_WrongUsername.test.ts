import { test } from "./BaseTest";
import { severity, tags } from "allure-js-commons";
import { TestData } from "../data/TestData";
import { Messages } from "../data/Messages";

test.describe("TC-02 | Wrong username only — error message is displayed", () => {

  test("Should show error when only the username is wrong", async ({ loginSteps }) => {
    await severity("normal");
    await tags("negative");

    await test.step("Login with wrong username", async () => {
      await loginSteps.login(TestData.INVALID.wrongUsername.username, TestData.INVALID.wrongUsername.password);
    });
    
    await test.step("Verify error message", async () => {
      await loginSteps.verifyErrorMessageIsVisible(Messages.INVALID_USERNAME);
    });
  });
});

/*
 * TC-02 — Wrong username only
 * Uses a valid password but an incorrect username and checks
 * that the username-specific error message is shown.
 */