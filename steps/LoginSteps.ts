import { Page, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

export class LoginSteps {
  private readonly page: LoginPage;

  constructor(page: Page) {
    this.page = new LoginPage(page);
  }

  async enterUsername(username: string): Promise<void> {
    await this.page.usernameInput.fill(username);
    await this.page.passwordInput.blur();
  }

  async enterPassword(password: string): Promise<void> {
    await this.page.passwordInput.fill(password);
    await this.page.passwordInput.blur();
  }

  async clickLoginButton(): Promise<void> {
    
    await this.page.loginButton.click();
  }

  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  async clickLogoutButton(): Promise<void> {
    await this.page.logoutButton.click();
  }

  async verifyErrorMessageIsVisible(expectedText: string): Promise<void> {
    await expect(this.page.errorMessage).toBeVisible();
    await expect(this.page.errorMessage).toContainText(expectedText);
  }

  async verifySuccessMessageIsVisible(expectedText: string): Promise<void> {
    await expect(this.page.successMessage).toBeVisible();
    await expect(this.page.successMessage).toContainText(expectedText);
  }

  async verifyErrorMessageIsNotVisible(): Promise<void> {
    await expect(this.page.errorMessage).not.toBeVisible();
  }

  async verifyPageHeading(expectedText: string): Promise<void> {
    await expect(this.page.pageHeading).toContainText(expectedText);
  }

  async verifyLogoutButtonIsVisible(): Promise<void> {
    await expect(this.page.logoutButton).toBeVisible();
  }

  async verifyUsernameFieldIsEmpty(): Promise<void> {
    await expect(this.page.usernameInput).toHaveValue("");
  }

  async verifyPasswordFieldIsEmpty(): Promise<void> {
    await expect(this.page.passwordInput).toHaveValue("");
  }
}
