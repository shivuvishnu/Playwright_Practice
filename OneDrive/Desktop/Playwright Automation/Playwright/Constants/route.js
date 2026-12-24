// Routes used by tests. If the real post-login path differs, update accordingly.
module.exports = {
	adminLoginUrl: 'https://dev.evaluate.pyzo.ai/admin',
	// Assumption: the app navigates to an admin home or dashboard after successful login.
	// Update this if your application redirects elsewhere.
	adminHomeUrl: 'https://dev.evaluate.pyzo.ai/admin',
	// Job listing page route (admin-scoped)
	jobListingUrl: 'https://dev.evaluate.pyzo.ai/admin/listing',
	addJobListingUrl: 'https://dev.evaluate.pyzo.ai/admin/job-listings/create'
};
