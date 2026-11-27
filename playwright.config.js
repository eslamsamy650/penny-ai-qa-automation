const { defineConfig, devices } = require('@playwright/test');
require('dotenv').config();
const { getBaseUrl } = require('./config/environment');

const baseURL = getBaseUrl();

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  outputDir: './test-results',
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        suiteTitle: true,
        environmentInfo: {
          project: 'Penny AI QA Assessment',
          application: 'Automation Exercise',
          baseURL,
          nodeVersion: process.version,
          platform: process.platform,
        },
      },
    ],
  ],
  use: {
    baseURL,
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
  },
  projects: [
    {
      name: 'chromium',
      grep: /@desktop/,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      grep: /@desktop/,
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      grep: /@desktop/,
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'mobile-chrome',
      grep: /@mobile/,
      use: {
        ...devices['Pixel 7'],
        browserName: 'chromium',
      },
    },
  ],
});
