const { test, expect } = require('@playwright/test');
const LoginLocators = require('../Constants/LoginFlowLocaters');
const Cred = require('../Constants/Cred');
const Routes = require('../Constants/route');
const TestData = require('../Constants/TestData');

// Reusable login function for other test files
async function loginAsAdmin(page) {
  await page.goto(Routes.adminLoginUrl);

  // Assert username textbox is visible and enabled
  const usernameInput = LoginLocators.usernameInput(page);
  await expect(usernameInput).toBeVisible();
  await expect(usernameInput).toBeEnabled();

  // Assert password textbox is visible and enabled
  const passwordInput = LoginLocators.passwordInput(page);
  await expect(passwordInput).toBeVisible();
  await expect(passwordInput).toBeEnabled();

  // Assert login button is visible and enabled
  const loginButton = LoginLocators.loginButton(page);
  await expect(loginButton).toBeVisible();
  await expect(loginButton).toBeEnabled();

  // Enter credentials
  await usernameInput.fill(Cred.adminEmail);
  await passwordInput.fill(Cred.adminPassword);

  // Click login
  await loginButton.click();

  // Wait for navigation to home page
  await page.waitForURL(/\/admin/, { timeout: 10000 });
}

module.exports = { loginAsAdmin };

test.describe('Admin Login Tests', () => {
  test('Navigate to admin login page and verify elements', async ({ page }) => {
    // Step 1: Navigate to https://dev.evaluate.pyzo.ai/admin
    await page.goto(Routes.adminLoginUrl);

    // Assert page title or URL
    await expect(page).toHaveURL(Routes.adminLoginUrl);

    // Assert username textbox
    const usernameInput = LoginLocators.usernameInput(page);
    await expect(usernameInput).toBeVisible();
    await expect(usernameInput).toBeEnabled();
    await expect(usernameInput).toHaveAttribute('type', 'text');

    // Assert password textbox
    const passwordInput = LoginLocators.passwordInput(page);
    await expect(passwordInput).toBeVisible();
    await expect(passwordInput).toBeEnabled();
    await expect(passwordInput).toHaveAttribute('type', 'password');

    // Assert login button
    const loginButton = LoginLocators.loginButton(page);
    await expect(loginButton).toBeVisible();
    await expect(loginButton).toBeEnabled();
    await expect(loginButton).toHaveText('Login');
  });

  test('Verify Login with Valid credentials', async ({ page }) => {
    // Step 2: Verify Login with Valid credentials
    await page.goto(Routes.adminLoginUrl);

    // a. Username as org1edit@pyzo.com
    const usernameInput = LoginLocators.usernameInput(page);
    await usernameInput.fill(Cred.adminEmail);

    // b. Password as Password123!
    const passwordInput = LoginLocators.passwordInput(page);
    await passwordInput.fill(Cred.adminPassword);

    // c. Click on login
    const loginButton = LoginLocators.loginButton(page);
    await loginButton.click();

    // d. Verify its navigated to home page
    await page.waitForURL(/\/admin/, { timeout: 10000 });
    await expect(page).toHaveURL(/\/admin/);

    // Verify home page elements (assert navigation to home page)
    const jobListingsHeading = LoginLocators.jobListingsHeading(page);
    await expect(jobListingsHeading).toBeVisible();
  });

  test('Verify Login with invalid credentials', async ({ page }) => {
    // Step 3: Verify Login with invalid credentials
    await page.goto(Routes.adminLoginUrl);

    // a. Username as orgoedit@pyzo.com
    const usernameInput = LoginLocators.usernameInput(page);
    await usernameInput.fill(TestData.invalidLoginEmail);

    // b. Password as Password122!
    const passwordInput = LoginLocators.passwordInput(page);
    await passwordInput.fill(TestData.invalidLoginPassword);

    // c. click on login
    const loginButton = LoginLocators.loginButton(page);
    await loginButton.click();

    // d. Verify "Login failed" error message is displayed
    const errorMessage = LoginLocators.errorMessage(page);
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toHaveText(TestData.loginErrorMessage);
  });
});