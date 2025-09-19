export class ProductPage {
  constructor(page) {
    this.page = page;
  }

  async goToLaptops() {
    await this.page.goto('https://opencart.abstracta.us/');
    await this.page.click('a:has-text("Laptops & Notebooks")');
    await this.page.click('a:has-text("Show All Laptops & Notebooks")');
  }

  async addMacBookPro() {
    await this.page.click('a:has-text("MacBook Pro")');
    await this.page.click('#button-cart');
  }

  async searchAndAdd(productName) {
    await this.page.fill('input[name="search"]', productName);
    await this.page.click('button.btn.btn-default.btn-lg');
    await this.page.click(`a:has-text("${productName}")`);
    await this.page.click('#button-cart');
  }
}