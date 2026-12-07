const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // Os sites testados são públicos e às vezes lentos,
    // então damos mais tempo para os elementos aparecerem.
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    viewportWidth: 1280,
    viewportHeight: 720,
    video: false,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
