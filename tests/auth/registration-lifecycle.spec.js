const { test, expect } = require('../fixtures/test');

const AuthPage = require('../../pages/AuthPage');
const SignupPage = require('../../pages/SignupPage');
const AccountCreatedPage = require('../../pages/AccountCreatedPage');
const HomePage = require('../../pages/HomePage');
const { createUser } = require('../../utils/test-data');

test('AUTH-01: completes registration and authentication lifecycle with a new user @critical @functional @regression @desktop @allure.label.severity:critical @allure.label.epic:Authentication @allure.label.feature:RegistrationLifecycle', async ({ page }) => {
  const user = createUser({ namePrefix: 'Lifecycle User' });
  const authPage = new AuthPage(page);
  const signupPage = new SignupPage(page);
  const accountCreatedPage = new AccountCreatedPage(page);
  const homePage = new HomePage(page);

  await test.step('Register a new user', async () => {
    await authPage.goto();
    await authPage.startSignup(user.name, user.email);
  });

  await test.step('Verify signup details were carried to registration', async () => {
    await expect(page).toHaveURL(/\/signup/);
    await expect(signupPage.name).toHaveValue(user.name);
    await expect(signupPage.email).toHaveValue(user.email);
  });

  await test.step('Complete registration and verify account creation', async () => {
    await signupPage.completeRegistration(user);
    await expect(page).toHaveURL(/\/account_created/);
    await expect(accountCreatedPage.successHeading).toBeVisible();
  });

  await test.step('Continue to authenticated Home', async () => {
    await accountCreatedPage.continueToHome();
    await expect(page).toHaveURL('/');
    await expect(homePage.loggedInAs(user.name)).toBeVisible();
  });

  await test.step('Log out after registration', async () => {
    await homePage.logout();
    await expect(page).toHaveURL(/\/login$/);
    await expect(homePage.loggedInAs(user.name)).toHaveCount(0);
    await expect(homePage.logoutLink).toHaveCount(0);
  });

  await test.step('Sign in with the new account', async () => {
    await authPage.login(user.email, user.password);
    await expect(page).toHaveURL('/');
    await expect(homePage.loggedInAs(user.name)).toBeVisible();
  });

  await test.step('Log out again and verify the account is unauthenticated', async () => {
    await homePage.logout();
    await expect(page).toHaveURL(/\/login$/);
    await expect(homePage.loggedInAs(user.name)).toHaveCount(0);
    await expect(homePage.logoutLink).toHaveCount(0);
  });
});
