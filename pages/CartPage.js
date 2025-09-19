export class CartPage {
  constructor(page) {
    this.page = page;
  }

  async openCart() {
    await this.page.click('#cart');
  }

  async removeFirstItem() {
    await this.page.click('button[title="Remove"]');
  }

  async addQuantity(productUrl, qty) {
    await this.page.goto(productUrl);
    await this.page.fill('#input-quantity', String(qty));
    await this.page.click('#button-cart');
  }
}