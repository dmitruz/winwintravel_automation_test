
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

test.describe('WinWin Travel Automation Scenarios', () => {

  test('Scenario 1: Max Adults Selection & UI Limit Behavior', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.openGuestPicker();

    // Click plus until it caps out
    const maxAdults = await homePage.incrementAdultsToMax();
    
    console.log(`UI Max Limit for Adults is: ${maxAdults}`);
    
    // Assert that the plus button is now disabled or unclickable at max limit
    await expect(homePage.adultsPlusButton).toBeDisabled(); 
    // Note: If it doesn't get hard-disabled, assert that the text counter doesn't exceed this maximum.
  });

  test('Scenario 2: Pets Filter Options and Weight States', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();
    
    // 1. Open the detailed Filters modal (via the adjustments icon shown in image_3c71d7.png)
    await homePage.filtersButton.click();

    // 2. Define the specific target weight limits requested
    const weightOptions = ['<1kg', '1–5 kg', '5–10 kg', '15–20 kg', '>20kg', 'Other'];

    for (const option of weightOptions) {
      const petOptionCheckbox = page.locator(`text="${option}"`);
      
      // Ensure element is visible, then click it
      await petOptionCheckbox.scrollIntoViewIfNeeded();
      await petOptionCheckbox.click();
      
      // Validate that each option accurately reflects its checked/selected state in the UI
      // (This could be a class modification like 'active', 'checked', or an aria attribute)
      await expect(petOptionCheckbox).toHaveClass(/selected|active|checked/);
    }
  });

  test('Scenario 3: Applying Filters Changes Request URL', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();

    // Set up a Promise to catch the specific API Network request when filters are applied
    const listPropertiesPromise = page.waitForResponse(response => 
      response.url().includes('/api/v1/properties') || response.url().includes('search') && response.status() === 200
    );

    // Apply a quick filter (e.g., click "Dogs allowed" widget from image_3c71d7.png)
    await homePage.dogsAllowedFilter.click();

    // Wait for the background network event to fire
    const response = await listPropertiesPromise;
    const requestUrl = response.url();

    console.log(`Intercepted Request URL: ${requestUrl}`);

    // API Assertions: Validate that the payload parameters reflect our actions
    expect(requestUrl).toContain('pet'); 
    expect(requestUrl).toContain('dog=true'); // Modify keywords based on actual network payload inspected
  });
});