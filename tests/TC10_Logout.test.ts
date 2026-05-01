import { test } from "./BaseTest";
import { severity, tags } from "allure-js-commons";
import { TestData } from "../data/TestData";
import { Messages } from "../data/Messages";

test.describe("TC-10 | Valid login then logout — logout success message shown", () => {

  test("Should show logout success message after logging in and out", async ({ loginSteps }) => {
    await severity("normal");
    await tags("positive", "authentication");

    await test.step("Login with valid credentials", async () => {
      await loginSteps.login(TestData.VALID.username, TestData.VALID.password);
    });
    
    await test.step("Click the Logout button", async () => {
      await loginSteps.verifyLogoutButtonIsVisible();
      await loginSteps.clickLogoutButton();
    }); 
    await test.step("Verify logout success message is visible", async () => {
    await loginSteps.verifySuccessMessageIsVisible(Messages.LOGOUT_SUCCESS);
    });
  });
});

/*
 * TC-10 — Logout
 * Logs in with valid credentials, clicks the logout button, and verifies
 * the logout success flash message appears on the login page.
 */