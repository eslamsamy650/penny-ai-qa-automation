const baseConfig = require('./playwright.config');

module.exports = {
  ...baseConfig,
  testDir: './demos',
  outputDir: './test-results-demo',
  retries: 0,
  projects: baseConfig.projects
    .filter((project) => project.name === 'chromium')
    // The regular Chromium project filters for @desktop; demo specs have their own scope.
    .map(({ name, use }) => ({ name, use })),
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-demo-report', open: 'never' }],
  ],
};
