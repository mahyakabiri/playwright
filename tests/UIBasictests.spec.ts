import { expect, test } from "@playwright/test";
test("Browser Context playwright test", async ({ browser }) => {
	const context = await browser.newContext();
	const page = await context.newPage();
	// you can also page instead of creating page from browser
	// if you do not have specific cookies to add to the browser and page
	await page.goto("https://www.google.com/");
	// css, xpath
	await page.locator("#username").fill("mahya kabiri");
	await page.locator("[type='password']").fill("12345");
	await page.locator("#signInBtn").click();
});
test("Page playwright test", async ({ page }) => {
	await page.goto("https://www.google.com/");
	// Get title assertion
	const title = await page.title();
	expect(title).toBe("Google");
});
test("Page title playwright test", async ({ page }) => {
	await page.goto("https://www.google.com/");
	// Get title assertion
	await expect(page).toHaveTitle(/Google/);
});
