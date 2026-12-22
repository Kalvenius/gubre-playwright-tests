import { expect, test } from '@playwright/test';

test.describe('Mobil görünüş: Gübrə.az', () => {
  for (const path of ['/', '/mehsullar', '/mehsullar/gubreler', '/kataloq', '/sebet']) {
    test(`${path}: ekrandan kənara üfüqi daşma yoxdur`, async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, path).toBeLessThanOrEqual(1);
      await expect(page.locator('main h1')).toBeVisible();
    });
  }
});
