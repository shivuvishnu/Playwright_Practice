const { test, expect } = require('@playwright/test');
const { loginAsAdmin } = require('../Constants/loginflow');
const HomeLocators = require('../Constants/Joblisting-homepage');
const Cred = require('../Constants/Cred');
const Routes = require('../Constants/route');
const TestData = require('../Constants/TestData');

test.describe('Job Listing Homepage Tests', () => {
  test('Verify Job Listing Homepage elements and functionality', async ({ page }) => {
    // Step 1: Import and execute successful Login script from admin-login-otp.spec.js
        console.log('Step 1: Logging in as admin...');
        await loginAsAdmin(page);
        await page.waitForURL(Routes.adminHomeUrl, { timeout: 10000 }).catch(() => {});
        expect(page.url()).toContain('/admin');
        

    // Step 2: Verify "Job Listings" and "Manage your job postings and track applications" text
    await expect(HomeLocators.jobListingsHeading(page)).toBeVisible();
    await expect(HomeLocators.manageJobPostingsText(page)).toBeVisible();

    // Step 3: Verify "Add New listing" button
    const addNewListingBtn = HomeLocators.addNewListingButton(page);
    await expect(addNewListingBtn).toBeVisible();
    await expect(addNewListingBtn).toBeEnabled();

    // Step 4: Verify "Search By Job Title.." text box
    const searchInput = HomeLocators.searchByJobTitleInput(page);
    await expect(searchInput).toBeVisible();
    await expect(searchInput).toHaveAttribute('type', 'text');

    // Step 5: Click on Active dropdown and verify all the values under dropdown
    const statusDropdown = HomeLocators.statusDropdown(page);
    await expect(statusDropdown).toBeVisible();
    await statusDropdown.click();
    // Verify dropdown options
    await expect(HomeLocators.statusOptionActive(page)).toBeVisible();
    await expect(HomeLocators.statusOptionArchived(page)).toBeVisible();
    await expect(HomeLocators.statusOptionstatusall(page)).toBeVisible();
    // Close dropdown
    await page.keyboard.press('Escape');

    // Step 6: Verify table columns
    const table = HomeLocators.jobListingsTable(page);
    await expect(table).toBeVisible();
    await expect(HomeLocators.tableHeaderSlNo(page)).toBeVisible();
    await expect(HomeLocators.tableHeaderJobListings(page)).toBeVisible();
    await expect(HomeLocators.tableHeaderParticipantsApplied(page)).toBeVisible();
    await expect(HomeLocators.tableHeaderCreationDate(page)).toBeVisible();
    await expect(HomeLocators.tableHeaderStatus(page)).toBeVisible();
    await expect(HomeLocators.tableHeaderLocation(page)).toBeVisible();
    await expect(HomeLocators.tableHeaderSalaryScale(page)).toBeVisible();
    await expect(HomeLocators.tableHeaderActions(page)).toBeVisible();

    // Verify action buttons exist (at least one row)
    await expect(HomeLocators.editButton(page).first()).toBeVisible();
    await expect(HomeLocators.viewButton(page).first()).toBeVisible();
    await expect(HomeLocators.copyButton(page).first()).toBeVisible();
    await expect(HomeLocators.archiveButton(page).first()).toBeVisible();

    // Step 7: Verify Pagination at bottom

    // 1. Verify "Showing:" text
    await expect(HomeLocators.showingText(page)).toBeVisible();

    // 2. Verify number dropdown values by clicking on that
    const dropdown = expect(HomeLocators.itemsPerPageDropdown(page));
    await dropdown.toBeVisible();

     // Get all the option elements under the dropdown
        const options = HomeLocators.itemsPerPageDropdown(page).locator('option');

     // Extract all text contents from the <option> elements
     const allTexts = await options.allTextContents();

     // Expected values
     const expectedValues = [
       '10',
       '25',
       '50',
       '100'
    ];
    // verify expected = actual values
     await expect(allTexts).toEqual(expectedValues);

    // Close dropdown
    await page.keyboard.press('Escape');

    // // 3. Verify the text right next to dropdown
    // await expect(HomeLocators.entriesText(page)).toBeVisible();

    // Check for next/previous buttons
    const nextBtn = HomeLocators.nextPageButton(page);
    if (await nextBtn.count() > 0) {
      await expect(nextBtn).toBeVisible();
    }
    const prevBtn = HomeLocators.previousPageButton(page);
    if (await prevBtn.count() > 0) {
      await expect(prevBtn).toBeVisible();
    }
   

    // Step 8: Search job titles as "Test engineer" and verify
    await searchInput.fill(TestData.searchJobTitle);
    await page.keyboard.press('Enter'); // Assuming search triggers on enter
    // Wait for results
    await page.waitForTimeout(1000); // Adjust as needed

    //clear the vaule in searchbox
    await searchInput.fill('');
    // Verify that a job title cell contains "Test engineer" (case insensitive, partial match)
    // const jobTitleCell = HomeLocators.jobTitleCell(page);
    // await expect(jobTitleCell).toBeVisible();

    // Step 9: Filter by status by Archive and verify
    await statusDropdown.click();
    await HomeLocators.statusOptionArchived(page).click();
    // Wait for filter
    await page.waitForTimeout(1000);
    // Verify status cells show "Archived"
    const archivedCell = HomeLocators.archivedStatusCell(page);
    await expect(archivedCell).toBeVisible();
  });
});
