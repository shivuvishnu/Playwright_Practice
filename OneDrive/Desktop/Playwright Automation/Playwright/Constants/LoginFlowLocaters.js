// Login locators for the Login Flow using unique CSS selectors.
// Prefer stable attributes (name, id, type) and avoid relying on placeholder text.
module.exports = {
  // Login form elements - try a set of likely, unique attributes for robustness
  usernameInput: page => page.getByRole('textbox', { name: 'Enter your username' }),
  passwordInput: page => page.getByRole('textbox', { name: 'Enter password' }),
  // Buttons - accept submit buttons and buttons that contain the text 'Login'
  loginButton: page => page.locator('button[type="submit"], input[type="submit"], button:has-text("Login")'),

  // Error message or status alerts
  errorMessage: page => page.locator('[role="status"], .error, .alert, .toast'),

  // Home page verification elements (after successful login)
  jobListingsHeading: page => page.locator('h1:has-text("Job Listings"), h1:has-text("Job Listing")'),
  dashboardHeading: page => page.locator('h1:has-text("Dashboard")')
};