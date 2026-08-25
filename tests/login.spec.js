import { test, expect } from '@playwright/test';

test('verify logo visible', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Expect a title "to contain" a substring.
  await expect(page.locator("img[alt='company-branding']")).toBeVisible()

  
});

  test('verify login with valid creds', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Expect a title "to contain" a substring.
  
await page.locator('input[name="username"]').fill("Admin")
await page.locator('input[name="password"]').fill("admin123")
  
});