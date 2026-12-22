import { test, expect } from '@playwright/test';

// Real user flows. Everything runs against bundled demo data, so results are deterministic.
const PROPERTY = '/properties/man-opus'; // sample flat with a gallery photo and compare action

// The results counter in the listings toolbar, e.g. "29 properties".
const resultsStatus = (page) => page.getByRole('status').filter({ hasText: /\d+ propert/ });
const countOf = async (page) => Number((await resultsStatus(page).innerText()).match(/\d+/)[0]);
const countText = (n) => `${n} ${n === 1 ? 'property' : 'properties'}`;

test.describe('Listings search', () => {
  test.skip(({ isMobile }) => isMobile, 'Uses the desktop filter sidebar');

  test('type filter updates results and URL, Clear all resets', async ({ page, request }) => {
    await page.goto('/en/properties');
    await expect(resultsStatus(page)).toBeVisible();
    const all = await countOf(page);

    const api = await (await request.get('/api/properties?type=apartment&pageSize=1')).json();
    expect(api.total).toBeGreaterThan(0);
    expect(api.total).toBeLessThan(all);

    const filters = page.getByRole('complementary', { name: 'Filters' });
    const chip = filters.getByRole('button', { name: 'Apartment', exact: true });
    await chip.click();
    await expect(page).toHaveURL(/[?&]type=apartment\b/);
    await expect(chip).toHaveAttribute('aria-pressed', 'true');
    await expect(resultsStatus(page)).toHaveText(countText(api.total));

    // Active-filter chip is shown and the search survives a reload (state lives in the URL).
    // Clearing after the reload is a regression test: it used to leave the filtered results on screen.
    await expect(page.getByRole('button', { name: 'Clear: Apartment' })).toBeVisible();
    await page.reload();
    await expect(resultsStatus(page)).toHaveText(countText(api.total));

    await filters.getByRole('button', { name: 'Clear all' }).click();
    await expect(page).not.toHaveURL(/type=/);
    await expect(resultsStatus(page)).toHaveText(countText(all));
  });

  test('sorting by price is reflected in the URL and the order', async ({ page }) => {
    await page.goto('/en/properties');
    await page.getByRole('combobox').filter({ hasText: 'Price' }).first().selectOption('price-asc');
    await expect(page).toHaveURL(/[?&]sort=price-asc\b/);

    const api = await (await page.request.get('/api/properties?sort=price-asc&pageSize=1')).json();
    const cheapest = api.items[0].title.en;
    await expect(page.locator('main a[href*="/properties/"]').filter({ hasText: cheapest }).first()).toBeVisible();
  });

  test('a search with no matches shows the empty state', async ({ page }) => {
    await page.goto('/en/properties?q=zzzz-no-such-place');
    await expect(resultsStatus(page)).toHaveText('0 properties');
    await expect(page.getByText('No properties match', { exact: false })).toBeVisible();
  });
});

test.describe('Property detail', () => {
  // The sample catalogue has one gallery photo per listing, so the viewer is checked
  // for open/close and keyboard handling rather than multi-photo navigation.
  test('photo viewer opens with the keyboard and closes with Escape', async ({ page }) => {
    await page.goto(PROPERTY);
    await page.getByRole('button', { name: 'Open photo 1 in full screen' }).click();

    const viewer = page.getByRole('dialog', { name: 'Photo viewer' });
    await expect(viewer).toBeVisible();
    await expect(viewer.getByText('1 / 1')).toBeVisible();

    await page.keyboard.press('ArrowRight');
    await expect(viewer.getByText('1 / 1')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(viewer).toBeHidden();
  });

  test('photo viewer close button works', async ({ page }) => {
    await page.goto(PROPERTY);
    await page.getByRole('button', { name: 'Open photo 1 in full screen' }).click();
    const viewer = page.getByRole('dialog', { name: 'Photo viewer' });
    await expect(viewer.getByText('1 / 1')).toBeVisible();
    await viewer.getByRole('button', { name: 'Close viewer' }).click();
    await expect(viewer).toBeHidden();
  });
});

test.describe('Compare', () => {
  test('add from a listing, see it in the tray and studio, then remove', async ({ page }) => {
    await page.goto(PROPERTY);
    const toggle = page.getByRole('button', { name: 'Compare', exact: true }).first();
    await toggle.click();
    await expect(page.getByRole('button', { name: 'In comparison' }).first()).toHaveAttribute('aria-pressed', 'true');

    const tray = page.getByRole('region', { name: 'Compare properties' });
    await expect(tray).toContainText('1 of 3 selected');

    await tray.getByRole('link', { name: 'Open comparison' }).click();
    await expect(page).toHaveURL(/\/compare$/);
    await expect(page.locator('main')).toContainText('MAN Opus');

    await page.getByRole('button', { name: 'Clear comparison' }).first().click();
    await expect(tray).toBeHidden();
    await expect(page.getByText('Nothing to compare yet')).toBeVisible();
  });
});

test.describe('Contact form', () => {
  test('shows validation errors, then succeeds with valid input', async ({ page }) => {
    await page.goto('/en/contact');
    const form = page.locator('form').filter({ has: page.getByRole('button', { name: 'Send request' }) });
    await form.getByRole('button', { name: 'Send request' }).click();

    const name = form.getByLabel('Full name');
    const email = form.getByLabel('Email', { exact: true });
    await expect(name).toHaveAttribute('aria-invalid', 'true');
    await expect(email).toHaveAttribute('aria-invalid', 'true');
    await expect(form.getByText('This field is required.')).toHaveCount(3); // name, email, message
    await expect(form.getByText('Please confirm to continue.')).toBeVisible();
    await expect(page.getByText('Request recorded (demo)')).toHaveCount(0);

    await name.fill('QA Tester');
    await email.fill('not-an-email');
    await form.getByRole('button', { name: 'Send request' }).click();
    await expect(form.getByText('Enter a valid email address.')).toBeVisible();

    await email.fill('qa@example.com');
    await form.getByLabel('Message').fill('Automated end-to-end test — please ignore.');
    await form.getByRole('checkbox').check();
    await form.getByRole('button', { name: 'Send request' }).click();
    await expect(page.getByText('Request recorded (demo)')).toBeVisible();
  });
});

test('unprefixed routes open the English site', async ({ page }) => {
  await page.goto('/contact');
  await expect(page).toHaveURL(/^[^/]+\/\/[^/]+\/contact$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en-IN');
});

test.describe('Not found', () => {
  test('unknown top-level route returns HTTP 404 with noindex', async ({ page }) => {
    const res = await page.goto('/en/this-page-does-not-exist');
    expect(res.status()).toBe(404);
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/);
  });

  // A slug no one has requested before, so this really is the first request for it
  // (the response must not be a streamed 200 that only later turns into a 404).
  const freshSlug = (info) => `no-such-listing-${info.project.name}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  test('unknown property returns HTTP 404 on the first request and offers a way back', async ({ page }, info) => {
    const res = await page.goto(`/en/properties/${freshSlug(info)}`);
    expect(res.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'This property is not in ARK' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/);
    await page.getByRole('link', { name: /Back to/i }).first().click();
    await expect(page).toHaveURL(/\/properties$/);
  });

  test('every detail route returns 404 for an unknown slug on the first request; known slugs stay 200', async ({ request }, info) => {
    const sitemap = await (await request.get('/sitemap.xml')).text();
    const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
    // Only the sections the sitemap actually publishes: the rest are parked/noindex in ARK.
    for (const section of ['properties', 'journal']) {
      const res = await request.get(`/${section}/${freshSlug(info)}`, { maxRedirects: 0 });
      expect(res.status(), `/${section}/<unknown>`).toBe(404);
      const known = urls.find((u) => u.startsWith(`/${section}/`));
      expect(known, `sitemap lists a ${section} detail page`).toBeTruthy();
      const ok = await request.get(known, { maxRedirects: 0 });
      expect(ok.status(), known).toBe(200);
    }
  });
});

test('sample catalogue separates available flats and buildings from sold records', async ({ page, request }) => {
  const payload = async (query) => {
    const response = await request.get('/api/properties?' + query);
    expect(response.ok()).toBeTruthy();
    return response.json();
  };

  const flats = await payload('availability=available&type=apartment');
  expect(flats.items.map((p) => p.title.en)).toEqual(['MAN Opus']);
  expect((await payload('availability=available&type=commercial')).total).toBe(3);
  expect((await payload('availability=sold&type=commercial')).total).toBe(2);
  const land = await payload('availability=sold&type=land');
  expect(land.total).toBe(3);
  expect(land.items.every((p) => p.availability === 'sold' && p.isDemo)).toBeTruthy();

  await page.goto('/#projects', { waitUntil: 'domcontentloaded' });
  const card = page.locator('#projects').getByRole('link', { name: 'MAN Opus', exact: true });
  await expect(card).toHaveAttribute('href', '/properties/man-opus');
  await card.click();
  await expect(page.getByRole('heading', { level: 1, name: 'MAN Opus' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Enquire Now', exact: true }).first()).toHaveAttribute('href', '#purchase-enquiry');
  await expect(page.locator('#site-visit form')).toBeVisible();
  const light = page.locator('#story-light');
  const slider = light.getByRole('slider', { name: 'Time of day' });
  await expect(slider).toHaveValue('12.5');
  await light.getByRole('button', { name: 'Night', exact: true }).click();
  await expect(slider).toHaveValue('21');
  await slider.press('Home');
  await expect(slider).toHaveValue('6');
  await expect(page.getByRole('tab', { name: 'Floor plan', exact: true })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Floor plans', exact: true })).toHaveCount(0);

  await page.goto('/properties/' + land.items[0].slug);
  await expect(page.getByRole('heading', { level: 1, name: land.items[0].title.en })).toBeVisible();
  await expect(page.getByText('Sample sale price', { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Schedule Site Visit', exact: true })).toHaveCount(0);
  await expect(page.locator('#purchase-enquiry')).toHaveCount(0);

  await page.goto('/buy');
  await expect(page).toHaveURL(/\/properties$/);
  await page.goto('/sell');
  await expect(page).toHaveURL(/\/properties$/);
  await page.getByRole('button', { name: 'Sold Properties', exact: true }).click();
  await expect(page).toHaveURL(/availability=sold/);
  const soldCard = page.locator('article').filter({
    has: page.getByRole('link', { name: 'View Details for ' + land.items[0].title.en, exact: true }),
  });
  await expect(soldCard.getByRole('img').first()).toHaveClass(/\bgrayscale\b/);
});

test('street map supports closer zoom and resets to fit', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en', { waitUntil: 'domcontentloaded' });
  const atlas = page.locator('#atlas');
  const map = atlas.getByRole('group').filter({ has: page.getByRole('button', { name: 'Zoom in', exact: true }) });
  const view = map.locator('svg[viewBox]').first();
  const width = async () => Number((await view.getAttribute('viewBox')).split(' ')[2]);
  const reset = map.getByRole('button', { name: 'Reset map', exact: true });
  await reset.click();
  const fitWidth = await map.evaluate(element => 1000 * element.clientWidth / Math.min(element.clientWidth, element.clientHeight));
  await expect.poll(width).toBeCloseTo(fitWidth);
  for (let i = 0; i < 11; i += 1) await map.getByRole('button', { name: 'Zoom in', exact: true }).click();
  await expect.poll(width).toBeLessThan(fitWidth / 20);
  await reset.click();
  await expect.poll(width).toBeCloseTo(fitWidth);
});
