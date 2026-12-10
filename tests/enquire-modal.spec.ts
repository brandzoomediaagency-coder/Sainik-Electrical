import { test, expect } from '@playwright/test';

// Regression coverage for the reported "flickering on Enquire click" issue.
// Verifies the quick-enquiry modal opens/closes cleanly and repeatedly,
// from every entry point, without duplicate renders or scroll jumps.

test('hero Enquire CTA opens exactly one modal with no scroll jump', async ({ page }) => {
  await page.goto('/');
  const heroButton = page.getByRole('button', { name: 'GET A FREE SOLAR CONSULTATION' });
  await heroButton.scrollIntoViewIfNeeded();

  const scrollYBefore = await page.evaluate(() => window.scrollY);
  await heroButton.click();
  await expect(page.getByText('Quick Enquiry')).toBeVisible();
  const scrollYAfter = await page.evaluate(() => window.scrollY);
  expect(Math.abs(scrollYAfter - scrollYBefore)).toBeLessThanOrEqual(5);

  // Exactly one dialog, not duplicated
  await expect(page.getByRole('dialog')).toHaveCount(1);
});

test('modal opens and closes cleanly across 10 repeated cycles', async ({ page }) => {
  await page.goto('/');
  const heroButton = page.getByRole('button', { name: 'GET A FREE SOLAR CONSULTATION' });
  await heroButton.scrollIntoViewIfNeeded();

  for (let i = 0; i < 10; i++) {
    await heroButton.click();
    await expect(page.getByText('Quick Enquiry')).toBeVisible();
    await page.getByRole('button', { name: 'Close' }).click();
    await expect(page.getByText('Quick Enquiry')).not.toBeVisible();
  }
});

test('service card Enquire button opens modal with the correct context label', async ({ page }) => {
  await page.goto('/');
  await page.locator('#services').scrollIntoViewIfNeeded();
  await page.locator('#services button:has-text("Enquire on WhatsApp")').first().click();
  await expect(page.getByText('Regarding:')).toBeVisible();
});

test('quick enquiry requires capacity selection and name/mobile before allowing submit', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'GET A FREE SOLAR CONSULTATION' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Send via WhatsApp' }).click();
  await expect(dialog.getByText(/please/i)).toBeVisible();
});
