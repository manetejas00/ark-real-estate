import { test, expect } from '@playwright/test';

test('production CSS compiles Tailwind layout and brand utilities', async ({ page }) => {
  await page.goto('/en');

  const styles = await page.evaluate(() => {
    const flex = document.querySelector('header .flex');
    const grid = document.querySelector('main .grid');
    const paper = document.querySelector('header.bg-paper');
    return {
      flex: flex && getComputedStyle(flex).display,
      grid: grid && getComputedStyle(grid).display,
      paper: paper && getComputedStyle(paper).backgroundColor,
      navy: getComputedStyle(document.documentElement).getPropertyValue('--brand-navy').trim(),
    };
  });

  expect(styles).toEqual({
    flex: 'flex',
    grid: 'grid',
    paper: 'rgb(239, 234, 224)',
    navy: '#012161',
  });
});
