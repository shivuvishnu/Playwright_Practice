const { test, expect } = require('@playwright/test');
const { loginAsAdmin } = require('../Constants/loginflow');
const JobListingActionsLocators = require('../Constants/Job-listing-actions');
const Routes = require('../Constants/route');
const TestData = require('../Constants/TestData');

test.describe('Job Listing Actions', () => {
  test('Perform various actions on job listings', async ({ page }) => {
    // // 1. Maximize the window
    // await page.setViewportSize({ width: 1900, height: 1080 });

 // Step 1: Import and execute successful Login script from admin-login-otp.spec.js
        console.log('Step 1: Logging in as admin...');
        await loginAsAdmin(page);
        await page.waitForURL(Routes.adminHomeUrl, { timeout: 10000 }).catch(() => {});
        expect(page.url()).toContain('/admin');

    // 3. Search Automation Engineer in Search by job title text field
    const searchInput = JobListingActionsLocators.searchByJobTitleInput(page);
    await expect(searchInput).toBeVisible();
    await searchInput.fill(TestData.searchJobTitle);
    await expect(searchInput).toHaveValue(TestData.searchJobTitle);

    // 4. Click on Edit icon
    const editButton = JobListingActionsLocators.getEditButtonForJob(page, TestData.searchJobTitle);
    await expect(editButton).toBeVisible();
    await editButton.click();

    // 5. Edit some fields like About company as PQRS
    const aboutCompanyField = JobListingActionsLocators.aboutCompanyField(page);
    await expect(aboutCompanyField).toBeVisible();
    await aboutCompanyField.fill('PQRS');

    // 6. Click on next
    const nextButton1 = JobListingActionsLocators.nextButton(page);
    await expect(nextButton1).toBeVisible();
    await nextButton1.click();

    // 7. Edit some fields like Skills Required as PQRS
    const skillsRequiredField = JobListingActionsLocators.skillsRequiredField(page);
    await expect(skillsRequiredField).toBeVisible();
    await skillsRequiredField.fill('Management, Leadership');

    // 8. Click on next
    const nextButton2 = JobListingActionsLocators.nextButton(page);
    await expect(nextButton2).toBeVisible();
    await nextButton2.click();

    // 9. With existing data add Hyderabad text in Job Location field
    const jobLocationField = JobListingActionsLocators.jobLocationField(page);
    await expect(jobLocationField).toBeVisible();
    const currentValue = await jobLocationField.inputValue();
    await jobLocationField.fill(currentValue + ' Hyderabad');

    // 10. Click on update button
    const updateButton = JobListingActionsLocators.updateButton(page);
    await expect(updateButton).toBeVisible();
    await updateButton.click();

    // 11. Skill mapping generated successfully! message should be displayed
    const skillMappingMessage = JobListingActionsLocators.skillMappingSuccessMessage(page);
    await expect(skillMappingMessage).toBeVisible();

    // 12. Job listing updated successfully! message should be displayed
    const jobUpdatedMessage = JobListingActionsLocators.jobListingUpdatedMessage(page);
    await expect(jobUpdatedMessage).toBeVisible();

    // 13. Click on Save button
    const saveButton = JobListingActionsLocators.saveButton(page);
    await expect(saveButton).toBeVisible();
    await saveButton.click();

    // 14. Parameter mapping saved successfully! message should be displayed
    const parameterSavedMessage = JobListingActionsLocators.parameterMappingSavedMessage(page);
    await expect(parameterSavedMessage).toBeVisible();

    // 15. Search Automation Engineer in Search by job title text field
    await searchInput.fill(TestData.searchJobTitle);
    await expect(searchInput).toHaveValue(TestData.searchJobTitle);

    // 16. Click on view icon
    const viewButton = JobListingActionsLocators.getViewButtonForJob(page, TestData.searchJobTitle);
    await expect(viewButton).toBeVisible();
    await viewButton.click();

    // 17. Verify "Automation Engineer" text
    const automationEngineerText = JobListingActionsLocators.automationEngineerText(page);
    await expect(automationEngineerText).toBeVisible();

    // 18. Verify Company Name, Job Description, etc. in Job Summary section
    await expect(JobListingActionsLocators.companyNameText(page)).toBeVisible();
    await expect(JobListingActionsLocators.jobDescriptionText(page)).toBeVisible();
    await expect(JobListingActionsLocators.rolesResponsibilityText(page)).toBeVisible();
    await expect(JobListingActionsLocators.aboutCompanyText(page)).toBeVisible();
    await expect(JobListingActionsLocators.skillsRequiredText(page)).toBeVisible();
    await expect(JobListingActionsLocators.expectedYearsExperienceText(page)).toBeVisible();
    await expect(JobListingActionsLocators.expectedSalaryText(page)).toBeVisible();
    await expect(JobListingActionsLocators.expectedModeWorkText(page)).toBeVisible();
    await expect(JobListingActionsLocators.allowedLanguagesText(page)).toBeVisible();

    // 19. Verify "Application Statistics" text
    await expect(JobListingActionsLocators.applicationStatisticsText(page)).toBeVisible();

    // 20. Verify "Top Application", "Shortlisted", "Interviews Scheduled" text
    await expect(JobListingActionsLocators.topApplicationText(page)).toBeVisible();
    await expect(JobListingActionsLocators.shortlistedText(page)).toBeVisible();
    await expect(JobListingActionsLocators.interviewsScheduledText(page)).toBeVisible();

    // 21. Click on "Copy job listing link" and verify "Interview URL copied to clipboard!" message displayed
    const copyLinkButton = JobListingActionsLocators.copyJobListingLinkButton(page);
    await expect(copyLinkButton).toBeVisible();
    await copyLinkButton.click();
    await expect(JobListingActionsLocators.interviewUrlCopiedMessage(page)).toBeVisible();

    // 22. Click on "Archive" and verify "Job archived successfully!" message displayed
    const archiveButton = JobListingActionsLocators.archiveButton(page);
    await expect(archiveButton).toBeVisible();
    await archiveButton.click();
    await expect(JobListingActionsLocators.jobArchivedMessage(page)).toBeVisible();

    // 23. Click on "Q&A Parameter" section
    const qaParameter = JobListingActionsLocators.qaParameterSection(page);
    await expect(qaParameter).toBeVisible();
    await qaParameter.click();

    // 24. Verify visibility of "Copy job Listing", "Archive", "Edit Q&A parameter" buttons
    // Note: Assuming these are buttons, but locators might need adjustment
    await expect(JobListingActionsLocators.copyJobListingLinkButton(page)).toBeVisible();
    await expect(JobListingActionsLocators.archiveButton(page)).toBeVisible();
    await expect(JobListingActionsLocators.editQaParameterButton(page)).toBeVisible();

    // 25. Click on "Edit Q&A parameter", click on save button and "Skills updated successfully!" message should be displayed
    const editQaButton = JobListingActionsLocators.editQaParameterButton(page);
    await expect(editQaButton).toBeVisible();
    await editQaButton.click();
    await saveButton.click(); // Assuming same save button
    await expect(JobListingActionsLocators.skillsUpdatedMessage(page)).toBeVisible();

    // 26. Click on Job Listings breadcrumb
    const breadcrumb = JobListingActionsLocators.jobListingsBreadcrumb(page);
    await expect(breadcrumb).toBeVisible();
    await breadcrumb.click();

    // 27. Search Automation Engineer in Search by job title text field
    await searchInput.fill(TestData.searchJobTitle);
    await expect(searchInput).toHaveValue(TestData.searchJobTitle);

    // 28. Click on copy icon under actions and "Interview URL copied to clipboard!" message should be displayed
    const copyIcon = JobListingActionsLocators.getCopyButtonForJob(page, TestData.searchJobTitle);
    await expect(copyIcon).toBeVisible();
    await copyIcon.click();
    await expect(JobListingActionsLocators.interviewUrlCopiedMessage(page)).toBeVisible();

    // 29. Search Automation Engineer in Search by job title text field
    await searchInput.fill(TestData.searchJobTitle);
    await expect(searchInput).toHaveValue(TestData.searchJobTitle);

    // 30. Click on Archive icon under actions and "Job archived successfully!" should be displayed
    const archiveIcon = JobListingActionsLocators.getArchiveButtonForJob(page, TestData.searchJobTitle);
    await expect(archiveIcon).toBeVisible();
    await archiveIcon.click();
    await expect(JobListingActionsLocators.jobArchivedMessage(page)).toBeVisible();

    // 31. unarchive the archived job- Automation Engineer
    
  });
});
