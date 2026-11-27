const { test, expect } = require('../fixtures/test');

const AuthPage = require('../../pages/AuthPage');
const { createUniqueEmail, getTestAccount } = require('../../utils/test-data');

test.describe('Login Validation', () => {
  test('LI-02: rejects a registered email with an incorrect password @high @negative @regression @desktop @allure.label.severity:normal @allure.label.epic:Authentication @allure.label.feature:Login', async ({ page }) => {
    // Arrange
    const authPage = new AuthPage(page);
    const account = await test.step('Load the configured shared test account', async () =>
      getTestAccount()
    );

    await test.step('Submit the registered email with an incorrect password', async () => {
      await authPage.goto();
      await authPage.login(account.email, 'WrongPassword123!');
    });

    await test.step('Verify login is rejected with the generic error', async () => {
      await expect(authPage.loginError).toHaveText('Your email or password is incorrect!');
      await expect(page).toHaveURL(/\/login$/);
    });
  });

  test('LI-03: rejects an unregistered email with the generic login error @high @negative @regression @desktop @allure.label.severity:normal @allure.label.epic:Authentication @allure.label.feature:Login', async ({ page }) => {
    // Arrange
    const authPage = new AuthPage(page);
    const email = createUniqueEmail('unknown');

    // Act
    await test.step('Submit an unregistered email and password', async () => {
      await authPage.goto();
      await authPage.login(email, 'WrongPassword123!');
    });

    await test.step('Verify the generic login rejection', async () => {
      await expect(authPage.loginError).toHaveText('Your email or password is incorrect!');
      await expect(page).toHaveURL(/\/login$/);
    });
  });

  test('LI-04: blocks login when email is missing @high @negative @regression @desktop @allure.label.severity:normal @allure.label.epic:Authentication @allure.label.feature:Login', async ({ page }) => {
    // Arrange
    const authPage = new AuthPage(page);

    // Act
    await test.step('Submit the login form without an email', async () => {
      await authPage.goto();
      await authPage.loginPassword.fill('Test@12345');
      await authPage.loginButton.click();
    });

    await test.step('Verify required-email validation blocks login', async () => {
      const valueMissing = await authPage.loginEmail.evaluate(
        (input) => input.validity.valueMissing
      );
      expect(valueMissing).toBe(true);
      await expect(page).toHaveURL(/\/login$/);
    });
  });

  test('LI-05: blocks login when password is missing @high @negative @regression @desktop @allure.label.severity:normal @allure.label.epic:Authentication @allure.label.feature:Login', async ({ page }) => {
    // Arrange
    const authPage = new AuthPage(page);

    // Act
    await test.step('Submit the login form without a password', async () => {
      await authPage.goto();
      await authPage.loginEmail.fill('test@example.com');
      await authPage.loginButton.click();
    });

    await test.step('Verify required-password validation blocks login', async () => {
      const valueMissing = await authPage.loginPassword.evaluate(
        (input) => input.validity.valueMissing
      );
      expect(valueMissing).toBe(true);
      await expect(page).toHaveURL(/\/login$/);
    });
  });

  test('LI-06: blocks login with an invalid email format @medium @negative @regression @desktop @allure.label.severity:minor @allure.label.epic:Authentication @allure.label.feature:Login', async ({ page }) => {
    // Arrange
    const authPage = new AuthPage(page);

    // Act
    await test.step('Submit the login form with a malformed email', async () => {
      await authPage.goto();
      await authPage.loginEmail.fill('invalid-email');
      await authPage.loginPassword.fill('Test@12345');
      await authPage.loginButton.click();
    });

    await test.step('Verify browser email validation blocks login', async () => {
      const typeMismatch = await authPage.loginEmail.evaluate(
        (input) => input.validity.typeMismatch
      );
      expect(typeMismatch).toBe(true);
      await expect(page).toHaveURL(/\/login$/);
    });
  });

  test('LI-07: masks the password input @low @functional @regression @desktop @mobile @allure.label.severity:trivial @allure.label.epic:Authentication @allure.label.feature:Login', async ({ page }) => {
    // Arrange
    const authPage = new AuthPage(page);

    // Act
    await test.step('Open the login page', async () => {
      await authPage.goto();
    });

    await test.step('Verify the password is masked', async () => {
      await expect(authPage.loginPassword).toHaveAttribute('type', 'password');
    });
  });
});
