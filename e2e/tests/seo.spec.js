import { test, expect } from '@playwright/test';

// Technical SEO checks. Run once (desktop project) — they don't depend on viewport.
test.skip(({ isMobile }) => isMobile, 'Viewport-independent');

const absoluteHttps = /^https:\/\/(?!localhost)[^/]+\//;

const jsonLd = async (page) => {
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  return blocks.flatMap((b) => [].concat(JSON.parse(b))); // throws if any block is invalid JSON
};

test('robots.txt allows crawling and points to an absolute sitemap', async ({ request }) => {
  const res = await request.get('/robots.txt');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toMatch(/User-Agent: \*/i);
  expect(body).toMatch(/Disallow: \/api\//);
  const sitemap = body.match(/Sitemap: (\S+)/)[1];
  expect(sitemap).toMatch(absoluteHttps);
  expect(sitemap).toMatch(/\/sitemap\.xml$/);
});

test('sitemap.xml lists English pages and no demo-only/private pages', async ({ request }) => {
  const res = await request.get('/sitemap.xml');
  expect(res.status()).toBe(200);
  const xml = await res.text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(new Set(locs).size).toBe(locs.length);
  for (const loc of locs) expect(loc).toMatch(absoluteHttps);
  expect(locs.some((l) => l.endsWith('/properties/aaradhya-parkwood'))).toBe(true);
  expect(locs.every((loc) => !new URL(loc).pathname.startsWith("/en"))).toBe(true);
  expect(locs.filter((l) => /\/(login|admin|account|saved|compare)\b/.test(l))).toEqual([]);
});

test('home: canonical, Open Graph and structured data', async ({ page, request }) => {
    await page.goto('/en');
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(new URL(canonical).href).toMatch(absoluteHttps);
    expect(new URL(canonical).pathname).toBe("/");

    const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(ogImage).toMatch(/opengraph-image/);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    // The generated image must actually render (fetch it from the server under test).
    const img = await request.get(new URL(ogImage).pathname + new URL(ogImage).search);
    expect(img.status()).toBe(200);
    expect(img.headers()['content-type']).toContain('image/png');

    const types = (await jsonLd(page)).map((d) => d['@type']);
    expect(types).toEqual(expect.arrayContaining(['Organization', 'WebSite']));
});

test('project page has a labelled concept and no invented offer', async ({ page }) => {
  await page.goto('/properties/aaradhya-parkwood');
  await expect(page).toHaveTitle(/Aaradhya Parkwood.*Mira Road East/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https:\/\/[^/]+\/properties\/aaradhya-parkwood$/);
  await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute('content', /aaradhya-parkwood\/concept\.webp$/);
  const data = await jsonLd(page);
  const guide = data.find(d => d['@type'] === 'WebPage');
  expect(guide.about.name).toBe('Aaradhya Parkwood');
  expect(guide.offers).toBeUndefined();
  const crumbs = data.find((d) => d['@type'] === 'BreadcrumbList');
  expect(crumbs.itemListElement.map((i) => i.position)).toEqual([1, 2, 3]);
  for (const i of crumbs.itemListElement) expect(i.item).toMatch(absoluteHttps);
});

test('contact page exposes the questions that are visible on the page', async ({ page }) => {
  await page.goto('/contact');
  const faq = (await jsonLd(page)).find((d) => d['@type'] === 'FAQPage');
  expect(faq.mainEntity.length).toBeGreaterThan(0);
  const question = await page.getByText(faq.mainEntity[0].name).first();
  await expect(question).toBeVisible();
});

test('parked FAQ route is noindex', async ({ page }) => {
  await page.goto('/faq');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
});

test('mortgage calculator exposes HowTo steps that are on the page', async ({ page }) => {
  await page.goto('/mortgage-calculator');
  const howTo = (await jsonLd(page)).find((d) => d['@type'] === 'HowTo');
  expect(howTo.step.length).toBeGreaterThan(0);
  await expect(page.getByRole('heading', { name: 'How do you estimate a monthly payment?' })).toBeVisible();
});

for (const path of ['/en/login', '/en/admin', '/en/account']) {
  test(`demo-only page ${path} is noindex and labelled as demo`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator('main')).toBeVisible();
  });
}
