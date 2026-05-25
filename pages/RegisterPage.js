/**
 * Page Object Model: Register Page
 * URL: https://parabank.parasoft.com/parabank/register.htm
 *
 * Covers:
 *  - All registration form fields
 *  - Submit button
 *  - Success / error message after submission
 */
class RegisterPage {
  constructor(page) {
    this.page = page;

    // Personal information fields
    this.firstNameInput       = page.locator('#customer\\.firstName');
    this.lastNameInput        = page.locator('#customer\\.lastName');
    this.addressInput         = page.locator('#customer\\.address\\.street');
    this.cityInput            = page.locator('#customer\\.address\\.city');
    this.stateInput           = page.locator('#customer\\.address\\.state');
    this.zipCodeInput         = page.locator('#customer\\.address\\.zipCode');
    this.phoneInput           = page.locator('#customer\\.phoneNumber');
    this.ssnInput             = page.locator('#customer\\.ssn');

    // Credential fields
    this.usernameInput        = page.locator('#customer\\.username');
    this.passwordInput        = page.locator('#customer\\.password');
    this.confirmPasswordInput = page.locator('#repeatedPassword');

    // Actions
    this.registerButton       = page.locator('input[value="Register"]');

    // Results
    this.successHeading       = page.locator('#rightPanel h1');
    this.successMessage       = page.locator('#rightPanel p');
    this.usernameError        = page.locator('#customer\\.username\\.errors');
    this.firstNameError       = page.locator('#customer\\.firstName\\.errors');
    this.lastNameError        = page.locator('#customer\\.lastName\\.errors');
  }

  async fillRegistrationForm(userData) {
    await this.firstNameInput.fill(userData.firstName);
    await this.lastNameInput.fill(userData.lastName);
    await this.addressInput.fill(userData.address);
    await this.cityInput.fill(userData.city);
    await this.stateInput.fill(userData.state);
    await this.zipCodeInput.fill(userData.zipCode);
    await this.phoneInput.fill(userData.phone);
    await this.ssnInput.fill(userData.ssn);
    await this.usernameInput.fill(userData.username);
    await this.passwordInput.fill(userData.password);
    await this.confirmPasswordInput.fill(userData.password);
  }

  async submitForm() {
    await this.registerButton.click();
    // Wait for page to process the submission
    await this.page.waitForLoadState('domcontentloaded');
  }

  async isRegistrationSuccessful() {
    try {
      await this.successHeading.waitFor({ timeout: 10000 });
      const headingText = await this.successHeading.textContent();
      return headingText !== null && headingText.trim().length > 0;
    } catch {
      return false;
    }
  }

  async getSuccessHeading() {
    return (await this.successHeading.textContent())?.trim() ?? '';
  }

  async getSuccessMessage() {
    return (await this.successMessage.textContent())?.trim() ?? '';
  }

  async getUsernameError() {
    try {
      await this.usernameError.waitFor({ timeout: 3000 });
      return (await this.usernameError.textContent())?.trim() ?? '';
    } catch {
      return null;
    }
  }

  async getFirstNameError() {
    try {
      await this.firstNameError.waitFor({ timeout: 3000 });
      return (await this.firstNameError.textContent())?.trim() ?? '';
    } catch {
      return null;
    }
  }

  async hasValidationErrors() {
    const errors = await this.page.locator('.error').count();
    return errors > 0;
  }
}

module.exports = RegisterPage;
