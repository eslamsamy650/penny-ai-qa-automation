class AccountCreatedPage {
  constructor(page) {
    this.successHeading = page.locator('[data-qa="account-created"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
  }

  async continueToHome() {
    await this.continueButton.click();
  }
}

module.exports = AccountCreatedPage;
