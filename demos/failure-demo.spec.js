const { test, expect } = require('../tests/fixtures/test');

test('DEMO: captures evidence for an assertion failure', async ({ page }) => {
  await page.goto('/login');
  await page.locator('[data-qa="login-email"]').fill('demo@example.com');

  // Deliberately incorrect: this demonstrates failure evidence without submitting a form.
  await expect(page).toHaveURL(/\/account_created/);
});
