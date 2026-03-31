// spec: specs/greenkart-test-plan.md#21-increase-product-quantity
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Quantity Management', () => {
  test('Increase Product Quantity', async ({ page }) => {
    // 1. Navigate to https://rahulshettyacademy.com/seleniumPractise/#/
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    // 2. View the home page with all products
    // Verify: Product cards should display quantity spinbutton with default value '1'
    const broccoliProduct = page.getByRole('heading', { name: 'Brocolli - 1 Kg' });
    await expect(broccoliProduct).toBeVisible();

    // Get the quantity spinbutton for Broccoli (first product)
    const broccoliQuantitySpinbutton = page.getByRole('spinbutton').first();
    await expect(broccoliQuantitySpinbutton).toHaveValue('1');

    // Get the plus button for Broccoli (next to the spinbutton we just got)
    const broccoliQuantitySection = broccoliQuantitySpinbutton.locator('..');
    const broccoliPlusButton = broccoliQuantitySection.getByRole('link', { name: '+' });

    // 3. Click the '+' button next to the Broccoli product
    // Verify: Quantity spinbutton should increase by 1
    await broccoliPlusButton.click();
    await expect(broccoliQuantitySpinbutton).toHaveValue('2');

    // 4. Click the '+' button multiple times (5 times total)
    // Verify: Quantity should increase with each click
    await broccoliPlusButton.click();
    await expect(broccoliQuantitySpinbutton).toHaveValue('3');

    await broccoliPlusButton.click();
    await expect(broccoliQuantitySpinbutton).toHaveValue('4');

    await broccoliPlusButton.click();
    await expect(broccoliQuantitySpinbutton).toHaveValue('5');

    // Final quantity should be '6'
    await broccoliPlusButton.click();
    await expect(broccoliQuantitySpinbutton).toHaveValue('6');
  });
});
