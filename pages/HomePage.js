const { expect } = require('@playwright/test');

class HomePage {
  constructor(page) {
    this.page = page;
    // Locators
    this.guestSelectorDropdown = page.locator('div.guests-picker-trigger, [class*="guests"]'); // Adjust based on actual DOM
    this.adultsPlusButton = page.locator('//span[text()="Adults"]/../following-sibling::div//button[contains(., "+")]');
    this.adultsValue = page.locator('//span[text()="Adults"]/../following-sibling::div//span[contains(@class, "value")]');
    
    this.dogsAllowedFilter = page.locator('text="Dogs allowed"');
    this.filtersButton = page.locator('button:has(svg), .filter-settings-icon'); // The settings adjustment icon
  }

  async navigate() {
    await this.page.goto('https://winwin.travel/');
  }

  async openGuestPicker() {
    await this.guestSelectorDropdown.click();
  }

  async incrementAdultsToMax() {
    let previousValue = "";
    let currentValue = await this.adultsValue.innerText();

    // Loop until clicking '+' no longer increments the number (UI Limit reached)
    while (previousValue !== currentValue) {
      previousValue = currentValue;
      await this.adultsPlusButton.click();
      currentValue = await this.adultsValue.innerText();
    }
    return parseInt(currentValue);
  }
}

module.exports = { HomePage };