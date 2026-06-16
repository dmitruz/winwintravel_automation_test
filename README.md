
QA Artifacts & DocumentationAccess the manual test cases, bug reports, and project tracking sheets via the link below:🔗https://docs.google.com/document/d/11B7dPzdj8ZBQfdNeBeYRnu_9-dDkL9xWm6ymKimDrVs/edit?usp=sharing

 🚀 Project Overview
 
 This repository contains an end-to-end (E2E) automated testing suite for WinWin Travel built using Playwright and JavaScript. 
 The framework utilizes the Page Object Model (POM) design pattern to ensure scalability, easy maintenance, and clean separation of concerns.
 Tested Scenarios: 
 Max Adults Selection & UI Limit Behavior: Validates maximum boundary limits of the guest UI selection counter.Pets Filter Options & Weight States: 
 Interacts dynamically with detailed sub-options and weight category checkboxes.
 API Interception (Filters Affect Request): Intercepts background network traffic to verify that UI filter configurations alter backend API requests correctly.
 
 📁 Repository StructurePlaintext├── pages/
│   └── HomePage.js          # Page Object representing the main landing page & elements
├── tests/
│   └── winwin.spec.js       # Playwright E2E test scripts covering the 3 scenarios
├── package.json             # Project dependencies and script shortcuts
├── playwright.config.js     # Global configuration settings for Playwright
└── README.md                # Project documentation

🛠️ Prerequisites:
Before running the tests, ensure you have the following installed on your local machine:Node.js (v18.0.0 or higher recommended)
npm (comes bundled with Node)
💻 Getting StartedFollow these quick steps to get your local environment set up and running.1. Clone the RepositoryBashgit clone https://github.com/dmitruz/winwintravel_automation_test.git
cd winwintravel_qa
2. Install Dependencies: Install Playwright and the necessary testing libraries:Bashnpm install
3. Install Playwright Browsers Install the required browser binaries (Chromium, Firefox, WebKit):Bashnpx playwright install

🧪 Execution CommandsYou can execute the test suite using various modes depending on your debugging preference:
CommandDescriptionnpx playwright testHeadless Mode: 
Runs all tests silently in the background with console logs outputted to the terminal.npx playwright test --uiUI Mode: Opens Playwright's interactive UI runner (highly recommended for visual debugging).
npx playwright test --headedHeaded Mode: Launches visible browser windows during test execution.
npx playwright show-reportHTML Report: Opens the automatically generated test execution report.

🧠 Architecture HighlightsPage Object Model (POM): Located in pages/HomePage.js, this encapsulates selector definitions and action workflows (like the dynamic incrementAdultsToMax loop) to eliminate code duplication in the test layer.
API Interception: Instead of just asserting visual changes, Scenario 3 leverages Playwright’s network interception capabilities (page.waitForResponse) to validate that actual backend payloads (/api/v1/properties) dynamically match UI inputs.