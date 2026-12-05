import { expect, test } from '@playwright/test';

test('reach Assets, filter by Warranty expiring, and return to Asset history', async ({ page }) => {
  // Syncfusion's trial-license banner is a fixed overlay added late to <body>; remove it whenever it shows
  // so it cannot intercept clicks on the nav bar.
  await page.addLocatorHandler(page.locator('body > div[style*="z-index: 999999999"]'), (banner) =>
    banner.evaluate((el) => el.remove()));
  await page.goto('/');
  await expect(page.locator('.e-grid')).toBeVisible();
  await page.screenshot({ path: 'e2e-screenshots/1-asset-history.png' });

  await page.getByRole('link', { name: 'Assets', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Assets' })).toBeVisible();
  await expect(page.getByRole('row')).toHaveCount(6);
  await page.screenshot({ path: 'e2e-screenshots/2-assets.png' });

  const box = page.getByRole('checkbox', { name: 'Warranty expiring' });
  await box.check();
  await expect(page.getByRole('row')).toHaveCount(3);
  await page.screenshot({ path: 'e2e-screenshots/3-warranty-expiring.png' });

  await box.uncheck();
  await expect(page.getByRole('row')).toHaveCount(6);

  await page.getByRole('link', { name: 'Asset history' }).click();
  await expect(page.locator('.e-grid')).toBeVisible();
  await page.screenshot({ path: 'e2e-screenshots/4-back-to-history.png' });
});
