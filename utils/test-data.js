const { randomInt, randomUUID } = require('node:crypto');

function getTestAccount() {
  const account = {
    email: process.env.TEST_USER_EMAIL?.trim(),
    password: process.env.TEST_USER_PASSWORD,
    name: process.env.TEST_USER_NAME?.trim(),
  };
  const variableNames = {
    email: 'TEST_USER_EMAIL',
    password: 'TEST_USER_PASSWORD',
    name: 'TEST_USER_NAME',
  };
  const missing = Object.entries(account)
    .filter(([, value]) => !value)
    .map(([key]) => variableNames[key]);

  if (missing.length > 0) {
    throw new Error(`Configure the shared test account: ${missing.join(', ')}`);
  }

  return account;
}

function createUniqueEmail(prefix = 'test') {
  return `${prefix}-${randomUUID()}@example.com`;
}

function createUser(overrides = {}) {
  const { namePrefix = 'Test User', ...userOverrides } = overrides;
  const uniqueSuffix = randomUUID().slice(0, 8);

  const defaultUser = {
    name: `${namePrefix} ${uniqueSuffix}`,
    email: createUniqueEmail('eslam'),
    title: 'Mr',
    password: 'Test@12345',

    dateOfBirth: {
      day: '10',
      month: '5',
      year: '1995',
    },

    newsletter: true,
    specialOffers: false,

    firstName: 'Eslam',
    lastName: 'Tester',
    company: 'Test Company',
    address: 'Connaught Place, New Delhi',
    address2: '',
    country: 'India',
    state: 'Delhi',
    city: 'New Delhi',
    zipcode: '110001',
    mobileNumber: String(randomInt(6_000_000_000, 10_000_000_000)),
  };

  return {
    ...defaultUser,
    ...userOverrides,
    dateOfBirth: {
      ...defaultUser.dateOfBirth,
      ...(userOverrides.dateOfBirth || {}),
    },
  };
}

module.exports = {
  createUniqueEmail,
  createUser,
  getTestAccount,
};
