const { test, expect } = require('@playwright/test');
const { loginAsAdmin } = require('../Constants/loginflow');
const JobInfo = require('../Constants/Joblisting-info');
const TestData = require('../Constants/TestData');
const Routes = require('../Constants/route');
const path = require('path');

test.describe('Job Listing - Info & Applicants Flow', () => {
  test('Full job info, edit, archive/unarchive, table validations and documents upload', async ({ page }) => {
 // Step 1: Import and execute successful Login script from admin-login-otp.spec.js
        console.log('Step 1: Logging in as admin...');
        await loginAsAdmin(page);
        await page.waitForURL(Routes.adminHomeUrl, { timeout: 10000 }).catch(() => {});
        expect(page.url()).toContain('/admin');

    // 2. Search By job title -> "It intern"
    const searchInput = JobInfo.searchByJobTitleInput(page);
    await expect(searchInput).toBeVisible();
    await searchInput.fill(TestData.itInternTitle);
    await page.waitForTimeout(500); // give search a moment

    // 3. Click on It intern hyperlink
    const jobLink = JobInfo.jobLinkByTitle(page, TestData.itInternTitle);
    await expect(jobLink).toBeVisible();
    await jobLink.click();

    // Wait for 2 seconds
    await page.waitForTimeout(2000);

    // Refresh page and wait for full load
     await page.reload({ waitUntil: 'load' });

    // // 4. Verify "It intern" text is displayed
    // const titleHeading = JobInfo.jobTitleHeading(page);
    // await expect(titleHeading).toHaveText(new RegExp(TestData.itInternTitle, 'i'));

    // 5. Verify "participants applied"
    await expect(JobInfo.participantsAppliedText(page)).toBeVisible();

    // 6. Verify location, salary and posted date
    await expect(JobInfo.locationLabel(page)).toHaveText(/remote/i);
    await expect(JobInfo.salaryText(page)).toBeVisible();
    await expect(JobInfo.postedDateText(page)).toHaveText(/Posted on \d{1,2}\s+[A-Za-z]{3}\s+\d{4}/i);

    // 7. Click on View job and click on Back button
    await JobInfo.viewJobButton(page).click();
    await JobInfo.backButton(page).click();
    // await expect(page).toHaveURL(/listing/);

    // Wait for 2 seconds
    await page.waitForTimeout(2000);

    // Refresh page and wait for full load
     await page.reload({ waitUntil: 'load' });

    // 8. Click on Copy Interview Link and verify copy message
    await JobInfo.copyInterviewLinkButton(page).click();
    // await expect(JobInfo.copySuccessAlert(page)).toBeVisible();
    // await expect(JobInfo.copySuccessAlert(page)).toHaveText(new RegExp(TestData.jobListingCopiedMessage, 'i'));

    // 9. Click on Edit job and follow steps
    await JobInfo.editJobButton(page).click();

    // a. click Next
    await JobInfo.nextButton(page).click();
    // b. click Next
    await JobInfo.nextButton(page).click();
    // c. click update
    await JobInfo.updateButton(page).click();

    // d. Skill mapping message
    await expect(JobInfo.skillMappingSuccessMessage(page)).toBeVisible();
    // e. Job listing updated
    await expect(JobInfo.jobListingUpdatedMessage(page)).toBeVisible();
    // f. Click Save
    await JobInfo.saveButton(page).click();
    // g. Parameter mapping saved
    await expect(JobInfo.parameterMappingSavedMessage(page)).toBeVisible();

    // 10. Search "It intern" again and open it
    await searchInput.fill(TestData.itInternTitle);
    await page.waitForTimeout(500);
    await JobInfo.jobLinkByTitle(page, TestData.itInternTitle).click();

    // Wait for 2 seconds
    await page.waitForTimeout(2000);

    // Refresh page and wait for full load
     await page.reload({ waitUntil: 'load' });

    // 12-13. Archive and UnArchive and verify messages
    await JobInfo.archiveButton(page).click();
    await expect(JobInfo.archiveSuccessAlert(page)).toBeVisible();
    // await expect(JobInfo.archiveSuccessAlert(page)).toHaveText(new RegExp(TestData.jobArchivedSuccess, 'i'));

    await JobInfo.unarchiveButton(page).click();
    await expect(JobInfo.unarchiveSuccessAlert(page)).toBeVisible();
    await expect(JobInfo.unarchiveSuccessAlert(page)).toHaveText(new RegExp(TestData.jobUnarchivedSuccess, 'i'));

    // // 14. Table validations (Assuming applicants table is present on job detail page)
    // const applicantsTable = JobInfo.applicantsTable(page);
    // await expect(applicantsTable).toBeVisible();

    // a. Validate SL.NO sequence
    const rows = page.locator('table tr').filter({ has: page.locator('td') });
    const rowCount = await rows.count();
    for (let i = 0; i < rowCount; i++) {
      const row = rows.nth(i);
      const slNoCell = row.locator('td').first();
      await expect(slNoCell).toHaveText(new RegExp(`^0*${i + 1}$`));

      // b. Applicant Name clickable
      const nameLink = JobInfo.applicantNameLinkInRow(row);
      await expect(nameLink).toBeVisible();
      await expect(nameLink).toBeEnabled();

      // c. Phone number format - basic numeric check
      const phoneCell = JobInfo.phoneNumberCellInRow(row);
      const phoneText = (await phoneCell.textContent()) || '';
      // Keep leading '+' (if any) and digits only
      const normalized = phoneText.trim().replace(/[^\d+]/g, '');
      // Validate normalized format
      expect(normalized).toMatch(/^\+?\d{7,15}$/);

      // d. Document Status badge
      const docStatusCell = row.locator('td').nth(3);
      await expect(docStatusCell).toBeVisible();
      await expect(docStatusCell).toHaveText(/Rejected|Accepted|Pending|Under Review/i);

      // e. Document Score numeric
      const docScore = await JobInfo.documentScoreInRow(row).textContent();
      if (docScore) expect(docScore.trim()).toMatch(/^\d+(\.\d+)?$/);

      // f. Q&A Status label
      await expect(JobInfo.qaStatusLabelInRow(row)).toBeVisible();

      // g. Q&A Score numeric
      const qaScoreText = (await JobInfo.qaScoreInRow(row).textContent() || '').trim();
      // If it's a number, assert numeric format; if it's a placeholder, allow it explicitly.
      if (/^\d+(\.\d+)?$/.test(qaScoreText)) {
      expect(qaScoreText).toMatch(/^\d+(\.\d+)?$/);
      } else {
      // Accept common placeholders
      expect(qaScoreText).toMatch(/^(?:-+|N\/A)?$/i);
      }

      // h. Application Date format
      const appDate = (await JobInfo.applicationDateInRow(row).textContent() || '').trim();
      expect(appDate).toMatch(/\b(?:\d{1,2}[\s\-\/]?[A-Za-z]{3,9}[\s\-\/]?\d{4}|\d{2}[-\/]\d{2}[-\/]\d{4})\b/i);

      // i. validate Action cell
      await expect(JobInfo.actionCellInRow(row)).toBeVisible();
    }

    // j. Verify Send Link button is visible on the page
    const sendButtons = JobInfo.sendLinkButton(page);
    expect(await sendButtons.count()).toBeGreaterThan(0);
    await expect(sendButtons.first()).toBeVisible();

    // 15. Search "Dharmesh" in Search Applicants and capture result
    await JobInfo.searchApplicantsInput(page).fill(TestData.searchApplicantName);
    await page.waitForTimeout(500);
    const foundRows = page.locator('table tr').filter({ hasText: TestData.searchApplicantName });
    const foundCount = await foundRows.count();
    test.info().annotations.push({ type: 'info', description: `Found ${foundCount} rows with ${TestData.searchApplicantName}` });

    // 16. Erase the "Dharmesh" from Search Applicants text box
    await JobInfo.searchApplicantsInput(page).fill('');

    // 17. Click Filters and perform operations
    await JobInfo.filtersButton(page).click();
    await JobInfo.resumeStatusOption(page).click();
    await JobInfo.resumeScoreOption9plus(page).click();
    await JobInfo.interviewStatusExpired(page).click();
    await JobInfo.applyFiltersButton(page).click();
    // Press Apply again (as requested)
    await JobInfo.filtersButton(page).click();
    // Reset and apply
    await JobInfo.resetFiltersButton(page).click();
    await JobInfo.applyFiltersButton(page).click();

    // 18. Click on Documents
    await JobInfo.documentsTab(page).click();
    await expect(JobInfo.searchByDocumentsInput(page)).toBeVisible();

    // 19. Search "resume (40)" and capture results
    await JobInfo.searchByDocumentsInput(page).fill(TestData.documentSearchName);
    await page.waitForTimeout(500);
    const docHits = page.locator('table.documents-table tr').filter({ hasText: TestData.documentSearchName });
    const docHitCount = await docHits.count();
    test.info().annotations.push({ type: 'info', description: `Found ${docHitCount} document rows for ${TestData.documentSearchName}` });

    // 20. Clear documents search field
    await JobInfo.searchByDocumentsInput(page).fill('');

    // 21. Documents table validations (first few rows)
// Wait for the Documents area header / column to appear (more stable)
await expect(page.locator('th', { hasText: /Document File Name/i })).toBeVisible({ timeout: 10000 });

// Find the table that contains the documents header (works if class names differ)
const docTable = page.locator('table').filter({
  has: page.locator('th', { hasText: /Document File Name/i })
}).first();

// Now assert visibility & continue
await expect(docTable).toBeVisible({ timeout: 10000 });
const docRows = docTable.locator('tr').filter({ has: page.locator('td') });
const docRowCount = await docRows.count();

    for (let i = 0; i < Math.min(docRowCount, 5); i++) {
      const r = docRows.nth(i);
      // a. SL.NO
      await expect(r.locator('td').first()).toHaveText(String(i + 1));
      // b. Document File Name
      await expect(r.locator('td').nth(1)).toBeVisible();
      // c. Document Upload Status
      await expect(r.locator('td').nth(2)).toBeVisible();
      // d. message field
      await expect(r.locator('td').nth(3)).toBeVisible();
    }

    // 22. Click All dropdown and capture options
    await JobInfo.allDropdown(page).click();
    const options = page.locator('role=option');
    const optsCount = await options.count();
    test.info().annotations.push({ type: 'info', description: `All dropdown has ${optsCount} options` });

    // 23. Opt Rejected value
    await JobInfo.allDropdownOption(page, 'Rejected').click();

    // 24. Wait 2 sec then opt ALL
    await page.waitForTimeout(2000);
    await JobInfo.allDropdown(page).click();
    await JobInfo.allDropdownOption(page, 'All').click();

    // 25. Upload Documents flow
  // Open upload dialog
await JobInfo.uploadDocumentsButton(page).click();

const fileA = path.resolve(__dirname, '..', 'Downloads', 'Prompt Engineer7.pdf');
const fileB = path.resolve(__dirname, '..', 'Downloads', 'Prompt Engineer6.pdf');

// Attach files to the real file input (works even if input is hidden)
const fileInput = JobInfo.fileInput(page);
// await expect(fileInput).toBeVisible();            // optional but makes intent clear
await fileInput.setInputFiles([fileA, fileB]);   // attach both files at once

// Wait for upload preview / rows to appear and Upload to become enabled
    await expect(JobInfo.uploadConfirmButton(page)).toBeEnabled();

// Now click Upload
await JobInfo.uploadConfirmButton(page).click();

// Verify queued message
await expect(JobInfo.queuedResumeMessage(page)).toBeVisible();

  });
});