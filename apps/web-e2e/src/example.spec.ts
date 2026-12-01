import { test, expect } from '@playwright/test';

// Placeholder until C4.5 adds the real browser tests with MSW and axe.
test('shows the app heading', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('h1')).toHaveText('Gemeindespiegel');
});
