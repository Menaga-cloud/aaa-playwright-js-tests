class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginBtn = page.locator('#login-button');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com');
    await this.page.waitForLoadState('networkidle');
  }

  async login(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'networkidle' }),
      this.loginBtn.click()
    ]);
  }
}

module.exports = { LoginPage };
