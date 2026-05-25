const { Before, After, AfterStep, Status, setDefaultTimeout } = require('@cucumber/cucumber');

// ✅ This is what actually controls step-level timeout
setDefaultTimeout(60 * 1000); // 60 seconds per step

Before(async function () {
  await this.openBrowser();
});

AfterStep(async function ({ result }) {
  if (result.status === Status.FAILED) {
    await this.takeScreenshot('FAILED');
  }
});

After(async function ({ result }) {
  if (result.status === Status.FAILED) {
    await this.takeScreenshot('after-failure');
  }
  await this.closeBrowser();
});