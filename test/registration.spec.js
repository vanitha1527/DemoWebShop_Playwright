
const { test, expect } = require('../fixtures/customFixture');
const RegistrationPage = require('../pages/registration');
const { Registrationhelper } = require('./helper');

test('REG-01 Register and verify Logout', async ({ page, registrationData }) => {

    const register = new RegistrationPage(page);

    await register.navigateToRegister();

    await Registrationhelper(page, registrationData);

    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(
        page.getByRole('link', { name: 'Log out' })
    ).toBeVisible();

});
