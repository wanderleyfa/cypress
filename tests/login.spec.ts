import { test, expect } from '@playwright/test';

test('Login Test', async ({ page }) => {
  await page.goto('https://login.microsoftonline.com/');
  await page.locator('input[type="email"]').type('wanderleyfa@hotmail.com');
});
