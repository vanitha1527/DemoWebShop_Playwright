const { test, expect } = require('@playwright/test');
const RegistrationPage = require('../pages/registration');
const { Registrationhelper } = require('./helper');

test('Register and verify Logout', async ({ page }) => {

    const register = new RegistrationPage(page);

    const data = {
        gender: 'Female',
        firstName: 'Vanitha',
        lastName: 'S',
        email: `vanitha${Date.now()}@gmail.com`,
        password: 'Test@12345',
        confirmPassword: 'Test@12345'
    };

    await register.navigateToRegister();
    await Registrationhelper(page, data);
    // Click Continue
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
});