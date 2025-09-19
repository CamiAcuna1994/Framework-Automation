export class CheckoutPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.click('a:has-text("Checkout")');
    await this.page.waitForURL('**/checkout/checkout');
  }
}