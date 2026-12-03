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
        browserName: 'chromium',

        headless: true,

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'on-first-retry'
    },

    projects: [
        {
            name: 'chromium',
            use: {
                browserName: 'chromium'
            }
        }
    ]

});