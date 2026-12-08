const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { InventoryPage } = require("../pages/InventoryPage");
const { CheckoutPage } = require("../pages/CheckoutPage");

test.describe("SauceDemo E-Commerce E2E Suite", () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test("TC01 - Valid login redirects to Products page", async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await loginPage.login("standard_user", "secret_sauce");

    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await expect(inventoryPage.pageTitle).toHaveText("Products");
  });

  test("TC02 - Locked-out user sees an error banner", async () => {
    await loginPage.login("locked_out_user", "secret_sauce");

    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toContainText(
      "Sorry, this user has been locked out"
    );
  });

  test("TC03 - Add two products and verify cart badge count", async ({
    page,
  }) => {
    const inventoryPage = new InventoryPage(page);

    await loginPage.login("standard_user", "secret_sauce");
    await inventoryPage.addTwoItemsToCart();

    await expect(inventoryPage.cartBadge).toHaveText("2");
  });

  test("TC04 - Complete full end-to-end checkout flow", async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.login("standard_user", "secret_sauce");
    await inventoryPage.addTwoItemsToCart();
    await inventoryPage.openCart();
    await checkoutPage.completeCheckout("Amulya", "Murthy", "560003");

    await expect(checkoutPage.confirmationHeader).toHaveText(
      "Thank you for your order!"
    );
  });
  test('TC05 - Remove item updates cart badge dynamically', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addTwoItemsToCart();
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeBackpack();
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('TC06 - Sort products by price Low to High', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.sortByPriceLowToHigh();

    await expect(inventoryPage.itemPrices.first()).toHaveText('$7.99');
  });
});
