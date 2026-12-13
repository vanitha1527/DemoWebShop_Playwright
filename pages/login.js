
const BasePage = require('./BasePage');

class LoginPage extends BasePage {

    constructor(page) {
        super(page);

        // Login locators
        this.email = page.locator('#Email');
        this.password = page.locator('#Password');

        this.rememberMe = page.locator('#RememberMe');

        this.loginButton = page.getByRole('button', {name: 'Log in'});

        this.logoutButton = page.getByRole('link', { name: 'Log out'});

        this.loginLink = page.getByRole('link', { name: 'Log in'});

        this.validationSummary = page.locator('.validation-summary-errors' );

        // Forgot password locators
        this.forgotPasswordLink = page.getByRole('link', { name: /forgot password/i});

        this.recoveryEmail = page.locator('#Email');

        this.recoverButton = page.getByRole('button', {name: 'Recover' });

        this.recoveryResult = page.locator('.result');
    }

    async navigateToLogin() {
        await this.navigate( 'https://demowebshop.tricentis.com/login' );
    }
}

module.exports = LoginPage;
