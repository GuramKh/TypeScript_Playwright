import { Page, Locator } from "@playwright/test";

export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly successMessage: Locator;
  readonly pageHeading: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.usernameInput = page.locator("#username");
    this.passwordInput = page.locator("#password");
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator("#flash.error");
    this.successMessage = page.locator("#flash.success");
    this.pageHeading = page.locator("h2");
    this.logoutButton = page.locator('a[href="/logout"]');
  }
}
