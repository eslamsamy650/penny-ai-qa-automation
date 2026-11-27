class HomePage {
  constructor(page) {
    this.page = page;
    this.logoutLink = page.locator('a[href="/logout"]');
    this.loginLink = page.locator('a[href="/login"]');
    this.cartLink = page.locator('a[href="/view_cart"]');
  }

  async goto() {
    await this.page.goto('/');
  }

  loggedInAs(username) {
    return this.page.getByText(`Logged in as ${username}`, { exact: true });
  }

  async logout() {
    await this.logoutLink.click();
  }
}

module.exports = HomePage;
