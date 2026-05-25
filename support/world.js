const { setWorldConstructor, World } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

class ParaBankWorld extends World {
  constructor(options) {
    super(options);
    this.browser = null;
    this.context = null;
    this.page = null;
    this.testData = {};   // shared data store across steps (e.g. username/password)
  }

  async openBrowser() {
    this.browser = await chromium.launch({
  channel: 'chrome',   // ← uses your installed Google Chrome
  headless: false,     // set true once working
  args: ['--no-sandbox']
});
    this.context = await this.browser.newContext({
      viewport: { width: 1280, height: 720 }
    });
    this.page = await this.context.newPage();
  }

  async closeBrowser() {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
  }

  async takeScreenshot(name) {
    if (this.page) {
      const path = `screenshots/${name}-${Date.now()}.png`;
      await this.page.screenshot({ path, fullPage: true });
      console.log(`📸 Screenshot saved: ${path}`);
    }
  }
}

setWorldConstructor(ParaBankWorld);
