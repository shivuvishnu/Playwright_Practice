// Playwright-recommended, unique locators for Job Listing Actions.
// Avoid placeholder attributes and prefer accessible queries (getByLabel, getByRole, getByText, locator).
module.exports = {
  // Search field (reuse from homepage if needed, but define here if specific)
  searchByJobTitleInput: page => page.getByRole('textbox', { name: 'Search By Job Title..' }),

  // Action buttons in table rows
  getEditButtonForJob: (page, jobTitle) => page.locator('tr').filter({ hasText: jobTitle }).getByRole('button', { name: 'Edit' }),
  getViewButtonForJob: (page, jobTitle) => page.locator('tr').filter({ hasText: jobTitle }).getByRole('button', { name: 'View' }),
  getCopyButtonForJob: (page, jobTitle) => page.locator('tr').filter({ hasText: jobTitle }).getByRole('button', { name: 'Copy' }),
  getArchiveButtonForJob: (page, jobTitle) => page.locator('tr').filter({ hasText: jobTitle }).getByRole('button', { name: 'Archive' }),

  // Edit form fields
  aboutCompanyField: page => page.getByRole('textbox', { name: /eg\. leading AI startup transforming industries/i }),
  skillsRequiredField: page => page.getByRole('textbox', { name: 'eg: Product management experience in B2B SaaS or AI products' }),
  jobLocationField: page => page.getByRole('textbox', { name: 'eg: Bangalore, Mumbai or remote' }),

  // Buttons
  nextButton: page => page.getByRole('button', { name: 'Next' }),
  updateButton: page => page.getByRole('button', { name: 'Update' }),
  saveButton: page => page.getByRole('button', { name: 'Save' }),

  // Messages
  skillMappingSuccessMessage: page => page.getByText('Skill mapping generated successfully!'),
  jobListingUpdatedMessage: page => page.getByText('Job listing updated successfully!'),
  parameterMappingSavedMessage: page => page.getByText('Parameter mapping saved successfully!'),
  interviewUrlCopiedMessage: page => page.getByText('Interview URL copied to clipboard!'),
  jobArchivedMessage: page => page.getByText('Job archived successfully!'),
  skillsUpdatedMessage: page => page.getByText('Skills updated successfully!'),

  // View page elements
  automationEngineerText: page => page.locator('h1:visible'),
  companyNameText: page => page.getByText('Company Name'),
  jobDescriptionText: page => page.locator(':text-is("Job Description")'),
  rolesResponsibilityText: page => page.getByText('Roles & Responsibility'),
  aboutCompanyText: page => page.getByText('About Company'),
  skillsRequiredText: page => page.getByText('Skills Required'),
  expectedYearsExperienceText: page => page.getByText('Enter Expected Years Of Experience'),
  expectedSalaryText: page => page.getByText('Enter Expected Salary (In LPA)'),
  expectedModeWorkText: page => page.getByText('Select Expected Mode Of Work'),
  allowedLanguagesText: page => page.getByText('Allowed Languages'),

  // Application Statistics
  applicationStatisticsText: page => page.getByText('Application Statistics'),
  topApplicationText: page => page.locator(':text("Total Applications")'),
  shortlistedText: page => page.getByText('Shortlisted'),
  interviewsScheduledText: page => page.getByText('Interviews Scheduled'),

  // Buttons in view
  copyJobListingLinkButton: page => page.getByRole('button', { name: 'Copy job listing link' }),
  archiveButton: page => page.getByRole('button', { name: 'Archive' }),
  qaParameterSection: page => page.getByText('Q&A Parameter'),
  editQaParameterButton: page => page.getByRole('button', { name: 'Edit Q&A parameter' }),

  // Breadcrumb
  jobListingsBreadcrumb: page => page.getByText('Job Listings'),

  // Additional buttons
  copyIcon: page => page.getByRole('button', { name: 'Copy' }), // Assuming it's the copy icon under actions
  archiveIcon: page => page.getByRole('button', { name: 'Archive' }) // Assuming it's the archive icon under actions
};
