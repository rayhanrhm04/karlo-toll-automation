const { defineConfig } = require("cypress");

module.exports = defineConfig({
    viewportWidth: 1920,
    viewportHeight: 1080,
  env:{
    password: "mapidqa",
  },
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      
    },
  baseUrl: "https://staging-admin.toll.mapid.io/login",
  },
});
