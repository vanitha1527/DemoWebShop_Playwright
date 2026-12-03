const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/login');

test('Verify login with valid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigateToLogin();

    await loginPage.login(
        'vanitha1527@gmail.com',
        'Test@12345'
    );

    await expect(page).toHaveURL(/\/customer\/info/);

});