import { Locator, Page } from "playwright/test";
import { BasePage } from "../base-page";
import { expect } from '../../support/hooks';

export class LoginPage extends BasePage {

  protected usernameInput: Locator = this.page.getByTestId('login-username');
  protected passwordInput: Locator = this.page.getByTestId('login-password');
  protected signinButton: Locator = this.page.getByRole('button', { name: 'Sign in' });
  protected welcomeText: Locator = this.page.getByRole('heading', { name: 'Welcome back,' });
  protected loggedInUserName: Locator = this.page.getByTestId('user-name');
  protected logoutButton: Locator = this.page.getByTestId("logout");
  
  constructor(page: Page) {
    super(page);
  }

  async loginToSwiftPayments(username: string, password: string, baseUrl: string) {
    console.log(`Logging in with url: ${baseUrl}, username: ${username}`);
    await this.page.goto(baseUrl, { waitUntil: "networkidle" });
    await expect(this.page).toHaveTitle('Help Center Hub');
    console.log(`Filling username and password...`);
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    console.log(`Clicking on login button...`);
    await this.signinButton.click();
    console.log(`Waiting for the page to load...`);
    await expect(this.welcomeText, 'Welcome text is not visible').toBeVisible();
    console.log(`Login successful for user: ${username}`); 
    return await this.loggedInUserName.innerText();
  }

  async logout () {
    console.log(`Logging out from Swift Payments...`);
    await this.safeClick(this.logoutButton);
    await expect(this.signinButton).toBeVisible();
    console.log(`Logout successful...`);
  }
}