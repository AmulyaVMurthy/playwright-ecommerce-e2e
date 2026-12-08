# Playwright E-Commerce E2E Automation Framework

Automated end-to-end test suite for [SauceDemo](https://www.saucedemo.com/) built with **Playwright** and **JavaScript** using the **Page Object Model (POM)** design pattern.

## Tech Stack
- **Automation Framework:** Playwright Test
- **Language:** JavaScript (Node.js)
- **Design Pattern:** Page Object Model (POM)
- **Reporting:** Playwright HTML Reporter with Trace & Screenshot capture

## Project Structure
- `pages/` – Page Object classes (`LoginPage.js`, `InventoryPage.js`, `CheckoutPage.js`)
- `tests/` – E2E test specifications (`ecommerce.spec.js`)
- `playwright.config.js` – Test runner, browser, and reporting configuration

## Test Scenarios Covered
1. **TC01:** Valid user login and URL/header assertion
2. **TC02:** Negative login validation for locked-out credentials
3. **TC03:** Adding multiple products and asserting dynamic cart badge count
4. **TC04:** Full end-to-end checkout and order confirmation verification
5. **TC05:** Removing a product and verifying updated cart state
6. **TC06:** Sorting products by price (Low to High)

## How to Run
```bash
npm install
npx playwright test --project=chromium
npx playwright show-report