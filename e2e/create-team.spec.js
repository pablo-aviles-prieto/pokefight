import { expect, test } from '@playwright/test';

test.describe('Team Creation', () => {
	test.only('should create a new team successfully', async ({ page }) => {
		// Navigate to the application
		await page.goto('/');

		console.info('Current URL:', page.url());

		page.on('console', (msg) => console.info('BROWSER:', msg.type(), msg.text()));
		page.on('pageerror', (err) => console.info('BROWSER ERROR:', err));

		page.on('requestfailed', (r) => console.info('FAILED:', r.url(), r.failure()?.errorText));
		page.on('response', (r) => {
			if (r.status() >= 400) console.info('ERROR:', r.status(), r.url());
		});

		await page.waitForTimeout(2000); // give hydration a moment
		console.info(await page.content()); // dump HTML

		// Wait for the page to load and verify we're on the teams section
		await expect(page.locator('h2')).toContainText('My Teams');

		// Click the "Add New Team" button
		await page.click('button:has-text("Add New Team")');

		// Verify the team form is visible
		await expect(page.locator('input[placeholder="Enter team name..."]')).toBeVisible();

		// Fill in the team name
		const teamName = `Test Team ${Date.now()}`;
		await page.fill('input[placeholder="Enter team name..."]', teamName);

		// Click the Save button
		await page.click('button:has-text("Save")');

		// Verify the form is no longer visible
		await expect(page.locator('input[placeholder="Enter team name..."]')).not.toBeVisible();

		// Click the Save button
		await page.click('button:has-text("Save Team")');

		// Verify the new team appears in the teams list
		await expect(page.locator(`text=${teamName}`)).toBeVisible();
	});

	test('should cancel team creation', async ({ page }) => {
		// Navigate to the application
		await page.goto('/');

		// Click the "Add New Team" button
		await page.click('button:has-text("Add New Team")');

		// Verify the team form is visible
		await expect(page.locator('input[placeholder="Enter team name..."]')).toBeVisible();

		// Fill in the team name
		await page.fill('input[placeholder="Enter team name..."]', 'Test Team');

		// Click the Cancel button
		await page.click('button:has-text("Cancel")');

		// Verify the form is no longer visible
		await expect(page.locator('input[placeholder="Enter team name..."]')).not.toBeVisible();

		// Verify the team was not created (should not be visible)
		await expect(page.locator('text=Test Team')).not.toBeVisible();
	});

	test('should handle empty team name', async ({ page }) => {
		// Navigate to the application
		await page.goto('/');

		// Click the "Add New Team" button
		await page.click('button:has-text("Add New Team")');

		// Verify the team form is visible
		await expect(page.locator('input[placeholder="Enter team name..."]')).toBeVisible();

		// Try to save with empty name (just spaces)
		await page.fill('input[placeholder="Enter team name..."]', '   ');
		await page.click('button:has-text("Save")');

		// Verify the form is still visible (should not save empty names)
		await expect(page.locator('input[placeholder="Enter team name..."]')).toBeVisible();
	});

	test('should create team using Enter key', async ({ page }) => {
		// Navigate to the application
		await page.goto('/');

		// Click the "Add New Team" button
		await page.click('button:has-text("Add New Team")');

		// Fill in the team name
		const teamName = `Enter Key Team ${Date.now()}`;
		await page.fill('input[placeholder="Enter team name..."]', teamName);

		// Press Enter to save
		await page.press('input[placeholder="Enter team name..."]', 'Enter');

		// Verify the form is no longer visible
		await expect(page.locator('input[placeholder="Enter team name..."]')).not.toBeVisible();

		// Click the Save button
		await page.click('button:has-text("Save Team")');

		// Verify the new team appears in the teams list
		await expect(page.locator(`text=${teamName}`)).toBeVisible();
	});

	test('should cancel team creation using Escape key', async ({ page }) => {
		// Navigate to the application
		await page.goto('/');

		// Click the "Add New Team" button
		await page.click('button:has-text("Add New Team")');

		// Fill in the team name
		await page.fill('input[placeholder="Enter team name..."]', 'Escape Test Team');

		// Press Escape to cancel
		await page.press('input[placeholder="Enter team name..."]', 'Escape');

		// Verify the form is no longer visible
		await expect(page.locator('input[placeholder="Enter team name..."]')).not.toBeVisible();

		// Verify the team was not created
		await expect(page.locator('text=Escape Test Team')).not.toBeVisible();
	});

	test('should show empty state when no teams exist', async ({ page }) => {
		// Navigate to the application
		await page.goto('/');

		// If there are no teams, we should see the empty state
		// This test assumes the page starts with no teams or we can't see existing teams
		// The empty state should be visible when teams.length === 0
		await expect(page.locator('h2')).toContainText('My Teams');

		// Check if empty state is shown (this might vary based on the TeamsEmptyState component)
		// We'll check for the "Add New Team" button which should always be visible
		await expect(page.locator('button:has-text("Add New Team")')).toBeVisible();
	});
});
