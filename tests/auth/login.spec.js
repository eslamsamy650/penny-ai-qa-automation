const { test, expect } = require('../fixtures/test');

const AuthPage = require('../../pages/AuthPage');
const HomePage = require('../../pages/HomePage');
const { getTestAccount } = require('../../utils/test-data');

test('LI-01: logs in with valid credentials and reaches the authenticated home page @critical @smoke @functional @regression @desktop @mobile @allure.label.severity:critical @allure.label.epic:Authentication @allure.label.feature:Login', async ({ page }) => {
  // Arrange
  const authPage = new AuthPage(page);
  const homePage = new HomePage(page);
  const account = await test.step('Load the configured shared test account', async () =>
    getTestAccount()
  );

  await test.step('Sign in with valid credentials', async () => {
    await authPage.goto();
    await authPage.login(account.email, account.password);
  });

  await test.step('Verify the authenticated Home page', async () => {
    await expect(page).toHaveURL('/');
    await expect(homePage.loggedInAs(account.name)).toBeVisible();
  });
});
