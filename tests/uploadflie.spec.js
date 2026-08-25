import { test, expect } from '@playwright/test';

test('verify file upload', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/upload')

  await page.locator("#file-upload").setInputFiles('./test-results\.last-run.json')

  // Expect a title "to contain" a substring.
  
  
});
