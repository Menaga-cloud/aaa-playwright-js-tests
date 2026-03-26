class InventoryPage {
  constructor(page) {
    this.page = page;
    this.inventoryList = page.locator('.inventory_list');
    this.items = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async isInventoryListVisible() {
    await this.inventoryList.waitFor({ state: 'visible' });
    return this.inventoryList.isVisible();
  }

  async addToCart(itemName) {
    const item = this.page.locator('.inventory_item').filter({ hasText: itemName });
    const add = item.locator('button');
    await add.click();
    await this.cartBadge.waitFor({ state: 'visible' });
  }

  async getCartBadgeText() {
    return this.cartBadge.textContent();
  }

  async gotoCart() {
    await this.cartLink.click();
    await this.page.waitForLoadState('networkidle');
  }
}

module.exports = { InventoryPage };
