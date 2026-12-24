const { test, expect } = require('@playwright/test');
const LoginLocators = require('../Constants/LoginFlowLocaters');
const Routes = require('../Constants/route');
const Cred = require('../Constants/Cred');

test.describe('Login Flow - Stepwise E2E', () => {
  test('Should navigate, fill credentials and login successfully', async ({ page }) => {
    // Step 1: Navigate to login page
    await page.goto(Routes.adminLoginUrl);
    await expect(page).toHaveURL(Routes.adminLoginUrl);

    // Step 2: Enter username
    const username = LoginLocators.usernameInput(page);
    await expect(username).toBeVisible();
    await expect(username).toBeEnabled();
    await username.fill(Cred.adminEmail);
    await expect(username).toHaveValue(Cred.adminEmail);

    // Step 3: Enter password
    const password = LoginLocators.passwordInput(page);
    await expect(password).toBeVisible();
    await expect(password).toBeEnabled();
    await password.fill(Cred.adminPassword);
    await expect(password).toHaveValue(Cred.adminPassword);

    // Assert radio button presence (if any)
    const radios = page.locator('input[type="radio"]');
    if (await radios.count() > 0) await expect(radios.first()).toBeVisible();

    // Assert checkbox presence (if any)
    const checkboxes = page.locator('input[type="checkbox"]');
    if (await checkboxes.count() > 0) await expect(checkboxes.first()).toBeVisible();

    // Step 4: Click Login button
    const loginBtn = LoginLocators.loginButton(page);
    await expect(loginBtn).toBeVisible();
    await expect(loginBtn).toBeEnabled();

    await Promise.all([
      page.waitForURL(/\/admin/, { timeout: 15000 }).catch(() => {}),
      loginBtn.click()
    ]);

    // Verify navigation
    await expect(page).toHaveURL(/\/admin/);

    // Optionally assert a post-login element
    const heading = LoginLocators.jobListingsHeading(page);
    if (await heading.count() > 0) await expect(heading).toBeVisible();
  });
});
