import { expect, test } from '@playwright/test';

test('Test mühitində məhsulu səbətə əlavə edir və ödənişdən əvvəl dayanır', async ({ page }) => {
  const baseUrl = new URL(process.env.BASE_URL ?? 'https://test.gubre.az');
  expect(baseUrl.hostname).toBe('test.gubre.az');

  await page.goto(new URL('/mehsullar', baseUrl).toString());

  const addToCartButton = page.getByRole('button', { name: /səbətə at/i }).first();
  await expect(addToCartButton).toBeVisible();

  const productName = await addToCartButton.getAttribute('aria-label');
  expect(productName).toBeTruthy();

  await addToCartButton.click();
  await expect(page.locator('#header-cart')).toHaveAttribute(
    'aria-label',
    /1 vahid/i,
  );

  await page.locator('#header-cart').click();
  await expect(page).toHaveURL(new URL('/sebet', baseUrl).toString());
  await expect(page.locator('main')).toContainText(
    productName!.replace(/\s+—\s+səbətə at$/i, ''),
  );
});
