import { test, expect } from '@playwright/test';

test.describe('Navbar', () => {
  test('desktop "Solar Solutions" dropdown opens on keyboard focus, not just mouse hover', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Desktop dropdown is not applicable on the mobile nav');
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    const link = nav.getByRole('link', { name: 'Solar Solutions' });
    await link.focus();
    await page.waitForTimeout(100);
    await expect(nav.getByRole('link', { name: 'On-Grid Solar' })).toBeVisible();
  });

  test('mobile menu closes on Escape', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Mobile-menu-specific behavior');
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.getByRole('button', { name: 'Close menu' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible();
  });

  test('mobile menu closes on an outside click', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Mobile-menu-specific behavior');
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.getByRole('button', { name: 'Close menu' })).toBeVisible();
    await page.mouse.click(page.viewportSize()!.width / 2, page.viewportSize()!.height - 50);
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible();
  });
});
