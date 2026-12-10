import { test, expect } from '@playwright/test';

const routes = [
  { path: '/', heading: 'Power Your Future' },
  { path: '/about', heading: 'About ARK' },
  { path: '/solar-solutions', heading: 'Solar Solutions' },
  { path: '/net-metering', heading: 'Understand Your Solar' },
  { path: '/projects', heading: 'Installation Portfolio' },
  { path: '/faqs', heading: 'Solar FAQs' },
  { path: '/contact', heading: 'Get In Touch' },
];

for (const route of routes) {
  test(`${route.path} loads with no console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('pageerror', (e) => errors.push(e.message));

    const response = await page.goto(route.path);
    expect(response?.status()).toBeLessThan(400);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(route.heading, { timeout: 10000 });
    expect(errors, `Console errors on ${route.path}: ${errors.join(', ')}`).toEqual([]);
  });
}

test('desktop nav links navigate to the correct routes', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop nav is hidden behind the hamburger menu on mobile viewports');
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await nav.getByRole('link', { name: 'About Us' }).click();
  await expect(page).toHaveURL(/\/about$/);
  await nav.getByRole('link', { name: 'FAQs' }).click();
  await expect(page).toHaveURL(/\/faqs$/);
});

test('no horizontal overflow on homepage at common viewports', async ({ page }) => {
  for (const vp of [
    { width: 1920, height: 1080 },
    { width: 390, height: 844 },
    { width: 360, height: 800 },
  ]) {
    await page.setViewportSize(vp);
    await page.goto('/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `Horizontal overflow at ${vp.width}x${vp.height}`).toBeLessThanOrEqual(1);
  }
});
