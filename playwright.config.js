const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
 testIgnore: '**/dist/**',
  fullyParallel: true,
  workers: '50%',
  timeout: 180000,

  expect: {
    timeout: 180000
  },

 reporter: [
  ['html'],
  ['allure-playwright']
],

  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
          viewport: {
         width: 1920,
        height: 1080
                      },
        headless: true,
        screenshot : 'on',
        trace : 'retain-on-failure',
      }
    }
  ]
});


//import { chromium, defineConfig, devices } from '@playwright/test';
/**
 *
 * 
 */
/* @see https://playwright.dev/docs/test-configuration
const config = ({
  testDir: './tests',
  timeout : 10000,
  expect : {
    timeout : 10000
  },

  //fullyParallel: true,
  reporter : 'html',
   projects: [
    {
      name: 'chromium',
      use: {
       browserName: 'chromium' },
    }
  ],

 
  


});

module.exports = config

  /*use: {

    browserName : 'chromium'
},
 */