// Playwright-recommended, unique locators for the Add Job Listing flow.
// Avoid placeholder attributes and prefer accessible queries (getByLabel, getByRole, getByText, getByPlaceholder).
module.exports = {
  // Step 2: Add New Listing Button
  addNewListingButton: page => page.getByText('Add New Listing', { exact: true }),

  // Section 1: Basic Job Details
  jobTitleInput: page => page.getByRole('textbox', { name: 'eg. senior product manager' }),
  jobDescriptionInput: page => page.getByRole('textbox', { name: 'eg. Own product roadmap and execution for one or more AI-first products' }),
  companyNameInput: page => page.getByRole('textbox', { name: /eg\. XYZ Corp/i }),
  rolesResponsibilitiesInput: page => page.getByRole('textbox', { name: 'eg. Manage product lifecycle from ideation to launch' }),
  aboutCompanyInput: page => page.getByRole('textbox', { name: /eg\. leading AI startup transforming industries/i }),

  // Step 8: Next Button
  nextButton: page => page.getByRole('button', { name: /next|continue/i }),

  // Section 2: Skills & Experience
  skillsRequiredInput: page => page.getByRole('textbox', { name: 'eg: Product management experience in B2B SaaS or AI products' }),
  minimumExperienceInput: page => page.locator('input[type="number"]'),
  maximumExperienceInput: page => page.getByRole('textbox', { name: /Maximum years of experience/i }),
  minimumSalaryInput: page => page.getByRole('textbox', { name: 'Minimum expected salary (in LPA)' }),
  maximumSalaryInput: page => page.getByRole('textbox', { name: 'Maximum expected salary (in LPA)' }),

  // Step 8: Next Button1
  nextButton1: page => page.getByRole('button', { name: 'Next' }),

  // Job Type, Location, Languages
  jobTypeSelect: page => page.locator("//body/div/div/div/div/div/div/div/div/div/div/div/div/div/div[1]/div[1]"),
  workLocationInput: page => page.getByRole('textbox', { name: 'eg: Bangalore, Mumbai or remote' }),
  allowedLanguagesSelect: page => page.getByRole('button', { name: 'Select Languages' }),
  Hindilan: page => page.getByText('Hindi', { exact: true }),
  Englishlan: page => page.getByText('English', { exact: true }),
  Hinglishlan: page => page.getByText('Hinglish', { exact: true }),

  // Step 17: Custom Field Section
  addCustomFieldButton: page => page.getByRole('button', { name: /add custom field|add field/i }),
  fieldTypeSelect: page => page.getByRole('button', { name: 'Select option' }),
  Textbox: page => page.getByTestId('custom-dropdown-option--0'),
  mandatoryToggle: page => page.locator("//button[contains(@aria-checked,'false')]"),
  customQuestionInput: page => page.locator("input[placeholder='Enter']"),


  // Step 18: Submit Button
  submitButton: page => page.getByRole('button', { name: /^submit|create job|save listing/i }),

  // Skill Mapping Section (Steps 21-22)
  skillMappingTextBox: page => page.locator("//body/div[@id='__next']/div/div/div[@class='css-1v0ni0h']/div[@class='css-14r34si']/div[@class='css-8bvcmh']/div[@class='h-screen overflow-y-auto']/div[@class='px-5 py-5']/div[@class='bg-white rounded-lg shadow-sm']/div[@class='p-6']/div[@class='space-y-4']/div[2]/div[1]/div[1]"),
  definitionDropdown: page => page.locator('div').filter({ hasText: 'Application' }).first(),
  levelDropdown: page => page.locator("div[class='space-y-4'] div:nth-child(1) div:nth-child(3)"),
  approachTextfield: page => page.locator("div[class='p-6'] div:nth-child(1) div:nth-child(4) div:nth-child(1) div:nth-child(1) textarea:nth-child(1)"),
  saveMappingButton: page => page.getByRole('button', { name: /^save|save mapping/i }),

  // Success Messages (Steps 19, 20, 23)
  skillMappingSuccessMessage: page => page.getByText(/Skill mapping generated successfully/i),
  jobListingSuccessMessage: page => page.getByText(/Job listing created successfully/i),
  savingSuccessMessage: page => page.getByText(/Skill mapping saved successfully/i),

  // Common Elements
  alertMessage: page => page.getByRole('alert'),
  pageHeading: page => page.getByRole('heading')
};
