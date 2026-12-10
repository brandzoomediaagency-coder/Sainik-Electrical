import { test, expect, Page } from '@playwright/test';

async function setInputs(page: Page, eimp: number | string, eexp: number | string, ebf: number | string, tariff: number | string) {
  await page.fill('#eimp', String(eimp));
  await page.fill('#eexp', String(eexp));
  await page.fill('#ebf', String(ebf));
  await page.fill('#tariff', String(tariff));
}

test.beforeEach(async ({ page }) => {
  await page.goto('/net-metering');
});

test('Case 1: Eimp=300, Eexp=100, Ebf=0, T=8 -> 200 kWh / ₹1600 / CF 0', async ({ page }) => {
  await setInputs(page, 300, 100, 0, 8);
  await expect(page.getByText('200.00')).toBeVisible();
  await expect(page.getByText('₹1600.00')).toBeVisible();
});

test('Case 2: Eimp=100, Eexp=200, Ebf=50, T=8 -> ₹0, carry-forward 150 kWh', async ({ page }) => {
  await setInputs(page, 100, 200, 50, 8);
  await expect(page.getByText('₹0.00')).toBeVisible();
  await expect(page.getByText('150.00')).toBeVisible();
});

test('Case 3: Eimp=300, Eexp=100, Ebf=150, T=8 -> 50 kWh / ₹400 / CF 0', async ({ page }) => {
  await setInputs(page, 300, 100, 150, 8);
  await expect(page.getByText('50.00')).toBeVisible();
  await expect(page.getByText('₹400.00')).toBeVisible();
});

test('zero tariff still shows the correct chargeable energy (not 0 kWh)', async ({ page }) => {
  await setInputs(page, 300, 100, 0, 0);
  await expect(page.getByText('200.00')).toBeVisible(); // chargeable energy independent of tariff
  await expect(page.getByText('₹0.00')).toBeVisible(); // bill is zero only because tariff is zero
});

test('negative input shows a validation error instead of a bogus result', async ({ page }) => {
  await setInputs(page, -50, 100, 0, 8);
  await expect(page.getByText(/valid, non-negative/i)).toBeVisible();
});

test('decimal inputs compute correctly', async ({ page }) => {
  await setInputs(page, 150.5, 75.25, 10.1, 7.5);
  await expect(page.getByText('65.15')).toBeVisible();
});
