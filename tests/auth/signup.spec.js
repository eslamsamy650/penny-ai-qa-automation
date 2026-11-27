const { test, expect } = require('../fixtures/test');

const AuthPage = require('../../pages/AuthPage');
const SignupPage = require('../../pages/SignupPage');
const AccountCreatedPage = require('../../pages/AccountCreatedPage');
const HomePage = require('../../pages/HomePage');
const { createUser } = require('../../utils/test-data');

test('SU-01: registers a new user and opens the authenticated home page @critical @smoke @functional @regression @desktop @mobile @allure.label.severity:critical @allure.label.epic:Authentication @allure.label.feature:Signup', async ({ page }) => {
  const user = createUser({ namePrefix: 'Signup User' });
  const authPage = new AuthPage(page);
  const signupPage = new SignupPage(page);
  const accountCreatedPage = new AccountCreatedPage(page);
  const homePage = new HomePage(page);

  await test.step('Open the signup page', async () => {
    await authPage.goto();
  });

  await test.step('Start registration with a new user', async () => {
    await authPage.startSignup(user.name, user.email);
  });

  await test.step('Verify signup details were carried to the next step', async () => {
    await expect(page).toHaveURL(/\/signup/);
    await expect(signupPage.name).toHaveValue(user.name);
    await expect(signupPage.email).toHaveValue(user.email);
  });

  await test.step('Complete account information', async () => {
    await signupPage.fillAccountInformation(user);
  });

  await test.step('Complete address information', async () => {
    await signupPage.fillAddressInformation(user);
  });

  await test.step('Submit registration and verify account creation', async () => {
    await signupPage.createAccount();
    await expect(page).toHaveURL(/\/account_created/);
    await expect(accountCreatedPage.successHeading).toBeVisible();
  });

  await test.step('Continue to the authenticated Home page', async () => {
    await accountCreatedPage.continueToHome();
    await expect(page).toHaveURL('/');
    await expect(homePage.loggedInAs(user.name)).toBeVisible();
  });
});
