/**
 * Page Object Model: Home Page
 * URL: https://parabank.parasoft.com/parabank/index.htm
 *
 * Covers:
 *  - Navigation to the site
 *  - Login form (username, password, Log In button)
 *  - Register link
 *  - Error message for invalid login
 */
class HomePage {
  constructor(page) {
    this.page = page;
    this.url = 'https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC';

    // Locators
    this.usernameInput      = page.locator('input[name="username"]');
    this.passwordInput      = page.locator('input[name="password"]');
    this.loginButton        = page.locator('input[value="Log In"]');
    this.registerLink       = page.locator('a[href*="register"]');
    this.loginError         = page.locator('#rightPanel .error');
    this.loginErrorInternal = page.locator('p.error');
  }

  async navigate() {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async clickRegister() {
    await this.registerLink.click();
  }

  async getLoginError() {
    const locator = this.loginError.or(this.loginErrorInternal);
    await locator.waitFor({ timeout: 5000 }).catch(() => null);
    return locator.textContent().catch(() => null);
  }

  async isLoginFormVisible() {
    return this.usernameInput.isVisible();
  }
}

module.exports = HomePage;
