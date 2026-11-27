const { test, expect } = require('../fixtures/test');

const AuthPage = require('../../pages/AuthPage');
const HomePage = require('../../pages/HomePage');
const { getTestAccount } = require('../../utils/test-data');

test.describe('Logout', () => {
  test('LO-01: logs out and removes authenticated navigation @critical @smoke @functional @regression @desktop @mobile @allure.label.severity:critical @allure.label.epic:Authentication @allure.label.feature:Logout', async ({ page }) => {
    // Arrange
    const authPage = new AuthPage(page);
    const homePage = new HomePage(page);
    const account = await test.step('Load the configured shared test account', async () =>
      getTestAccount()
    );

    await test.step('Sign in and verify authenticated navigation', async () => {
      await authPage.goto();
      await authPage.login(account.email, account.password);
      await expect(homePage.loggedInAs(account.name)).toBeVisible();
      await expect(homePage.logoutLink).toBeVisible();
    });

    await test.step('Log out and verify authenticated navigation is removed', async () => {
      await homePage.logout();
      await expect(page).toHaveURL(/\/login$/);
      await expect(authPage.loginEmail).toBeVisible();
      await expect(authPage.loginPassword).toBeVisible();
      await expect(homePage.logoutLink).toHaveCount(0);
      await expect(homePage.loggedInAs(account.name)).toHaveCount(0);
    });
  });

  test('LO-05: allows access to the public Home page after logout @medium @functional @session @regression @desktop @allure.label.severity:minor @allure.label.epic:Authentication @allure.label.feature:Logout', async ({ page }) => {
    // Arrange
    const authPage = new AuthPage(page);
    const homePage = new HomePage(page);
    const account = await test.step('Load the configured shared test account', async () =>
      getTestAccount()
    );

    await test.step('Sign in and verify the authenticated user', async () => {
      await authPage.goto();
      await authPage.login(account.email, account.password);
      await expect(homePage.loggedInAs(account.name)).toBeVisible();
    });

    await test.step('Log out and return to the login page', async () => {
      await homePage.logout();
      await expect(page).toHaveURL(/\/login$/);
    });

    await test.step('Open public Home and verify the user remains logged out', async () => {
      await homePage.goto();
      await expect(page).toHaveURL('/');
      await expect(homePage.loginLink).toBeVisible();
      await expect(homePage.loggedInAs(account.name)).toHaveCount(0);
      await expect(homePage.logoutLink).toHaveCount(0);
    });
  });
});
