import { expect, test } from '@playwright/test';

test('Checkout forması açılır; sifariş göndərilmir', async ({ page }) => {
  const baseUrl = new URL(process.env.BASE_URL ?? 'https://test.gubre.az');
  expect(baseUrl.hostname).toBe('test.gubre.az');

  await page.goto(new URL('/mehsullar', baseUrl).toString());
  await page.getByRole('button', { name: /səbətə at/i }).first().click();
  await expect(page.locator('#header-cart')).toHaveAttribute(
    'aria-label',
    /1 vahid/i,
  );

  await page.locator('#header-cart').click();
  await expect(page).toHaveURL(new URL('/sebet', baseUrl).toString());

  await page.locator('a[href="/sifarishi-resmileshdirmek"]').click();
  await expect(page).toHaveURL(
    new URL('/sifarishi-resmileshdirmek', baseUrl).toString(),
  );
  await expect(page.locator('main h1')).toContainText('Sifarişi rəsmiləşdir');
  await expect(page.locator('input[name="customer_name"]')).toBeVisible();
  await expect(page.locator('input[name="customer_phone"]')).toBeVisible();
  await expect(page.locator('input[name="address"]')).toBeVisible();

  const paymentMethods = page.locator('input[name="payment_method_id"]');
  await expect(paymentMethods).toHaveCount(1);
  await expect(page.locator('main')).toContainText('Nəğd ödəniş');

  await expect(
    page.locator(
      'input[autocomplete="cc-number"], input[name*="card" i], input[name*="pan" i]',
    ),
  ).toHaveCount(0);
  await expect(
    page.getByRole('button', { name: 'Sifarişi tamamla' }),
  ).toBeVisible();
});
