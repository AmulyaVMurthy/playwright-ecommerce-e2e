class InventoryPage {
    constructor(page) {
      this.page = page;
      this.pageTitle = page.locator('.title');
      this.backpackAddBtn = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
      this.bikeLightAddBtn = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
      this.backpackRemoveBtn = page.locator('[data-test="remove-sauce-labs-backpack"]');
      this.sortDropdown = page.locator('[data-test="product-sort-container"]');
      this.itemPrices = page.locator('.inventory_item_price');
      this.cartBadge = page.locator('.shopping_cart_badge');
      this.cartLink = page.locator('.shopping_cart_link');
    }
  
    async addTwoItemsToCart() {
      await this.backpackAddBtn.click();
      await this.bikeLightAddBtn.click();
    }
  
    async removeBackpack() {
      await this.backpackRemoveBtn.click();
    }
  
    async sortByPriceLowToHigh() {
      await this.sortDropdown.selectOption('lohi');
    }
  
    async openCart() {
      await this.cartLink.click();
    }
  }
  
  module.exports = { InventoryPage };