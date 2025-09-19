class RegisterPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://opencart.abstracta.us/index.php?route=account/register');
  }

  async register(firstName, lastName, email, telephone, password) {
    await this.page.fill('#input-firstname', firstName);
    await this.page.fill('#input-lastname', lastName);
    await this.page.fill('#input-email', email);
    await this.page.fill('#input-telephone', telephone);
    await this.page.fill('#input-password', password);
    await this.page.fill('#input-confirm', password);
    await this.page.check('input[name="agree"]');
    await this.page.click('input[type="submit"]');
  }
}

// 👇 muy importante exportar así
module.exports = { RegisterPage };