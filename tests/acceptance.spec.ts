import { expect, test } from '@playwright/test';

const pages = [
  '/',
  '/mehsullar',
  '/mehsullar/gubreler',
  '/kataloq',
  '/elaqe',
  '/regional-bolmeler',
  '/fermer-karti',
  '/seyyar-satish',
  '/aqronom-mesleheti',
  '/sebet',
  '/hesabim/daxil-ol',
] as const;

test.describe('Qəbul meyarları: Gübrə.az', () => {
  for (const path of pages) {
    test(`${path}: birbaşa URL açılır, dil və əsas məzmun mövcuddur`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('main h1')).toHaveCount(1);
      await expect(page.locator('html')).toHaveAttribute('lang', /^(az|az-AZ)$/);
      await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute('href', /^https:\/\/test\.gubre\.az/);
    });
  }

  test('Əsas səhifədə bir H1 var və URL marşrutlarında #/ istifadə edilmir', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveCount(1);
    const internalLinks = await page.locator('a[href]').evaluateAll((links) =>
      links
        .map((link) => (link as HTMLAnchorElement).href)
        .filter((href) => new URL(href).hostname === 'test.gubre.az'),
    );
    expect(internalLinks.some((href) => href.includes('#/'))).toBe(false);
  });

  test('Səbət və hesab səhifələri noindex-dir', async ({ page }) => {
    for (const path of ['/sebet', '/hesabim/daxil-ol', '/hesabim/qeydiyyat']) {
      await page.goto(path);
      await expect(page.locator('meta[name="robots"]'), path).toHaveAttribute('content', /noindex/i);
    }
  });

  test('Sitemap yalnız indekslənə bilən səhifələri saxlayır', async ({ request }) => {
    const response = await request.get('/sitemap.xml');
    expect(response.status()).toBe(200);
    const xml = await response.text();
    const locations = [...xml.matchAll(/<loc>\s*(.*?)\s*<\/loc>/g)].map((match) => match[1]);
    expect(locations.length).toBeGreaterThan(0);
    expect(locations.every((url) => url.startsWith('https://test.gubre.az'))).toBe(true);
    const excluded = locations.filter((url) =>
      /\/(hesabim|sebet|odenish-xeta|ugurlu-sifarish|qeydiyyatsiz-ugurlu-sifarish|ugurlu-qeydiyyat)(\/|$)/i.test(url),
    );
    expect(excluded, `Noindex səhifələri sitemap-dadır:\n${excluded.join('\n')}`).toEqual([]);
  });

  test('Naməlum URL 404 qaytarır və noindex-dir', async ({ page }) => {
    const response = await page.goto('/qa-olmayan-sehife-20261222');
    expect(response?.status()).toBe(404);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/i);
  });

  test('Kataloqun 2-ci səhifəsi ayrıca canonical göstərir', async ({ page }) => {
    await page.goto('/mehsullar?page=2');
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute('href', /[?&]page=2(?:&|$)/);
  });

  test('Mövcud olmayan kataloq səhifəsi 404 qaytarır', async ({ page }) => {
    const response = await page.goto('/mehsullar?page=999');
    expect(response?.status()).toBe(404);
  });

  test('Əsas səhifədə qəbul edilmiş enlərdə üfüqi daşma yoxdur', async ({ page }) => {
    for (const width of [360, 390, 768, 1366, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${width}px viewport`).toBeLessThanOrEqual(1);
    }
  });

  test('HTTPS cavabında HSTS başlığı mövcuddur', async ({ request }) => {
    const response = await request.get('/');
    expect(response.status()).toBe(200);
    expect(response.headers()['strict-transport-security']).toMatch(/max-age=/i);
  });
});
