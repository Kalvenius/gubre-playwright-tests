import { chromium } from 'playwright';
import readline from 'node:readline';

const baseUrl = new URL(process.env.BASE_URL ?? 'https://test.gubre.az');
if (baseUrl.hostname !== 'test.gubre.az') {
  throw new Error('Manual checkout launcher is restricted to test.gubre.az.');
}

const browser = await chromium.launch({ headless: false });

try {
  const page = await browser.newPage({ locale: 'az-AZ' });
  await page.goto(new URL('/mehsullar', baseUrl).toString());

  const addToCart = page.getByRole('button', { name: /səbətə at/i }).first();
  await addToCart.waitFor({ state: 'visible' });
  await addToCart.click();
  await page.locator('#header-cart[aria-label*="1 vahid"]').waitFor();
  await page.locator('#header-cart').click();
  await page.waitForURL(new URL('/sebet', baseUrl).toString());
  await page.locator('a[href="/sifarishi-resmileshdirmek"]').click();
  await page.waitForURL(new URL('/sifarishi-resmileshdirmek', baseUrl).toString());
  await page.locator('input[name="customer_name"]').waitFor({ state: 'visible' });

  const paymentMethods = await page
    .locator('input[name="payment_method_id"]')
    .evaluateAll((inputs) =>
      inputs.flatMap((input) =>
        Array.from(input.labels ?? []).map((label) =>
          label.innerText.trim(),
        ),
      ),
    );
  const cardFields = await page
    .locator(
      'input[autocomplete="cc-number"], input[name*="card" i], input[name*="pan" i]',
    )
    .count();

  console.log(`Checkout açıqdır: ${page.url()}`);
  console.log(`Ödəniş üsulları: ${paymentMethods.join(', ') || 'göstərilməyib'}`);
  console.log(`Kart məlumatı sahələri: ${cardFields}`);
  console.log('Skript sifarişi göndərməyəcək. Brauzeri bağlamaq üçün Enter basın.');

  const terminal = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  await new Promise((resolve) => terminal.question('', resolve));
  terminal.close();
} finally {
  await browser.close();
}
