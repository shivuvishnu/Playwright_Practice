// General test data used by e2e tests
module.exports = {
	// Login test data
	loginEmail: 'org1edit@pyzo.com',
	loginPassword: 'Password123!',
	// Invalid login credentials
	invalidLoginEmail: 'orgoedit@pyzo.com',
	invalidLoginPassword: 'Password122!',
	// Error message for invalid login
	loginErrorMessage: 'Login failed',
	// Expected heading or text after successful login - adjust if your app shows a different message
	postLoginHeading: 'Dashboard',
	
	// Job Listing Form Data - Section 1
	jobTitle: 'Test Engineer',
	jobDescription: 'A Test Engineer ensures product quality and functionality through designing and implementing tests, identifying defects, and collaborating with development teams to improve products. They play a crucial role in the development lifecycle, from planning and execution of tests to analyzing results and providing feedback.',
	companyName: 'PQRS',
	rolesResponsibilities: [
		'Test Planning and Design',
		'Test Execution',
		'Defect Management',
		'Quality Assurance',
		'Communication and Collaboration'
	],
	aboutCompany: 'PQRS is product US based company and its located in india widely',

	// Job Listing Form Data - Section 2 (Skills & Experience)
	skillsRequired: [
		'Testing Methodologies',
		'Testing Tools',
		'SDLC and STLC'
	],
	minimumExperience: 2,
	maximumExperience: 2,
	minimumSalary: 5,
	maximumSalary: 8,
	jobType: 'Hybrid',
	workLocation: 'Bengaluru',
	allowedLanguages: ['Hindi', 'English', 'Hinglish'],

	// Custom Field Data
	fieldType: 'Multiple choice question',
	customQuestion: 'Brief about your previous testing experience?',
	firstOption: 'Yes',
	secondOption: 'No',
	mandatory: true,

	// Skill Mapping Data
	skill: 'Testing',
	definition: 'Core',
	level: 'Advanced',
	approach: 'Hands-on experience with test automation tools',

	// Job Listing Homepage Test Data
	searchJobTitle: 'Automation Engineer',
	filterStatus: 'Archive',
	statusDropdownValues: ['Active', 'Archived', 'Draft'], // Assuming these are the options
	tableColumns: ['Sl. No.', 'Job Listings', 'Participants Applied', 'Creation Date', 'Status', 'Location', 'Salary Scale', 'Actions'],

	// Edit data
	editedAboutCompany: 'PQRS',
	editedSkillsRequired: 'PQRS',
	additionalLocation: 'Hyderabad',

	// Messages
	skillMappingSuccess: 'Skill mapping generated successfully!',
	jobListingUpdatedSuccess: 'Job listing updated successfully!',
	parameterMappingSavedSuccess: 'Parameter mapping saved successfully!',
	// Note: some UI messages differ across environments. Keep both for safety.
	interviewUrlCopied: 'Interview URL copied to clipboard!',
	jobListingLinkCopied: 'Job listing link copied to clipboard!',
	jobArchivedSuccess: 'Job archived successfully!',	
	jobUnarchivedSuccess: 'Job Unarchived successfully!',
	skillsUpdatedSuccess: 'Skills updated successfully!',

	// Additional test values used in Joblisting-info.spec.js
	itInternTitle: 'It intern',
	searchApplicantName: 'Dharmesh',
	documentSearchName: 'resume (40)',
	uploadFileA: 'Prompt Engineer7.pdf',
	uploadFileB: 'Prompt Engineer6.pdf',
	queuedResumeMessage: 'Successfully queued 1 resumes for processing',
	jobListingCopiedMessage: 'Job listing link copied to clipboard!',

	// View section texts
	jobSummaryTexts: [
		'Company Name',
		'Job Description',
		'Roles & Responsibility',
		'About Company',
		'Skills Required',
		'Enter Expected Years Of Experience',
		'Enter Expected Salary (In LPA)',
		'Select Expected Mode Of Work',
		'Allowed Languages'
	],
	applicationStatisticsText: 'Application Statistics',
	applicationStats: ['Top Application', 'Shortlisted', 'Interviews Scheduled'],

	    // Q&A section
    editQAParameterButton: 'Edit Q&A parameter',
    copyJobListingButton: 'Copy job Listing',
    archiveButton: 'Archive'
};


