const { test: base, expect } = require('@playwright/test');

const test = base.extend({
  browserDiagnostics: [
    async ({ page }, use, testInfo) => {
      const diagnostics = [];

      page.on('console', (message) => {
        if (message.type() === 'error' || message.type() === 'warning') {
          diagnostics.push(
            `CONSOLE ${message.type().toUpperCase()}: ${message.text()}`
          );
        }
      });

      page.on('pageerror', (error) => {
        diagnostics.push(`PAGE ERROR: ${error.stack || error.message}`);
      });

      page.on('requestfailed', (request) => {
        const error = request.failure()?.errorText || 'unknown request failure';
        diagnostics.push(`REQUEST FAILED: ${request.method()} ${request.url()} (${error})`);
      });

      page.on('response', (response) => {
        if (response.status() >= 400) {
          diagnostics.push(
            `HTTP ${response.status()}: ${response.request().method()} ${response.url()}`
          );
        }
      });

      await use();

      if (testInfo.status !== testInfo.expectedStatus) {
        const finalUrl = page.isClosed() ? '(page closed)' : page.url();
        const queueMessage = page.isClosed()
          ? false
          : await page
              .getByRole('heading', {
                name: 'This website is under heavy load (queue full)',
              })
              .isVisible()
              .catch(() => false);
        const lines = [
          `Test: ${testInfo.title}`,
          `Status: ${testInfo.status}`,
          `Final URL: ${finalUrl}`,
          ...(queueMessage
            ? ['ENVIRONMENT ISSUE: the application displayed its queue-full page.']
            : []),
          '',
          'Browser diagnostics:',
          ...(diagnostics.length > 0 ? diagnostics : ['No console or network errors captured.']),
        ];

        await testInfo.attach('browser-diagnostics.txt', {
          body: Buffer.from(lines.join('\n')),
          contentType: 'text/plain',
        });
      }
    },
    { auto: true },
  ],
});

module.exports = { test, expect };
