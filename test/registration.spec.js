const { test, expect } = require('@playwright/test');
const RegistrationPage = require('../pages/registration');

test.describe('Registration Testing', () => {

    test('Verify registration with valid details', async ({ page }) => {

        const registrationData = {
            firstName: 'Vanitha',
            lastName: 'S',
            email: 'vanitha1527@gmail.com',
            password: 'Test@12345',
            confirmPassword: 'Test@12345',
            gender: 'Female'
        };

        const registrationPage = new RegistrationPage(page);

        await registrationPage.navigateToRegister();

        await registrationPage.register(registrationData);

        await expect(registrationPage.successMessage).toBeVisible();

    });

});
