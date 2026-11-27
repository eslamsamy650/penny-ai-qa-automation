const baseConfig = require('./playwright.config');

module.exports = {
  ...baseConfig,
  testDir: './demos',
  outputDir: './test-results-demo',
  retries: 0,
  projects: baseConfig.projects.filter((project) => project.name === 'chromium'),
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-demo-report', open: 'never' }],
  ],
};
