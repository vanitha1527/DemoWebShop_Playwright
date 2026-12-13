
const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/login');

const {
    Loginhelper,
    RememberMeHelper,
    InvalidLoginHelper,
    ForgotPasswordHelper,
    LogoutHelper
} = require('./helper');

// Use an already registered account
const email = 'Vanitha1527@gmail.com';
const password = 'Test@12345';

test.describe('Login Module', () => {

    // TC-10 Open Login page
    test('TC-10 Verify Login page', async ({ page }) => {

        const login = new LoginPage(page);

        await login.navigateToLogin();

        await expect(login.email).toBeVisible();
        await expect(login.password).toBeVisible();
        await expect(login.loginButton).toBeVisible();
    });


    //  Valid Login
    test('Login with valid credentials', async ({ page }) => {

        const login = new LoginPage(page);

        await login.navigateToLogin();

        await Loginhelper(login, email, password);

        await expect(login.logoutButton).toBeVisible();
    });


    // Invalid Login
    test('Login with invalid credentials', async ({ page }) => {

        const login = new LoginPage(page);

        await login.navigateToLogin();

        await InvalidLoginHelper(
            login,
            'wronguser@gmail.com',
            'Wrong@123'
        );

        await expect(login.validationSummary).toBeVisible();
    });


    // Remember Me
    test('Verify Remember Me', async ({ page }) => {

        const login = new LoginPage(page);

        await login.navigateToLogin();

        await RememberMeHelper(login, email, password);

        await expect(login.logoutButton).toBeVisible();
    });


    //  Forgot Password
    test('Verify Forgot Password', async ({ page }) => {

        const login = new LoginPage(page);

        await login.navigateToLogin();

        await ForgotPasswordHelper(login, email);

        await expect(login.recoveryResult).toBeVisible();
    });


    //  Logout
    test('Verify Logout', async ({ page }) => {

        const login = new LoginPage(page);

        await login.navigateToLogin();

        await Loginhelper(login, email, password);

        await expect(login.logoutButton).toBeVisible();

        await LogoutHelper(login);

        await expect(login.loginLink).toBeVisible();
    });

});
