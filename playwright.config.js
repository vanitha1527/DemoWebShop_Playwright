const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

    testDir: './test',

    fullyParallel: false,

    retries: 2,

    reporter: [
        ['html', { open: 'never' }],
        ['allure-playwright']
    ],
use: {
    baseURL: 'https://demowebshop.tricentis.com',
    browserName: 'chromium',
    headless: false,
    actionTimeout: 15000,
    navigationTimeout: 60000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure'
},

timeout: 60000,
    projects: [
        {
            name: 'chromium',
            use: {
                browserName: 'chromium'
            }
        }
    ]

});