const { expect } = require('@playwright/test');
const LoginLocators = require('./LoginFlowLocaters');
const Routes = require('./route');
const Cred = require('./Cred');

/**
 * Reusable admin login helper using unique, stable locators.
 * Asserts presence and enabled state of textboxes, buttons, radios, and checkboxes.
 */
async function loginAsAdmin(page, { email = Cred.adminEmail, password = Cred.adminPassword } = {}) {
  // Navigate to login page
  await page.goto(Routes.adminLoginUrl);
  await expect(page).toHaveURL(Routes.adminLoginUrl);

  // Username / Email textbox
  const usernameInput = LoginLocators.usernameInput(page);
  await expect(usernameInput).toBeVisible();
  await expect(usernameInput).toBeEnabled();
  await usernameInput.fill(email);
  await expect(usernameInput).toHaveValue(email);

  // Password textbox
  const passwordInput = LoginLocators.passwordInput(page);
  await expect(passwordInput).toBeVisible();
  await expect(passwordInput).toBeEnabled();
  await passwordInput.fill(password);
  await expect(passwordInput).toHaveValue(password);

  // Radio buttons (if present) - assert at least one visible
  const radioInputs = page.locator('input[type="radio"]');
  if (await radioInputs.count() > 0) {
    await expect(radioInputs.first()).toBeVisible();
  }

  // Checkbox (if present) - commonly for "remember me"
  const checkboxInputs = page.locator('input[type="checkbox"]');
  if (await checkboxInputs.count() > 0) {
    await expect(checkboxInputs.first()).toBeVisible();
  }

  // Login button
  const loginButton = LoginLocators.loginButton(page);
  await expect(loginButton).toBeVisible();
  await expect(loginButton).toBeEnabled();

  // Click login and wait for navigation
  await Promise.all([
    page.waitForURL(/\/admin/, { timeout: 15000 }).catch(() => {}),
    loginButton.click()
  ]);

  // Final sanity check
  await expect(page).toHaveURL(/\/admin/);
}

module.exports = { loginAsAdmin };
