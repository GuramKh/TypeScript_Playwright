import { test } from "./BaseTest";
import { severity, tags } from "allure-js-commons";
import { TestData } from "../data/TestData";
import { Messages } from "../data/Messages";

test.describe("TC-09 | Valid credentials — user is redirected to secure area", () => {

  test("Should redirect to secure area when credentials are correct", async ({ loginSteps }) => {
    await severity("blocker");
    await tags("positive", "authentication");

    await test.step("Login with valid credentials", async () => {
      await loginSteps.login(TestData.VALID.username, TestData.VALID.password);
    });
    
    await test.step("Verify secure area is reached", async () => {
      await loginSteps.verifySuccessMessageIsVisible(Messages.LOGIN_SUCCESS);
      await loginSteps.verifyLogoutButtonIsVisible();
      await loginSteps.verifyPageHeading("Secure Area");
    });
  });
});

/*
 * TC-09 — Valid login
 * Enters the correct username and password and verifies the user lands
 * on the secure area page with a success message and logout button visible.
 */