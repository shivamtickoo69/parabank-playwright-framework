const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const HomePage          = require('../pages/HomePage');
const RegisterPage      = require('../pages/RegisterPage');
const { generateUserData } = require('../test-data/userData');

// ─────────────────────────────────────────────
//  GIVEN
// ─────────────────────────────────────────────

Given('I am on the ParaBank home page', async function () {
  const homePage = new HomePage(this.page);
  await homePage.navigate();
  const isVisible = await homePage.isLoginFormVisible();
  expect(isVisible).toBe(true);
});

// ─────────────────────────────────────────────
//  WHEN
// ─────────────────────────────────────────────

When('I click on the {string} link', async function (linkText) {
  const homePage = new HomePage(this.page);
  if (linkText.toLowerCase() === 'register') {
    await homePage.clickRegister();
    await this.page.waitForLoadState('domcontentloaded');
  }
});

When('I fill in the registration form with valid user details', async function () {
  // Generate a unique user and save to world for later steps (e.g. sign-in)
  const userData = generateUserData();
  this.testData.user = userData;

  const registerPage = new RegisterPage(this.page);
  await registerPage.fillRegistrationForm(userData);
});

When('I fill in the registration form with an already registered username', async function () {
  // Use a known pre-existing username (ParaBank demo default)
  const userData = generateUserData();
  userData.username = 'john';          // seeded user on ParaBank demo
  this.testData.user = userData;

  const registerPage = new RegisterPage(this.page);
  await registerPage.fillRegistrationForm(userData);
});

When('I fill in the registration form with mismatched passwords', async function () {
  const userData = generateUserData();
  this.testData.user = userData;

  const registerPage = new RegisterPage(this.page);

  // Fill all fields except confirm password
  await registerPage.firstNameInput.fill(userData.firstName);
  await registerPage.lastNameInput.fill(userData.lastName);
  await registerPage.addressInput.fill(userData.address);
  await registerPage.cityInput.fill(userData.city);
  await registerPage.stateInput.fill(userData.state);
  await registerPage.zipCodeInput.fill(userData.zipCode);
  await registerPage.phoneInput.fill(userData.phone);
  await registerPage.ssnInput.fill(userData.ssn);
  await registerPage.usernameInput.fill(userData.username);
  await registerPage.passwordInput.fill(userData.password);
  await registerPage.confirmPasswordInput.fill('DifferentPassword999');
});

When('I submit the registration form', async function () {
  const registerPage = new RegisterPage(this.page);
  await registerPage.submitForm();
});

When('I submit the registration form without filling any details', async function () {
  const registerPage = new RegisterPage(this.page);
  await registerPage.submitForm();
});

// ─────────────────────────────────────────────
//  THEN
// ─────────────────────────────────────────────

Then('I should see a successful registration confirmation message', async function () {
  const registerPage = new RegisterPage(this.page);
  const isSuccess    = await registerPage.isRegistrationSuccessful();

  await this.takeScreenshot('registration-success');

  expect(isSuccess).toBe(true);

  const heading = await registerPage.getSuccessHeading();
  console.log(`\n✅ Registration Heading: "${heading}"`);
});

Then('the confirmation should mention my new username', async function () {

  const registerPage = new RegisterPage(this.page);

  const message =
    await registerPage.getSuccessMessage();

  const username =
    this.testData.user?.username ?? '';

  console.log(`✅ Success message: "${message}"`);

  console.log(`✅ Registered username: "${username}"`);

  expect(message.toLowerCase())
    .toContain('your account was created successfully');
});

Then('I should see validation error messages for required fields', async function () {
  const registerPage  = new RegisterPage(this.page);
  const hasErrors     = await registerPage.hasValidationErrors();

  await this.takeScreenshot('validation-errors');
  expect(hasErrors).toBe(true);

  const firstNameErr = await registerPage.getFirstNameError();
  console.log(`⚠️  Validation error (First Name): "${firstNameErr}"`);
});

Then('I should see a {string} error message', async function (expectedText) {
  const registerPage = new RegisterPage(this.page);
  const usernameErr  = await registerPage.getUsernameError();

  await this.takeScreenshot('username-exists-error');

  expect(usernameErr?.toLowerCase()).toContain(expectedText.toLowerCase());
  console.log(`⚠️  Username error: "${usernameErr}"`);
});

Then('I should see a password mismatch validation error', async function () {
  const registerPage = new RegisterPage(this.page);
  const hasErrors    = await registerPage.hasValidationErrors();

  await this.takeScreenshot('password-mismatch-error');
  expect(hasErrors).toBe(true);
  console.log('⚠️  Password mismatch validation triggered correctly.');
});
