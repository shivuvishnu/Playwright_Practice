import { test, expect } from '@playwright/test';

test('Login Test', async ({ page }) => {

  // Navigate to login page
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Enter username
  await page.fill('#username', 'Admin');

  // Enter password
  await page.fill('#password', 'admin123');

  // Click login button
  await page.click('#loginButton');

//   // Validate successful login
//   await expect(page).toHaveURL('https://example.com/dashboard');
});
