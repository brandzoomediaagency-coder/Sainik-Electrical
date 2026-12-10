import { test, expect } from '@playwright/test';

test.describe('Government Solar Subsidy calculator (UI)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/government-solar-subsidy');
  });

  test('Uttar Pradesh, residential, 3 kW shows combined total of ₹1,08,000', async ({ page }) => {
    await page.selectOption('#sc-state', 'uttar-pradesh');
    await page.getByRole('button', { name: '3 kW', exact: true }).click();
    await page.getByRole('button', { name: 'Calculate My Potential Subsidy' }).click();
    const calculator = page.locator('#calculator');
    await expect(calculator.getByText('₹1,08,000')).toBeVisible();
  });

  test('Bihar, residential, CAPEX, 3 kW shows ₹98,000', async ({ page }) => {
    await page.selectOption('#sc-state', 'bihar');
    await page.selectOption('#sc-bihar', 'capex');
    await page.getByRole('button', { name: '3 kW', exact: true }).click();
    await page.getByRole('button', { name: 'Calculate My Potential Subsidy' }).click();
    const calculator = page.locator('#calculator');
    await expect(calculator.getByText('₹98,000')).toBeVisible();
  });

  test('Bihar, RESCO route shows a verification message, not an invented figure', async ({ page }) => {
    await page.selectOption('#sc-state', 'bihar');
    await page.selectOption('#sc-bihar', 'resco');
    await page.getByRole('button', { name: '3 kW', exact: true }).click();
    await page.getByRole('button', { name: 'Calculate My Potential Subsidy' }).click();
    const calculator = page.locator('#calculator');
    await expect(calculator.getByText('requires verification')).toBeVisible();
  });

  test('West Bengal, SC category, 3 kW shows ₹93,000', async ({ page }) => {
    await page.selectOption('#sc-state', 'west-bengal');
    await page.selectOption('#sc-wb', 'sc');
    await page.getByRole('button', { name: '3 kW', exact: true }).click();
    await page.getByRole('button', { name: 'Calculate My Potential Subsidy' }).click();
    const calculator = page.locator('#calculator');
    await expect(calculator.getByText('₹93,000').first()).toBeVisible();
  });

  test('West Bengal, general category shows central-only amount', async ({ page }) => {
    await page.selectOption('#sc-state', 'west-bengal');
    await page.selectOption('#sc-wb', 'other');
    await page.getByRole('button', { name: '3 kW', exact: true }).click();
    await page.getByRole('button', { name: 'Calculate My Potential Subsidy' }).click();
    const calculator = page.locator('#calculator');
    await expect(calculator.getByText('Total Potential Assistance')).toBeVisible();
    await expect(calculator.locator('text=₹78,000').first()).toBeVisible();
  });

  test('commercial customer type does not show a residential subsidy figure', async ({ page }) => {
    await page.selectOption('#sc-customer', 'commercial');
    await page.getByRole('button', { name: 'Calculate My Potential Subsidy' }).click();
    const calculator = page.locator('#calculator');
    await expect(calculator.getByText('requires verification')).toBeVisible();
    await expect(calculator.getByText('does not apply to commercial or industrial')).toBeVisible();
  });

  test('custom capacity input produces a calculated result', async ({ page }) => {
    await page.getByRole('button', { name: 'Custom' }).click();
    await page.fill('input[placeholder="Enter capacity in kW"]', '2.5');
    await page.getByRole('button', { name: 'Calculate My Potential Subsidy' }).click();
    const calculator = page.locator('#calculator');
    await expect(calculator.getByText('Total Potential Assistance')).toBeVisible();
  });

  test('disclaimer is shown alongside the calculated result', async ({ page }) => {
    await page.getByRole('button', { name: 'Calculate My Potential Subsidy' }).click();
    const calculator = page.locator('#calculator');
    await expect(calculator.getByText(/not guaranteed/i)).toBeVisible();
  });

  test('WhatsApp enquiry from a comparison card includes the state name', async ({ page, context }) => {
    const [popup] = await Promise.all([
      context.waitForEvent('page'),
      page.locator('a:has-text("Enquire on WhatsApp")').first().click(),
    ]);
    expect(decodeURIComponent(popup.url()).replace(/\+/g, ' ')).toMatch(/Uttar Pradesh|Bihar|West Bengal/);
  });

  test('no horizontal overflow on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/government-solar-subsidy');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
});

test('nav includes a link to the subsidy page', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop nav is hidden behind the hamburger menu on mobile viewports');
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Subsidy' }).click();
  await expect(page).toHaveURL(/\/government-solar-subsidy$/);
});

test('homepage subsidy section links through to the calculator', async ({ page }) => {
  await page.goto('/');
  await page.locator('#subsidy-heading').scrollIntoViewIfNeeded();
  await page.getByRole('link', { name: 'Check My Solar Subsidy' }).click();
  await expect(page).toHaveURL(/\/government-solar-subsidy#calculator$/);
});
