export default {
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    specPattern: [
      'E2E-Exercise2/cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
      'API-Exercise3/cypress/e2e/**/*.cy.{js,jsx,ts,tsx}'
    ],
    supportFile: 'E2E-Exercise2/cypress/support/e2e.js',
    screenshotsFolder: 'screenshots',
    videosFolder: 'videos',
    reporter: 'cypress-mochawesome-reporter',
    reporterOptions: {
      reportDir: 'reports',
      charts: true,
      reportPageTitle: 'QA Challenge - Combined E2E and API Tests Report',
      embeddedScreenshots: true,
      inlineAssets: true,
      saveAllAttempts: false,
      html: true,
      json: true,
      saveHtml: true,
    },
  },
};