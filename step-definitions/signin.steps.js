const { Given, When, Then } = require('@cucumber/cucumber');
const { expect }            = require('@playwright/test');

const HomePage            = require('../pages/HomePage');
const AccountOverviewPage = require('../pages/AccountOverviewPage');
const RegisterPage        = require('../pages/RegisterPage');
const { generateUserData }  = require('../test-data/userData');

// ─────────────────────────────────────────────
//  GIVEN
// ─────────────────────────────────────────────

Given('a registered user account exists', async function () {
  const homePage     = new HomePage(this.page);
  const registerPage = new RegisterPage(this.page);
  const userData     = generateUserData();
  this.testData.user = userData;

  await homePage.navigate();
  await homePage.clickRegister();
  await this.page.waitForLoadState('domcontentloaded');
  await registerPage.fillRegistrationForm(userData);
  await registerPage.submitForm();

  const isSuccess = await registerPage.isRegistrationSuccessful();
  expect(isSuccess).toBe(true);
  console.log(`\n✅ Pre-condition: Registered user "${userData.username}" successfully.`);

  // After registration ParaBank auto-logs in — log out so we can test sign-in fresh
  await logoutIfLoggedIn(this.page);
  await homePage.navigate();
});

// ─────────────────────────────────────────────
//  WHEN
// ─────────────────────────────────────────────

When('I navigate to the ParaBank home page', async function () {
  // After registration the user is already logged in on register.htm
  // We MUST log out before navigating home so the login step works correctly
  await logoutIfLoggedIn(this.page);

  const homePage = new HomePage(this.page);
  await homePage.navigate();
  await this.page.waitForLoadState('domcontentloaded');
  console.log(`\n🏠 Home page loaded: ${this.page.url()}`);
});

When('I sign in with the registered user credentials', async function () {
  const { username, password } = this.testData.user;
  const homePage               = new HomePage(this.page);

  console.log(`\n🔐 Signing in as: "${username}"`);
  await homePage.login(username, password);
  await this.page.waitForLoadState('domcontentloaded');
  console.log(`   Redirected to: ${this.page.url()}`);
});

When('I sign in with valid credentials', async function () {
  const { username, password } = this.testData.user;
  const homePage               = new HomePage(this.page);

  console.log(`\n🔐 Signing in as: "${username}"`);
  await homePage.login(username, password);
  await this.page.waitForLoadState('domcontentloaded');
  console.log(`   Redirected to: ${this.page.url()}`);
});

When('I sign in with username {string} and password {string}', async function (username, password) {
  const homePage = new HomePage(this.page);
  await homePage.login(username, password);
  await this.page.waitForLoadState('domcontentloaded');
});

// ─────────────────────────────────────────────
//  THEN
// ─────────────────────────────────────────────

Then('I should be redirected to the Account Overview page', async function () {
  await this.page.waitForLoadState('networkidle', { timeout: 30000 });

  const currentUrl = this.page.url();
  console.log(`\n   Current URL: ${currentUrl}`);

  const overviewPage = new AccountOverviewPage(this.page);
  const isOnPage     = await overviewPage.isOnAccountOverviewPage();

  await this.takeScreenshot('account-overview');
  expect(isOnPage).toBe(true);
  console.log('✅ Successfully redirected to Account Overview page.');
});

Then('I should see the welcome message on the dashboard', async function () {
  const overviewPage = new AccountOverviewPage(this.page);
  const welcome      = await overviewPage.getWelcomeMessage();

  console.log(`✅ Welcome message: "${welcome}"`);
  expect(welcome.length).toBeGreaterThan(0);
});

Then('the account balance should be printed to the console', async function () {
  const overviewPage = new AccountOverviewPage(this.page);
  const { accounts, total } = await overviewPage.logAllBalances();

  await this.takeScreenshot('account-balances');
  expect(total).toBeTruthy();
  console.log(`\n💰 Total balance captured: ${total}`);
  console.log(`📋 Number of accounts found: ${accounts.length}`);
});

Then('I should see an error message indicating invalid credentials', async function () {
  const homePage = new HomePage(this.page);
  const error    = await homePage.getLoginError();

  await this.takeScreenshot('login-error');
  console.log(`⚠️  Login error message: "${error}"`);
  expect(error).toBeTruthy();
});

// ─────────────────────────────────────────────
//  HELPER — reusable logout utility
// ─────────────────────────────────────────────

async function logoutIfLoggedIn(page) {
  try {
    // "Log Out" link is present in the Account Services sidebar when logged in
    const logoutLink = page.locator('a[href*="logout"]');
    const isVisible  = await logoutLink.isVisible({ timeout: 3000 });

    if (isVisible) {
      console.log('   🔓 User is logged in — logging out first...');
      await logoutLink.click();
      await page.waitForLoadState('domcontentloaded');
      console.log(`   Logged out. URL: ${page.url()}`);
    }
  } catch {
    // Not logged in — nothing to do
  }
}
