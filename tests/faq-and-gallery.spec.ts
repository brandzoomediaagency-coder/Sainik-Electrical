import { test, expect } from '@playwright/test';

test.describe('FAQ accordion', () => {
  test('is single-open: opening one item closes the previously open one', async ({ page }) => {
    await page.goto('/faqs');
    const buttons = page.locator('h3 > button');
    // The first item is open by default; clicking the second should open
    // it and close the first, not leave both open.
    await expect(buttons.nth(0)).toHaveAttribute('aria-expanded', 'true');
    await buttons.nth(1).click();
    await expect(buttons.nth(0)).toHaveAttribute('aria-expanded', 'false');
    await expect(buttons.nth(1)).toHaveAttribute('aria-expanded', 'true');
  });

  test('supports keyboard activation', async ({ page }) => {
    await page.goto('/faqs');
    const buttons = page.locator('h3 > button');
    await buttons.nth(2).focus();
    await page.keyboard.press('Enter');
    await expect(buttons.nth(2)).toHaveAttribute('aria-expanded', 'true');
  });

  test('search narrows results and shows an empty state for no matches', async ({ page }) => {
    await page.goto('/faqs');
    const search = page.getByLabel('Search FAQs');
    await search.fill('net metering');
    await expect(page.locator('h3 > button').first()).toBeVisible();
    await search.fill('zzz_no_such_term_zzz');
    await expect(page.getByText('No FAQs match your search.')).toBeVisible();
  });
});

test.describe('Project gallery', () => {
  test('category filters narrow the visible items', async ({ page }) => {
    await page.goto('/projects');
    const allCount = await page.locator('[role="button"][tabindex="0"]').count();
    await page.getByRole('tab', { name: 'Rooftop Solar Installations', exact: true }).click();
    const filteredCount = await page.locator('[role="button"][tabindex="0"]').count();
    expect(filteredCount).toBeLessThanOrEqual(allCount);
    expect(filteredCount).toBeGreaterThan(0);
  });

  test('lightbox opens on click and closes on Escape', async ({ page }) => {
    await page.goto('/projects');
    await page.locator('[role="button"][tabindex="0"]').first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('lightbox closes on clicking the close button', async ({ page }) => {
    await page.goto('/projects');
    await page.locator('[role="button"][tabindex="0"]').first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: 'Close photo preview' }).click();
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });
});
