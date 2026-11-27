const { test, expect } = require('../fixtures/test');

const AuthPage = require('../../pages/AuthPage');
const SignupPage = require('../../pages/SignupPage');
const AccountCreatedPage = require('../../pages/AccountCreatedPage');
const HomePage = require('../../pages/HomePage');
const { createUser } = require('../../utils/test-data');

const hasOwn = (object, property) =>
  Object.prototype.hasOwnProperty.call(object, property);

function withoutField(data, fieldPath) {
  const result = { ...data };
  const path = fieldPath.split('.');
  let current = result;

  for (const segment of path.slice(0, -1)) {
    const value = current[segment];
    if (!hasOwn(current, segment) || value == null || typeof value !== 'object') {
      throw new Error(`Cannot omit '${fieldPath}': '${segment}' is not an object field`);
    }

    current[segment] = { ...current[segment] };
    current = current[segment];
  }

  const field = path[path.length - 1];
  if (!hasOwn(current, field)) {
    throw new Error(`Cannot omit '${fieldPath}': field does not exist`);
  }

  delete current[field];
  return result;
}

test('SU-02: rejects registration with an existing email @high @negative @regression @desktop @allure.label.severity:normal @allure.label.epic:Authentication @allure.label.feature:Signup', async ({ page }) => {
  const user = createUser();
  const authPage = new AuthPage(page);
  const signupPage = new SignupPage(page);
  const accountCreatedPage = new AccountCreatedPage(page);
  const homePage = new HomePage(page);

  await test.step('Create an account with a new email', async () => {
    await authPage.goto();
    await authPage.startSignup(user.name, user.email);
    await signupPage.completeRegistration(user);
    await expect(accountCreatedPage.successHeading).toBeVisible();
    await accountCreatedPage.continueToHome();
  });

  await test.step('Log out and return to the login page', async () => {
    await homePage.logout();
    await expect(page).toHaveURL(/\/login$/);
  });

  await test.step('Retry signup with the existing email', async () => {
    await authPage.startSignup(user.name, user.email);
  });

  await test.step('Verify duplicate-email rejection', async () => {
    await expect(authPage.signupError).toBeVisible();
  });
});

test('SU-03: rejects an invalid email in the initial signup form @medium @negative @regression @desktop @allure.label.severity:minor @allure.label.epic:Authentication @allure.label.feature:Signup', async ({ page }) => {
  const authPage = new AuthPage(page);
  await test.step('Open signup and enter a malformed email', async () => {
    await authPage.goto();
    await authPage.signupName.fill('Invalid Email User');
    await authPage.signupEmail.fill('not-an-email');
  });

  await test.step('Submit the initial signup form', async () => {
    await authPage.signupButton.click();
  });

  await test.step('Verify browser email validation blocks signup', async () => {
    const isInvalidEmail = await authPage.signupEmail.evaluate(
      (input) => input.validity.typeMismatch
    );
    expect(isInvalidEmail).toBe(true);
    await expect(page).toHaveURL(/\/login$/);
  });
});

test('SU-04: blocks initial signup when name is missing @high @negative @regression @desktop @allure.label.severity:normal @allure.label.epic:Authentication @allure.label.feature:Signup', async ({ page }) => {
  const authPage = new AuthPage(page);
  await test.step('Open signup and enter an email without a name', async () => {
    await authPage.goto();
    await authPage.signupEmail.fill(createUser().email);
  });

  await test.step('Submit the initial signup form', async () => {
    await authPage.signupButton.click();
  });

  await test.step('Verify required-name validation blocks signup', async () => {
    const isNameMissing = await authPage.signupName.evaluate(
      (input) => input.validity.valueMissing
    );
    expect(isNameMissing).toBe(true);
    await expect(page).toHaveURL(/\/login$/);
  });
});

test('SU-05: blocks initial signup when email is missing @high @negative @regression @desktop @allure.label.severity:normal @allure.label.epic:Authentication @allure.label.feature:Signup', async ({ page }) => {
  const authPage = new AuthPage(page);
  await test.step('Open signup and enter a name without an email', async () => {
    await authPage.goto();
    await authPage.signupName.fill('Missing Email User');
  });

  await test.step('Submit the initial signup form', async () => {
    await authPage.signupButton.click();
  });

  await test.step('Verify required-email validation blocks signup', async () => {
    const isEmailMissing = await authPage.signupEmail.evaluate(
      (input) => input.validity.valueMissing
    );
    expect(isEmailMissing).toBe(true);
    await expect(page).toHaveURL(/\/login$/);
  });
});

test('SU-06: blocks registration when password is missing @high @negative @regression @desktop @allure.label.severity:normal @allure.label.epic:Authentication @allure.label.feature:Signup', async ({ page }) => {
  const authPage = new AuthPage(page);
  const signupPage = new SignupPage(page);
  const user = createUser();
  await test.step('Start signup with a new user', async () => {
    await authPage.goto();
    await authPage.startSignup(user.name, user.email);
    await expect(page).toHaveURL(/\/signup/);
  });

  await test.step('Submit the account form without a password', async () => {
    await signupPage.createAccount();
  });

  await test.step('Verify required-password validation blocks registration', async () => {
    const isPasswordMissing = await signupPage.password.evaluate(
      (input) => input.validity.valueMissing
    );
    expect(isPasswordMissing).toBe(true);
    await expect(page).toHaveURL(/\/signup/);
  });
});

test('SU-07: blocks registration when address is missing @high @negative @regression @desktop @allure.label.severity:normal @allure.label.epic:Authentication @allure.label.feature:Signup', async ({ page }) => {
  const authPage = new AuthPage(page);
  const signupPage = new SignupPage(page);
  const user = createUser();
  await test.step('Start signup and complete account information', async () => {
    await authPage.goto();
    await authPage.startSignup(user.name, user.email);
    await expect(page).toHaveURL(/\/signup/);
    await signupPage.fillAccountInformation(user);
  });

  await test.step('Complete address information without Address', async () => {
    await signupPage.fillAddressInformation(withoutField(user, 'address'));
  });

  await test.step('Submit and verify required-address validation', async () => {
    await signupPage.createAccount();
    const isAddressMissing = await signupPage.address.evaluate(
      (input) => input.validity.valueMissing
    );
    expect(isAddressMissing).toBe(true);
    await expect(page).toHaveURL(/\/signup/);
  });
});

function addRequiredAddressFieldTests(cases) {
  for (const { id, label, field } of cases) {
    test(`${id}: blocks registration when ${label} is missing @high @negative @regression @desktop @allure.label.severity:normal @allure.label.epic:Authentication @allure.label.feature:Signup`, async ({ page }) => {
      const authPage = new AuthPage(page);
      const signupPage = new SignupPage(page);
      const user = createUser({ namePrefix: `Required Field ${label}` });

      await test.step('Start signup and complete account information', async () => {
        await authPage.goto();
        await authPage.startSignup(user.name, user.email);
        await expect(page).toHaveURL(/\/signup/);
        await signupPage.fillAccountInformation(user);
      });

      await test.step(`Complete address information without ${label}`, async () => {
        await signupPage.fillAddressInformation(withoutField(user, field));
      });

      await test.step(`Submit and verify ${label} is required`, async () => {
        await signupPage.createAccount();
        const isMissing = await signupPage[field].evaluate(
          (input) => input.validity.valueMissing
        );
        expect(isMissing, `${label} should be a required field`).toBe(true);
        await expect(page).toHaveURL(/\/signup/);
      });
    });
  }
}

addRequiredAddressFieldTests([
  { id: 'SU-08', label: 'first name', field: 'firstName' },
  { id: 'SU-09', label: 'last name', field: 'lastName' },
]);

test('SU-10: registers with the default country when country data is omitted @medium @functional @characterization @regression @desktop @allure.label.severity:minor @allure.label.epic:Authentication @allure.label.feature:Signup', async ({ page }) => {
  const authPage = new AuthPage(page);
  const signupPage = new SignupPage(page);
  const accountCreatedPage = new AccountCreatedPage(page);
  const user = createUser({ namePrefix: 'No Country User' });

  await test.step('Start signup and complete account information', async () => {
    await authPage.goto();
    await authPage.startSignup(user.name, user.email);
    await expect(page).toHaveURL(/\/signup/);
    await signupPage.fillAccountInformation(user);
  });

  await test.step('Complete address information without selecting Country', async () => {
    const address = withoutField(user, 'country');
    await signupPage.fillAddressInformation(address);
    await expect(signupPage.country).toHaveValue('India');
  });

  await test.step('Submit and verify account creation', async () => {
    await signupPage.createAccount();
    await expect(page).toHaveURL(/\/account_created/);
    await expect(accountCreatedPage.successHeading).toBeVisible();
  });
});

addRequiredAddressFieldTests([
  { id: 'SU-11', label: 'state', field: 'state' },
  { id: 'SU-12', label: 'city', field: 'city' },
  { id: 'SU-13', label: 'zipcode', field: 'zipcode' },
  { id: 'SU-14', label: 'mobile number', field: 'mobileNumber' },
]);

