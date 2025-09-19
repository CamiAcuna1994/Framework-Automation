export class LoginPage {
  constructor(page) {
    this.page = page;
    this.inputEmail = page.locator('#input-email');
    this.inputPassword = page.locator('#input-password');
    this.loginButton = page.locator('input[value="Login"]');
  }

  async goto() {
    await this.page.goto('https://opencart.abstracta.us/index.php?route=account/login');
  }

  async login(email, password) {
    await this.inputEmail.fill(email);
    await this.inputPassword.fill(password);
    await this.loginButton.click();
  }
}