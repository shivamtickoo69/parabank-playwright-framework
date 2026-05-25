# ParaBank Automation — Playwright + Cucumber BDD + POM

End-to-end test automation for the [ParaBank](https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC) demo banking application, built as part of the **Incubyte Software Craftsperson Assessment**.

---

## 🏗️ Tech Stack

| Layer              | Tool/Library                          |
|--------------------|---------------------------------------|
| Browser Automation | [Playwright](https://playwright.dev)  |
| BDD Framework      | [Cucumber.js](https://cucumber.io)    |
| Design Pattern     | Page Object Model (POM)               |
| Language           | JavaScript (Node.js)                  |
| Reporting          | Cucumber HTML Report                  |

---

## 📁 Project Structure

```
parabank-automation/
├── features/
│   ├── signup.feature          # BDD scenarios for Registration
│   └── signin.feature          # BDD scenarios for Sign In + Balance
├── pages/                      # Page Object Model classes
│   ├── HomePage.js             # Home page (login form, register link)
│   ├── RegisterPage.js         # Registration form page
│   └── AccountOverviewPage.js  # Post-login account balance page
├── step-definitions/           # Cucumber glue code
│   ├── signup.steps.js
│   └── signin.steps.js
├── support/
│   ├── world.js                # Shared browser context (Cucumber World)
│   └── hooks.js                # Before/After lifecycle hooks
├── test-data/
│   └── userData.js             # Dynamic test data generator
├── reports/                    # Auto-generated test reports
├── screenshots/                # Auto-captured screenshots
├── cucumber.config.js          # Cucumber configuration
├── package.json
└── README.md
```

---

## ⚙️ Setup

### Prerequisites
- Node.js ≥ 18

### Install dependencies

```bash
npm install
```

This also runs `playwright install chromium` automatically via the `postinstall` script.

---

## 🚀 Running Tests

### Run all tests
```bash
npm test
```

### Run only signup tests
```bash
npm run test:signup
```

### Run only signin + balance tests
```bash
npm run test:signin
```

### Run with HTML report
```bash
npm run test:report
# Report saved to: reports/cucumber-report.html
```

### Run by tag
```bash
# Only happy-path tests
npx cucumber-js --tags @happy-path

# Only the full end-to-end scenario
npx cucumber-js --tags @end-to-end
```

---

## 🧪 Test Cases

| TC ID  | Scenario                                          | Tag           |
|--------|---------------------------------------------------|---------------|
| TC001  | Successfully register with valid details          | @happy-path   |
| TC002  | Registration fails with empty fields              | @negative     |
| TC003  | Registration fails with existing username         | @negative     |
| TC004  | Registration fails with mismatched passwords      | @negative     |
| TC005  | Register → Sign In → Print Balance (E2E)         | @end-to-end   |
| TC006  | Sign in with valid credentials                    | @happy-path   |
| TC007  | Sign in fails with wrong password                 | @negative     |
| TC008  | Sign in fails with empty credentials              | @negative     |

See `Test_Cases_ParaBank.xlsx` for the full documented test case matrix.

---

## 🔍 Key Design Decisions

- **Unique Usernames**: Each test run generates a timestamp-based username (e.g. `testuser_1716892345678`) to avoid conflicts on ParaBank's shared demo server.
- **World Object**: Cucumber's `World` is extended to share browser/page context and test data (like registered credentials) across step definitions.
- **Auto-Screenshots**: Hooks capture screenshots automatically on step failure and at key test milestones.
- **Console Balance Logging**: The `AccountOverviewPage.logAllBalances()` method prints a formatted balance table to stdout — fulfilling the requirement to *log/print the amount displayed post-login*.

---

## 📸 Sample Console Output (post-login balance)

```
========================================
       PARABANK - ACCOUNT BALANCES      
========================================
  Account 1: ID 12345  |  Balance: $515.00
----------------------------------------
  TOTAL BALANCE: $515.00
========================================
```
