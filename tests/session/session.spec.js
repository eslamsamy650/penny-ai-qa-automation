const { test, expect } = require('../fixtures/test');

const AuthPage = require('../../pages/AuthPage');
const HomePage = require('../../pages/HomePage');
const { getTestAccount } = require('../../utils/test-data');

test('SE-01: keeps the user unauthenticated after Back and refresh @high @session @regression @desktop @mobile @allure.label.severity:normal @allure.label.epic:Authentication @allure.label.feature:Session', async ({ page }) => {
  // Arrange
  const authPage = new AuthPage(page);
  const homePage = new HomePage(page);
  const account = await test.step('Load the configured shared test account', async () =>
    getTestAccount()
  );

  await test.step('Sign in and verify authenticated access', async () => {
    await authPage.goto();
    await authPage.login(account.email, account.password);
    await expect(homePage.loggedInAs(account.name)).toBeVisible();
  });

  await test.step('Log out and navigate Back', async () => {
    await homePage.logout();
    await expect(page).toHaveURL(/\/login$/);
    await page.goBack();
  });

  await test.step('Reload and verify only public access remains', async () => {
    // A browser may briefly show cached content; verify the server-backed state after reload.
    // Wait for navigation to commit; the app's relevant state is checked below without
    // waiting for unrelated resources to finish loading.
    await page.reload({ waitUntil: 'commit' });
    await expect(page).toHaveURL('/');
    await expect(homePage.loginLink).toBeVisible();
    await expect(homePage.loggedInAs(account.name)).toHaveCount(0);
    await expect(homePage.logoutLink).toHaveCount(0);
  });
});

