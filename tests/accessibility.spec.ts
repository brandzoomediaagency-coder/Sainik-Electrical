import { test, expect } from '@playwright/test';

const ROUTES = [
  '/', '/about', '/solar-solutions', '/solar-solutions/on-grid', '/solar-solutions/off-grid',
  '/solar-solutions/hybrid', '/net-metering', '/government-solar-subsidy', '/projects', '/faqs',
  '/contact', '/privacy-policy', '/terms-and-conditions',
];

test.describe('Heading hierarchy and image alt text', () => {
  for (const route of ROUTES) {
    test(`${route} has exactly one h1, no heading-level skips, and every image has an alt attribute`, async ({ page }) => {
      await page.goto(route);
      const result = await page.evaluate(() => {
        const h1Count = document.querySelectorAll('h1').length;
        const images = Array.from(document.querySelectorAll('img'));
        const missingAlt = images.filter((img) => !img.hasAttribute('alt')).length;
        const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((h) => Number(h.tagName[1]));
        let skip = false;
        for (let i = 1; i < headings.length; i++) {
          if (headings[i] - headings[i - 1] > 1) skip = true;
        }
        return { h1Count, missingAlt, skip };
      });
      expect(result.h1Count).toBe(1);
      expect(result.missingAlt).toBe(0);
      expect(result.skip).toBe(false);
    });
  }
});

test.describe('Quick-enquiry modal accessibility', () => {
  test('moves focus into the dialog on open, traps Tab within it, and closes on Escape returning focus to the trigger', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('button', { name: 'GET A FREE SOLAR CONSULTATION' });
    await trigger.click();

    await expect(page.locator('#qe-name')).toBeFocused();

    // Tab all the way through; focus should never leave the dialog.
    for (let i = 0; i < 15; i++) {
      await page.keyboard.press('Tab');
      const inside = await page.evaluate(() => {
        const dialog = document.querySelector('[role="dialog"]');
        return dialog ? dialog.contains(document.activeElement) : false;
      });
      expect(inside).toBe(true);
    }

    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
    await expect(trigger).toBeFocused();
  });
});
