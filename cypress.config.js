const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    // include both the default Cypress pattern and the project's test folder
    specPattern: [
      "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
      "test/**/*.test.js"
    ],
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
