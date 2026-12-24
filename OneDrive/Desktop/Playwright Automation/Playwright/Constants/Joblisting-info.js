// Locators for Job Listing details, applicants table and related actions
// Use Playwright recommended locators (getByRole/getByText/getByLabel) and unique queries
module.exports = {
  // Listing page
  searchByJobTitleInput: page => page.getByRole('textbox', { name: /Search by job title|Search By job title/i }),
  jobLinkByTitle: (page, title) => page.getByRole('button', { name: 'It intern' }),

  // Job detail view
  jobTitleHeading: page => page.getByRole('heading', { name: /It intern/i }),
  participantsAppliedText: page => page.getByText(/participants applied/i),
  locationLabel: page => page.getByText(/remote|onsite|hybrid/i),
  salaryText: page => page.locator('span:has-text("1 -5 LPA")'),
  postedDateText: page => page.getByText(/Posted on \d{1,2}\s+[A-Za-z]{3}\s+\d{4}/i),
  viewJobButton: page => page.getByRole('button', { name: 'View Job' }),
  backButton: page => page.getByText('Back', { exact: true }),

  // Clipboard / copy link
  copyInterviewLinkButton: page => page.getByText('Copy Interview Link', { exact: true }),
  copySuccessAlert: page => page.locator(':text-is("Job listing link copied to clipboard!")'),

  // Edit job flow
  editJobButton: page => page.getByRole('button', { name: /edit job/i }),
  nextButton: page => page.getByRole('button', { name: /^next$/i }),
  updateButton: page => page.getByRole('button', { name: /update/i }),
  saveButton: page => page.getByRole('button', { name: /save/i }),
  skillMappingSuccessMessage: page => page.getByText(/skill mapping generated successfully/i),
  jobListingUpdatedMessage: page => page.getByText(/job listing updated successfully/i),
  parameterMappingSavedMessage: page => page.getByText(/parameter mapping saved successfully/i),

  // Archive / Unarchive
  archiveButton: page => page.getByRole('button', { name: /archive/i }),
  unarchiveButton: page => page.getByText('Unarchive'),
  archiveSuccessAlert: page => page.locator('div.go3958317564'),
  unarchiveSuccessAlert: page => page.locator(':text-is("Job unarchived successfully!")'),

  // Applicants table
  applicantsTable: page => page.locator('table[role="table"], table.applicants-table').first(),
  applicantsRows: page => page.locator('table tr').filter({ has: page.locator('td') }).nth(0).locator('..'),
  // More specific helpers to be used in tests
  applicantRowByIndex: (page, idx) => page.locator('table tr').filter({ has: page.locator('td') }).nth(idx),
  applicantNameLinkInRow: row => row.getByRole('link'),
  phoneNumberCellInRow: row => row.locator('td').nth(2),
  documentStatusBadgeInRow: row => row.locator('td').nth(3).locator('span'),
  documentScoreInRow: row => row.locator('td').nth(4),
  qaStatusLabelInRow: row => row.locator('td').nth(5),
  qaScoreInRow: row => row.locator('td').nth(6),
  applicationDateInRow: row => row.locator('td').nth(7),
  actionCellInRow: row => row.locator('td').last(),
  sendLinkButton: page => page.getByRole('button', { name: /send link/i }),

  // Search Applicants
  searchApplicantsInput: page => page.getByRole('textbox', { name: /Search Applicants|Search applicants/i }),

  // Filters
  filtersButton: page => page.getByRole('button', { name: /filters/i }),
  resumeStatusOption: page => page.locator('label:has-text("Accepted")'),
  resumeScoreOption9plus: page => page.getByText('9+', { exact: true }),
  interviewStatusExpired: page => page.locator('label:has-text("Evaluated")'),
  applyFiltersButton: page => page.getByRole('button', { name: /apply filters/i }),
  resetFiltersButton: page => page.getByRole('button', { name: /reset/i }),

  // Documents tab
  documentsTab: page => page.locator('p:has-text("Documents")'),
  searchByDocumentsInput: page => page.getByRole('textbox', { name: /In search By Documents Names|Search By Documents Names/i }),
  documentsTable: page => page.locator('table.documents-table').first(),
  documentsRowByIndex: (page, idx) => page.locator('table.documents-table tr').nth(idx),

  // All dropdown
  allDropdown: page => page.getByRole('button', { name: 'Select option' }),
  allDropdownOption: (page, value) => page.getByRole('option', { name: new RegExp(value, 'i') }),

  // Upload Documents dialog
  uploadDocumentsButton: page => page.getByRole('button', { name: 'Upload Documents' }),
  uploadDropzoneLink: page => page.locator('p:has-text("Drop resumes here or click to browse")'),
  fileInput: page => page.locator('input[type="file"]'),
  addMoreButton: page => page.getByText('+Add More'),
  deleteFileButtonInRow: row => row.getByRole('button', { name: /delete|remove/i }),
  uploadConfirmButton: page => page.getByText('Upload', { exact: true }),
  queuedResumeMessage: page => page.getByText('Successfully queued 2 resumes for processing', { exact: true }),
};
