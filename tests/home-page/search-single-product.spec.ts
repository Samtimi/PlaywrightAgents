// spec: specs/greenkart-test-plan.md#12-search-for-single-product
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Home Page and Product Browsing', () => {
  test('Search for Single Product', async ({ page }) => {
    // 1. Navigate to https://rahulshettyacademy.com/seleniumPractise/#/
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    // 2. Click on the search box
    const searchBox = page.getByRole('searchbox', { name: 'Search for Vegetables and' });
    await searchBox.click();
    await expect(searchBox).toBeFocused();

    // 3. Type 'carrot'
    await searchBox.fill('carrot');

    // Verify: Search should filter products in real-time
    // Verify: Only 'Carrot - 1 Kg' product card should be displayed
    await expect(page.getByRole('heading', { name: 'Carrot - 1 Kg' })).toBeVisible();
    
    // Verify that other products are no longer visible (Broccoli, Cauliflower, etc.)
    await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).not.toBeVisible();
    await expect(page.getByRole('heading', { name: 'Cauliflower - 1 Kg' })).not.toBeVisible();

    // 4. Clear the search box
    await searchBox.fill('');

    // Verify: All products should be displayed again
    // Verify: Search results should revert to showing the full product list
    await expect(page.getByRole('heading', { name: 'Carrot - 1 Kg' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Cauliflower - 1 Kg' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Cucumber - 1 Kg' })).toBeVisible();
  });
});
