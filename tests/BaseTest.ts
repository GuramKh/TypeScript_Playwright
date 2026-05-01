import { test as base, Page } from "@playwright/test";
import { LoginSteps } from "../steps/LoginSteps";

type TestFixtures = {
  loginSteps: LoginSteps;
};

export const test = base.extend<TestFixtures>({
  loginSteps: async ({ page }, use) => {
    const loginSteps = new LoginSteps(page);
    await page.goto("/login");
    await use(loginSteps);
  },
});

export { expect } from "@playwright/test";