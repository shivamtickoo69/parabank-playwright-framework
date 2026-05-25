/**
 * Page Object Model: Account Overview Page
 * URL: https://parabank.parasoft.com/parabank/overview.htm
 *
 * Covers:
 *  - Welcome message
 *  - Account table (account number + balance)
 *  - Total available balance
 *  - Logging / printing balance details
 */
class AccountOverviewPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.welcomeHeader    = page.locator('#leftPanel .smallText');
    this.accountTable     = page.locator('#accountTable');
    this.accountRows      = page.locator('#accountTable tbody tr');
    this.totalBalance     = page.locator('#accountTable tr:last-child td:nth-child(2) b');
    this.pageTitle        = page.locator('#rightPanel h1').first();
    this.logoutLink       = page.locator('a[href*="logout"]');
  }

  async waitForPageLoad() {
    // Wait for the accounts table to be populated
    await this.page.waitForFunction(() => {
      const table = document.querySelector('#accountTable');
      return table && table.querySelectorAll('tbody tr').length > 0;
    }, { timeout: 15000 });
  }

  async isOnAccountOverviewPage() {
  try {
    // Wait for the URL to contain 'overview' — most reliable signal
    await this.page.waitForURL('**/overview.htm**', { timeout: 15000 });
    return true;
  } catch {
    // Fallback: check if account table exists on page
    try {
      await this.accountTable.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}

  async getWelcomeMessage() {
    try {
      return (await this.welcomeHeader.textContent())?.trim() ?? '';
    } catch {
      return '';
    }
  }

  /**
   * Returns all individual account balances as an array of objects.
   * @returns {Promise<Array<{accountId: string, balance: string}>>}
   */
  async getAllAccountBalances() {
    await this.waitForPageLoad();
    const rows = await this.accountRows.all();
    const balances = [];

    for (const row of rows) {
      const cells = await row.locator('td').all();
      if (cells.length >= 2) {
        const accountId = (await cells[0].textContent())?.trim() ?? '';
        const balance   = (await cells[1].textContent())?.trim() ?? '';
        balances.push({ accountId, balance });
      }
    }
    return balances;
  }

  /**
   * Returns the total available balance shown in the table footer.
   * @returns {Promise<string>}
   */
  async getTotalBalance() {
    await this.waitForPageLoad();
    return (await this.totalBalance.textContent())?.trim() ?? '$0.00';
  }

  /**
   * Logs all account balances to the console in a formatted way.
   */
  async logAllBalances() {
    const accounts = await this.getAllAccountBalances();
    const total    = await this.getTotalBalance();

    console.log('\n========================================');
    console.log('       PARABANK - ACCOUNT BALANCES      ');
    console.log('========================================');

    if (accounts.length === 0) {
      console.log('  No accounts found.');
    } else {
      accounts.forEach(({ accountId, balance }, i) => {
        console.log(`  Account ${i + 1}: ID ${accountId}  |  Balance: ${balance}`);
      });
    }

    console.log('----------------------------------------');
    console.log(`  TOTAL BALANCE: ${total}`);
    console.log('========================================\n');

    return { accounts, total };
  }
}

module.exports = AccountOverviewPage;
