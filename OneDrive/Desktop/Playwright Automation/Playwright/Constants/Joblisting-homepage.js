// Playwright-recommended, unique locators for the Job Listing Homepage.
// Avoid placeholder attributes and prefer accessible queries (getByLabel, getByRole, getByText, getByPlaceholder).
module.exports = {
  // Page headings and descriptions
  jobListingsHeading: page => page.getByRole('heading', { name: 'Job Listings' }),
  manageJobPostingsText: page => page.getByText('Manage your job postings and track applications'),

  // Buttons
  addNewListingButton: page => page.getByRole('button', { name: 'Add New listing' }),

  // Search textbox
  searchByJobTitleInput: page => page.getByRole('textbox', { name: 'Search By Job Title..' }),

  // Status dropdown
  statusDropdown: page => page.getByRole('button', { name: 'Select option' }), // Assuming it's a combobox
  statusDropdownButton: page => page.getByRole('button', { name: 'Active' }), // If it's a button that opens dropdown
  statusOptionActive: page => page.getByRole('option', { name: 'Active' }),
  statusOptionArchived: page => page.getByText('Archive', { exact: true }),
  statusOptionstatusall: page => page.getByText('Status: All', { exact: true }),

  // Table elements
  jobListingsTable: page => page.getByRole('table'),
  tableHeaderSlNo: page => page.getByText('Sl. No.', { exact: true }),
  tableHeaderJobListings: page => page.locator('th:has-text("Job Listings")'),
  tableHeaderParticipantsApplied: page => page.getByText('Participants Applied', { exact: true }),
  tableHeaderCreationDate: page => page.getByText('Creation Date', { exact: true }),
  tableHeaderStatus: page => page.getByText('Status', { exact: true }),
  tableHeaderLocation: page => page.getByText('Location', { exact: true }),
  tableHeaderSalaryScale: page => page.getByText('Salary Scale', { exact: true }),
  tableHeaderActions: page => page.locator('th:has-text("Actions")'),

  // Action buttons in table rows (assuming multiple, so use nth or filter)
  editButton: page => page.getByRole('button', { name: 'Edit' }),
  viewButton: page => page.getByRole('button', { name: 'View' }),
  copyButton: page => page.getByRole('button', { name: 'Copy' }),
  archiveButton: page => page.getByRole('button', { name: 'Archive' }),

  // Specific locators for actions in a row
  getEditButtonForJob: (page, jobTitle) => page.locator('tr').filter({ hasText: jobTitle }).getByRole('button', { name: 'Edit' }),
  getViewButtonForJob: (page, jobTitle) => page.locator('tr').filter({ hasText: jobTitle }).getByRole('button', { name: 'View' }),
  getCopyButtonForJob: (page, jobTitle) => page.locator('tr').filter({ hasText: jobTitle }).getByRole('button', { name: 'Copy' }),
  getArchiveButtonForJob: (page, jobTitle) => page.locator('tr').filter({ hasText: jobTitle }).getByRole('button', { name: 'Archive' }),

  // Pagination
  paginationContainer: page => page.getByRole('navigation', { name: 'Pagination' }), // Or specific locator
  showingText: page => page.locator('span.text-gray-700'),
  itemsPerPageDropdown: page => page.getByTestId('pagination-items-per-page-select'), // Assuming name is 'Show'
  itemsPerPageOption10: page => page.locator("option[value='10']"),
  itemsPerPageOption25: page => page.getByText('25', { exact: true }),
  itemsPerPageOption50: page => page.getByText('50', { exact: true }),
  itemsPerPageOption100: page => page.getByText('100', { exact: true }),
  entriesText: page => page.getByText('entries', { exact: true }), // Text next to dropdown
  pageSelector: page => page.getByRole('combobox', { name: 'Page' }), // If there's a page selector
  nextPageButton: page => page.getByRole('button', { name: 'Next' }),
  previousPageButton: page => page.getByRole('button', { name: 'Previous' }),

  // Filtered results
  archivedStatusCell: page => page.locator('div').filter({ hasText: 'Archived' }).first(),
  jobTitleCell: page => page.getByRole('cell', { name: /Test engineer/i }) // For search results
};
