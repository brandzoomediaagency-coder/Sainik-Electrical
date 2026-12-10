import { test, expect } from '@playwright/test';

test.describe('Full enquiry form', () => {
  test('rejects submission with missing required fields', async ({ page }) => {
    await page.goto('/contact');
    await page.locator('button[type="submit"]:has-text("Submit")').click();
    await expect(page.getByText('Please enter your full name.')).toBeVisible();
  });

  test('rejects an invalid mobile number', async ({ page }) => {
    await page.goto('/contact');
    await page.fill('#name', 'Test User');
    await page.fill('#mobile', '12345');
    await page.fill('#city', 'Kolkata');
    await page.check('#consent');
    await page.locator('button[type="submit"]:has-text("Submit")').click();
    await expect(page.getByText(/valid 10-digit Indian mobile number/i)).toBeVisible();
  });

  test('valid submission opens WhatsApp with submitted details and redirects to /thank-you', async ({ page, context }) => {
    await page.goto('/contact');
    await page.fill('#name', 'Automated Test');
    await page.fill('#mobile', '9876543210');
    await page.selectOption('#serviceArea', { index: 1 });
    await page.fill('#city', 'Mau Town');
    await page.fill('#capacityKw', '5');
    await page.check('#consent');

    const [popup] = await Promise.all([
      context.waitForEvent('page'),
      page.locator('button[type="submit"]:has-text("Submit")').click(),
    ]);

    const decoded = decodeURIComponent(popup.url()).replace(/\+/g, ' ');
    expect(popup.url()).toContain('918090650626');
    expect(decoded).toContain('Automated Test');
    expect(decoded).toContain('5 kW');
    await expect(page).toHaveURL(/\/thank-you\?name=Automated/);
  });
});
