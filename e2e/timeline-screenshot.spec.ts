import { expect, test } from '@playwright/test';

test('screenshot of the Laptop A detail dialog', async ({ page }) => {
  await page.addLocatorHandler(page.locator('body > div[style*="z-index: 999999999"]'), (banner) =>
    banner.evaluate((el) => el.remove()));
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  await page.getByRole('link', { name: 'Assets', exact: true }).click();
  await page.getByRole('button', { name: 'Laptop A' }).click();
  await expect(page.getByRole('list', { name: 'Asset history' })).toBeVisible();
  const name = process.env.TIMELINE_SHOT ?? 'before';
  await page.screenshot({ path: `e2e-screenshots/laptop-a-dialog-${name}.png` });
});
