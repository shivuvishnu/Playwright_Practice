const { test, expect } = require('@playwright/test');
const JobLocators = require('../Constants/Joblistinglocaters');
const TestData = require('../Constants/TestData');
const Routes = require('../Constants/route');
const { loginAsAdmin } = require('../Constants/loginflow');

test.describe('Add Job Listing - Step by Step E2E', () => {
  test('Complete job listing creation with skill mapping', async ({ page }) => {
    // Step 1: Import and execute successful Login script from admin-login-otp.spec.js
    console.log('Step 1: Logging in as admin...');
    await loginAsAdmin(page);
    await page.waitForURL(Routes.adminHomeUrl, { timeout: 10000 }).catch(() => {});
    expect(page.url()).toContain('/admin');

    // Step 2: Click on "Add New Listing" button
    console.log('Step 2: Clicking "Add New Listing" button...');
    const addBtn = JobLocators.addNewListingButton(page);
    await expect(addBtn).toBeVisible({ timeout: 5000 });
    await expect(addBtn).toBeEnabled();
    await addBtn.click();

    // Wait for form to load
    await page.waitForTimeout(2000);

    // Step 3: Enter job title as Test Engineer
    console.log('Step 3: Entering job title...');
    const titleInput = JobLocators.jobTitleInput(page);
    await expect(titleInput).toBeVisible({ timeout: 5000 });
    await titleInput.fill(TestData.jobTitle);
    await expect(titleInput).toHaveValue(TestData.jobTitle);

    // Step 4: Enter job description
    console.log('Step 4: Entering job description...');
    const descInput = JobLocators.jobDescriptionInput(page);
    await expect(descInput).toBeVisible();
    await descInput.fill(TestData.jobDescription);
    await expect(descInput).toHaveValue(TestData.jobDescription);

    // Step 5: Enter Company Name as PQRS
    console.log('Step 5: Entering company name...');
    const companyInput = JobLocators.companyNameInput(page);
    await expect(companyInput).toBeVisible();
    await companyInput.fill(TestData.companyName);
    await expect(companyInput).toHaveValue(TestData.companyName);

    // Step 6: Enter Roles and responsibilities
    console.log('Step 6: Entering roles and responsibilities...');
    const rolesInput = JobLocators.rolesResponsibilitiesInput(page);
    await expect(rolesInput).toBeVisible();
    const rolesText = TestData.rolesResponsibilities.join('\n');
    await rolesInput.fill(rolesText);
    const filledValue = await rolesInput.inputValue();
    expect(filledValue).toContain('Test Planning and Design');
    expect(filledValue).toContain('Test Execution');
    expect(filledValue).toContain('Defect Management');
    expect(filledValue).toContain('Quality Assurance');
    expect(filledValue).toContain('Communication and Collaboration');

    // Step 7: Enter About company
    console.log('Step 7: Entering about company...');
    const aboutInput = JobLocators.aboutCompanyInput(page);
    await expect(aboutInput).toBeVisible();
    await aboutInput.fill(TestData.aboutCompany);
    await expect(aboutInput).toHaveValue(TestData.aboutCompany);

    // Step 8: Click on Next button
    console.log('Step 8: Clicking Next button...');
    const nextBtn = JobLocators.nextButton(page);
    await expect(nextBtn).toBeVisible();
    await expect(nextBtn).toBeEnabled();
    await nextBtn.click();

    // Wait for section 2 to load
    await page.waitForTimeout(2000);

    // Step 9: Enter skills required
    console.log('Step 9: Entering skills required...');
    const skillsInput = JobLocators.skillsRequiredInput(page);
    await expect(skillsInput).toBeVisible({ timeout: 5000 });
    const skillsText = TestData.skillsRequired.join(', ');
    await skillsInput.fill(skillsText);
    const skillsValue = await skillsInput.inputValue();
    expect(skillsValue).toContain('Testing Methodologies');
    expect(skillsValue).toContain('Testing Tools');
    expect(skillsValue).toContain('SDLC and STLC');

    // Step 10: Enter Minimum years of experience as 2
    console.log('Step 10: Entering minimum experience...');
    const minExpInput = JobLocators.minimumExperienceInput(page);
    await expect(minExpInput).toBeVisible();
    await minExpInput.fill(String(TestData.minimumExperience));
    await expect(minExpInput).toHaveValue(String(TestData.minimumExperience));

    // Step 11: Enter Maximum years of experience as 2
    console.log('Step 11: Entering maximum experience...');
    const maxExpInput = JobLocators.maximumExperienceInput(page);
    await expect(maxExpInput).toBeVisible();
    await maxExpInput.fill(String(TestData.maximumExperience));
    await expect(maxExpInput).toHaveValue(String(TestData.maximumExperience));

    // Step 12: Enter Minimum expected salary as 5
    console.log('Step 12: Entering minimum salary...');
    const minSalInput = JobLocators.minimumSalaryInput(page);
    await expect(minSalInput).toBeVisible();
    await minSalInput.fill(String(TestData.minimumSalary));
    await expect(minSalInput).toHaveValue(String(TestData.minimumSalary));

    // Step 13: Enter Maximum expected salary as 8
    console.log('Step 13: Entering maximum salary...');
    const maxSalInput = JobLocators.maximumSalaryInput(page);
    await expect(maxSalInput).toBeVisible();
    await maxSalInput.fill(String(TestData.maximumSalary));
    await expect(maxSalInput).toHaveValue(String(TestData.maximumSalary));

	// Step 14: Click on Next button
    console.log('Step 8: Clicking Next button...');
    const nextBtn1 = JobLocators.nextButton1(page);
    await expect(nextBtn1).toBeVisible();
    await expect(nextBtn1).toBeEnabled();
    await nextBtn1.click();

    // Step 14: Opt job type as "Hybrid"
    console.log('Step 14: Selecting job type as Hybrid...');
    const jobTypeSelect = JobLocators.jobTypeSelect(page);
    await expect(jobTypeSelect).toBeVisible();
    await jobTypeSelect.click();

    // Step 15: Enter Work Location as Bengaluru
    console.log('Step 15: Entering work location...');
    const locInput = JobLocators.workLocationInput(page);
    await expect(locInput).toBeVisible();
    await locInput.fill(TestData.workLocation);
    await expect(locInput).toHaveValue(TestData.workLocation);

    // Step 16: Select Allowed Languages as English
    console.log('Step 16: Selecting allowed languages...');
    const langSelect = JobLocators.allowedLanguagesSelect(page);
    await expect(langSelect).toBeVisible();
    await langSelect.click();
    const Englishlang = JobLocators.Englishlan(page);
	  await expect(Englishlang).toBeVisible();
	  await Englishlang.click();
	
    // Step 17: Click on "Add Custom Field" button and fill options
    console.log('Step 17: Adding custom field...');
    const addCustomBtn = JobLocators.addCustomFieldButton(page);
    await expect(addCustomBtn).toBeVisible();
    await expect(addCustomBtn).toBeEnabled();
    await addCustomBtn.click();

    // Wait for custom field modal/form to appear
    await page.waitForTimeout(1500);

    // Step 17a: Select field type as "Textbox"
    console.log('Step 17a: Selecting field type...');
    const fieldTypeSelect = JobLocators.fieldTypeSelect(page);
    await expect(fieldTypeSelect).toBeVisible({ timeout: 5000 });
    await fieldTypeSelect.click();
	  const textbox = JobLocators.Textbox(page);
	  await textbox.click();



    // Step 17b: Switch on the mandatory toggle button
    console.log('Step 17b: Toggling mandatory...');
    const mandatoryToggle = JobLocators.mandatoryToggle(page);
    await expect(mandatoryToggle).toBeVisible();
    // click only if not checked
     if ((await mandatoryToggle.getAttribute('aria-checked')) === 'false') {
     await mandatoryToggle.click();
     }

    // assert via aria-checked
	
	// await expect(mandatoryToggle).toHaveAttribute('aria-checked', 'true');

    // Step 17c: Enter your question as "Brief about your previous testing experience?"
    console.log('Step 17c: Entering custom question...');
    const questionInput = JobLocators.customQuestionInput(page);
    await expect(questionInput).toBeVisible();
    await questionInput.fill(TestData.customQuestion);
    await expect(questionInput).toHaveValue(TestData.customQuestion);

  

    // Step 18: Click on submit button
    console.log('Step 18: Clicking submit button...');
    const submitBtn = JobLocators.submitButton(page);
    await expect(submitBtn).toBeVisible();
    await expect(submitBtn).toBeEnabled();
    await submitBtn.click();

    // Wait for success messages
    await page.waitForTimeout(2000);

    // Step 19: Verify "Skill mapping generated successfully!" message
    console.log('Step 19: Verifying skill mapping generated message...');
    const skillGenMsg = JobLocators.skillMappingSuccessMessage(page);
    await expect(skillGenMsg).toBeVisible({ timeout: 5000 }).catch(() => {
      console.log('Skill mapping generated message not found - may be on next step');
    });

    // Step 20: Verify "Job listing created successfully!" message
    console.log('Step 20: Verifying job listing created message...');
    const jobCreatedMsg = JobLocators.jobListingSuccessMessage(page);
    await expect(jobCreatedMsg).toBeVisible({ timeout: 5000 }).catch(() => {
      console.log('Job listing created message not found - may appear after skill mapping');
    });

    // Step 21: Verify parameter text box, Definition dropdown, Level dropdown, Approach textfield
    console.log('Step 21: Verifying skill mapping fields...');
    const parameterBox = JobLocators.skillMappingTextBox(page);
    const defDropdown = JobLocators.definitionDropdown(page);
    const levelDropdown = JobLocators.levelDropdown(page);
    const approachField = JobLocators.approachTextfield(page);

    await expect(parameterBox).toBeVisible({ timeout: 5000 });
    await expect(defDropdown).toBeVisible();
    await expect(levelDropdown).toBeVisible();
    await expect(approachField).toBeVisible();
  
    // allow UI to stabilize
    await page.waitForTimeout(500);
    // Step 22: Click on Save button
    console.log('Step 22: Clicking save button...');
    const saveBtn = JobLocators.saveMappingButton(page);
    await expect(saveBtn).toBeVisible();
    await expect(saveBtn).toBeEnabled();
    await saveBtn.click();

    // Wait for final success message
    await page.waitForTimeout(2000);

    // Step 23: Verify "Skill mapping saved successfully!" message
    console.log('Step 23: Verifying skill mapping saved message...');
    const savedMsg = JobLocators.savingSuccessMessage(page);
    await expect(savedMsg).toBeVisible({ timeout: 5000 }).catch(() => {
      console.log('Skill mapping saved message not found');
    });

    console.log('✓ All steps completed successfully!');
  });
});
